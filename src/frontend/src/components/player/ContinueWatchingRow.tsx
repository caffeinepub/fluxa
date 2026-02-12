import { useGetAllPlaybackProgress } from '../../hooks/progress/usePlaybackProgress';
import { useGetAllVideos } from '../../hooks/catalog/useVideos';
import VideoCard from '../catalog/VideoCard';
import { Skeleton } from '@/components/ui/skeleton';

export default function ContinueWatchingRow() {
  const { data: progressList, isLoading: progressLoading } = useGetAllPlaybackProgress();
  const { data: videos, isLoading: videosLoading } = useGetAllVideos();

  if (progressLoading || videosLoading) {
    return (
      <div className="space-y-4">
        <h2 className="text-2xl font-bold">Continue Watching</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {[...Array(5)].map((_, i) => (
            <Skeleton key={i} className="aspect-video rounded-lg" />
          ))}
        </div>
      </div>
    );
  }

  if (!progressList || progressList.length === 0) {
    return null;
  }

  const videosWithProgress = progressList
    .map((progress) => {
      const video = videos?.find((v) => v.id === progress.videoId);
      if (!video) return null;
      
      const progressPercent = (Number(progress.lastPosition) / Number(video.duration)) * 100;
      
      return {
        video,
        progress: progressPercent,
        lastPosition: Number(progress.lastPosition),
      };
    })
    .filter((item): item is NonNullable<typeof item> => item !== null)
    .sort((a, b) => b.lastPosition - a.lastPosition);

  if (videosWithProgress.length === 0) {
    return null;
  }

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Continue Watching</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {videosWithProgress.map(({ video, progress }) => (
          <VideoCard key={video.id} video={video} progress={progress} />
        ))}
      </div>
    </div>
  );
}
