'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { DeckGL } from '@deck.gl/react';
import {
  AmbientLight,
  DirectionalLight,
  FlyToInterpolator,
  GlobeView,
  LightingEffect,
  MapView,
  type PickingInfo,
} from '@deck.gl/core';
import {
  ArcLayer,
  GeoJsonLayer,
  PathLayer,
  ScatterplotLayer,
  SolidPolygonLayer,
  TextLayer,
} from '@deck.gl/layers';
import { feature } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import type { FeatureCollection, Feature, Geometry } from 'geojson';
import worldAtlas from 'world-atlas/countries-110m.json';
import { Globe2, Map as MapIcon, Pause, Play, RotateCcw } from 'lucide-react';
import { motion } from 'framer-motion';
import { INDIA_ORIGIN, TRADE_CORRIDORS, type TradeCorridor } from '@/data/tradeData';
import { cn } from '@/lib/utils';

type ViewMode = 'globe' | 'map';

interface CorridorDeckMapProps {
  activeCorridor: TradeCorridor;
  onSelectCorridor: (corridor: TradeCorridor) => void;
  theme?: 'dark' | 'light';
  globeLabel?: string;
  mapLabel?: string;
  resetLabel?: string;
}

const CORRIDOR_COUNTRY_IDS: Record<string, string> = {
  dubai: '784',
  rotterdam: '528',
  felixstowe: '826',
  newyork: '840',
  sydney: '036',
  durban: '710',
  vancouver: '124',
};

const INDIA_ID = '356';

interface GraticuleLine {
  path: [number, number][];
}

function buildGraticule(): GraticuleLine[] {
  const lines: GraticuleLine[] = [];
  for (let lat = -60; lat <= 60; lat += 30) {
    const path: [number, number][] = [];
    for (let lng = -180; lng <= 180; lng += 6) {
      path.push([lng, lat]);
    }
    lines.push({ path });
  }
  for (let lng = -180; lng < 180; lng += 30) {
    const path: [number, number][] = [];
    for (let lat = -84; lat <= 84; lat += 6) {
      path.push([lng, lat]);
    }
    lines.push({ path });
  }
  return lines;
}

/** Spherical linear interpolation (SLERP) along Earth's great-circle arc */
function interpolateGreatCircle(
  from: [number, number],
  to: [number, number],
  t: number
): [number, number] {
  const toRad = Math.PI / 180;
  const toDeg = 180 / Math.PI;
  const lat1 = from[1] * toRad;
  const lon1 = from[0] * toRad;
  const lat2 = to[1] * toRad;
  const lon2 = to[0] * toRad;

  const d =
    2 *
    Math.asin(
      Math.sqrt(
        Math.sin((lat2 - lat1) / 2) ** 2 +
          Math.cos(lat1) * Math.cos(lat2) * Math.sin((lon2 - lon1) / 2) ** 2
      )
    );

  if (d < 1e-6) return from;
  const a = Math.sin((1 - t) * d) / Math.sin(d);
  const b = Math.sin(t * d) / Math.sin(d);

  const x = a * Math.cos(lat1) * Math.cos(lon1) + b * Math.cos(lat2) * Math.cos(lon2);
  const y = a * Math.cos(lat1) * Math.sin(lon1) + b * Math.cos(lat2) * Math.sin(lon2);
  const z = a * Math.sin(lat1) + b * Math.sin(lat2);

  return [Math.atan2(y, x) * toDeg, Math.atan2(z, Math.sqrt(x * x + y * y)) * toDeg];
}

const OCEAN_BACKDROP = [
  {
    polygon: [
      [-180, -85],
      [180, -85],
      [180, 85],
      [-180, 85],
      [-180, -85],
    ] as [number, number][],
  },
];

const LIGHTING_EFFECT = new LightingEffect({
  ambient: new AmbientLight({ color: [255, 245, 225], intensity: 1.55 }),
  sun: new DirectionalLight({
    color: [248, 214, 152],
    intensity: 2.2,
    direction: [-1, -2, -1.5],
  }),
  rim: new DirectionalLight({
    color: [90, 145, 130],
    intensity: 1.1,
    direction: [1.5, 1, -0.8],
  }),
});

interface ViewStateShape {
  longitude: number;
  latitude: number;
  zoom: number;
  pitch?: number;
  bearing?: number;
  minZoom?: number;
  maxZoom?: number;
  transitionDuration?: number;
  transitionInterpolator?: FlyToInterpolator;
}

const GLOBE_INITIAL: ViewStateShape = {
  longitude: 58,
  latitude: 22,
  zoom: 1.25,
  minZoom: 0.65,
  maxZoom: 5,
};

