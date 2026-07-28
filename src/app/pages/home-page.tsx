import { Link } from 'react-router-dom';

import { Card } from '../../components/ui/Card';

import { useAuth } from '../../features/auth/auth-context';

import logo from '../../assets/logo_jch.png';

export function HomePage() {
  const { user } = useAuth();

  return (
    <main className="min-h-screen bg-[#090909] text-white">

      {/* HERO */}
      <section className="flex justify-center px-8 pt-20 pb-20">

        <div className="flex w-full max-w-4xl flex-col items-center">

          <img
            src={logo}
            alt="Los Juegos con Hambre"
            className="mb-8 h-72 w-auto object-contain"
          />

          <p className="text-center text-sm font-semibold uppercase tracking-[0.35em] text-[#D4AF37]">
            Bienvenidos
          </p>

          <h1
            className="mt-4 text-center text-5xl font-bold leading-tight lg:text-6xl"
            style={{ fontFamily: 'Orbitron' }}
          >
            Los Juegos
            <br />
            con Hambre
          </h1>

          <p className="mt-8 max-w-3xl text-center text-xl leading-9 text-neutral-400">
            La plataforma de la comunidad para organizar cumpleaños,
            consultar el directorio de miembros y, próximamente,
            administrar juegos, eventos y mucho más.
          </p>

          <div className="mt-12 flex flex-wrap justify-center gap-5">

            {user ? (
              <Link
                to="/app"
                className="rounded-2xl bg-[#D4AF37] px-10 py-4 text-lg font-bold text-black transition hover:scale-105"
              >
                Entrar al panel
              </Link>
            ) : (
              <>
                <Link
                  to="/iniciar-sesion"
                  className="rounded-2xl bg-[#D4AF37] px-10 py-4 text-lg font-bold text-black transition hover:scale-105"
                >
                  Iniciar sesión
                </Link>

                <Link
                  to="/registro"
                  className="rounded-2xl border border-[#D4AF37] px-10 py-4 text-lg font-bold text-[#D4AF37] transition hover:bg-[#D4AF37] hover:text-black"
                >
                  Crear cuenta
                </Link>
              </>
            )}

          </div>

        </div>

      </section>

      {/* TARJETAS */}
      <section className="flex justify-center px-8 pb-24">

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">

          <Card
            icon="🎂"
            title="Cumpleaños"
          >
            Nunca vuelvas a olvidar una fecha importante del club.
          </Card>

          <Card
            icon="👥"
            title="Directorio"
          >
            Encuentra rápidamente a cualquier miembro de la comunidad.
          </Card>

          <Card
            icon="🎲"
            title="Juegos"
          >
            Muy pronto podrás consultar la ludoteca compartida y descubrir nuevos juegos.
          </Card>

          <Card
            icon="📅"
            title="Eventos"
          >
            Organiza reuniones, sesiones de juego y mantente al tanto de las próximas actividades.
          </Card>

        </div>

      </section>

    </main>
  );
}