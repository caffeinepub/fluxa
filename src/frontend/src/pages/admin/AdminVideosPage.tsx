import { useEffect, useState } from 'react';
import AppShell from '../../components/layout/AppShell';
import VideoEditorForm from '../../components/admin/VideoEditorForm';
import AdminVideoUploadDialog from '../../components/admin/AdminVideoUploadDialog';
import { useGetAllVideos } from '../../hooks/catalog/useVideos';
import { useAddVideo, useUpdateVideo, useDeleteVideo } from '../../hooks/admin/useAdminMutations';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Plus, Pencil, Trash2, Upload } from 'lucide-react';
import { toast } from 'sonner';
import type { VideoMetadata } from '../../backend';

export default function AdminVideosPage() {
  const { data: videos, isLoading } = useGetAllVideos();
  const addVideo = useAddVideo();
  const updateVideo = useUpdateVideo();
  const deleteVideo = useDeleteVideo();

  const [showEditor, setShowEditor] = useState(false);
  const [showUploadDialog, setShowUploadDialog] = useState(false);
  const [editingVideo, setEditingVideo] = useState<VideoMetadata | undefined>();
  const [deletingVideoId, setDeletingVideoId] = useState<string | null>(null);
  const [prefilledUrls, setPrefilledUrls] = useState<{ playbackUrl: string; posterUrl?: string } | undefined>();

  useEffect(() => {
    document.title = 'Manage Videos - Fluxa Admin';
  }, []);

  const handleCreate = () => {
    setEditingVideo(undefined);
    setPrefilledUrls(undefined);
    setShowEditor(true);
  };

  const handleUpload = () => {
    setShowUploadDialog(true);
  };

  const handleContinueFromUpload = (playbackUrl: string, posterUrl?: string) => {
    setPrefilledUrls({ playbackUrl, posterUrl });
    setEditingVideo(undefined);
    setShowUploadDialog(false);
    setShowEditor(true);
  };

  const handleEdit = (video: VideoMetadata) => {
    setEditingVideo(video);
    setPrefilledUrls(undefined);
    setShowEditor(true);
  };

  const handleSubmit = (video: VideoMetadata) => {
    const mutation = editingVideo ? updateVideo : addVideo;
    
    mutation.mutate(video, {
      onSuccess: () => {
        toast.success(editingVideo ? 'Video updated successfully' : 'Video created successfully');
        setShowEditor(false);
        setEditingVideo(undefined);
        setPrefilledUrls(undefined);
      },
      onError: (error) => {
        toast.error('Failed to save video');
        console.error(error);
      },
    });
  };

  const handleDelete = () => {
    if (!deletingVideoId) return;

    deleteVideo.mutate(deletingVideoId, {
      onSuccess: () => {
        toast.success('Video deleted successfully');
        setDeletingVideoId(null);
      },
      onError: (error) => {
        toast.error('Failed to delete video');
        console.error(error);
      },
    });
  };

  return (
    <AppShell maxWidth="full">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Manage Videos</h1>
            <p className="text-muted-foreground">Create and manage video content</p>
          </div>
          <div className="flex gap-3">
            <Button onClick={handleUpload} variant="outline">
              <Upload className="mr-2 h-4 w-4" />
              Upload Video
            </Button>
            <Button onClick={handleCreate}>
              <Plus className="mr-2 h-4 w-4" />
              Add Video
            </Button>
          </div>
        </div>

        {isLoading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          </div>
        ) : videos && videos.length > 0 ? (
          <div className="border rounded-lg">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Title</TableHead>
                  <TableHead>Categories</TableHead>
                  <TableHead>Duration</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {videos.map((video) => (
                  <TableRow key={video.id}>
                    <TableCell className="font-medium">{video.title}</TableCell>
                    <TableCell>{video.categories.join(', ') || '-'}</TableCell>
                    <TableCell>{Math.floor(Number(video.duration) / 60)} min</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleEdit(video)}
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => setDeletingVideoId(video.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        ) : (
          <div className="text-center py-12 border rounded-lg">
            <p className="text-muted-foreground">No videos yet. Create your first video!</p>
          </div>
        )}
      </div>

      {/* Upload Dialog */}
      <AdminVideoUploadDialog
        open={showUploadDialog}
        onOpenChange={setShowUploadDialog}
        onContinueToMetadata={handleContinueFromUpload}
      />

      {/* Video Editor Dialog */}
      <Dialog open={showEditor} onOpenChange={setShowEditor}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingVideo ? 'Edit Video' : 'Create Video'}</DialogTitle>
            <DialogDescription>
              {editingVideo ? 'Update video metadata and settings' : 'Add a new video to your catalog'}
            </DialogDescription>
          </DialogHeader>
          <VideoEditorForm
            video={editingVideo}
            initialUrls={prefilledUrls}
            onSubmit={handleSubmit}
            onCancel={() => {
              setShowEditor(false);
              setEditingVideo(undefined);
              setPrefilledUrls(undefined);
            }}
            isSubmitting={addVideo.isPending || updateVideo.isPending}
          />
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={!!deletingVideoId} onOpenChange={() => setDeletingVideoId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Video</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this video? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </AppShell>
  );
}
