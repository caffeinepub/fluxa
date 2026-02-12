import { RouterProvider, createRouter, createRoute, createRootRoute, Outlet } from '@tanstack/react-router';
import { ThemeProvider } from 'next-themes';
import { Toaster } from '@/components/ui/sonner';
import AppHeader from './components/layout/AppHeader';
import AppFooter from './components/layout/AppFooter';
import BrowsePage from './pages/BrowsePage';
import CategoriesPage from './pages/CategoriesPage';
import SearchPage from './pages/SearchPage';
import VideoDetailPage from './pages/VideoDetailPage';
import AccountPage from './pages/AccountPage';
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import AdminVideosPage from './pages/admin/AdminVideosPage';
import AdminCategoriesPage from './pages/admin/AdminCategoriesPage';
import AdminPrincipalsPage from './pages/admin/AdminPrincipalsPage';
import VideoInfrastructureDocsPage from './pages/VideoInfrastructureDocsPage';
import RequireAuth from './components/auth/RequireAuth';
import RequireAdmin from './components/auth/RequireAdmin';

function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <AppHeader />
      <main className="flex-1">
        <Outlet />
      </main>
      <AppFooter />
      <Toaster />
    </div>
  );
}

const rootRoute = createRootRoute({
  component: Layout,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: BrowsePage,
});

const categoriesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/categories',
  component: CategoriesPage,
});

const searchRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/search',
  component: SearchPage,
});

const videoRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/video/$videoId',
  component: VideoDetailPage,
});

const accountRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/account',
  component: () => (
    <RequireAuth>
      <AccountPage />
    </RequireAuth>
  ),
});

const docsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/docs/infrastructure',
  component: VideoInfrastructureDocsPage,
});

const adminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin',
  component: () => (
    <RequireAdmin>
      <AdminDashboardPage />
    </RequireAdmin>
  ),
});

const adminVideosRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin/videos',
  component: () => (
    <RequireAdmin>
      <AdminVideosPage />
    </RequireAdmin>
  ),
});

const adminCategoriesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin/categories',
  component: () => (
    <RequireAdmin>
      <AdminCategoriesPage />
    </RequireAdmin>
  ),
});

const adminPrincipalsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin/principals',
  component: () => (
    <RequireAdmin>
      <AdminPrincipalsPage />
    </RequireAdmin>
  ),
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  categoriesRoute,
  searchRoute,
  videoRoute,
  accountRoute,
  docsRoute,
  adminRoute,
  adminVideosRoute,
  adminCategoriesRoute,
  adminPrincipalsRoute,
]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
      <RouterProvider router={router} />
    </ThemeProvider>
  );
}
