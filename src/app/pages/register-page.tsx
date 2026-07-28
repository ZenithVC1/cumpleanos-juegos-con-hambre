import { FormEvent, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { register } from '../../features/auth/auth-service';

export function RegisterPage() {
  const navigate = useNavigate();

  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setLoading(true);
    setError('');

    const { error } = await register({
      displayName,
      email,
      password,
    });

    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    navigate('/iniciar-sesion');
  }

  return (
    <div className="rounded-3xl border border-yellow-700/40 bg-[#171717] p-8 shadow-2xl">

      <h1
        className="mb-8 text-center text-3xl font-bold"
        style={{ fontFamily: 'Orbitron' }}
      >
        Crear cuenta
      </h1>

      <form
        onSubmit={handleSubmit}
        className="space-y-5"
      >

        <div>
          <label className="mb-2 block text-sm text-neutral-300">
            Nombre para mostrar
          </label>

          <input
            type="text"
            placeholder="Ej. Mauricio"
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            required
            className="
              w-full
              rounded-xl
              border
              border-neutral-700
              bg-[#101010]
              px-4
              py-3
              text-white
              outline-none
              transition
              focus:border-[#D4AF37]
            "
          />
        </div>

        <div>
          <label className="mb-2 block text-sm text-neutral-300">
            Correo electrónico
          </label>

          <input
            type="email"
            placeholder="correo@ejemplo.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="
              w-full
              rounded-xl
              border
              border-neutral-700
              bg-[#101010]
              px-4
              py-3
              text-white
              outline-none
              transition
              focus:border-[#D4AF37]
            "
          />
        </div>

        <div>
          <label className="mb-2 block text-sm text-neutral-300">
            Contraseña
          </label>

          <input
            type="password"
            placeholder="Mínimo 6 caracteres"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="
              w-full
              rounded-xl
              border
              border-neutral-700
              bg-[#101010]
              px-4
              py-3
              text-white
              outline-none
              transition
              focus:border-[#D4AF37]
            "
          />
        </div>

        {error && (
          <div className="rounded-xl border border-red-800 bg-red-950/40 p-3 text-sm text-red-300">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="
            w-full
            rounded-xl
            bg-[#D4AF37]
            py-3
            font-semibold
            text-black
            transition
            hover:brightness-110
            disabled:cursor-not-allowed
            disabled:opacity-50
          "
        >
          {loading ? 'Creando cuenta...' : 'Crear cuenta'}
        </button>

      </form>

      <div className="mt-8 border-t border-neutral-800 pt-6 text-center">

        <p className="text-neutral-400">
          ¿Ya tienes una cuenta?
        </p>

        <Link
          to="/iniciar-sesion"
          className="
            mt-3
            inline-block
            font-semibold
            text-[#D4AF37]
            transition
            hover:text-yellow-200
          "
        >
          Iniciar sesión
        </Link>

      </div>

    </div>
  );
}