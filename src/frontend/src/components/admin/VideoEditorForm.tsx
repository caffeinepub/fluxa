import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useGetCategories } from '../../hooks/catalog/useCategories';
import type { VideoMetadata } from '../../backend';
import { Loader2 } from 'lucide-react';

interface VideoEditorFormProps {
  video?: VideoMetadata;
  initialUrls?: { playbackUrl: string; posterUrl?: string };
  onSubmit: (video: VideoMetadata) => void;
  onCancel: () => void;
  isSubmitting?: boolean;
}

export default function VideoEditorForm({ 
  video, 
  initialUrls,
  onSubmit, 
  onCancel, 
  isSubmitting = false 
}: VideoEditorFormProps) {
  const { data: categories = [] } = useGetCategories();
  
  const [formData, setFormData] = useState<VideoMetadata>({
    id: video?.id || '',
    title: video?.title || '',
    description: video?.description || '',
    duration: video?.duration || BigInt(0),
    posterUrl: video?.posterUrl || initialUrls?.posterUrl || '',
    playbackUrl: video?.playbackUrl || initialUrls?.playbackUrl || '',
    tags: video?.tags || [],
    categories: video?.categories || [],
  });

  const [tagsInput, setTagsInput] = useState(video?.tags.join(', ') || '');
  const [selectedCategory, setSelectedCategory] = useState(video?.categories[0] || '');

  useEffect(() => {
    if (!video?.id && !formData.id) {
      setFormData(prev => ({ ...prev, id: `video-${Date.now()}` }));
    }
  }, [video, formData.id]);

  // Update form when initialUrls change (from upload flow)
  useEffect(() => {
    if (initialUrls && !video) {
      setFormData(prev => ({
        ...prev,
        playbackUrl: initialUrls.playbackUrl,
        posterUrl: initialUrls.posterUrl || prev.posterUrl,
      }));
    }
  }, [initialUrls, video]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const tags = tagsInput
      .split(',')
      .map(tag => tag.trim())
      .filter(tag => tag.length > 0);

    const videoData: VideoMetadata = {
      ...formData,
      tags,
      categories: selectedCategory ? [selectedCategory] : [],
    };

    onSubmit(videoData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="title">Title *</Label>
        <Input
          id="title"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          required
          placeholder="Enter video title"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          placeholder="Enter video description"
          rows={4}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="duration">Duration (seconds) *</Label>
          <Input
            id="duration"
            type="number"
            value={Number(formData.duration)}
            onChange={(e) => setFormData({ ...formData, duration: BigInt(e.target.value) })}
            required
            min="0"
            placeholder="3600"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="category">Category</Label>
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger>
              <SelectValue placeholder="Select category" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((cat) => (
                <SelectItem key={cat} value={cat}>
                  {cat}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="posterUrl">Poster Image URL *</Label>
        <Input
          id="posterUrl"
          type="url"
          value={formData.posterUrl}
          onChange={(e) => setFormData({ ...formData, posterUrl: e.target.value })}
          required
          placeholder="https://example.com/poster.jpg"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="playbackUrl">Playback URL (HLS .m3u8) *</Label>
        <Input
          id="playbackUrl"
          type="url"
          value={formData.playbackUrl}
          onChange={(e) => setFormData({ ...formData, playbackUrl: e.target.value })}
          required
          placeholder="https://example.com/video.m3u8"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="tags">Tags (comma-separated)</Label>
        <Input
          id="tags"
          value={tagsInput}
          onChange={(e) => setTagsInput(e.target.value)}
          placeholder="action, adventure, anime"
        />
      </div>

      <div className="flex gap-3 justify-end">
        <Button type="button" variant="outline" onClick={onCancel} disabled={isSubmitting}>
          Cancel
        </Button>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Saving...
            </>
          ) : (
            video ? 'Update Video' : 'Create Video'
          )}
        </Button>
      </div>
    </form>
  );
}
