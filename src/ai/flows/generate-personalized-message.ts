// src/ai/flows/generate-personalized-message.ts
'use server';

/**
 * @fileOverview Generates personalized messages based on user experiences and projects.
 *
 * - generatePersonalizedMessage - A function that generates a personalized message.
 * - GeneratePersonalizedMessageInput - The input type for the generatePersonalizedMessage function.
 * - GeneratePersonalizedMessageOutput - The return type for the generatePersonalizedMessage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePersonalizedMessageInputSchema = z.object({
  experiences: z
    .string()
    .describe('Description of your experiences, including roles and responsibilities.'),
  projects: z
    .string()
    .describe('Description of your projects, including technologies used and outcomes.'),
  audience: z.string().describe('The target audience for the message (e.g., specific job, company, or type of recruiter).'),
  tone: z.string().optional().describe('The desired tone of the message (e.g., formal, informal, enthusiastic).'),
});
export type GeneratePersonalizedMessageInput = z.infer<
  typeof GeneratePersonalizedMessageInputSchema
>;

const GeneratePersonalizedMessageOutputSchema = z.object({
  personalizedMessage: z.string().describe('The generated personalized message.'),
});
export type GeneratePersonalizedMessageOutput = z.infer<
  typeof GeneratePersonalizedMessageOutputSchema
>;

export async function generatePersonalizedMessage(
  input: GeneratePersonalizedMessageInput
): Promise<GeneratePersonalizedMessageOutput> {
  return generatePersonalizedMessageFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePersonalizedMessagePrompt',
  input: {schema: GeneratePersonalizedMessageInputSchema},
  output: {schema: GeneratePersonalizedMessageOutputSchema},
  prompt: `You are a career advisor expert. Generate a personalized message based on the provided experiences, projects, and the intended audience.

Experiences: {{{experiences}}}

Projects: {{{projects}}}

Audience: {{{audience}}}

Desired Tone: {{#if tone}}{{{tone}}}{{else}}Neutral{{/if}}

Message:
`, // Handlebars template
});

const generatePersonalizedMessageFlow = ai.defineFlow(
  {
    name: 'generatePersonalizedMessageFlow',
    inputSchema: GeneratePersonalizedMessageInputSchema,
    outputSchema: GeneratePersonalizedMessageOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
