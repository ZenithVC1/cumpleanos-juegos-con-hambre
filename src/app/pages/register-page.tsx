import { NavLink } from 'react-router-dom';
import { PagePlaceholder } from '../../components/ui/page-placeholder';

export function RegisterPage() {
  return (
    <PagePlaceholder
      description="El registro con código de invitación se habilitará cuando se conecte la capa de autenticación segura."
      eyebrow="Acceso privado"
      title="Crear una cuenta"
    >
      <p>¿Ya tienes cuenta?</p>
      <NavLink
        className="mt-4 inline-flex font-semibold text-orange-800 underline-offset-4 hover:underline"
        to="/iniciar-sesion"
      >
        Volver a iniciar sesión
      </NavLink>
    </PagePlaceholder>
  );
}
