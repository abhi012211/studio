'use server';

/**
 * @fileOverview A flow for generating an initial draft of a discharge summary from a brief prompt.
 *
 * - generateInitialDraft - A function that generates the initial draft of the discharge summary.
 * - GenerateInitialDraftInput - The input type for the generateInitialDraft function.
 * - GenerateInitialDraftOutput - The return type for the generateInitialDraft function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateInitialDraftInputSchema = z.object({
  prompt: z.string().describe('A brief description of the patient case.'),
});
export type GenerateInitialDraftInput = z.infer<typeof GenerateInitialDraftInputSchema>;

const GenerateInitialDraftOutputSchema = z.object({
  draft: z.string().describe('The initial draft of the discharge summary.'),
});
export type GenerateInitialDraftOutput = z.infer<typeof GenerateInitialDraftOutputSchema>;

export async function generateInitialDraft(input: GenerateInitialDraftInput): Promise<GenerateInitialDraftOutput> {
  return generateInitialDraftFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateInitialDraftPrompt',
  input: {schema: GenerateInitialDraftInputSchema},
  output: {schema: GenerateInitialDraftOutputSchema},
  prompt: `You are an experienced medical scribe. Based on the following patient case description, generate an initial draft of a discharge summary.\n\nPatient Case: {{{prompt}}}\n\nDischarge Summary Draft:`,
});

const generateInitialDraftFlow = ai.defineFlow(
  {
    name: 'generateInitialDraftFlow',
    inputSchema: GenerateInitialDraftInputSchema,
    outputSchema: GenerateInitialDraftOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
