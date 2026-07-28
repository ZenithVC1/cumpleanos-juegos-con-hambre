import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import { Card } from '../../components/ui/Card';

import { getDashboardData } from '../../features/dashboard/dashboard-service';

import {
  getBirthdays,
  type BirthdayMember,
} from '../../features/birthdays/birthday-service';

import {
  MONTHS,
  getNextBirthday,
  getDaysUntilBirthday,
} from '../../features/birthdays/birthday-utils';

export function DashboardPage() {
  const [memberCount, setMemberCount] = useState(0);
  const [nextBirthday, setNextBirthday] =
    useState<BirthdayMember | null>(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const dashboard = await getDashboardData();

      setMemberCount(dashboard.memberCount);

      const { data } = await getBirthdays();

      if (data) {
        setNextBirthday(getNextBirthday(data));
      }

      setLoading(false);
    }

    void load();
  }, []);

  if (loading) {
    return (
      <div className="py-24 text-center text-neutral-400">
        Cargando panel...
      </div>
    );
  }

  return (
    <div className="space-y-10">

      <section className="mx-auto max-w-4xl">

        <p className="text-center text-sm font-semibold uppercase tracking-[0.35em] text-[#D4AF37]">
          PANEL PRINCIPAL
        </p>

        <h1
          className="mt-2 text-center text-5xl font-bold text-white"
          style={{ fontFamily: 'Orbitron' }}
        >
          Bienvenido 👋
        </h1>

        <p className="mt-4 text-center text-lg text-neutral-400">
          Todo lo importante de Los Juegos con Hambre,
          reunido en un solo lugar.
        </p>

      </section>

      <section className="flex justify-center">

        <div className="grid gap-8 md:grid-cols-2">

          <Card
            icon="🎂"
            title="Próximo cumpleaños"
          >
            {nextBirthday ? (
              <>
                <p className="text-3xl font-bold text-white">
                  {nextBirthday.display_name}
                </p>

                <p className="mt-2 text-neutral-400">
                  {nextBirthday.birthday_day}{' '}
                  {MONTHS[nextBirthday.birthday_month!]}
                </p>

                <p className="mt-6 font-semibold text-[#D4AF37]">
                  {getDaysUntilBirthday(nextBirthday) === 0
                    ? '🎉 ¡Es hoy!'
                    : `Faltan ${getDaysUntilBirthday(nextBirthday)} día(s).`}
                </p>

                <Link
                  to="/app/cumpleanos"
                  className="mt-6 inline-block font-semibold text-[#D4AF37] hover:text-yellow-200"
                >
                  Ver todos →
                </Link>
              </>
            ) : (
              <p className="text-neutral-400">
                No hay cumpleaños registrados.
              </p>
            )}
          </Card>

          <Card
            icon="👥"
            title="Miembros registrados"
          >
            <p className="text-7xl font-black text-[#D4AF37]">
              {memberCount}
            </p>

            <p className="mt-4 text-neutral-400">
              Personas forman actualmente parte del club.
            </p>
          </Card>

          <Card
            icon="🎲"
            title="Juegos"
          >
            <p>
              Muy pronto podrás consultar la ludoteca,
              los juegos favoritos del club y estadísticas
              de uso.
            </p>
          </Card>

          <Card
            icon="📅"
            title="Eventos"
          >
            <p>
              Todavía no existen eventos programados.
            </p>
          </Card>

        </div>

      </section>

    </div>
  );
}