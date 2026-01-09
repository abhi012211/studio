'use server';

/**
 * @fileOverview Suggests standard medication instructions and dosages based on the medication name.
 *
 * - suggestMedicationInstructions - A function that suggests medication instructions.
 * - SuggestMedicationInstructionsInput - The input type for the suggestMedicationInstructions function.
 * - SuggestMedicationInstructionsOutput - The return type for the suggestMedicationInstructions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestMedicationInstructionsInputSchema = z.object({
  medicationName: z.string().describe('The name of the medication.'),
});
export type SuggestMedicationInstructionsInput = z.infer<
  typeof SuggestMedicationInstructionsInputSchema
>;

const SuggestMedicationInstructionsOutputSchema = z.object({
  suggestedDosage: z.string().describe('The suggested dosage for the medication.'),
  suggestedInstructions: z
    .string()
    .describe('The suggested instructions for taking the medication.'),
});
export type SuggestMedicationInstructionsOutput = z.infer<
  typeof SuggestMedicationInstructionsOutputSchema
>;

export async function suggestMedicationInstructions(
  input: SuggestMedicationInstructionsInput
): Promise<SuggestMedicationInstructionsOutput> {
  return suggestMedicationInstructionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestMedicationInstructionsPrompt',
  input: {schema: SuggestMedicationInstructionsInputSchema},
  output: {schema: SuggestMedicationInstructionsOutputSchema},
  prompt: `You are a helpful AI assistant specialized in providing medication instructions and dosages.

  Based on the medication name provided, suggest a standard dosage and instructions for the patient.

  Medication Name: {{{medicationName}}}

  Please provide the suggested dosage and instructions in a clear and concise manner.
  Ensure the information is accurate and consistent with general medical guidelines.
  Output MUST be in JSON format.
  `, 
});

const suggestMedicationInstructionsFlow = ai.defineFlow(
  {
    name: 'suggestMedicationInstructionsFlow',
    inputSchema: SuggestMedicationInstructionsInputSchema,
    outputSchema: SuggestMedicationInstructionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
