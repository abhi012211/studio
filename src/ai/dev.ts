import { config } from 'dotenv';
config();

import '@/ai/flows/summarize-uploaded-documents.ts';
import '@/ai/flows/generate-initial-draft.ts';
import '@/ai/flows/suggest-medication-instructions.ts';