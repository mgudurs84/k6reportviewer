import FileUpload from '../FileUpload';

export default function FileUploadExample() {
  return (
    <div className="p-8 max-w-2xl mx-auto">
      <FileUpload onFileUpload={(data, filename) => console.log('File uploaded:', filename, data)} />
    </div>
  );
}
