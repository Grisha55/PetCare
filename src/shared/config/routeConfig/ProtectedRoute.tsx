import type { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../../app/providers/auth-provider';
import { LoadingScreen } from '../../ui/LoadingScreen';
import type { UserRole } from '../../lib/authorization/types';
import { useRole } from '../../../app/providers/auth-provider/useRole';

export const ProtectedRoute = ({ children, roles }: {children: ReactNode; roles?: UserRole[]}) => {
	const { loading, role: roleFromAuth } = useAuth();
  const roleFromUseRole = useRole();

  console.log("[ProtectedRoute]", {
    loading,
    roleFromAuth,
    roleFromUseRole,
    roles,
    willForbidden: !roleFromAuth || !roles?.includes(roleFromAuth),
  });

	if (loading) {
		return <LoadingScreen />;
	}

	if (roles && (!roleFromAuth || !roles.includes(roleFromAuth))) {
    return <Navigate to="/forbidden" replace />;
  }
	return <>{children}</>;
};
