import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Progress } from '@/components/ui/progress';
import { Upload, AlertCircle, CheckCircle2, X } from 'lucide-react';
import { getUploadConfig } from '../../utils/externalVideoUploadConfig';
import { useExternalMultipartUpload } from '../../hooks/admin/useExternalMultipartUpload';

interface AdminVideoUploadDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onContinueToMetadata: (playbackUrl: string, posterUrl?: string) => void;
}

const MAX_FILE_SIZE = 10 * 1024 * 1024 * 1024; // 10GB in bytes

export default function AdminVideoUploadDialog({
  open,
  onOpenChange,
  onContinueToMetadata,
}: AdminVideoUploadDialogProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [validationError, setValidationError] = useState<string>('');
  const [uploadComplete, setUploadComplete] = useState(false);
  const [resultUrls, setResultUrls] = useState({ playbackUrl: '', posterUrl: '' });

  const uploadConfig = getUploadConfig();
  const { upload, progress, isUploading, error: uploadError, cancel } = useExternalMultipartUpload();

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setValidationError('');
    setUploadComplete(false);

    if (!file) {
      setSelectedFile(null);
      return;
    }

    // Validate file size
    if (file.size > MAX_FILE_SIZE) {
      setValidationError(
        `File size exceeds the 10GB limit. Selected file is ${formatFileSize(file.size)}.`
      );
      setSelectedFile(null);
      return;
    }

    setSelectedFile(file);
  };

  const handleStartUpload = async () => {
    if (!selectedFile) return;

    try {
      const result = await upload(selectedFile);
      setResultUrls({
        playbackUrl: result.playbackUrl,
        posterUrl: result.posterUrl || '',
      });
      setUploadComplete(true);
    } catch (err) {
      // Error is handled by the hook
      console.error('Upload failed:', err);
    }
  };

  const handleContinue = () => {
    onContinueToMetadata(resultUrls.playbackUrl, resultUrls.posterUrl || undefined);
    handleClose();
  };

  const handleClose = () => {
    setSelectedFile(null);
    setValidationError('');
    setUploadComplete(false);
    setResultUrls({ playbackUrl: '', posterUrl: '' });
    onOpenChange(false);
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Upload Video</DialogTitle>
          <DialogDescription>
            Upload large video files (up to 10GB) to your external storage service
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Not Configured State */}
          {!uploadConfig.isConfigured && (
            <Alert>
              <AlertCircle className="h-4 w-4" />
              <AlertDescription className="text-sm">
                {uploadConfig.instructionText}
              </AlertDescription>
            </Alert>
          )}

          {/* File Selection */}
          {!uploadComplete && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="video-file">Select Video File</Label>
                <Input
                  id="video-file"
                  type="file"
                  accept="video/*"
                  onChange={handleFileSelect}
                  disabled={isUploading || !uploadConfig.isConfigured}
                />
                {selectedFile && !validationError && (
                  <p className="text-sm text-muted-foreground">
                    Selected: {selectedFile.name} ({formatFileSize(selectedFile.size)})
                  </p>
                )}
              </div>

              {/* Validation Error */}
              {validationError && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{validationError}</AlertDescription>
                </Alert>
              )}

              {/* Upload Error */}
              {uploadError && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{uploadError}</AlertDescription>
                </Alert>
              )}

              {/* Upload Progress */}
              {isUploading && (
                <div className="space-y-3">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span>Uploading...</span>
                      <span className="font-medium">{progress.percentComplete}%</span>
                    </div>
                    <Progress value={progress.percentComplete} />
                    <p className="text-xs text-muted-foreground">
                      {formatFileSize(progress.bytesUploaded)} of {formatFileSize(progress.totalBytes)}
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={cancel}
                    className="w-full"
                  >
                    <X className="mr-2 h-4 w-4" />
                    Cancel Upload
                  </Button>
                </div>
              )}
            </div>
          )}

          {/* Upload Complete */}
          {uploadComplete && (
            <Alert>
              <CheckCircle2 className="h-4 w-4 text-green-600" />
              <AlertDescription>
                Upload complete! Continue to add video metadata and confirm the playback URL.
              </AlertDescription>
            </Alert>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3 justify-end">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              disabled={isUploading}
            >
              {uploadComplete ? 'Close' : 'Cancel'}
            </Button>

            {!uploadComplete && !isUploading && (
              <Button
                onClick={handleStartUpload}
                disabled={!selectedFile || !!validationError || !uploadConfig.isConfigured}
              >
                <Upload className="mr-2 h-4 w-4" />
                Start Upload
              </Button>
            )}

            {uploadComplete && (
              <Button onClick={handleContinue}>
                Continue to Metadata
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
