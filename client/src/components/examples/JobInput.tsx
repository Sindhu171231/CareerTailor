import JobInput from '../JobInput';

export default function JobInputExample() {
  return (
    <JobInput 
      onSubmit={(data) => console.log('Job data submitted:', data)}
    />
  );
}