const MAP_INITIAL: ViewStateShape = {
  longitude: 54,
  latitude: 22,
  zoom: 1.55,
  pitch: 44,
  bearing: -8,
  minZoom: 1,
  maxZoom: 5.5,
};

export function CorridorDeckMap({
  activeCorridor,
  onSelectCorridor,
  theme = 'dark',
  globeLabel = '3D Globe',
  mapLabel = '3D Map',
  resetLabel = 'Reset',
}: CorridorDeckMapProps) {
  const isLight = theme === 'light';
  const [viewMode, setViewMode] = useState<ViewMode>('globe');
  const [viewState, setViewState] = useState<ViewStateShape>(GLOBE_INITIAL);
  const [autoRotate, setAutoRotate] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const [pulsePhase, setPulsePhase] = useState(0);
  const [containerWidth, setContainerWidth] = useState(680);
  const [hoverInfo, setHoverInfo] = useState<{
    x: number;
    y: number;
    corridor: TradeCorridor;
  } | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(0);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      const width = entries[0]?.contentRect.width;
      if (width) setContainerWidth(width);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const handlePickHover = useCallback((info: PickingInfo<TradeCorridor>) => {
    if (info.object && info.x !== undefined && info.y !== undefined) {
      setHoverInfo({ x: info.x, y: info.y, corridor: info.object });
    } else {
      setHoverInfo(null);
    }
  }, []);

  // Convert real world-atlas TopoJSON to GeoJSON countries once
  const countriesGeoJson = useMemo(() => {
    const topo = worldAtlas as unknown as Topology<{
      countries: GeometryCollection<{ name: string }>;
    }>;
    return feature(topo, topo.objects.countries) as FeatureCollection<Geometry, { name: string }>;
  }, []);

  const graticuleData = useMemo(() => buildGraticule(), []);

  // Respect prefers-reduced-motion on initial auto-rotate
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const id = window.requestAnimationFrame(() => setAutoRotate(false));
      return () => window.cancelAnimationFrame(id);
    }
  }, []);

  // Smooth RAF loop for moving cargo beacons + optional gentle globe orbit
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const tick = (now: number) => {
      if (lastTimeRef.current === 0) lastTimeRef.current = now;
      const dt = Math.min(60, now - lastTimeRef.current);
      lastTimeRef.current = now;

      setPulsePhase((p) => (p + dt * 0.00022) % 1);

      if (autoRotate && viewMode === 'globe' && !isDragging && !hoverInfo) {
        setViewState((prev) => ({
          ...prev,
          longitude: ((prev.longitude + dt * 0.0055 + 180) % 360) - 180,
          transitionDuration: 0,
        }));
      }
      rafRef.current = window.requestAnimationFrame(tick);
    };

    rafRef.current = window.requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
      lastTimeRef.current = 0;
    };
  }, [autoRotate, viewMode, isDragging, hoverInfo]);

  // Smooth fly-to whenever user switches corridor externally (e.g., via pills below)
  const flyToCorridor = useCallback(
    (corridor: TradeCorridor, nextMode: ViewMode = viewMode) => {
      const midLng = (INDIA_ORIGIN.lngLat[0] + corridor.lngLat[0]) / 2;
      const midLat = (INDIA_ORIGIN.lngLat[1] + corridor.lngLat[1]) / 2;
      const targetLng =
        Math.abs(INDIA_ORIGIN.lngLat[0] - corridor.lngLat[0]) > 140
          ? corridor.lngLat[0]
          : midLng;

      setViewState((prev) => ({
        ...prev,
        longitude: targetLng,
        latitude: Math.max(-25, Math.min(48, midLat)),
        zoom: nextMode === 'globe' ? 1.55 : 2.15,
        pitch: nextMode === 'map' ? 48 : undefined,
        bearing: nextMode === 'map' ? -10 : undefined,
        transitionDuration: 1100,
        transitionInterpolator: new FlyToInterpolator({ speed: 1.4 }),
      }));
    },
    [viewMode]
  );

  const prevCorridorIdRef = useRef<string>(activeCorridor.id);
  useEffect(() => {
    if (prevCorridorIdRef.current !== activeCorridor.id) {
      prevCorridorIdRef.current = activeCorridor.id;
      const id = window.requestAnimationFrame(() => flyToCorridor(activeCorridor));
      return () => window.cancelAnimationFrame(id);
    }
  }, [activeCorridor, flyToCorridor]);

  const handleModeSwitch = (nextMode: ViewMode) => {
    setViewMode(nextMode);
    setViewState(
      nextMode === 'globe'
        ? { ...GLOBE_INITIAL, transitionDuration: 700, transitionInterpolator: new FlyToInterpolator() }
        : { ...MAP_INITIAL, transitionDuration: 700, transitionInterpolator: new FlyToInterpolator() }
    );
  };

  const handleReset = () => {
    setViewState(
      viewMode === 'globe'
        ? { ...GLOBE_INITIAL, transitionDuration: 900, transitionInterpolator: new FlyToInterpolator() }
        : { ...MAP_INITIAL, transitionDuration: 900, transitionInterpolator: new FlyToInterpolator() }
    );
  };

  // Animated vessel beacons traveling smoothly along each great-circle arc
  const movingCargoBeacons = useMemo(() => {
    return TRADE_CORRIDORS.map((corridor, idx) => {
      const t = (pulsePhase + idx * 0.13) % 1;
      const pos = interpolateGreatCircle(INDIA_ORIGIN.lngLat, corridor.lngLat, t);
      return {
        id: `vessel-${corridor.id}`,
        position: pos,
        isSelected: corridor.id === activeCorridor.id,
        corridor,
      };
    });
  }, [pulsePhase, activeCorridor.id]);

  const activeCountryId = CORRIDOR_COUNTRY_IDS[activeCorridor.id];

  const views = useMemo(() => {
    return viewMode === 'globe'
      ? new GlobeView({ id: 'globe', controller: true, resolution: 6 })
      : new MapView({ id: 'map', controller: true, repeat: true });
  }, [viewMode]);

  const layers = useMemo(() => {
    const oceanLayer = new SolidPolygonLayer({
      id: 'ocean-backdrop',
      data: OCEAN_BACKDROP,
      getPolygon: (d) => d.polygon,
      getFillColor: isLight ? [220, 224, 217, 255] : [10, 14, 15, 255],
      pickable: false,
      material: { ambient: isLight ? 0.85 : 0.75, diffuse: 0.4, shininess: 18 },
      updateTriggers: { getFillColor: [isLight] },
    });

    const graticuleLayer = new PathLayer<GraticuleLine>({
      id: 'world-graticule',
      data: graticuleData,
      getPath: (d) => d.path,
      getColor: isLight ? [169, 110, 24, 34] : [229, 180, 91, 24],
      getWidth: 1,
      widthUnits: 'pixels',
      pickable: false,
      updateTriggers: { getColor: [isLight] },
    });

    const countriesLayer = new GeoJsonLayer<Feature<Geometry, { name: string }>>({
      id: 'real-world-countries',
      data: countriesGeoJson,
      stroked: true,
      filled: true,
      extruded: true,
      wireframe: false,
      getElevation: (f) => {
        const id = String((f as Feature).id ?? '');
        if (id === INDIA_ID) return 220000;
        if (id === activeCountryId) return 140000;
        return 42000;
      },
      getFillColor: (f) => {
        const id = String((f as Feature).id ?? '');
        if (id === INDIA_ID) return [200, 138, 46, 240];
        if (id === activeCountryId) return isLight ? [15, 107, 80, 230] : [30, 122, 92, 225];
        return isLight ? [247, 244, 236, 250] : [29, 34, 30, 245];
      },
      getLineColor: (f) => {
        const id = String((f as Feature).id ?? '');
        if (id === INDIA_ID) return [169, 110, 24, 255];
        if (id === activeCountryId) return isLight ? [15, 107, 80, 255] : [40, 180, 138, 230];
        return isLight ? [20, 21, 18, 45] : [244, 241, 234, 42];
      },
      getLineWidth: 1,
      lineWidthUnits: 'pixels',
      material: { ambient: isLight ? 0.68 : 0.52, diffuse: 0.65, shininess: 20 },
      updateTriggers: {
        getElevation: [activeCountryId],
        getFillColor: [activeCountryId, isLight],
        getLineColor: [activeCountryId, isLight],
      },
      pickable: false,
    });

    const arcsLayer = new ArcLayer<TradeCorridor>({
      id: 'corridor-arcs',
      data: TRADE_CORRIDORS,
      greatCircle: true,
      getSourcePosition: () => INDIA_ORIGIN.lngLat,
      getTargetPosition: (d) => d.lngLat,
      getSourceColor: (d) =>
        d.id === activeCorridor.id ? [229, 180, 91, 255] : [229, 180, 91, 95],
      getTargetColor: (d) =>
        d.id === activeCorridor.id ? [40, 180, 138, 255] : [200, 138, 46, 80],
      getWidth: (d) => (d.id === activeCorridor.id ? 4.2 : 1.75),
      getHeight: (d) => (d.id === activeCorridor.id ? 0.42 : 0.28),
      pickable: true,
      onClick: (info: PickingInfo<TradeCorridor>) => {
        if (info.object) onSelectCorridor(info.object);
      },
      onHover: handlePickHover,
      updateTriggers: {
        getSourceColor: [activeCorridor.id],
        getTargetColor: [activeCorridor.id],
        getWidth: [activeCorridor.id],
        getHeight: [activeCorridor.id],
      },
    });

    const cargoPulseLayer = new ScatterplotLayer<{
      id: string;
      position: [number, number];
      isSelected: boolean;
      corridor: TradeCorridor;
    }>({
      id: 'cargo-vessel-pulses',
      data: movingCargoBeacons,
      getPosition: (d) => d.position,
      getFillColor: (d) => (d.isSelected ? [255, 244, 214, 255] : [229, 180, 91, 180]),
      getRadius: (d) => (d.isSelected ? 190000 : 120000),
      radiusMinPixels: 3,
      radiusMaxPixels: 7,
      pickable: false,
    });

    const originRingLayer = new ScatterplotLayer({
      id: 'india-origin-ring',
      data: [INDIA_ORIGIN],
      getPosition: (d) => d.lngLat,
      getFillColor: [229, 180, 91, 60],
      getLineColor: [229, 180, 91, 240],
      stroked: true,
      lineWidthMinPixels: 2,
      getRadius: 340000 + Math.sin(pulsePhase * Math.PI * 2) * 110000,
      radiusMinPixels: 9,
      radiusMaxPixels: 24,
      pickable: false,
    });

    const originDotLayer = new ScatterplotLayer({
      id: 'india-origin-dot',
      data: [INDIA_ORIGIN],
      getPosition: (d) => d.lngLat,
      getFillColor: [229, 180, 91, 255],
      getRadius: 170000,
      radiusMinPixels: 5,
      radiusMaxPixels: 10,
      pickable: false,
    });

    const hubsLayer = new ScatterplotLayer<TradeCorridor>({
      id: 'destination-port-hubs',
      data: TRADE_CORRIDORS,
      getPosition: (d) => d.lngLat,
      getFillColor: (d) =>
        d.id === activeCorridor.id ? [40, 180, 138, 255] : [244, 241, 234, 230],
      getLineColor: (d) =>
        d.id === activeCorridor.id ? [229, 180, 91, 255] : [229, 180, 91, 140],
      stroked: true,
      lineWidthMinPixels: 1.5,
      getRadius: (d) => (d.id === activeCorridor.id ? 260000 : 155000),
      radiusMinPixels: 4.5,
      radiusMaxPixels: 12,
      pickable: true,
      onClick: (info: PickingInfo<TradeCorridor>) => {
        if (info.object) onSelectCorridor(info.object);
      },
      onHover: handlePickHover,
      updateTriggers: {
        getFillColor: [activeCorridor.id],
        getLineColor: [activeCorridor.id],
        getRadius: [activeCorridor.id],
      },
    });

    const labelsLayer = new TextLayer<TradeCorridor>({
      id: 'port-labels',
      data: TRADE_CORRIDORS,
      getPosition: (d) => d.lngLat,
      getText: (d) => d.hub.split(' / ')[0].toUpperCase(),
      getColor: (d) =>
        d.id === activeCorridor.id
          ? isLight
            ? [20, 21, 18, 255]
            : [229, 180, 91, 255]
          : isLight
          ? [60, 58, 52, 220]
          : [214, 210, 200, 195],
      getSize: (d) => (d.id === activeCorridor.id ? 12 : 10),
      fontFamily: 'JetBrains Mono, monospace',
      fontWeight: 600,
      getPixelOffset: [0, -16],
      background: true,
      getBackgroundColor: isLight ? [251, 249, 244, 220] : [10, 12, 11, 165],
      backgroundPadding: [4, 2],
      pickable: false,
      updateTriggers: {
        getColor: [activeCorridor.id, isLight],
        getSize: [activeCorridor.id],
        getBackgroundColor: [isLight],
      },
    });

    return [
      oceanLayer,
      graticuleLayer,
      countriesLayer,
      arcsLayer,
      cargoPulseLayer,
      originRingLayer,
      originDotLayer,
      hubsLayer,
      labelsLayer,
    ];
  }, [
    countriesGeoJson,
    graticuleData,
    activeCorridor.id,
    activeCountryId,
    movingCargoBeacons,
    pulsePhase,
    onSelectCorridor,
    handlePickHover,
    isLight,
  ]);

  return (
    <div
      ref={containerRef}
      data-cursor="ORBIT"
      className={cn(
        'relative h-[390px] sm:h-[460px] w-full rounded-2xl border border-dark-hairline deck-stage-vignette overflow-hidden transition-colors duration-300',
        isLight ? 'bg-[#D7DCD4]' : 'bg-[#060807]'
      )}
    >
      <DeckGL
        views={views}
        viewState={viewState}
        onViewStateChange={({ viewState: next }) => {
          setViewState(next as ViewStateShape);
        }}
        onDragStart={() => setIsDragging(true)}
        onDragEnd={() => setIsDragging(false)}
        effects={[LIGHTING_EFFECT]}
        layers={layers}
        pickingRadius={8}
        getCursor={({ isDragging: dragging, isHovering }) =>
          dragging ? 'grabbing' : isHovering ? 'pointer' : 'grab'
        }
        style={{ width: '100%', height: '100%' }}
      />

      {/* Top Left HUD: 3D Globe / Map Switcher */}
      <div className="absolute top-3.5 left-3.5 z-20 flex items-center gap-2">
        <div
          role="group"
          aria-label="Switch 3D globe or flat map view"
          className="inline-flex items-center rounded-full border border-white/15 bg-obsidian/80 backdrop-blur-md p-1"
        >
          {(
            [
              { id: 'globe', label: globeLabel, Icon: Globe2 },
              { id: 'map', label: mapLabel, Icon: MapIcon },
            ] as const
          ).map(({ id, label, Icon }) => {
            const active = viewMode === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => handleModeSwitch(id)}
                aria-pressed={active}
                className={cn(
                  'relative inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors',
                  active ? 'text-obsidian font-semibold' : 'text-dark-muted hover:text-dark-ink'
                )}
              >
                {active && (
                  <motion.span
                    layoutId="deck-view-mode"
                    className="absolute inset-0 rounded-full bg-brass-light"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  />
                )}
                <Icon className="relative z-10 h-3 w-3" aria-hidden="true" />
                <span className="relative z-10">{label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Top Right HUD: Orbit Toggle & Reset */}
      <div className="absolute top-3.5 right-3.5 z-20 flex items-center gap-2">
        {viewMode === 'globe' && (
          <button
            type="button"
            onClick={() => setAutoRotate((prev) => !prev)}
            aria-label={autoRotate ? 'Pause globe rotation' : 'Resume globe rotation'}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-obsidian/80 backdrop-blur-md text-brass-light hover:border-brass-light transition-colors"
          >
            {autoRotate ? (
              <Pause className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            ) : (
              <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            )}
          </button>
        )}
        <button
          type="button"
          onClick={handleReset}
          aria-label="Reset camera view"
          className="inline-flex h-8 items-center gap-1 rounded-full border border-white/15 bg-obsidian/80 backdrop-blur-md px-3 font-mono text-[10px] uppercase tracking-[0.12em] text-dark-ink hover:border-brass-light hover:text-brass-light transition-colors"
        >
          <RotateCcw className="h-3 w-3" aria-hidden="true" />
          {resetLabel}
        </button>
      </div>

      {/* Bottom Left HUD Legend */}
      <div className="pointer-events-none absolute bottom-3 left-3.5 z-20 flex flex-wrap items-center gap-x-4 gap-y-1 rounded-full border border-white/10 bg-obsidian/75 backdrop-blur-md px-3.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-dark-muted">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-brass-light" aria-hidden="true" />
          India Origin (INNSA / INMUN)
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-emerald-light" aria-hidden="true" />
          Active Corridor · Drag to Orbit
        </span>
      </div>

      {/* Dynamic Hover Tooltip */}
      {hoverInfo && (
        <div
          className="pointer-events-none absolute z-30 w-52 rounded-xl border border-brass-light/45 bg-obsidian/92 backdrop-blur-md p-3 shadow-[0_14px_34px_rgba(0,0,0,0.55)]"
          style={{
            left: Math.min(Math.max(12, hoverInfo.x + 14), Math.max(12, containerWidth - 224)),
            top: Math.max(12, hoverInfo.y - 14),
          }}
        >
          <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-brass-light">
            {hoverInfo.corridor.country}
          </p>
          <p className="font-serif text-lg leading-tight text-dark-ink mt-0.5">
            {hoverInfo.corridor.hub}
          </p>
          <p className="font-mono text-[10px] text-dark-muted mt-1">
            {hoverInfo.corridor.transitDays} · {hoverInfo.corridor.incoterms}
          </p>
        </div>
      )}
    </div>
  );
}
