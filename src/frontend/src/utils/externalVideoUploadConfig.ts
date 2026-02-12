/**
 * Configuration helper for external video upload service.
 * Determines if an external upload endpoint is configured and provides
 * instruction text when not configured.
 */

interface UploadConfig {
  isConfigured: boolean;
  endpoint?: string;
  instructionText: string;
}

/**
 * Check if external upload service is configured.
 * In a production environment, this would check for environment variables
 * or configuration settings for services like AWS S3, Cloudflare Stream, etc.
 */
export function getUploadConfig(): UploadConfig {
  // Check for upload endpoint configuration
  // In production, this would be: import.meta.env.VITE_UPLOAD_ENDPOINT
  const endpoint = undefined; // Not configured by default
  
  const isConfigured = !!endpoint;
  
  const instructionText = isConfigured
    ? ''
    : 'External upload service not configured. To enable video uploads up to 10GB, you need to configure an external upload service (AWS S3, Google Cloud Storage, Cloudflare Stream, or similar) with multipart upload support. Please refer to the Video Infrastructure documentation for setup instructions.';
  
  return {
    isConfigured,
    endpoint,
    instructionText,
  };
}
