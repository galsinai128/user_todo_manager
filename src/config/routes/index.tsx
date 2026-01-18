import type { RouteObject } from 'react-router-dom';
import Home from '../../pages/Home/Home';
import ErrorPage from '../../pages/Error/Error';
import NotFound from '../../pages/NotFound/NotFound';

export const ROUTES = {
  HOME: '/',
  ERROR: '/error',
  NOT_FOUND: '*',
} as const;

export type RoutePath = typeof ROUTES[keyof typeof ROUTES];

export const routes: RouteObject[] = [
  {
    path: ROUTES.HOME,
    element: <Home />,
    errorElement: <ErrorPage />,
  },
  {
    path: ROUTES.NOT_FOUND,
    element: <NotFound />,
  },
];
