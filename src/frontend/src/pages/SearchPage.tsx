import { useEffect, useState } from 'react';
import AppShell from '../components/layout/AppShell';
import VideoCard from '../components/catalog/VideoCard';
import { useGetAllVideos } from '../hooks/catalog/useVideos';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';

export default function SearchPage() {
  const { data: videos } = useGetAllVideos();
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    document.title = 'Search - Fluxa';
  }, []);

  const filteredVideos = videos?.filter((video) => {
    const query = searchQuery.toLowerCase();
    return (
      video.title.toLowerCase().includes(query) ||
      video.description.toLowerCase().includes(query) ||
      video.tags.some(tag => tag.toLowerCase().includes(query))
    );
  });

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold">Search</h1>
          <div className="relative max-w-2xl">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search by title, description, or tags..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-12 text-base"
              autoFocus
            />
          </div>
        </div>

        {searchQuery && (
          <div className="space-y-4">
            <p className="text-muted-foreground">
              {filteredVideos?.length || 0} result{filteredVideos?.length !== 1 ? 's' : ''} found
            </p>
            
            {filteredVideos && filteredVideos.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                {filteredVideos.map((video) => (
                  <VideoCard key={video.id} video={video} />
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground">No videos found matching your search.</p>
            )}
          </div>
        )}

        {!searchQuery && (
          <p className="text-muted-foreground text-center py-12">
            Start typing to search for videos
          </p>
        )}
      </div>
    </AppShell>
  );
}
