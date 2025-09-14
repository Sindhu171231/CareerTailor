import ResumePreview from '../ResumePreview';

export default function ResumePreviewExample() {
  const mockResumeContent = `JOHN DOE
Software Engineer
📧 john.doe@email.com | 📱 (555) 123-4567 | 🌐 linkedin.com/in/johndoe

PROFESSIONAL SUMMARY
Experienced software engineer with 5+ years developing scalable web applications using React, Node.js, and cloud technologies. Proven track record of delivering high-quality solutions in fast-paced environments.

TECHNICAL SKILLS
• Frontend: React, TypeScript, JavaScript, HTML5, CSS3, Redux
• Backend: Node.js, Express, Python, RESTful APIs
• Databases: PostgreSQL, MongoDB, Redis
• Cloud: AWS, Docker, Kubernetes
• Tools: Git, Webpack, Jest, Agile/Scrum

PROFESSIONAL EXPERIENCE

Senior Frontend Developer | TechCorp Inc. | 2021 - Present
• Developed and maintained React applications serving 100K+ daily users
• Implemented responsive design principles reducing mobile bounce rate by 30%
• Collaborated with UX/UI designers to create intuitive user interfaces
• Mentored junior developers and conducted code reviews

Frontend Developer | StartupXYZ | 2019 - 2021
• Built React components and integrated with RESTful APIs
• Optimized application performance resulting in 40% faster load times
• Participated in Agile development processes and sprint planning

EDUCATION
Bachelor of Science in Computer Science
University of Technology | 2019

PROJECTS
• Personal Portfolio Website - React, TypeScript, Tailwind CSS
• E-commerce Platform - React, Node.js, PostgreSQL
• Task Management App - React Native, Firebase`;
  
  return (
    <ResumePreview resumeContent={mockResumeContent} />
  );
}