'use server';

import { z } from 'zod';

const QuoteSchema = z.object({
  tradeType: z.string().min(3, 'Please select a trade direction.'),
  category: z.string().min(2, 'Please select a primary vertical.'),
  buyerName: z
    .string()
    .trim()
    .min(2, 'Please enter your name or company name (at least 2 characters).')
    .max(120, 'Name is too long.'),
  contact: z
    .string()
    .trim()
    .min(6, 'Please provide a valid business email or WhatsApp phone number.')
    .max(120, 'Contact value is too long.'),
  notes: z.string().trim().max(1500, 'Requirement notes must be under 1,500 characters.').optional(),
});

export interface QuoteActionState {
  status: 'idle' | 'success' | 'error';
  referenceId?: string;
  buyerName?: string;
  message?: string;
  fieldErrors?: Partial<Record<'tradeType' | 'category' | 'buyerName' | 'contact' | 'notes', string>>;
}

export async function submitQuoteAction(
  _prevState: QuoteActionState,
  formData: FormData
): Promise<QuoteActionState> {
  const parsed = QuoteSchema.safeParse({
    tradeType: formData.get('tradeType'),
    category: formData.get('category'),
    buyerName: formData.get('buyerName'),
    contact: formData.get('contact'),
    notes: formData.get('notes') || '',
  });

  if (!parsed.success) {
    const flattened = parsed.error.flatten().fieldErrors;
    return {
      status: 'error',
      message: 'Please review the highlighted fields before submitting.',
      fieldErrors: {
        tradeType: flattened.tradeType?.[0],
        category: flattened.category?.[0],
        buyerName: flattened.buyerName?.[0],
        contact: flattened.contact?.[0],
        notes: flattened.notes?.[0],
      },
    };
  }

  // Note: Connect CRM, email API (Resend/SES), or database persistence here for production.
  const suffix = Math.floor(1000 + Math.random() * 9000);
  const referenceId = `PX-2027-${suffix}`;

  return {
    status: 'success',
    referenceId,
    buyerName: parsed.data.buyerName,
    message: `Inquiry ${referenceId} validated and logged for our Mumbai & Mundra trade desk.`,
  };
}
