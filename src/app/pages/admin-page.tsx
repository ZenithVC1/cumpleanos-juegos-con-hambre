import { useEffect, useMemo, useState } from 'react';

import { Card } from '../../components/ui/Card';

import {
  getProfiles,
  updateProfile,
  type Profile,
} from '../../features/profile/profile-service';

const MONTHS = [
  'Enero',
  'Febrero',
  'Marzo',
  'Abril',
  'Mayo',
  'Junio',
  'Julio',
  'Agosto',
  'Septiembre',
  'Octubre',
  'Noviembre',
  'Diciembre',
];

type EditableProfile = Profile & {
  birthday_day: number;
  birthday_month: number;
};

export function AdminPage() {
  const [profiles, setProfiles] = useState<EditableProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
const [savingId, setSavingId] = useState<string | null>(null);

const [message, setMessage] = useState<{
  id: string;
  type: 'success' | 'error';
  text: string;
} | null>(null);

  useEffect(() => {
    async function loadProfiles() {
      const { data, error } = await getProfiles();

      if (!error && data) {
        setProfiles(
          data.map((profile) => ({
            ...profile,
            birthday_day: profile.birthday_day ?? 1,
            birthday_month: profile.birthday_month ?? 1,
          }))
        );
      }

      setLoading(false);
    }

    void loadProfiles();
  }, []);

  const filteredProfiles = useMemo(() => {
    return profiles.filter((profile) => {
      const text = search.toLowerCase();

      return (
        profile.display_name.toLowerCase().includes(text) ||
        profile.username.toLowerCase().includes(text)
      );
    });
  }, [profiles, search]);

  const totalMembers = profiles.length;

  const totalAdmins = profiles.filter(
    (profile) => profile.role === 'admin'
  ).length;

  const totalActive = profiles.filter(
    (profile) => profile.is_active
  ).length;

  const totalInactive = totalMembers - totalActive;

async function saveProfile(profile: EditableProfile) {
  setSavingId(profile.id);

  setMessage(null);

  const { error } = await updateProfile(profile.id, {
    role: profile.role,
    birthday_day: profile.birthday_day,
    birthday_month: profile.birthday_month,
    is_active: profile.is_active,
  });

  if (error) {
    setMessage({
      id: profile.id,
      type: 'error',
      text: error.message,
    });
  } else {
    setMessage({
      id: profile.id,
      type: 'success',
      text: 'Cambios guardados correctamente.',
    });
  }

  setSavingId(null);
}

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
          ADMINISTRACIÓN
        </p>

        <h1
          className="mt-2 text-center text-5xl font-bold"
          style={{ fontFamily: 'Orbitron' }}
        >
          Panel del club
        </h1>

        <p className="mt-4 text-center text-lg text-neutral-400">
          Administra miembros, permisos y configuración de la comunidad.
        </p>

      </section>

      <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

        <Card
          icon="👥"
          title="Miembros"
        >
          <p className="text-5xl font-bold">
            {totalMembers}
          </p>
        </Card>

        <Card
          icon="🛡️"
          title="Administradores"
        >
          <p className="text-5xl font-bold">
            {totalAdmins}
          </p>
        </Card>

        <Card
          icon="✅"
          title="Activos"
        >
          <p className="text-5xl font-bold">
            {totalActive}
          </p>
        </Card>

        <Card
          icon="⛔"
          title="Inactivos"
        >
          <p className="text-5xl font-bold">
            {totalInactive}
          </p>
        </Card>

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

      <section className="grid gap-8 lg:grid-cols-2">

        {filteredProfiles.map((profile, index) => (

          <Card
            key={profile.id}
            icon="👤"
            title={profile.display_name}
          >

            <div className="space-y-5">

              <div>

                <p className="text-sm uppercase tracking-wide text-neutral-500">
                  Usuario
                </p>

                <p className="mt-1 font-medium">
                  @{profile.username}
                </p>

              </div>

              <div>

                <p className="mb-2 text-sm uppercase tracking-wide text-neutral-500">
                  Rol
                </p>

                <select
                  value={profile.role}
                  onChange={(e) => {
                    const updated = [...profiles];

                    updated[index].role = e.target.value as
                      | 'admin'
                      | 'member';

                    setProfiles(updated);
                  }}
                  className="w-full rounded-xl border border-yellow-700/30 bg-[#111111] px-3 py-3"
                >
                  <option value="member">
                    Miembro
                  </option>

                  <option value="admin">
                    Administrador
                  </option>

                </select>

              </div>

              <div>

                <p className="mb-2 text-sm uppercase tracking-wide text-neutral-500">
                  Cumpleaños
                </p>

                <div className="flex gap-3">

                  <select
                    value={profile.birthday_day}
                    onChange={(e) => {
                      const updated = [...profiles];

                      updated[index].birthday_day = Number(
                        e.target.value
                      );

                      setProfiles(updated);
                    }}
                    className="flex-1 rounded-xl border border-yellow-700/30 bg-[#111111] px-3 py-3"
                  >
                    {Array.from(
                      { length: 31 },
                      (_, i) => i + 1
                    ).map((day) => (
                      <option
                        key={day}
                        value={day}
                      >
                        {day}
                      </option>
                    ))}
                  </select>

                  <select
                    value={profile.birthday_month}
                    onChange={(e) => {
                      const updated = [...profiles];

                      updated[index].birthday_month = Number(
                        e.target.value
                      );

                      setProfiles(updated);
                    }}
                    className="flex-[2] rounded-xl border border-yellow-700/30 bg-[#111111] px-3 py-3"
                  >
                    {MONTHS.map((month, monthIndex) => (
                      <option
                        key={month}
                        value={monthIndex + 1}
                      >
                        {month}
                      </option>
                    ))}
                  </select>

                </div>

              </div>

              <div>

                <p className="mb-2 text-sm uppercase tracking-wide text-neutral-500">
                  Estado
                </p>

                <label className="flex items-center gap-3">

                  <input
                    type="checkbox"
                    checked={profile.is_active}
                    onChange={(e) => {
                      const updated = [...profiles];

                      updated[index].is_active =
                        e.target.checked;

                      setProfiles(updated);
                    }}
                  />

                  <span>
                    Usuario activo
                  </span>

                </label>

              </div>

              <div>

                <p className="text-sm uppercase tracking-wide text-neutral-500">
                  Miembro desde
                </p>

                <p className="mt-1">
                  {new Date(
                    profile.created_at
                  ).toLocaleDateString('es-MX')}
                </p>

              </div>

                    {message?.id === profile.id && (

  <div
    className={
      message.type === 'success'
        ? 'rounded-xl border border-green-500/30 bg-green-500/10 p-3 text-green-300'
        : 'rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-red-300'
    }
  >
    {message.text}
  </div>

)}

<button
  onClick={() => saveProfile(profile)}
  disabled={savingId === profile.id}
  className="w-full rounded-xl bg-[#D4AF37] px-5 py-3 font-semibold text-black transition hover:brightness-110 disabled:opacity-60"
>
  {savingId === profile.id
    ? 'Guardando...'
    : 'Guardar cambios'}
</button>

            </div>

          </Card>

        ))}

      </section>

    </div>
  );
}