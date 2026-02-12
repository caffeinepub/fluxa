import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { VideoMetadata, PlaybackProgress, UserProfile } from '../backend';
import { Principal } from '@dfinity/principal';

// User Profile Queries
export function useGetCallerUserProfile() {
  const { actor, isFetching: actorFetching } = useActor();

  const query = useQuery<UserProfile | null>({
    queryKey: ['currentUserProfile'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });

  return {
    ...query,
    isLoading: actorFetching || query.isLoading,
    isFetched: !!actor && query.isFetched,
  };
}

export function useSaveCallerUserProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (profile: UserProfile) => {
      if (!actor) throw new Error('Actor not available');
      return actor.saveCallerUserProfile(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentUserProfile'] });
    },
  });
}

// Category Queries
export function useGetCategories() {
  const { actor, isFetching } = useActor();

  return useQuery<string[]>({
    queryKey: ['categories'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getCategories();
    },
    enabled: !!actor && !isFetching,
  });
}

// Video Queries
export function useGetAllVideos() {
  const { actor, isFetching } = useActor();

  return useQuery<VideoMetadata[]>({
    queryKey: ['videos'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllVideos();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetVideo(videoId: string) {
  const { actor, isFetching } = useActor();

  return useQuery<VideoMetadata | null>({
    queryKey: ['video', videoId],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getVideo(videoId);
    },
    enabled: !!actor && !isFetching && !!videoId,
  });
}

// Playback Progress Queries
export function useGetPlaybackProgress(videoId: string) {
  const { actor, isFetching } = useActor();

  return useQuery<PlaybackProgress | null>({
    queryKey: ['playbackProgress', videoId],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getPlaybackProgress(videoId);
    },
    enabled: !!actor && !isFetching && !!videoId,
    retry: false,
  });
}

export function useGetAllPlaybackProgress() {
  const { actor, isFetching } = useActor();

  return useQuery<PlaybackProgress[]>({
    queryKey: ['allPlaybackProgress'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllPlaybackProgress();
    },
    enabled: !!actor && !isFetching,
    retry: false,
  });
}

export function useUpdatePlaybackProgress() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ videoId, position }: { videoId: string; position: number }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.updatePlaybackProgress(videoId, BigInt(position));
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['playbackProgress', variables.videoId] });
      queryClient.invalidateQueries({ queryKey: ['allPlaybackProgress'] });
    },
  });
}
