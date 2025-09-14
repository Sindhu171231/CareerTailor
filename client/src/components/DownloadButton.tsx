import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Download, Check } from "lucide-react";

interface DownloadButtonProps {
  resumeData?: string;
  filename?: string;
  disabled?: boolean;
}

export default function DownloadButton({ 
  resumeData, 
  filename = "tailored_resume.pdf",
  disabled = false 
}: DownloadButtonProps) {
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  const handleDownload = async () => {
    if (!resumeData || disabled) return;
    
    setIsDownloading(true);
    console.log('Download started for:', filename);
    
    try {
      // If resumeData is a base64 PDF or binary data, handle accordingly
      let blob: Blob;
      
      if (resumeData.startsWith('data:application/pdf;base64,')) {
        // Handle base64 PDF data
        const base64Data = resumeData.split(',')[1];
        const binaryData = atob(base64Data);
        const bytes = new Uint8Array(binaryData.length);
        for (let i = 0; i < binaryData.length; i++) {
          bytes[i] = binaryData.charCodeAt(i);
        }
        blob = new Blob([bytes], { type: 'application/pdf' });
      } else if (resumeData.startsWith('%PDF')) {
        // Handle raw PDF data
        blob = new Blob([resumeData], { type: 'application/pdf' });
      } else {
        // Handle text content - convert to PDF-like format
        // In a real app, you'd want to use a proper PDF generation library
        blob = new Blob([resumeData], { type: 'text/plain' });
      }
      
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.style.display = 'none';
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
      
      setDownloaded(true);
      console.log('Download completed:', filename);
      
      // Reset downloaded state after 3 seconds
      setTimeout(() => setDownloaded(false), 3000);
    } catch (error) {
      console.error('Download failed:', error);
    } finally {
      setIsDownloading(false);
    }
  };

  if (downloaded) {
    return (
      <Button 
        variant="default" 
        className="bg-chart-1 hover:bg-chart-1/90 text-white"
        disabled
        data-testid="button-download-success"
      >
        <Check className="w-4 h-4 mr-2" />
        Downloaded
      </Button>
    );
  }

  return (
    <Button 
      onClick={handleDownload}
      disabled={disabled || isDownloading || !resumeData}
      className="bg-chart-1 hover:bg-chart-1/90 text-white"
      data-testid="button-download-pdf"
    >
      {isDownloading ? (
        <>
          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
          Downloading...
        </>
      ) : (
        <>
          <Download className="w-4 h-4 mr-2" />
          Download as PDF
        </>
      )}
    </Button>
  );
}