import { useCallback, useState } from "react";
import { Upload, FileImage, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface ReportUploadProps {
  onImageSelect: (base64: string, file: File) => void;
  isLoading?: boolean;
}

export function ReportUpload({ onImageSelect, isLoading }: ReportUploadProps) {
  const [isDragOver, setIsDragOver] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);

  const processFile = useCallback(
    (file: File) => {
      if (!file.type.startsWith("image/")) {
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        setPreview(result);
        setFileName(file.name);

        // Extract base64 without the data URL prefix
        const base64 = result.split(",")[1];
        onImageSelect(base64, file);
      };
      reader.readAsDataURL(file);
    },
    [onImageSelect]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragOver(false);

      const file = e.dataTransfer.files[0];
      if (file) {
        processFile(file);
      }
    },
    [processFile]
  );

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  }, []);

  const handleFileSelect = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
        processFile(file);
      }
    },
    [processFile]
  );

  const clearPreview = useCallback(() => {
    setPreview(null);
    setFileName(null);
  }, []);

  if (preview) {
    return (
      <div className="relative w-full max-w-md mx-auto">
        <div className="relative rounded-2xl overflow-hidden border-2 border-primary/20 shadow-lg bg-card">
          <img
            src={preview}
            alt="Report preview"
            className="w-full h-auto max-h-80 object-contain bg-muted/30"
          />
          {!isLoading && (
            <button
              onClick={clearPreview}
              className="absolute top-3 right-3 p-2 rounded-full bg-foreground/80 text-background hover:bg-foreground transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-foreground/80 to-transparent p-4">
            <div className="flex items-center gap-2 text-background">
              <FileImage className="w-4 h-4" />
              <span className="text-sm font-medium truncate">{fileName}</span>
            </div>
          </div>
        </div>
        {isLoading && (
          <div className="absolute inset-0 bg-background/60 backdrop-blur-sm rounded-2xl flex items-center justify-center">
            <div className="flex flex-col items-center gap-3">
              <div className="w-10 h-10 border-3 border-primary border-t-transparent rounded-full animate-spin" />
              <p className="text-sm font-medium text-foreground">
                Analyzing report...
              </p>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="w-full max-w-md mx-auto">
      <label
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        className={cn(
          "relative flex flex-col items-center justify-center w-full h-64 rounded-2xl border-2 border-dashed cursor-pointer transition-all duration-300",
          isDragOver
            ? "border-primary bg-primary/5 scale-[1.02]"
            : "border-border hover:border-primary/50 hover:bg-secondary/50"
        )}
      >
        <div className="flex flex-col items-center gap-4 p-6 text-center">
          <div
            className={cn(
              "p-4 rounded-full transition-all duration-300",
              isDragOver ? "bg-primary/20" : "bg-secondary"
            )}
          >
            <Upload
              className={cn(
                "w-8 h-8 transition-colors",
                isDragOver ? "text-primary" : "text-muted-foreground"
              )}
            />
          </div>
          <div>
            <p className="text-lg font-semibold text-foreground mb-1">
              Upload Medical Report
            </p>
            <p className="text-sm text-muted-foreground">
              Drag & drop or click to select
            </p>
            <p className="text-xs text-muted-foreground mt-2">
              PNG, JPG up to 10MB
            </p>
          </div>
        </div>
        <input
          type="file"
          accept="image/png,image/jpeg,image/jpg"
          onChange={handleFileSelect}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
      </label>
    </div>
  );
}
