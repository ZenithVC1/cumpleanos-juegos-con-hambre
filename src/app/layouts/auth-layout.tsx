import { NavLink, Outlet } from 'react-router-dom';

export function AuthLayout() {
  return (
    <main className="grid min-h-screen place-items-center bg-amber-50 px-5 py-10 text-stone-900">
      <section className="w-full max-w-md rounded-3xl border border-amber-200 bg-white p-7 shadow-xl shadow-amber-950/10 sm:p-10">
        <NavLink className="font-display text-xl font-bold tracking-tight text-orange-950" to="/">
          Juegos con Hambre
        </NavLink>
        <div className="mt-8">
          <Outlet />
        </div>
      </section>
    </main>
  );
}
