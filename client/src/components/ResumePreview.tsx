import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, ZoomIn, ZoomOut, RotateCcw } from "lucide-react";

interface ResumePreviewProps {
  resumeContent?: string;
  isLoading?: boolean;
}

export default function ResumePreview({ resumeContent, isLoading }: ResumePreviewProps) {
  const [zoom, setZoom] = useState(100);

  const handleZoomIn = () => {
    setZoom(prev => Math.min(prev + 25, 200));
    console.log('Zoom in clicked, new zoom:', zoom + 25);
  };

  const handleZoomOut = () => {
    setZoom(prev => Math.max(prev - 25, 50));
    console.log('Zoom out clicked, new zoom:', zoom - 25);
  };

  const handleResetZoom = () => {
    setZoom(100);
    console.log('Zoom reset to 100%');
  };

  if (isLoading) {
    return (
      <Card className="p-6">
        <div className="flex items-center gap-2 mb-4">
          <FileText className="w-5 h-5 text-primary" />
          <h3 className="text-lg font-semibold">Resume Preview</h3>
        </div>
        <div className="flex items-center justify-center h-96 bg-muted rounded-lg">
          <div className="text-center">
            <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-2"></div>
            <p className="text-muted-foreground">Generating tailored resume...</p>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-6">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-primary" />
            <h3 className="text-lg font-semibold">Resume Preview</h3>
          </div>
          
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 bg-muted rounded-lg p-1">
              <Button
                variant="ghost"
                size="icon"
                onClick={handleZoomOut}
                disabled={zoom <= 50}
                data-testid="button-zoom-out"
              >
                <ZoomOut className="w-4 h-4" />
              </Button>
              <span className="text-sm font-medium px-2 min-w-[60px] text-center" data-testid="zoom-level">
                {zoom}%
              </span>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleZoomIn}
                disabled={zoom >= 200}
                data-testid="button-zoom-in"
              >
                <ZoomIn className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleResetZoom}
                data-testid="button-reset-zoom"
              >
                <RotateCcw className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
        
        <div className="border rounded-lg overflow-hidden">
          <div 
            className="h-96 overflow-auto bg-white p-4"
            style={{ fontSize: `${zoom}%` }}
            data-testid="resume-content"
          >
            {resumeContent ? (
              <div className="whitespace-pre-wrap font-mono text-sm leading-relaxed">
                {resumeContent}
              </div>
            ) : (
              <div className="flex items-center justify-center h-full text-muted-foreground">
                <div className="text-center">
                  <FileText className="w-12 h-12 mx-auto mb-2 opacity-50" />
                  <p>No resume content available</p>
                  <p className="text-sm">Upload a resume and job description to see the tailored version</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
}