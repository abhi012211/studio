'use server';

import { dischargeSummarySchema } from '@/lib/schema';

export async function submitDischargeSummary(formData: unknown) {
  const parsed = dischargeSummarySchema.safeParse(formData);

  if (!parsed.success) {
    return { success: false, message: 'Invalid form data.' };
  }
  
  // In a real application, you would save this data to Firebase Firestore
  console.log('Submitting discharge summary:', parsed.data);

  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1000));

  // For now, we'll just return a success message.
  return { success: true, message: 'Discharge summary submitted successfully!' };
}
