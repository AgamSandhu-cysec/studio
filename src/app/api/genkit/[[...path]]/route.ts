import {createApp} from '@genkit-ai/next';
import '@/ai/flows/ai-chatbot-assistance';
import '@/ai/flows/summarize-past-reports';

export const {GET, POST, OPTIONS} = createApp();
