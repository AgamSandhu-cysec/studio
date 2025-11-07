'use server';
/**
 * @fileOverview Summarizes past reports for a user.
 *
 * - summarizePastReports - A function that summarizes the user's past reports.
 * - SummarizePastReportsInput - The input type for the summarizePastReports function.
 * - SummarizePastReportsOutput - The return type for the summarizePastReports function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizePastReportsInputSchema = z.object({
  reportHistory: z
    .string()
    .describe('The user report history to be summarized. MUST be newline delimited.'),
});
export type SummarizePastReportsInput = z.infer<typeof SummarizePastReportsInputSchema>;

const SummarizePastReportsOutputSchema = z.object({
  summary: z.string().describe('The summary of the user past reports.'),
});
export type SummarizePastReportsOutput = z.infer<typeof SummarizePastReportsOutputSchema>;

export async function summarizePastReports(
  input: SummarizePastReportsInput
): Promise<SummarizePastReportsOutput> {
  return summarizePastReportsFlow(input);
}

const summarizePastReportsPrompt = ai.definePrompt({
  name: 'summarizePastReportsPrompt',
  input: {schema: SummarizePastReportsInputSchema},
  output: {schema: SummarizePastReportsOutputSchema},
  prompt: `You are an AI assistant that summarizes a user's past reports in a concise and informative manner.

  Summarize the following report history:

  {{reportHistory}}`,
});

const summarizePastReportsFlow = ai.defineFlow(
  {
    name: 'summarizePastReportsFlow',
    inputSchema: SummarizePastReportsInputSchema,
    outputSchema: SummarizePastReportsOutputSchema,
  },
  async input => {
    const {output} = await summarizePastReportsPrompt(input);
    return output!;
  }
);
