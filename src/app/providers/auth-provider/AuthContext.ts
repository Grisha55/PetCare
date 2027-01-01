import type { User } from '@supabase/supabase-js'
import { createContext } from 'react'
import type { UserRole } from '../../../shared/lib/authorization/types';

export type Profile = {
  id: string;
  username: string | null;
  email: string | null;
  role: UserRole;
}

export interface AuthContextType {
  user: User | null
  profile: Profile | null;
  role: UserRole | null;
  loading: boolean
  login: (email: string, password: string) => Promise<void>
  register: (email: string, password: string) => Promise<void>
  logout: () => Promise<void>
  updateUserMetadata: (data: {name?: string}) => Promise<void>
}

export const AuthContext = createContext<AuthContextType | null>(null)
