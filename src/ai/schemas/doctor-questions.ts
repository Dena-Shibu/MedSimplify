import {z} from 'genkit';

export const SuggestQuestionsForDoctorInputSchema = z.object({
  abnormalFindings: z
    .string()
    .describe(
      'A summary of the abnormal findings from the medical report analysis.'
    ),
});

export type SuggestQuestionsForDoctorInput = z.infer<
  typeof SuggestQuestionsForDoctorInputSchema
>;

export const SuggestQuestionsForDoctorOutputSchema = z.object({
  questions: z
    .array(z.string())
    .describe(
      'A list of questions the user can ask their doctor, tailored to the medical report findings.'
    ),
});

export type SuggestQuestionsForDoctorOutput = z.infer<
  typeof SuggestQuestionsForDoctorOutputSchema
>;
