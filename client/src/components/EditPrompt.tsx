import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Edit3, Send } from "lucide-react";

interface EditPromptProps {
  onSubmit: (prompt: string) => void;
  isLoading?: boolean;
  email: string;
}

export default function EditPrompt({ onSubmit, isLoading, email }: EditPromptProps) {
  const [prompt, setPrompt] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;
    
    onSubmit(prompt.trim());
    console.log('Edit prompt submitted:', prompt.trim());
    setPrompt("");
  };

  const handleExampleClick = (examplePrompt: string) => {
    setPrompt(examplePrompt);
    console.log('Example prompt selected:', examplePrompt);
  };

  const examplePrompts = [
    "Emphasize machine learning and AI experience",
    "Highlight leadership and team management skills",
    "Focus on technical achievements and metrics",
    "Add more details about recent projects",
    "Tailor language to match the job description"
  ];

  return (
    <Card className="p-6">
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Edit3 className="w-5 h-5 text-primary" />
          <h3 className="text-lg font-semibold">Edit Resume</h3>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="edit-prompt">Describe the changes you want to make</Label>
            <Textarea
              id="edit-prompt"
              placeholder="e.g., emphasize machine learning projects, add more quantified achievements..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              rows={3}
              data-testid="textarea-edit-prompt"
            />
          </div>
          
          <div className="space-y-2">
            <Label>Quick suggestions:</Label>
            <div className="flex flex-wrap gap-2">
              {examplePrompts.map((example, index) => (
                <Button
                  key={index}
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => handleExampleClick(example)}
                  data-testid={`button-example-${index}`}
                >
                  {example}
                </Button>
              ))}
            </div>
          </div>
          
          <Button 
            type="submit" 
            disabled={!prompt.trim() || isLoading}
            className="w-full"
            data-testid="button-submit-edit"
          >
            {isLoading ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                Processing Changes...
              </>
            ) : (
              <>
                <Send className="w-4 h-4 mr-2" />
                Apply Changes
              </>
            )}
          </Button>
        </form>
        
        <p className="text-xs text-muted-foreground">
          Changes will be applied to: {email}
        </p>
      </div>
    </Card>
  );
}