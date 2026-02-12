import { Link } from '@tanstack/react-router';
import { Clock, Play } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { VideoMetadata } from '../../backend';

interface VideoCardProps {
  video: VideoMetadata;
  progress?: number;
}

export default function VideoCard({ video, progress }: VideoCardProps) {
  const durationMinutes = Math.floor(Number(video.duration) / 60);

  return (
    <Link to="/video/$videoId" params={{ videoId: video.id }}>
      <Card className="group overflow-hidden border-0 bg-card hover:bg-accent/50 transition-all duration-300 cursor-pointer">
        <div className="relative aspect-video overflow-hidden bg-muted">
          {video.posterUrl ? (
            <img
              src={video.posterUrl}
              alt={video.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/20 to-accent/20">
              <Play className="h-12 w-12 text-muted-foreground" />
            </div>
          )}
          
          {progress !== undefined && progress > 0 && (
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-muted/50">
              <div 
                className="h-full bg-primary transition-all" 
                style={{ width: `${progress}%` }}
              />
            </div>
          )}

          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center">
            <Play className="h-12 w-12 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
        </div>

        <div className="p-4">
          <h3 className="font-semibold text-base line-clamp-1 mb-2 group-hover:text-primary transition-colors">
            {video.title}
          </h3>
          
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="h-3.5 w-3.5" />
            <span>{durationMinutes} min</span>
          </div>

          {video.categories.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-2">
              {video.categories.slice(0, 2).map((category) => (
                <Badge key={category} variant="secondary" className="text-xs">
                  {category}
                </Badge>
              ))}
            </div>
          )}
        </div>
      </Card>
    </Link>
  );
}
