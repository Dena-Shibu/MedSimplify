'use server';

import { z } from 'zod';
import { explainMedicalReport } from '@/ai/flows/explain-medical-report';
import { extractTextFromMedia } from '@/ai/flows/extract-text-from-media';
import type { ExplainMedicalReportOutput } from '@/ai/schemas/medical-report';
import type { ExtractTextFromMediaOutput } from '@/ai/schemas/media';


const reportSchema = z.object({
  reportText: z.string().min(50, 'Report text must be at least 50 characters.'),
});

type AnalysisResult =
  | { success: true; data: ExplainMedicalReportOutput }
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

const extractSchema = z.object({
    mediaDataUri: z.string().min(1, 'Media data URI cannot be empty.'),
});

type ExtractionResult =
    | { success: true; data: ExtractTextFromMediaOutput }
    | { success: false; error: string };

export async function extractTextAction(input: { mediaDataUri: string }): Promise<ExtractionResult> {
    const validation = extractSchema.safeParse(input);
    if (!validation.success) {
        return { success: false, error: validation.error.errors[0].message };
    }

    try {
        const extraction = await extractTextFromMedia({ mediaDataUri: validation.data.mediaDataUri });
        return { success: true, data: extraction };
    } catch (e) {
        console.error('Extraction Error:', e);
        return { success: false, error: 'An unexpected error occurred during text extraction. Please try again later.' };
    }
}
