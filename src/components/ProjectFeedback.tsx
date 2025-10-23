"use client";

import { useState } from "react";
import { getProjectFeedbackAction } from "@/app/actions";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogDescription,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Wand2, Bot, Loader2 } from "lucide-react";
import { ScrollArea } from "./ui/scroll-area";

type Project = {
  id: string;
  title: string;
  description: string;
};

export function ProjectFeedback({ project }: { project: Project }) {
  const [description, setDescription] = useState(project.description);
  const [feedback, setFeedback] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleGetFeedback = async () => {
    setIsLoading(true);
    setFeedback("");
    const result = await getProjectFeedbackAction(description);
    setIsLoading(false);

    if (result.success && result.feedback) {
      setFeedback(result.feedback);
    } else {
      toast({
        variant: "destructive",
        title: "Error",
        description: result.error || "Failed to get AI feedback.",
      });
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" className="w-full mt-auto border-primary/50 text-primary hover:bg-primary/10 hover:text-primary">
          <Wand2 className="mr-2 h-4 w-4" /> Get AI Feedback
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[625px] bg-background/80 backdrop-blur-lg border-white/10">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Bot className="text-primary" /> AI Feedback for: {project.title}
          </DialogTitle>
          <DialogDescription>
            Get AI-powered suggestions to improve your project description. You can edit the text below before getting feedback.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <Textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={6}
            className="font-code"
          />
        </div>
        {feedback && (
          <ScrollArea className="max-h-[200px] rounded-md border bg-background/50 p-4">
              <h4 className="font-bold mb-2">Suggestions:</h4>
              <div className="prose prose-sm prose-invert whitespace-pre-wrap text-muted-foreground">{feedback}</div>
          </ScrollArea>
        )}
        <DialogFooter>
          <Button onClick={handleGetFeedback} disabled={isLoading} className="w-full sm:w-auto">
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Wand2 className="mr-2 h-4 w-4" />
                Generate Suggestions
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
