import { useState, useEffect, useCallback } from "react";
import { useAuth } from "../auth-provider";
import {
  getProfile,
  updateProfile,
  updateUserEmail,
  updateUserPassword,
  uploadAvatar,
  type Profile,
} from "../../../shared/api/profileApi";
import { ProfileContext } from "./ProfileContext";

export const ProfileProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const { user, loading: authLoading } = useAuth();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadProfile = useCallback(async () => {
    if (!user) {
      setProfile(null);
      return;
    }
    try {
      setLoading(true);
      setError(null);
      const data = await getProfile(user.id);
      setProfile(data);
    } catch (err) {
      console.error("Failed to load profile:", err);
      setError(err instanceof Error ? err.message : "Failed to load profile");
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    if (authLoading || !user) return;
    loadProfile();
  }, [authLoading, user, loadProfile]);

  const updateUserData = async (data: {
    name?: string;
    email?: string;
    password?: string;
    avatar?: File;
  }) => {
    if (!user) throw new Error("User not authenticated");
    try {
      setLoading(true);
      setError(null);

      if (data.name && data.name !== profile?.name) {
        await updateProfile(user.id, { name: data.name });
      }
      if (data.email && data.email !== user.email) {
        console.log('Calling updateUserEmail with:', data.email);
        await updateUserEmail(data.email);
      }
      if (data.password) {
        await updateUserPassword(data.password);
      }
      if (data.avatar) {
        await uploadAvatar(user.id, data.avatar);
      }

      await loadProfile();
      return { success: true };
    } catch (err) {
      console.error("Error updating user data:", err);
      const message =
        err instanceof Error ? err.message : "Failed to update profile";
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return (
    <ProfileContext.Provider
      value={{
        profile,
        loading,
        error,
        updateUserData,
        refreshProfile: loadProfile,
      }}
    >
      {children}
    </ProfileContext.Provider>
  );
};
