import FileUpload from '../FileUpload';

export default function FileUploadExample() {
  return (
    <div className="p-8 max-w-2xl mx-auto">
      <FileUpload onFileUpload={(data) => console.log('File uploaded:', data)} />
    </div>
  );
}
