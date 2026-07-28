import { useEffect, useState } from 'react';

import { Card } from '../../components/ui/Card';

import {
  getBirthdays,
  type BirthdayMember,
} from '../../features/birthdays/birthday-service';

import {
  MONTHS,
  sortBirthdays,
  getTodayBirthdays,
  getNextBirthday,
  getDaysUntilBirthday,
} from '../../features/birthdays/birthday-utils';

export function BirthdaysPage() {
  const [members, setMembers] = useState<BirthdayMember[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const { data } = await getBirthdays();

      if (data) {
        setMembers(sortBirthdays(data));
      }

      setLoading(false);
    }

    void load();
  }, []);

  if (loading) {
    return (
      <div className="py-24 text-center text-neutral-400">
        Cargando cumpleaños...
      </div>
    );
  }

  const todayBirthdays = getTodayBirthdays(members);
  const nextBirthday = getNextBirthday(members);

  return (
    <div className="space-y-10">
      <section>
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#D4AF37]">
          CUMPLEAÑOS
        </p>

        <h1
          className="mt-2 text-5xl font-bold text-white"
          style={{ fontFamily: 'Orbitron' }}
        >
          Calendario del club
        </h1>

        <p className="mt-4 text-lg text-neutral-400">
          Consulta los cumpleaños de todos los miembros de Los Juegos con Hambre.
        </p>
      </section>

      <div className="grid gap-8 lg:grid-cols-2">
        <Card
          icon="🎉"
          title="Hoy cumplen años"
        >
          {todayBirthdays.length === 0 ? (
            <p className="text-neutral-400">
              Nadie cumple años hoy.
            </p>
          ) : (
            <div className="space-y-4">
              {todayBirthdays.map((member) => (
                <div
                  key={member.id}
                  className="rounded-xl bg-black/20 p-4"
                >
                  <p className="text-xl font-semibold text-white">
                    {member.display_name}
                  </p>

                  <p className="mt-1 text-[#D4AF37]">
                    🎂 ¡Feliz cumpleaños!
                  </p>
                </div>
              ))}
            </div>
          )}
        </Card>

        <Card
          icon="🎈"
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
            </>
          ) : (
            <p className="text-neutral-400">
              No hay cumpleaños registrados.
            </p>
          )}
        </Card>
      </div>

      <Card
        icon="📅"
        title="Todos los cumpleaños"
      >
        {members.length === 0 ? (
          <p className="text-neutral-400">
            No hay miembros registrados.
          </p>
        ) : (
          <div className="divide-y divide-yellow-700/20">
            {members.map((member) => (
              <div
                key={member.id}
                className="flex items-center justify-between py-5"
              >
                <div>
                  <p className="text-lg font-semibold text-white">
                    {member.display_name}
                  </p>
                </div>

                <div className="text-right">
                  <p className="text-[#D4AF37] font-semibold">
                    {member.birthday_day}{' '}
                    {MONTHS[member.birthday_month!]}
                  </p>

                  <p className="text-sm text-neutral-500">
                    {getDaysUntilBirthday(member) === 0
                      ? 'Hoy'
                      : `${getDaysUntilBirthday(member)} día(s)`}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}