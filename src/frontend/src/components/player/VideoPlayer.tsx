import { useEffect, useRef, useState } from 'react';
import { AlertCircle, Info } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

interface VideoPlayerProps {
  playbackUrl: string;
  startPosition?: number;
  onTimeUpdate?: (currentTime: number) => void;
  onEnded?: () => void;
}

export default function VideoPlayer({ 
  playbackUrl, 
  startPosition = 0, 
  onTimeUpdate,
  onEnded 
}: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [isReady, setIsReady] = useState(false);
  const [showBrowserWarning, setShowBrowserWarning] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !playbackUrl) return;

    setError(null);
    setIsReady(false);
    setShowBrowserWarning(false);

    // Check if HLS is supported natively (Safari, iOS)
    const canPlayHLS = video.canPlayType('application/vnd.apple.mpegurl') || 
                       video.canPlayType('application/x-mpegURL');
    
    if (canPlayHLS) {
      video.src = playbackUrl;
      
      const handleLoadedMetadata = () => {
        setIsReady(true);
        if (startPosition > 0) {
          video.currentTime = startPosition;
        }
      };

      const handleError = () => {
        setError('Failed to load video. Please check the stream URL.');
      };

      video.addEventListener('loadedmetadata', handleLoadedMetadata);
      video.addEventListener('error', handleError);

      return () => {
        video.removeEventListener('loadedmetadata', handleLoadedMetadata);
        video.removeEventListener('error', handleError);
      };
    } else {
      // Browser doesn't support native HLS
      setShowBrowserWarning(true);
      setIsReady(true);
    }
  }, [playbackUrl, startPosition]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleTimeUpdate = () => {
      if (onTimeUpdate) {
        onTimeUpdate(video.currentTime);
      }
    };

    const handleEnded = () => {
      if (onEnded) {
        onEnded();
      }
    };

    video.addEventListener('timeupdate', handleTimeUpdate);
    video.addEventListener('ended', handleEnded);

    return () => {
      video.removeEventListener('timeupdate', handleTimeUpdate);
      video.removeEventListener('ended', handleEnded);
    };
  }, [onTimeUpdate, onEnded]);

  if (!playbackUrl) {
    return (
      <Alert variant="destructive">
        <AlertCircle className="h-4 w-4" />
        <AlertDescription>
          No playback URL available for this video.
        </AlertDescription>
      </Alert>
    );
  }

  if (error) {
    return (
      <Alert variant="destructive">
        <AlertCircle className="h-4 w-4" />
        <AlertDescription>{error}</AlertDescription>
      </Alert>
    );
  }

  if (showBrowserWarning) {
    return (
      <div className="space-y-4">
        <Alert>
          <Info className="h-4 w-4" />
          <AlertTitle>Browser Compatibility Notice</AlertTitle>
          <AlertDescription>
            Your browser doesn't support native HLS playback. For the best experience, please use Safari, iOS devices, or convert your videos to MP4 format.
            Alternatively, you can use a CDN service that provides automatic format conversion (like Cloudflare Stream or Mux).
          </AlertDescription>
        </Alert>
        <div className="relative w-full bg-muted rounded-lg overflow-hidden aspect-video flex items-center justify-center">
          <div className="text-center p-8">
            <AlertCircle className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">
              HLS playback not supported in this browser
            </p>
            <p className="text-sm text-muted-foreground mt-2">
              Stream URL: <span className="font-mono text-xs break-all">{playbackUrl}</span>
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full bg-black rounded-lg overflow-hidden">
      <video
        ref={videoRef}
        controls
        className="w-full aspect-video"
        playsInline
      >
        Your browser does not support the video tag.
      </video>
      {!isReady && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/80">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-white">Loading video...</p>
          </div>
        </div>
      )}
    </div>
  );
}
