import { Navigate } from "react-router-dom";
import type { UserRole } from "../../shared/lib/authorization/types";
import { useAuth } from "../providers/auth-provider";
import { LoadingScreen } from "../../shared/ui/LoadingScreen";
import { useRole } from "../providers/auth-provider/useRole";

export function ProtectedRoute({
  children,
  roles,
}: {
  children: React.ReactNode;
  roles: UserRole[];
}) {
  const { loading, role: roleFromAuth } = useAuth();
  const roleFromUseRole = useRole();

  console.log("[ProtectedRoute]", {
    loading,
    roleFromAuth,
    roleFromUseRole,
    roles,
    willForbidden: !roleFromAuth || !roles?.includes(roleFromAuth),
  });

  if (loading) return <LoadingScreen />;

  if (roles && (!roleFromAuth || !roles.includes(roleFromAuth))) {
    return <Navigate to="/forbidden" replace />;
  }
  return <>{children}</>
}
