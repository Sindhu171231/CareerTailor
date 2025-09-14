import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Briefcase, MapPin, Clock } from "lucide-react";

interface JobDescriptionData {
  title: string;
  company?: string;
  location?: string;
  type?: string;
  requirements: string[];
  description?: string;
}

interface JobDescriptionProps {
  jobData: JobDescriptionData;
}

export default function JobDescription({ jobData }: JobDescriptionProps) {
  return (
    <Card className="p-6">
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Briefcase className="w-5 h-5 text-primary" />
          <h3 className="text-lg font-semibold">Job Details</h3>
        </div>
        
        <div className="space-y-3">
          <div>
            <h4 className="font-semibold text-lg" data-testid="job-title">{jobData.title}</h4>
            {jobData.company && (
              <p className="text-muted-foreground" data-testid="job-company">{jobData.company}</p>
            )}
          </div>
          
          <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
            {jobData.location && (
              <div className="flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                <span data-testid="job-location">{jobData.location}</span>
              </div>
            )}
            {jobData.type && (
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                <span data-testid="job-type">{jobData.type}</span>
              </div>
            )}
          </div>
          
          {jobData.description && (
            <div>
              <h5 className="font-medium mb-2">Description</h5>
              <p className="text-sm text-muted-foreground" data-testid="job-description">
                {jobData.description}
              </p>
            </div>
          )}
          
          <div>
            <h5 className="font-medium mb-2">Key Requirements</h5>
            <div className="flex flex-wrap gap-2" data-testid="job-requirements">
              {jobData.requirements.map((req, index) => (
                <Badge key={index} variant="outline" data-testid={`requirement-${index}`}>
                  {req}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}