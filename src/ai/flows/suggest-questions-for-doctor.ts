'use server';

/**
 * @fileOverview This file defines a Genkit flow for suggesting relevant questions a user can ask their doctor based on their medical report analysis.
 *
 * - `suggestQuestionsForDoctor`: A function that takes medical report findings as input and returns a list of suggested questions for the doctor.
 * - `SuggestQuestionsForDoctorInput`: The input type for the `suggestQuestionsForDoctor` function.
 * - `SuggestQuestionsForDoctorOutput`: The return type for the `suggestQuestionsForDoctor` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestQuestionsForDoctorInputSchema = z.object({
  abnormalFindings: z
    .string()
    .describe(
      'A summary of the abnormal findings from the medical report analysis.'
    ),
});

export type SuggestQuestionsForDoctorInput = z.infer<
  typeof SuggestQuestionsForDoctorInputSchema
>;

const SuggestQuestionsForDoctorOutputSchema = z.object({
  questions: z
    .array(z.string())
    .describe(
      'A list of questions the user can ask their doctor, tailored to the medical report findings.'
    ),
});

export type SuggestQuestionsForDoctorOutput = z.infer<
  typeof SuggestQuestionsForDoctorOutputSchema
>;

export async function suggestQuestionsForDoctor(
  input: SuggestQuestionsForDoctorInput
): Promise<SuggestQuestionsForDoctorOutput> {
  return suggestQuestionsForDoctorFlow(input);
}

const suggestQuestionsPrompt = ai.definePrompt({
  name: 'suggestQuestionsPrompt',
  input: {schema: SuggestQuestionsForDoctorInputSchema},
  output: {schema: SuggestQuestionsForDoctorOutputSchema},
  prompt: `You are a medical assistant helping patients prepare for consultations with their doctors.
  Based on the following summary of abnormal findings from the patient's medical report, suggest 3-5 relevant questions the patient should ask their doctor to get clarity and make the most of their consultation. The questions should be neutral and non-alarming. Focus on seeking clarification and understanding next steps, not on diagnosing or suggesting treatments.

Abnormal Findings: {{{abnormalFindings}}}

Questions:
`, // Keep newlines; important for formatting.
});

const suggestQuestionsForDoctorFlow = ai.defineFlow(
  {
    name: 'suggestQuestionsForDoctorFlow',
    inputSchema: SuggestQuestionsForDoctorInputSchema,
    outputSchema: SuggestQuestionsForDoctorOutputSchema,
  },
  async input => {
    const {output} = await suggestQuestionsPrompt(input);
    return output!;
  }
);
