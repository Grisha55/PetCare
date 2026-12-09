import { createContext } from "react";
import type { Profile } from "../../../shared/api/profileApi";

export interface ProfileContextType {
  profile: Profile | null;
  loading: boolean;
  error: string | null;
  updateUserData: (data: {
    name?: string;
    email?: string;
    password?: string;
    avatar?: File;
  }) => Promise<{success: boolean}>;
  refreshProfile: () => Promise<void>;
}

export const ProfileContext = createContext<ProfileContextType | null>(null);
