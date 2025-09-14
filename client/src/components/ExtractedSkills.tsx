import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Brain } from "lucide-react";

interface ExtractedSkillsProps {
  skills: string[];
}

export default function ExtractedSkills({ skills }: ExtractedSkillsProps) {
  return (
    <Card className="p-6">
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Brain className="w-5 h-5 text-primary" />
          <h3 className="text-lg font-semibold">Extracted Skills</h3>
        </div>
        
        {skills.length > 0 ? (
          <div className="flex flex-wrap gap-2" data-testid="skills-container">
            {skills.map((skill, index) => (
              <Badge 
                key={index} 
                variant="secondary"
                data-testid={`skill-${index}`}
              >
                {skill}
              </Badge>
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground">No skills extracted yet</p>
        )}
        
        <p className="text-sm text-muted-foreground">
          {skills.length} skill{skills.length !== 1 ? 's' : ''} identified from your resume
        </p>
      </div>
    </Card>
  );
}