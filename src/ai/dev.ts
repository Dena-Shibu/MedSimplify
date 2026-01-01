import { config } from 'dotenv';
config();

import '@/ai/flows/explain-medical-report.ts';
import '@/ai/flows/suggest-questions-for-doctor.ts';