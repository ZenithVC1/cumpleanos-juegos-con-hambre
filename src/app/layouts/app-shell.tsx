import { NavLink, Outlet } from 'react-router-dom';

const navItems = [
  { to: '/', label: 'Inicio', end: true },
  { to: '/miembros', label: 'Directorio' },
  { to: '/mi-perfil', label: 'Mi perfil' },
  { to: '/administracion', label: 'Administración' },
];

export function AppShell() {
  return (
    <div className="min-h-screen bg-amber-50 text-stone-900">
      <header className="border-b border-amber-200 bg-amber-100/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4">
          <NavLink className="font-display text-xl font-bold tracking-tight text-orange-950" to="/">
            Juegos con Hambre
          </NavLink>
          <NavLink className="button button-secondary" to="/iniciar-sesion">
            Iniciar sesión
          </NavLink>
        </div>
        <nav aria-label="Navegación principal" className="mx-auto max-w-6xl overflow-x-auto px-5">
          <ul className="flex min-w-max gap-1">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  className={({ isActive }) => `nav-link${isActive ? ' nav-link-active' : ''}`}
                  end={item.end}
                  to={item.to}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </header>
      <main className="mx-auto w-full max-w-6xl px-5 py-10 sm:py-14">
        <Outlet />
      </main>
    </div>
  );
}
