'use server';

/**
 * @fileOverview This file defines a Genkit flow for providing AI-powered feedback on project descriptions.
 *
 * It includes the following:
 * - `getProjectFeedback`: An asynchronous function that takes a project description as input and returns AI-generated feedback.
 * - `ProjectFeedbackInput`: The input type for the `getProjectFeedback` function, which is a string representing the project description.
 * - `ProjectFeedbackOutput`: The output type for the `getProjectFeedback` function, which is a string containing the AI-generated feedback.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProjectFeedbackInputSchema = z.string().describe('The description of the project to get feedback on.');
export type ProjectFeedbackInput = z.infer<typeof ProjectFeedbackInputSchema>;

const ProjectFeedbackOutputSchema = z.string().describe('AI-powered suggestions for improving the project description.');
export type ProjectFeedbackOutput = z.infer<typeof ProjectFeedbackOutputSchema>;

export async function getProjectFeedback(input: ProjectFeedbackInput): Promise<ProjectFeedbackOutput> {
  return projectFeedbackFlow(input);
}

const projectFeedbackPrompt = ai.definePrompt({
  name: 'projectFeedbackPrompt',
  input: {schema: ProjectFeedbackInputSchema},
  output: {schema: ProjectFeedbackOutputSchema},
  prompt: `You are an AI assistant that provides feedback on project descriptions to make them more effective and engaging.

  Please review the following project description and provide specific, actionable suggestions for improvement. Focus on clarity, impact, and highlighting key achievements. The suggestions must be concise and relevant.

  Project Description: {{{$input}}}
  `,
});

const projectFeedbackFlow = ai.defineFlow(
  {
    name: 'projectFeedbackFlow',
    inputSchema: ProjectFeedbackInputSchema,
    outputSchema: ProjectFeedbackOutputSchema,
  },
  async input => {
    const {output} = await projectFeedbackPrompt(input);
    return output!;
  }
);
