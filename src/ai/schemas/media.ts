import {z} from 'genkit';

export const ExtractTextFromMediaInputSchema = z.object({
  mediaDataUri: z
    .string()
    .describe(
      "A media file (image or PDF) as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type ExtractTextFromMediaInput = z.infer<
  typeof ExtractTextFromMediaInputSchema
>;

export const ExtractTextFromMediaOutputSchema = z.object({
  extractedText: z.string().describe('The text extracted from the media file.'),
});
export type ExtractTextFromMediaOutput = z.infer<
  typeof ExtractTextFromMediaOutputSchema
>;
