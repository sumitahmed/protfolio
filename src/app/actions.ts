"use server";
import { getProjectFeedback } from "@/ai/flows/project-feedback-flow";

export async function getProjectFeedbackAction(description: string): Promise<{
    success: boolean;
    feedback?: string;
    error?: string;
}> {
  try {
    if (!description.trim()) {
        return { success: false, error: "Project description cannot be empty." };
    }
    const feedback = await getProjectFeedback(description);
    return { success: true, feedback };
  } catch (error) {
    console.error("Error getting AI feedback:", error);
    const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
    return { success: false, error: `Failed to get feedback from AI: ${errorMessage}` };
  }
}
