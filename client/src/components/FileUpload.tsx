import { Upload, FileJson } from "lucide-react";
import { useCallback, useState } from "react";
import { Card } from "@/components/ui/card";

interface FileUploadProps {
  onFileUpload: (data: any, filename: string) => void;
}

export default function FileUpload({ onFileUpload }: FileUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFile = useCallback(async (file: File) => {
    if (!file.name.endsWith('.json')) {
      setError('Please upload a valid JSON file');
      return;
    }

    setIsProcessing(true);
    setError(null);

    try {
      const text = await file.text();
      const data = JSON.parse(text);
      onFileUpload(data, file.name);
    } catch (err) {
      setError('Failed to parse JSON file. Please ensure it\'s a valid k6 output.');
      console.error('File parse error:', err);
    } finally {
      setIsProcessing(false);
    }
  }, [onFileUpload]);

  const onDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    
    const file = e.dataTransfer.files[0];
    if (file) {
      handleFile(file);
    }
  }, [handleFile]);

  const onDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const onDragLeave = useCallback(() => {
    setIsDragging(false);
  }, []);

  const onFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFile(file);
    }
  }, [handleFile]);

  return (
    <Card 
      className={`border-2 border-dashed transition-colors ${
        isDragging ? 'border-primary bg-accent' : 'border-border'
      }`}
      onDrop={onDrop}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
    >
      <label 
        htmlFor="file-upload" 
        className="flex flex-col items-center justify-center min-h-[300px] cursor-pointer p-8"
        data-testid="file-upload-zone"
      >
        {isProcessing ? (
          <div className="flex flex-col items-center gap-4">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            <p className="text-sm text-muted-foreground">Processing file...</p>
          </div>
        ) : (
          <>
            <div className="rounded-full bg-primary/10 p-6 mb-4">
              {error ? (
                <FileJson className="h-12 w-12 text-destructive" />
              ) : (
                <Upload className="h-12 w-12 text-primary" />
              )}
            </div>
            <h3 className="text-xl font-medium mb-2">
              {error ? 'Upload Failed' : 'Drop k6 JSON file or click to browse'}
            </h3>
            <p className="text-sm text-muted-foreground mb-1">
              Supported format: .json
            </p>
            {error && (
              <p className="text-sm text-destructive mt-2">{error}</p>
            )}
          </>
        )}
        <input
          id="file-upload"
          type="file"
          accept=".json"
          onChange={onFileSelect}
          className="hidden"
          data-testid="input-file"
        />
      </label>
    </Card>
  );
}
