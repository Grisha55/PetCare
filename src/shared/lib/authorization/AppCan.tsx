import type { UserRole } from "./types";
import type { ReactNode } from "react";
import { createContext, useContext } from "react";
import { useRole } from "../../../app/providers/auth-provider/useRole";

type Permissions = {
  admin: {
    canViewAdminPanel: () => boolean;
    canManageUsers: () => boolean;
    canViewAllPets: () => boolean;
  };
  user: {
    canViewOwnPets: () => boolean;
  };
};

function createPermissions(role: UserRole | null): Permissions {
  const isAdmin = role === 'admin';
  return {
    admin: {
      canViewAdminPanel: () => isAdmin,
      canManageUsers: () => isAdmin,
      canViewAllPets: () => isAdmin,
    },
    user: {
      canViewOwnPets: () => role === 'user' || isAdmin,
    },
  };
}

const PermissionsContext = createContext<Permissions>(createPermissions(null));

export function AppPermissionsProvider({children}: {children: ReactNode}) {
  const role = useRole();
  return (
    <PermissionsContext.Provider value={createPermissions(role)}>
      {children}
    </PermissionsContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAppPermissions() {
  return useContext(PermissionsContext);
}

export function AppCan({ action, children, not, def = null }: {action: (p: Permissions) => boolean; children: React.ReactNode; not?: boolean; def?: React.ReactElement | null}) {
  const permissions = useAppPermissions();
  const can = action(permissions);
  if (!not && !can) return def;
  if (not && can) return def;
  return <>{children}</>;
}
