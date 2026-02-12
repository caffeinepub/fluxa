import { useEffect } from 'react';
import AppShell from '../components/layout/AppShell';
import VideoCard from '../components/catalog/VideoCard';
import ContinueWatchingRow from '../components/player/ContinueWatchingRow';
import { useGetAllVideos } from '../hooks/catalog/useVideos';
import { useGetCategories } from '../hooks/catalog/useCategories';
import { useAuth } from '../hooks/useAuth';
import { Skeleton } from '@/components/ui/skeleton';

export default function BrowsePage() {
  const { data: videos, isLoading: videosLoading } = useGetAllVideos();
  const { data: categories, isLoading: categoriesLoading } = useGetCategories();
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    document.title = 'Browse - Fluxa';
  }, []);

  const videosByCategory = categories?.reduce((acc, category) => {
    const categoryVideos = videos?.filter(v => v.categories.includes(category)) || [];
    if (categoryVideos.length > 0) {
      acc[category] = categoryVideos;
    }
    return acc;
  }, {} as Record<string, typeof videos>);

  const uncategorizedVideos = videos?.filter(v => v.categories.length === 0) || [];

  if (videosLoading || categoriesLoading) {
    return (
      <AppShell>
        <div className="space-y-8">
          <Skeleton className="h-8 w-48" />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {[...Array(10)].map((_, i) => (
              <Skeleton key={i} className="aspect-video rounded-lg" />
            ))}
          </div>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="space-y-12">
        {isAuthenticated && <ContinueWatchingRow />}

        {videosByCategory && Object.entries(videosByCategory).map(([category, categoryVideos]) => (
          <div key={category} className="space-y-4">
            <h2 className="text-2xl font-bold">{category}</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {categoryVideos && categoryVideos.map((video) => (
                <VideoCard key={video.id} video={video} />
              ))}
            </div>
          </div>
        ))}

        {uncategorizedVideos.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">All Videos</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {uncategorizedVideos.map((video) => (
                <VideoCard key={video.id} video={video} />
              ))}
            </div>
          </div>
        )}

        {(!videos || videos.length === 0) && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No videos available yet.</p>
          </div>
        )}
      </div>
    </AppShell>
  );
}
