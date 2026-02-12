import { useEffect, useState, useRef } from 'react';
import { useParams, useNavigate } from '@tanstack/react-router';
import AppShell from '../components/layout/AppShell';
import VideoPlayer from '../components/player/VideoPlayer';
import ResumePromptDialog from '../components/player/ResumePromptDialog';
import { useGetVideo } from '../hooks/catalog/useVideos';
import { useGetPlaybackProgress, useUpdatePlaybackProgress } from '../hooks/progress/usePlaybackProgress';
import { useAuth } from '../hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Clock, ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';

export default function VideoDetailPage() {
  const { videoId } = useParams({ from: '/video/$videoId' });
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  
  const { data: video, isLoading } = useGetVideo(videoId);
  const { data: progress } = useGetPlaybackProgress(videoId);
  const updateProgress = useUpdatePlaybackProgress();

  const [showResumePrompt, setShowResumePrompt] = useState(false);
  const [startPosition, setStartPosition] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const lastSavedPosition = useRef(0);

  useEffect(() => {
    if (video) {
      document.title = `${video.title} - Fluxa`;
    }
  }, [video]);

  useEffect(() => {
    if (progress && !hasStarted && isAuthenticated) {
      const lastPos = Number(progress.lastPosition);
      if (lastPos > 10) {
        setShowResumePrompt(true);
      }
    }
  }, [progress, hasStarted, isAuthenticated]);

  const handleResume = () => {
    setStartPosition(Number(progress?.lastPosition || 0));
    setShowResumePrompt(false);
    setHasStarted(true);
  };

  const handleRestart = () => {
    setStartPosition(0);
    setShowResumePrompt(false);
    setHasStarted(true);
  };

  const handleTimeUpdate = (currentTime: number) => {
    if (!isAuthenticated) return;
    
    const timeDiff = Math.abs(currentTime - lastSavedPosition.current);
    if (timeDiff >= 10) {
      lastSavedPosition.current = currentTime;
      updateProgress.mutate(
        { videoId, position: Math.floor(currentTime) },
        {
          onError: (error) => {
            console.error('Failed to update progress:', error);
          },
        }
      );
    }
  };

  const handleEnded = () => {
    if (isAuthenticated) {
      updateProgress.mutate({ videoId, position: 0 });
      toast.success('Video completed!');
    }
  };

  if (isLoading) {
    return (
      <AppShell>
        <div className="space-y-6">
          <Skeleton className="w-full aspect-video rounded-lg" />
          <Skeleton className="h-10 w-3/4" />
          <Skeleton className="h-24 w-full" />
        </div>
      </AppShell>
    );
  }

  if (!video) {
    return (
      <AppShell>
        <div className="text-center py-12">
          <p className="text-muted-foreground mb-4">Video not found</p>
          <Button onClick={() => navigate({ to: '/' })}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Browse
          </Button>
        </div>
      </AppShell>
    );
  }

  const durationMinutes = Math.floor(Number(video.duration) / 60);

  return (
    <AppShell maxWidth="xl">
      <div className="space-y-6">
        <Button
          variant="ghost"
          onClick={() => navigate({ to: '/' })}
          className="mb-4"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>

        <VideoPlayer
          playbackUrl={video.playbackUrl}
          startPosition={startPosition}
          onTimeUpdate={handleTimeUpdate}
          onEnded={handleEnded}
        />

        <div className="space-y-4">
          <h1 className="text-3xl font-bold">{video.title}</h1>

          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              <span>{durationMinutes} minutes</span>
            </div>
          </div>

          {video.categories.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {video.categories.map((category) => (
                <Badge key={category} variant="secondary">
                  {category}
                </Badge>
              ))}
            </div>
          )}

          {video.description && (
            <div className="prose prose-sm dark:prose-invert max-w-none">
              <p className="text-muted-foreground">{video.description}</p>
            </div>
          )}

          {video.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {video.tags.map((tag) => (
                <Badge key={tag} variant="outline" className="text-xs">
                  {tag}
                </Badge>
              ))}
            </div>
          )}
        </div>
      </div>

      {progress && (
        <ResumePromptDialog
          open={showResumePrompt}
          lastPosition={Number(progress.lastPosition)}
          onResume={handleResume}
          onRestart={handleRestart}
        />
      )}
    </AppShell>
  );
}
