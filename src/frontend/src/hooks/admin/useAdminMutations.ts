import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from '../useActor';
import type { VideoMetadata, UserRole } from '../../backend';
import { Principal } from '@dfinity/principal';
import { adminStatusQueryKey } from '../auth/adminStatusQueryKey';

export function useAddVideo() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (video: VideoMetadata) => {
      if (!actor) throw new Error('Actor not available');
      return actor.addVideo(video);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['videos'] });
    },
  });
}

export function useUpdateVideo() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (video: VideoMetadata) => {
      if (!actor) throw new Error('Actor not available');
      return actor.updateVideo(video);
    },
    onSuccess: (_, video) => {
      queryClient.invalidateQueries({ queryKey: ['videos'] });
      queryClient.invalidateQueries({ queryKey: ['video', video.id] });
    },
  });
}

export function useDeleteVideo() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (videoId: string) => {
      if (!actor) throw new Error('Actor not available');
      return actor.deleteVideo(videoId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['videos'] });
    },
  });
}

export function useAddCategory() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (categoryName: string) => {
      if (!actor) throw new Error('Actor not available');
      return actor.addCategory(categoryName);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['categories'] });
    },
  });
}

export function useDeleteCategory() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (categoryName: string) => {
      if (!actor) throw new Error('Actor not available');
      return actor.deleteCategory(categoryName);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['categories'] });
    },
  });
}

export function useAssignRole() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ principal, role }: { principal: string; role: UserRole }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.assignCallerUserRole(Principal.fromText(principal), role);
    },
    onSuccess: () => {
      // Invalidate all admin status queries by prefix to update UI across all principals
      queryClient.invalidateQueries({ queryKey: adminStatusQueryKey.all });
      // Refetch to ensure immediate UI update
      queryClient.refetchQueries({ queryKey: adminStatusQueryKey.all });
    },
  });
}
