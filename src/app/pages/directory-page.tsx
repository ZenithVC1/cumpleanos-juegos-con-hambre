import { useEffect, useMemo, useState } from 'react';

import { Card } from '../../components/ui/Card';

import {
  getVisibleProfiles,
  type Profile,
} from '../../features/profile/profile-service';

import { MONTHS } from '../../features/birthdays/birthday-utils';

export function DirectoryPage() {
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const { data } = await getVisibleProfiles();

      if (data) {
        setProfiles(data);
      }

      setLoading(false);
    }

    void load();
  }, []);

  const filteredProfiles = useMemo(() => {
    return profiles.filter((profile) =>
      profile.display_name
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [profiles, search]);

  if (loading) {
    return (
      <div className="py-24 text-center text-neutral-400">
        Cargando miembros...
      </div>
    );
  }

  return (
    <div className="space-y-10">

      <section className="mx-auto max-w-4xl">

        <p className="text-center text-sm font-semibold uppercase tracking-[0.35em] text-[#D4AF37]">
          COMUNIDAD
        </p>

        <h1
          className="mt-2 text-center text-5xl font-bold"
          style={{ fontFamily: 'Orbitron' }}
        >
          Directorio de miembros
        </h1>

        <p className="mt-4 text-center text-lg text-neutral-400">
          Explora a todos los integrantes de Los Juegos con Hambre.
        </p>

      </section>

      <div className="flex justify-center">

        <input
          type="text"
          placeholder="Buscar miembro..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full max-w-xl rounded-xl border border-yellow-700/30 bg-[#171717] px-5 py-4 text-white outline-none transition focus:border-[#D4AF37]"
        />

      </div>

      {filteredProfiles.length === 0 ? (
        <p className="text-center text-neutral-500">
          No se encontraron miembros.
        </p>
      ) : (
        <div className="flex justify-center">

          <div className="grid gap-8 md:grid-cols-2">

            {filteredProfiles.map((profile) => (
              <Card
                key={profile.id}
                icon="👤"
                title={profile.display_name}
              >
                <div className="space-y-3">

                  <p>
                    <span className="font-semibold text-[#D4AF37]">
                      Rol:
                    </span>{' '}
                    {profile.role}
                  </p>

                  <p>
                    <span className="font-semibold text-[#D4AF37]">
                      Cumpleaños:
                    </span>{' '}
                    {profile.birthday_day &&
                    profile.birthday_month
                      ? `${profile.birthday_day} ${
                          MONTHS[profile.birthday_month]
                        }`
                      : 'No registrado'}
                  </p>

                </div>
              </Card>
            ))}

          </div>

        </div>
      )}

    </div>
  );
}