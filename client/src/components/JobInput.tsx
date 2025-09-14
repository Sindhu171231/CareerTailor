import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Briefcase, Link2 } from "lucide-react";

interface JobInputProps {
  onSubmit: (data: { email: string; jobUrl?: string; jobDescription?: string }) => void;
  isLoading?: boolean;
}

export default function JobInput({ onSubmit, isLoading }: JobInputProps) {
  const [email, setEmail] = useState("");
  const [jobUrl, setJobUrl] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [inputType, setInputType] = useState<"url" | "description">("url");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    
    const data = {
      email: email.trim(),
      ...(inputType === "url" 
        ? { jobUrl: jobUrl.trim() } 
        : { jobDescription: jobDescription.trim() }
      )
    };
    
    onSubmit(data);
    console.log('Job input submitted:', data);
  };

  const isValid = email.trim() && (
    (inputType === "url" && jobUrl.trim()) || 
    (inputType === "description" && jobDescription.trim())
  );

  return (
    <Card className="p-6">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="flex items-center gap-2">
          <Briefcase className="w-5 h-5 text-primary" />
          <h3 className="text-lg font-semibold">Job Details</h3>
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">Email Address</Label>
          <Input
            id="email"
            type="email"
            placeholder="your.email@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            data-testid="input-email"
          />
        </div>

        <Tabs value={inputType} onValueChange={(value) => setInputType(value as "url" | "description")}>
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="url" data-testid="tab-job-url">
              <Link2 className="w-4 h-4 mr-2" />
              Job URL
            </TabsTrigger>
            <TabsTrigger value="description" data-testid="tab-job-description">
              <Briefcase className="w-4 h-4 mr-2" />
              Job Description
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="url" className="space-y-2">
            <Label htmlFor="job-url">Job Posting URL</Label>
            <Input
              id="job-url"
              type="url"
              placeholder="https://company.com/careers/job-posting"
              value={jobUrl}
              onChange={(e) => setJobUrl(e.target.value)}
              data-testid="input-job-url"
            />
            <p className="text-sm text-muted-foreground">
              Paste the URL from the job posting page
            </p>
          </TabsContent>
          
          <TabsContent value="description" className="space-y-2">
            <Label htmlFor="job-description">Job Description</Label>
            <Textarea
              id="job-description"
              placeholder="Paste the full job description here..."
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              rows={6}
              data-testid="textarea-job-description"
            />
            <p className="text-sm text-muted-foreground">
              Copy and paste the complete job description
            </p>
          </TabsContent>
        </Tabs>

        <Button 
          type="submit" 
          disabled={!isValid || isLoading}
          className="w-full"
          data-testid="button-optimize-resume"
        >
          {isLoading ? "Processing..." : "Optimize Resume"}
        </Button>
      </form>
    </Card>
  );
}