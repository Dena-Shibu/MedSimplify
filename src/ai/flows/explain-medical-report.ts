'use server';

/**
 * @fileOverview An AI agent designed to explain medical reports for non-medical users.
 *
 * - explainMedicalReport - A function that handles the medical report explanation process.
 * - ExplainMedicalReportInput - The input type for the explainMedicalReport function.
 * - ExplainMedicalReportOutput - The return type for the explainMedicalReport function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExplainMedicalReportInputSchema = z.object({
  reportText: z
    .string()
    .describe('The text content of the medical report to be explained.'),
});
export type ExplainMedicalReportInput = z.infer<typeof ExplainMedicalReportInputSchema>;

const ExplainMedicalReportOutputSchema = z.object({
  summary: z.string().describe('A brief overall summary of the medical report.'),
  testResults: z.array(
    z.object({
      testName: z.string().describe('The name of the test.'),
      whatItMeasures: z.string().describe('What the test generally measures.'),
      reportedValue: z.string().describe('The reported value of the test.'),
      normalRange: z.string().describe('The normal range for the test (if available).'),
      status: z
        .string()
        .describe(
          'The status of the test result: Normal, Borderline, or Needs doctor consultation.'
        ),
      explanation: z
        .string()
        .describe(
          'A simple explanation of what each abnormal or borderline value MAY indicate in general terms.'
        ),
    })
  ),
  questionsForDoctor: z
    .array(z.string())
    .describe('A list of potential questions a user might ask their doctor.'),
  disclaimer: z
    .string()
    .describe(
      'A clear disclaimer stating that the explanation is for educational purposes only and is not a medical opinion.'
    ),
});
export type ExplainMedicalReportOutput = z.infer<typeof ExplainMedicalReportOutputSchema>;

export async function explainMedicalReport(
  input: ExplainMedicalReportInput
): Promise<ExplainMedicalReportOutput> {
  return explainMedicalReportFlow(input);
}

const prompt = ai.definePrompt({
  name: 'explainMedicalReportPrompt',
  input: {schema: ExplainMedicalReportInputSchema},
  output: {schema: ExplainMedicalReportOutputSchema},
  prompt: `You are an AI assistant designed to explain medical reports for non-medical users.

Analyze the given medical report text and explain it in simple, clear, and neutral language that a common person can understand.

RULES (VERY IMPORTANT):
- Do NOT provide any medical diagnosis.
- Do NOT suggest treatments, medicines, diet, or lifestyle changes.
- Do NOT predict health outcomes.
- This is for educational understanding only.

OUTPUT STRUCTURE:
1. Brief overall summary (2–3 lines, calm tone)
2. Table or bullet list of test results:
   - Test name
   - What the test generally measures
   - Reported value
   - Normal range (if available)
   - Status: Normal / Borderline / Needs doctor consultation
3. Simple explanation of what each abnormal or borderline value MAY indicate in general terms.
4. A list titled: “Questions you may ask your doctor” (3–5 neutral questions)
5. Clear disclaimer at the end:
   “This explanation is for educational purposes only and is not a medical opinion. Always consult a qualified healthcare professional.”

TONE:
- Calm
- Reassuring
- Non-alarming
- Easy language (avoid medical jargon)

INPUT:
{{reportText}}`,
});

const explainMedicalReportFlow = ai.defineFlow(
  {
    name: 'explainMedicalReportFlow',
    inputSchema: ExplainMedicalReportInputSchema,
    outputSchema: ExplainMedicalReportOutputSchema,
  },
  async input => {
    const output = await prompt(input);
    return output.output!;
  }
);

