'use server';

/**
 * @fileOverview A Genkit flow to extract text from various media types like images and PDFs.
 *
 * - extractTextFromMedia - A function that handles the text extraction process.
 */

import {ai} from '@/ai/genkit';
import {
  ExtractTextFromMediaInputSchema,
  ExtractTextFromMediaOutputSchema,
  type ExtractTextFromMediaInput,
  type ExtractTextFromMediaOutput,
} from '@/ai/schemas/media';


export async function extractTextFromMedia(
  input: ExtractTextFromMediaInput
): Promise<ExtractTextFromMediaOutput> {
  return extractTextFromMediaFlow(input);
}

const prompt = ai.definePrompt({
  name: 'extractTextPrompt',
  input: {schema: ExtractTextFromMediaInputSchema},
  output: {schema: ExtractTextFromMediaOutputSchema},
  prompt: `You are an OCR (Optical Character Recognition) assistant. Your task is to extract all text from the provided file.
The file could be an image or a PDF. Ensure you extract all readable text accurately.

File: {{media url=mediaDataUri}}`,
});


const extractTextFromMediaFlow = ai.defineFlow(
  {
    name: 'extractTextFromMediaFlow',
    inputSchema: ExtractTextFromMediaInputSchema,
    outputSchema: ExtractTextFromMediaOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
