import { useEffect, useState } from 'react';

import { Card } from '../../components/ui/Card';

import {
  getMyProfile,
  updateBirthday,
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

export function ProfilePage() {
  const [profile, setProfile] = useState<Profile | null>(null);

  const [day, setDay] = useState(1);
  const [month, setMonth] = useState(1);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    async function loadProfile() {
      const { data, error } = await getMyProfile();

      if (error) {
        setError(error.message);
      } else if (data) {
        setProfile(data);
        setDay(data.birthday_day ?? 1);
        setMonth(data.birthday_month ?? 1);
      }

      setLoading(false);
    }

    void loadProfile();
  }, []);

  async function saveBirthday() {
    setSaving(true);
    setError('');
    setSuccess('');

    const { error } = await updateBirthday(day, month);

    if (error) {
      setError(error.message);
    } else {
      setSuccess('Cumpleaños actualizado correctamente.');
    }

    setSaving(false);
  }

  if (loading) {
    return (
      <div className="py-24 text-center text-neutral-400">
        Cargando perfil...
      </div>
    );
  }

  if (error && !profile) {
    return (
      <div className="rounded-2xl border border-red-500/30 bg-red-950/20 p-6 text-center text-red-300">
        {error}
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="py-24 text-center text-neutral-500">
        No se encontró el perfil.
      </div>
    );
  }

  return (
    <div className="space-y-10">

      <section className="mx-auto max-w-4xl">

        <p className="text-center text-sm font-semibold uppercase tracking-[0.35em] text-[#D4AF37]">
          MI CUENTA
        </p>

        <h1
          className="mt-2 text-center text-5xl font-bold"
          style={{ fontFamily: 'Orbitron' }}
        >
          Mi Perfil
        </h1>

        <p className="mt-4 text-center text-lg text-neutral-400">
          Administra la información de tu cuenta.
        </p>

      </section>

      <section className="flex justify-center">

        <Card
          icon="🪪"
          title={profile.display_name}
        >

          <div className="space-y-6">

            <div>

              <p className="text-sm uppercase tracking-wide text-neutral-500">
                Rol
              </p>

              <p className="mt-1 text-lg">
                {profile.role}
              </p>

            </div>

            <div>

              <p className="mb-3 text-sm uppercase tracking-wide text-neutral-500">
                Cumpleaños
              </p>

              <div className="flex gap-3">

                <select
                  value={day}
                  onChange={(e) => setDay(Number(e.target.value))}
                  className="flex-1 rounded-xl border border-yellow-700/30 bg-[#111111] px-3 py-3 outline-none transition focus:border-[#D4AF37]"
                >
                  {Array.from({ length: 31 }, (_, i) => i + 1).map((d) => (
                    <option
                      key={d}
                      value={d}
                    >
                      {d}
                    </option>
                  ))}
                </select>

                <select
                  value={month}
                  onChange={(e) => setMonth(Number(e.target.value))}
                  className="flex-[2] rounded-xl border border-yellow-700/30 bg-[#111111] px-3 py-3 outline-none transition focus:border-[#D4AF37]"
                >
                  {MONTHS.map((monthName, index) => (
                    <option
                      key={monthName}
                      value={index + 1}
                    >
                      {monthName}
                    </option>
                  ))}
                </select>

              </div>

            </div>

            <button
              onClick={saveBirthday}
              disabled={saving}
              className="w-full rounded-xl bg-[#D4AF37] px-5 py-3 font-semibold text-black transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {saving
                ? 'Guardando...'
                : 'Guardar cumpleaños'}
            </button>

            {success && (
              <div className="rounded-xl border border-green-500/30 bg-green-500/10 p-3 text-center text-green-300">
                {success}
              </div>
            )}

            {error && (
              <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-center text-red-300">
                {error}
              </div>
            )}

            <div>

              <p className="text-sm uppercase tracking-wide text-neutral-500">
                Miembro desde
              </p>

              <p className="mt-1">
                {new Date(profile.created_at).toLocaleDateString('es-MX')}
              </p>

            </div>

          </div>

        </Card>

      </section>

    </div>
  );
}