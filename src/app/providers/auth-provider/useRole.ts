import type { UserRole } from "../../../shared/lib/authorization/types";
import { useAuth } from "./useAuth";

export function useRole(): UserRole | null {
  return useAuth().role;
}
