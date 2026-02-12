import { useEffect, useState } from 'react';
import AppShell from '../components/layout/AppShell';
import VideoCard from '../components/catalog/VideoCard';
import { useGetCategories } from '../hooks/catalog/useCategories';
import { useGetAllVideos } from '../hooks/catalog/useVideos';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';

export default function CategoriesPage() {
  const { data: categories, isLoading: categoriesLoading } = useGetCategories();
  const { data: videos, isLoading: videosLoading } = useGetAllVideos();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  useEffect(() => {
    document.title = 'Categories - Fluxa';
  }, []);

  useEffect(() => {
    if (categories && categories.length > 0 && !selectedCategory) {
      setSelectedCategory(categories[0]);
    }
  }, [categories, selectedCategory]);

  const filteredVideos = selectedCategory
    ? videos?.filter(v => v.categories.includes(selectedCategory))
    : [];

  if (categoriesLoading || videosLoading) {
    return (
      <AppShell>
        <div className="space-y-6">
          <Skeleton className="h-10 w-64" />
          <div className="flex flex-wrap gap-2">
            {[...Array(5)].map((_, i) => (
              <Skeleton key={i} className="h-10 w-24" />
            ))}
          </div>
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
      <div className="space-y-6">
        <h1 className="text-3xl font-bold">Categories</h1>

        {categories && categories.length > 0 ? (
          <>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? 'default' : 'outline'}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </Button>
              ))}
            </div>

            {selectedCategory && (
              <div className="space-y-4">
                <h2 className="text-2xl font-semibold">{selectedCategory}</h2>
                {filteredVideos && filteredVideos.length > 0 ? (
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                    {filteredVideos.map((video) => (
                      <VideoCard key={video.id} video={video} />
                    ))}
                  </div>
                ) : (
                  <p className="text-muted-foreground">No videos in this category yet.</p>
                )}
              </div>
            )}
          </>
        ) : (
          <p className="text-muted-foreground">No categories available yet.</p>
        )}
      </div>
    </AppShell>
  );
}
