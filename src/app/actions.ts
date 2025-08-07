'use server';

import {
  generatePersonalizedMessage,
  GeneratePersonalizedMessageInput,
} from '@/ai/flows/generate-personalized-message';
import { z } from 'zod';

const formSchema = z.object({
  experiences: z.string().min(10, { message: 'Please describe your experiences in at least 10 characters.' }),
  projects: z.string().min(10, { message: 'Please describe your projects in at least 10 characters.' }),
  audience: z.string().min(2, { message: 'Please specify the target audience.' }),
  tone: z.string().optional(),
});

export async function generateMessageAction(values: unknown) {
  try {
    const validatedInput = formSchema.parse(values);
    const result = await generatePersonalizedMessage(validatedInput as GeneratePersonalizedMessageInput);
    return { success: true, message: result.personalizedMessage };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { success: false, error: error.flatten().fieldErrors };
    }
    console.error('Error generating message:', error);
    return { success: false, error: { _general: ['An unexpected error occurred. Please try again.'] } };
  }
}
