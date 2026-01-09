'use server';

/**
 * @fileOverview A flow that summarizes uploaded documents.
 *
 * - summarizeUploadedDocuments - A function that summarizes the content of uploaded documents.
 * - SummarizeUploadedDocumentsInput - The input type for the summarizeUploadedDocuments function.
 * - SummarizeUploadedDocumentsOutput - The return type for the summarizeUploadedDocuments function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeUploadedDocumentsInputSchema = z.object({
  documentDataUris: z
    .array(z.string())
    .describe(
      "An array of documents, each as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type SummarizeUploadedDocumentsInput = z.infer<typeof SummarizeUploadedDocumentsInputSchema>;

const SummarizeUploadedDocumentsOutputSchema = z.object({
  summary: z.string().describe('A summary of the uploaded documents.'),
});
export type SummarizeUploadedDocumentsOutput = z.infer<typeof SummarizeUploadedDocumentsOutputSchema>;

export async function summarizeUploadedDocuments(
  input: SummarizeUploadedDocumentsInput
): Promise<SummarizeUploadedDocumentsOutput> {
  return summarizeUploadedDocumentsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeUploadedDocumentsPrompt',
  input: {schema: SummarizeUploadedDocumentsInputSchema},
  output: {schema: SummarizeUploadedDocumentsOutputSchema},
  prompt: `You are an expert medical summarizer.  You will be provided with a series of medical documents, and you will produce a summary of the key details of the documents.

Documents:
{{#each documentDataUris}}
Document {{@index}}: {{media url=this}}
{{/each}}`,
});

const summarizeUploadedDocumentsFlow = ai.defineFlow(
  {
    name: 'summarizeUploadedDocumentsFlow',
    inputSchema: SummarizeUploadedDocumentsInputSchema,
    outputSchema: SummarizeUploadedDocumentsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
