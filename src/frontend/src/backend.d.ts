import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface VideoMetadata {
    id: string;
    categories: Array<string>;
    title: string;
    duration: bigint;
    tags: Array<string>;
    description: string;
    playbackUrl: string;
    posterUrl: string;
}
export interface PlaybackProgress {
    lastPosition: bigint;
    updatedTimestamp: bigint;
    videoId: string;
}
export interface UserProfile {
    name: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addCategory(categoryName: string): Promise<void>;
    addVideo(video: VideoMetadata): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    clearUserProgress(): Promise<void>;
    deleteCategory(categoryName: string): Promise<void>;
    deleteVideo(videoId: string): Promise<void>;
    getAllPlaybackProgress(): Promise<Array<PlaybackProgress>>;
    getAllVideos(): Promise<Array<VideoMetadata>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getCategories(): Promise<Array<string>>;
    getPlaybackProgress(videoId: string): Promise<PlaybackProgress | null>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    getVideo(videoId: string): Promise<VideoMetadata | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    updatePlaybackProgress(videoId: string, position: bigint): Promise<void>;
    updateVideo(video: VideoMetadata): Promise<void>;
}
