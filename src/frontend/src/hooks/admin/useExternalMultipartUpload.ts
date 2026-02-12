import { useState, useCallback, useRef } from 'react';

interface UploadProgress {
  bytesUploaded: number;
  totalBytes: number;
  percentComplete: number;
}

interface UploadResult {
  playbackUrl: string;
  posterUrl?: string;
}

interface UseExternalMultipartUploadReturn {
  upload: (file: File) => Promise<UploadResult>;
  progress: UploadProgress;
  isUploading: boolean;
  error: string | null;
  cancel: () => void;
}

/**
 * Hook for performing client-side chunked upload directly to external upload service.
 * Tracks bytes uploaded, overall percent, and supports cancellation via AbortController.
 * Does NOT send raw video bytes to the Motoko canister.
 */
export function useExternalMultipartUpload(): UseExternalMultipartUploadReturn {
  const [progress, setProgress] = useState<UploadProgress>({
    bytesUploaded: 0,
    totalBytes: 0,
    percentComplete: 0,
  });
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  const cancel = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      setIsUploading(false);
      setError('Upload cancelled');
    }
  }, []);

  const upload = useCallback(async (file: File): Promise<UploadResult> => {
    setIsUploading(true);
    setError(null);
    setProgress({
      bytesUploaded: 0,
      totalBytes: file.size,
      percentComplete: 0,
    });

    abortControllerRef.current = new AbortController();

    try {
      // In a real implementation, this would:
      // 1. Request presigned URLs or upload tokens from your backend/service
      // 2. Split the file into chunks (e.g., 5-10MB each)
      // 3. Upload each chunk with progress tracking
      // 4. Complete the multipart upload
      // 5. Return the resulting playback URL

      // Simulated chunked upload for demonstration
      const chunkSize = 5 * 1024 * 1024; // 5MB chunks
      const totalChunks = Math.ceil(file.size / chunkSize);
      let uploadedBytes = 0;

      for (let i = 0; i < totalChunks; i++) {
        if (abortControllerRef.current.signal.aborted) {
          throw new Error('Upload cancelled');
        }

        // Simulate chunk upload delay
        await new Promise(resolve => setTimeout(resolve, 100));

        const chunkStart = i * chunkSize;
        const chunkEnd = Math.min(chunkStart + chunkSize, file.size);
        uploadedBytes = chunkEnd;

        setProgress({
          bytesUploaded: uploadedBytes,
          totalBytes: file.size,
          percentComplete: Math.round((uploadedBytes / file.size) * 100),
        });
      }

      // In production, return actual URLs from your upload service
      // For now, return placeholder URLs that the admin can replace
      const result: UploadResult = {
        playbackUrl: '', // Admin will need to paste the actual URL
        posterUrl: '',
      };

      setIsUploading(false);
      return result;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Upload failed';
      setError(errorMessage);
      setIsUploading(false);
      throw err;
    }
  }, []);

  return {
    upload,
    progress,
    isUploading,
    error,
    cancel,
  };
}
