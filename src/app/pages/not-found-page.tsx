import { NavLink } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <main className="grid min-h-screen place-items-center bg-amber-50 px-5 text-center text-stone-900">
      <section>
        <p className="eyebrow">404</p>
        <h1 className="font-display mt-3 text-4xl font-bold text-orange-950">
          Esta partida no existe
        </h1>
        <NavLink
          className="mt-6 inline-flex font-semibold text-orange-800 underline-offset-4 hover:underline"
          to="/"
        >
          Volver al inicio
        </NavLink>
      </section>
    </main>
  );
}
