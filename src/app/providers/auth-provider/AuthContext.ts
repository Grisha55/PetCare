import type { User } from '@supabase/supabase-js'
import { createContext } from 'react'

export interface AuthContextType {
  user: User | null
  loading: boolean
  login: (email: string, password: string) => Promise<void>
  register: (email: string, password: string) => Promise<void>
  logout: () => Promise<void>
  updateUserMetadata: (data: {name?: string}) => Promise<void>
}

export const AuthContext = createContext<AuthContextType | null>(null)
