import {z} from 'genkit';

export const ExplainMedicalReportInputSchema = z.object({
  reportText: z
    .string()
    .describe('The text content of the medical report to be explained.'),
});
export type ExplainMedicalReportInput = z.infer<
  typeof ExplainMedicalReportInputSchema
>;

export const ExplainMedicalReportOutputSchema = z.object({
  summary: z
    .string()
    .describe('A brief overall summary of the medical report.'),
  testResults: z.array(
    z.object({
      testName: z.string().describe('The name of the test.'),
      whatItMeasures: z
        .string()
        .describe('What the test generally measures.'),
      reportedValue: z.string().describe('The reported value of the test.'),
      normalRange: z
        .string()
        .describe('The normal range for the test (if available).'),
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
    .describe(
      'A list of potential questions a user might ask their doctor.'
    ),
  disclaimer: z
    .string()
    .describe(
      'A clear disclaimer stating that the explanation is for educational purposes only and is not a medical opinion.'
    ),
});
export type ExplainMedicalReportOutput = z.infer<
  typeof ExplainMedicalReportOutputSchema
>;
