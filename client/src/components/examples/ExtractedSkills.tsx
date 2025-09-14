import ExtractedSkills from '../ExtractedSkills';

export default function ExtractedSkillsExample() {
  const mockSkills = [
    'JavaScript', 'React', 'Node.js', 'TypeScript', 'Python', 
    'Machine Learning', 'Data Analysis', 'SQL', 'Git', 'Agile'
  ];
  
  return (
    <ExtractedSkills skills={mockSkills} />
  );
}