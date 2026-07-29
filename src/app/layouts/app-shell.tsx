import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../../features/auth/auth-context';
import { canViewAdminPanel } from '../../features/auth/permissions';

import logo from '../../assets/logo_jch.png';

export function AppShell() {
  const { user, profile, signOut } = useAuth();

  const navigate = useNavigate();

  const navItems = [
    { to: '/app', label: '🏠 Inicio', end: true },
    { to: '/app/cumpleanos', label: '🎂 Cumpleaños' },
    { to: '/app/miembros', label: '👥 Directorio' },
    { to: '/app/mi-perfil', label: '🙋 Mi perfil' },

    ...(canViewAdminPanel(profile)
      ? [
          {
            to: '/app/administracion',
            label: '⚙️ Administración',
          },
        ]
      : []),
  ];

  const displayName =
    profile?.display_name ??
    user?.user_metadata?.display_name ??
    user?.email?.split('@')[0] ??
    'Usuario';

  async function handleSignOut() {
    await signOut();
    navigate('/');
  }

  return (
    <div className="min-h-screen bg-[#090909] text-white">
      <div className="mx-auto flex min-h-screen max-w-7xl">

        {/* Sidebar */}

        <aside className="sticky top-0 flex h-screen w-72 flex-col border-r border-yellow-700/30 bg-[#111111]">

          <div className="flex justify-center border-b border-yellow-700/20 p-8">
            <NavLink to="/">
              <img
                src={logo}
                alt="Los Juegos con Hambre"
                className="w-40"
              />
            </NavLink>
          </div>

          <nav className="flex-1 px-5 py-8">
            <ul className="space-y-3">
              {navItems.map((item) => (
                <li key={item.to}>
                  <NavLink
                    end={item.end}
                    to={item.to}
                    className={({ isActive }) =>
                      [
                        'flex items-center rounded-xl px-4 py-3 font-medium transition-all',
                        isActive
                          ? 'bg-[#D4AF37] text-black shadow-lg'
                          : 'text-neutral-300 hover:bg-[#1b1b1b] hover:text-[#D4AF37]',
                      ].join(' ')
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="border-t border-yellow-700/20 p-5">
            <div className="mb-5">
              <p className="text-xs uppercase tracking-widest text-neutral-500">
                Conectado como
              </p>

              <p className="mt-1 font-semibold text-[#D4AF37]">
                {displayName}
              </p>
            </div>

            <button
              onClick={() => void handleSignOut()}
              className="
                w-full
                rounded-xl
                border
                border-[#D4AF37]
                py-3
                font-semibold
                text-[#D4AF37]
                transition
                hover:bg-[#D4AF37]
                hover:text-black
              "
            >
              Cerrar sesión
            </button>
          </div>

        </aside>

        {/* Contenido */}

        <div className="flex flex-1 flex-col">

          <header className="border-b border-yellow-700/20 bg-[#111111]/70 px-10 py-6 backdrop-blur">

            <h1
              className="text-3xl font-bold"
              style={{ fontFamily: 'Orbitron' }}
            >
              Los Juegos con Hambre
            </h1>

          </header>

          <main className="flex-1">

            <div className="mx-auto w-full max-w-6xl px-10 py-10">

              <Outlet />

            </div>

          </main>

        </div>

      </div>

    </div>
  );
}