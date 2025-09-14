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
    
    // Simulate download process
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // In a real implementation, this would handle the actual PDF download
    // For demo purposes, we'll simulate the process
    try {
      // Create a blob URL for download simulation
      const blob = new Blob([resumeData], { type: 'application/pdf' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.style.display = 'none';
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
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