
'use server';

import { z } from 'zod';
import { explainMedicalReport } from '@/ai/flows/explain-medical-report';

const reportSchema = z.object({
  reportText: z.string().min(50, 'Report text must be at least 50 characters.'),
});

type AnalysisResult =
  | { success: true; data: Awaited<ReturnType<typeof explainMedicalReport>> }
  | { success: false; error: string };

export async function analyzeReportAction(input: { reportText: string }): Promise<AnalysisResult> {
  const validation = reportSchema.safeParse(input);
  if (!validation.success) {
    return { success: false, error: validation.error.errors[0].message };
  }

  try {
    const analysis = await explainMedicalReport({ reportText: validation.data.reportText });
    return { success: true, data: analysis };
  } catch (e) {
    console.error('Analysis Error:', e);
    return { success: false, error: 'An unexpected error occurred during analysis. The AI model may be unavailable. Please try again later.' };
  }
}
