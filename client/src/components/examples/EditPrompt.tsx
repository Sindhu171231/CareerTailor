import EditPrompt from '../EditPrompt';

export default function EditPromptExample() {
  return (
    <EditPrompt 
      onSubmit={(prompt) => console.log('Edit prompt:', prompt)}
      email="john.doe@example.com"
    />
  );
}