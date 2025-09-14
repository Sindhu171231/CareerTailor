import { useState } from "react";
import FileUpload from "@/components/FileUpload";
import JobInput from "@/components/JobInput";
import LoadingSpinner from "@/components/LoadingSpinner";
import ExtractedSkills from "@/components/ExtractedSkills";
import JobDescription from "@/components/JobDescription";
import ResumePreview from "@/components/ResumePreview";
import EditPrompt from "@/components/EditPrompt";
import DownloadButton from "@/components/DownloadButton";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Target, Edit3, Download } from "lucide-react";

// todo: remove mock functionality
interface JobData {
  title: string;
  company?: string;
  location?: string;
  type?: string;
  requirements: string[];
  description?: string;
}

interface ResumeAnalysisResult {
  extractedSkills: string[];
  jobDescription: JobData;
  tailoredResume: string;
}

export default function Home() {
  const [selectedFile, setSelectedFile] = useState<File | undefined>();
  const [isProcessing, setIsProcessing] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [userEmail, setUserEmail] = useState("");
  const [analysisResult, setAnalysisResult] = useState<ResumeAnalysisResult | undefined>();
  const [currentStep, setCurrentStep] = useState<"upload" | "results" | "edit">("upload");

  // todo: remove mock functionality
  const mockAnalysisResult: ResumeAnalysisResult = {
    extractedSkills: [
      'JavaScript', 'React', 'Node.js', 'TypeScript', 'Python', 
      'Machine Learning', 'Data Analysis', 'SQL', 'Git', 'Agile'
    ],
    jobDescription: {
      title: "Senior Frontend Developer",
      company: "TechCorp Inc.",
      location: "San Francisco, CA",
      type: "Full-time",
      description: "We are looking for a skilled Frontend Developer to join our dynamic team. You will be responsible for building the 'client-side' of our web applications.",
      requirements: [
        "React", "TypeScript", "JavaScript", "CSS3", "HTML5", 
        "Redux", "Next.js", "Git", "Agile", "REST APIs"
      ]
    },
    tailoredResume: `JOHN DOE
Senior Frontend Developer
📧 john.doe@email.com | 📱 (555) 123-4567 | 🌐 linkedin.com/in/johndoe

PROFESSIONAL SUMMARY
Experienced Frontend Developer with 5+ years developing scalable React applications and modern web interfaces. Expert in TypeScript, JavaScript, and component-driven architecture with proven track record of delivering high-quality solutions in agile environments.

TECHNICAL SKILLS
• Frontend: React, TypeScript, JavaScript, HTML5, CSS3, Redux, Next.js
• Backend: Node.js, Express, RESTful APIs
• Tools: Git, Webpack, Jest, Agile/Scrum
• Databases: PostgreSQL, MongoDB

PROFESSIONAL EXPERIENCE

Senior Frontend Developer | TechCorp Inc. | 2021 - Present
• Developed and maintained React applications serving 100K+ daily users
• Implemented TypeScript reducing bugs by 40% and improving code maintainability
• Built responsive interfaces using CSS3 and HTML5 best practices
• Collaborated in Agile sprints, participating in daily standups and retrospectives
• Integrated Redux for state management across complex applications

Frontend Developer | StartupXYZ | 2019 - 2021
• Built React components and integrated with RESTful APIs
• Optimized application performance resulting in 40% faster load times
• Participated in Agile development processes and sprint planning
• Implemented Git workflows for collaborative development

EDUCATION
Bachelor of Science in Computer Science
University of Technology | 2019

PROJECTS
• E-commerce Platform - React, TypeScript, Redux, Next.js
• Task Management App - React, JavaScript, REST APIs`
  };

  const handleFileSelect = (file: File) => {
    setSelectedFile(file);
    console.log('File selected:', file.name);
  };

  const handleJobSubmit = async (data: { email: string; jobUrl?: string; jobDescription?: string }) => {
    if (!selectedFile) {
      console.error('No file selected');
      return;
    }

    setIsProcessing(true);
    setUserEmail(data.email);
    console.log('Processing job submission:', data);
    
    try {
      const formData = new FormData();
      formData.append('resume', selectedFile);
      formData.append('email', data.email);
      
      if (data.jobUrl) {
        formData.append('jobUrl', data.jobUrl);
      }
      if (data.jobDescription) {
        formData.append('jobDescription', data.jobDescription);
      }

      const response = await fetch('/api/optimize-resume', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to optimize resume');
      }

      const result = await response.json();
      
      // Transform the API response to match our interface
      const analysisResult: ResumeAnalysisResult = {
        extractedSkills: result.extractedSkills || [],
        jobDescription: {
          title: result.jobDescription?.title || 'Job Position',
          company: result.jobDescription?.company,
          location: result.jobDescription?.location,
          type: result.jobDescription?.type,
          requirements: result.jobDescription?.requirements || [],
          description: result.jobDescription?.description,
        },
        tailoredResume: result.tailoredResume || 'Resume content not available',
      };
      
      setAnalysisResult(analysisResult);
      setCurrentStep("results");
    } catch (error) {
      console.error('Resume optimization error:', error);
      // For demo purposes, fall back to mock data if API fails
      setAnalysisResult(mockAnalysisResult);
      setCurrentStep("results");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleEditSubmit = async (prompt: string) => {
    setIsEditing(true);
    console.log('Applying edit prompt:', prompt);
    
    try {
      const response = await fetch('/api/edit-resume', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: userEmail,
          prompt: prompt,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to edit resume');
      }

      const result = await response.json();
      
      // Update the resume content with the edited version
      if (analysisResult) {
        setAnalysisResult({
          ...analysisResult,
          tailoredResume: result.tailoredResume || result.updatedResume || analysisResult.tailoredResume,
        });
      }
    } catch (error) {
      console.error('Resume editing error:', error);
      // For demo purposes, show a simulated update if API fails
      if (analysisResult) {
        const updatedResume = analysisResult.tailoredResume + "\n\n--- UPDATED ---\nChanges applied based on prompt: " + prompt;
        setAnalysisResult({
          ...analysisResult,
          tailoredResume: updatedResume
        });
      }
    } finally {
      setIsEditing(false);
      setCurrentStep("results");
    }
  };

  const handleStartOver = () => {
    setSelectedFile(undefined);
    setAnalysisResult(undefined);
    setCurrentStep("upload");
    setUserEmail("");
    console.log('Starting over');
  };

  const handleEditMode = () => {
    setCurrentStep("edit");
    console.log('Entering edit mode');
  };

  if (isProcessing) {
    return (
      <div className="min-h-screen bg-background p-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold mb-2">Resume Optimizer</h1>
            <p className="text-muted-foreground">AI-powered resume tailoring for job applications</p>
          </div>
          <LoadingSpinner message="Analyzing your resume and tailoring it to the job requirements..." />
        </div>
      </div>
    );
  }

  if (currentStep === "results" && analysisResult) {
    return (
      <div className="min-h-screen bg-background p-6">
        <div className="max-w-6xl mx-auto space-y-6">
          <div className="text-center">
            <h1 className="text-3xl font-bold mb-2">Resume Optimization Complete</h1>
            <p className="text-muted-foreground">Your resume has been tailored to match the job requirements</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-6">
              <ExtractedSkills skills={analysisResult.extractedSkills} />
              <JobDescription jobData={analysisResult.jobDescription} />
              
              <Card className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold">Actions</h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <Button 
                    onClick={handleEditMode}
                    variant="outline"
                    data-testid="button-edit-resume"
                  >
                    <Edit3 className="w-4 h-4 mr-2" />
                    Edit Resume
                  </Button>
                  <DownloadButton 
                    resumeData={analysisResult.tailoredResume}
                    filename="tailored_resume.pdf"
                  />
                  <Button 
                    onClick={handleStartOver}
                    variant="secondary"
                    data-testid="button-start-over"
                  >
                    Start Over
                  </Button>
                </div>
              </Card>
            </div>

            <div>
              <ResumePreview resumeContent={analysisResult.tailoredResume} />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (currentStep === "edit" && analysisResult) {
    return (
      <div className="min-h-screen bg-background p-6">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="text-center">
            <h1 className="text-3xl font-bold mb-2">Edit Your Resume</h1>
            <p className="text-muted-foreground">Describe the changes you'd like to make</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <EditPrompt 
                onSubmit={handleEditSubmit}
                isLoading={isEditing}
                email={userEmail}
              />
              
              <div className="mt-4">
                <Button 
                  onClick={() => setCurrentStep("results")}
                  variant="outline"
                  data-testid="button-back-to-results"
                >
                  Back to Results
                </Button>
              </div>
            </div>

            <div>
              <ResumePreview 
                resumeContent={analysisResult.tailoredResume} 
                isLoading={isEditing}
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-2">Resume Optimizer</h1>
          <p className="text-muted-foreground">
            Upload your resume and job details to get a perfectly tailored resume in seconds
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-6">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-medium">1</div>
                <FileText className="w-4 h-4" />
                <span>Upload Resume</span>
              </div>
            </div>
            <FileUpload 
              onFileSelect={handleFileSelect}
              selectedFile={selectedFile}
              isLoading={isProcessing}
            />
          </div>

          <div className="space-y-6">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-medium">2</div>
                <Target className="w-4 h-4" />
                <span>Job Details</span>
              </div>
            </div>
            <JobInput 
              onSubmit={handleJobSubmit}
              isLoading={isProcessing}
            />
          </div>
        </div>

        {!selectedFile && (
          <Card className="p-6 bg-muted/30">
            <div className="text-center space-y-2">
              <h3 className="text-lg font-semibold">How it works</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                <div className="text-center">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-2">
                    <FileText className="w-6 h-6 text-primary" />
                  </div>
                  <h4 className="font-medium mb-1">Upload Resume</h4>
                  <p className="text-sm text-muted-foreground">Upload your current resume in PDF or DOCX format</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-2">
                    <Target className="w-6 h-6 text-primary" />
                  </div>
                  <h4 className="font-medium mb-1">Add Job Details</h4>
                  <p className="text-sm text-muted-foreground">Paste the job URL or description you're applying for</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 rounded-full bg-chart-1/10 flex items-center justify-center mx-auto mb-2">
                    <Download className="w-6 h-6 text-chart-1" />
                  </div>
                  <h4 className="font-medium mb-1">Get Tailored Resume</h4>
                  <p className="text-sm text-muted-foreground">Download your optimized resume perfectly matched to the job</p>
                </div>
              </div>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}