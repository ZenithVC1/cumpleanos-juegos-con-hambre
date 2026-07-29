import { createBrowserRouter } from 'react-router-dom';

import { ProtectedRoute } from '../features/auth/protected-route';
import { AdminRoute } from '../features/auth/admin-route';

import { AppShell } from './layouts/app-shell';
import { AuthLayout } from './layouts/auth-layout';

import { HomePage } from './pages/home-page';
import { DirectoryPage } from './pages/directory-page';
import { ProfilePage } from './pages/profile-page';
import { AdminPage } from './pages/admin-page';
import { RegisterPage } from './pages/register-page';
import { SignInPage } from './pages/sign-in-page';
import { NotFoundPage } from './pages/not-found-page';
import { DashboardPage } from './pages/dashboard-page';
import { BirthdaysPage } from './pages/birthdays-page';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <HomePage />,
  },

  {
    element: <AuthLayout />,
    children: [
      {
        path: '/iniciar-sesion',
        element: <SignInPage />,
      },
      {
        path: '/registro',
        element: <RegisterPage />,
      },
    ],
  },

  {
    path: '/app',
    element: (
      <ProtectedRoute>
        <AppShell />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <DashboardPage />,
      },
      {
        path: 'cumpleanos',
        element: <BirthdaysPage />,
      },
      {
        path: 'miembros',
        element: <DirectoryPage />,
      },
      {
        path: 'mi-perfil',
        element: <ProfilePage />,
      },
      {
        path: 'administracion',
        element: (
          <AdminRoute>
            <AdminPage />
          </AdminRoute>
        ),
      },
    ],
  },

  {
    path: '*',
    element: <NotFoundPage />,
  },
]);