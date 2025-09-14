import JobDescription from '../JobDescription';

export default function JobDescriptionExample() {
  const mockJobData = {
    title: "Senior Frontend Developer",
    company: "TechCorp Inc.",
    location: "San Francisco, CA",
    type: "Full-time",
    description: "We are looking for a skilled Frontend Developer to join our dynamic team. You will be responsible for building the 'client-side' of our web applications.",
    requirements: [
      "React", "TypeScript", "JavaScript", "CSS3", "HTML5", 
      "Redux", "Next.js", "Git", "Agile", "REST APIs"
    ]
  };
  
  return (
    <JobDescription jobData={mockJobData} />
  );
}