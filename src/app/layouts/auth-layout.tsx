import { Outlet } from 'react-router-dom';
import logo from '../../assets/logo_jch.png';

export function AuthLayout() {
  return (
    <main className="min-h-screen bg-[#090909] text-white">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col items-center justify-center px-6 py-12">

        <img
          src={logo}
          alt="Los Juegos con Hambre"
          className="mb-10 w-full max-w-[210px]"
        />

        <div className="w-full max-w-md">
          <Outlet />
        </div>

      </div>
    </main>
  );
}