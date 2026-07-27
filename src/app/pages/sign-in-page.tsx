import { NavLink } from 'react-router-dom';
import { PagePlaceholder } from '../../components/ui/page-placeholder';

export function SignInPage() {
  return (
    <PagePlaceholder
      description="La autenticación privada se conectará en una etapa posterior."
      eyebrow="Acceso privado"
      title="Iniciar sesión"
    >
      <p>¿Aún no tienes cuenta?</p>
      <NavLink
        className="mt-4 inline-flex font-semibold text-orange-800 underline-offset-4 hover:underline"
        to="/registro"
      >
        Crear una cuenta con invitación
      </NavLink>
    </PagePlaceholder>
  );
}
