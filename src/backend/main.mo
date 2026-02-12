import Map "mo:core/Map";
import List "mo:core/List";
import Iter "mo:core/Iter";
import Text "mo:core/Text";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  public type UserProfile = {
    name : Text;
  };

  public type VideoMetadata = {
    id : Text;
    title : Text;
    description : Text;
    duration : Nat; // in seconds
    posterUrl : Text;
    playbackUrl : Text;
    tags : [Text];
    categories : [Text];
  };

  public type PlaybackProgress = {
    videoId : Text;
    lastPosition : Nat; // in seconds
    updatedTimestamp : Nat;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();
  let videos = Map.empty<Text, VideoMetadata>();
  let categories = Map.empty<Text, Text>();
  let userProgress = Map.empty<Principal, Map.Map<Text, PlaybackProgress>>();

  // User Profile Management
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Category Management
  public shared ({ caller }) func addCategory(categoryName : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can add categories");
    };
    categories.add(categoryName, categoryName);
  };

  public shared ({ caller }) func deleteCategory(categoryName : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can delete categories");
    };
    categories.remove(categoryName);
  };

  public query ({ caller }) func getCategories() : async [Text] {
    // Public access - no authorization check needed
    categories.values().toArray();
  };

  // Video Management
  public shared ({ caller }) func addVideo(video : VideoMetadata) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can add videos");
    };
    videos.add(video.id, video);
  };

  public shared ({ caller }) func updateVideo(video : VideoMetadata) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can update videos");
    };
    videos.add(video.id, video);
  };

  public shared ({ caller }) func deleteVideo(videoId : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can delete videos");
    };
    videos.remove(videoId);
  };

  public query ({ caller }) func getVideo(videoId : Text) : async ?VideoMetadata {
    // Public access - no authorization check needed
    videos.get(videoId);
  };

  public query ({ caller }) func getAllVideos() : async [VideoMetadata] {
    // Public access - no authorization check needed
    videos.values().toArray();
  };

  // Playback Progress Management
  public shared ({ caller }) func updatePlaybackProgress(videoId : Text, position : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can update playback progress");
    };

    let newProgress = {
      videoId;
      lastPosition = position;
      updatedTimestamp = 0; // Placeholder, replace with actual timestamp
    };

    switch (userProgress.get(caller)) {
      case (?progressMap) {
        progressMap.add(videoId, newProgress);
      };
      case (null) {
        let newMap = Map.empty<Text, PlaybackProgress>();
        newMap.add(videoId, newProgress);
        userProgress.add(caller, newMap);
      };
    };
  };

  public query ({ caller }) func getPlaybackProgress(videoId : Text) : async ?PlaybackProgress {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access playback progress");
    };

    switch (userProgress.get(caller)) {
      case (?progressMap) {
        progressMap.get(videoId);
      };
      case (null) { null };
    };
  };

  public query ({ caller }) func getAllPlaybackProgress() : async [PlaybackProgress] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access playback progress");
    };

    switch (userProgress.get(caller)) {
      case (?progressMap) {
        progressMap.values().toArray();
      };
      case (null) { [] };
    };
  };

  public shared ({ caller }) func clearUserProgress() : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can clear progress");
    };
    userProgress.remove(caller);
  };
};
