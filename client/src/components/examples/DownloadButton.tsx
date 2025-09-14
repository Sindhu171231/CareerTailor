import DownloadButton from '../DownloadButton';

export default function DownloadButtonExample() {
  const mockResumeData = "Sample resume PDF content...";
  
  return (
    <div className="space-y-4">
      <DownloadButton 
        resumeData={mockResumeData}
        filename="my_optimized_resume.pdf"
      />
      <DownloadButton 
        disabled={true}
        filename="no_resume_available.pdf"
      />
    </div>
  );
}