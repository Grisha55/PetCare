import { Route, Routes } from 'react-router-dom';
import { LoadingScreen } from '../../ui/LoadingScreen';
import { ProtectedRoute } from './ProtectedRoute';
import { routeConfig } from './routeConfig';
import { useAuth } from '../../../app/providers/auth-provider';

export const AppRouter = () => {
	const { user, loading } = useAuth();
	console.log('AppRouter - user: ', user, 'loading: ', loading);

	if (loading) {
		return <LoadingScreen />;
	}

	return (
    <Routes>
      {Object.entries(routeConfig).map(([key, route]) => {
        const Component = route.component;
        const element = route.roles ? (
          <ProtectedRoute roles={route.roles}>
            <Component />
          </ProtectedRoute>
        ) : (
          <Component />
        );
        return <Route key={key} path={route.path} element={element} />;
      })}
    </Routes>
  );
};
