import { createBrowserRouter } from 'react-router-dom';
import { AppShell } from './layouts/app-shell';
import { AuthLayout } from './layouts/auth-layout';
import { AdminPage } from './pages/admin-page';
import { DirectoryPage } from './pages/directory-page';
import { HomePage } from './pages/home-page';
import { NotFoundPage } from './pages/not-found-page';
import { ProfilePage } from './pages/profile-page';
import { RegisterPage } from './pages/register-page';
import { SignInPage } from './pages/sign-in-page';

export const router = createBrowserRouter([
  {
    element: <AppShell />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'miembros', element: <DirectoryPage /> },
      { path: 'mi-perfil', element: <ProfilePage /> },
      { path: 'administracion', element: <AdminPage /> },
    ],
  },
  {
    element: <AuthLayout />,
    children: [
      { path: 'iniciar-sesion', element: <SignInPage /> },
      { path: 'registro', element: <RegisterPage /> },
    ],
  },
  { path: '*', element: <NotFoundPage /> },
]);
