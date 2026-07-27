# Cumpleaños — Club de Juegos con Hambre

Aplicación web para consultar, administrar y celebrar los cumpleaños de los integrantes del Club de Juegos con Hambre.

> Estado actual: planificación de producto y arquitectura. Aún no hay aplicación implementada.

## Objetivo del proyecto

Centralizar en una experiencia sencilla y agradable el calendario de cumpleaños de aproximadamente 50 miembros del club. Las personas podrán saber rápidamente quién cumple años hoy, qué celebraciones vienen durante el mes y consultar el directorio de integrantes. Una o varias personas administradoras mantendrán los datos actualizados.

El primer alcance no pretende ser una red social ni un sistema complejo de eventos: prioriza una consulta rápida, datos correctos y una administración segura.

## Visión a largo plazo

**Juegos con Hambre** se diseñará como el portal oficial y punto de encuentro digital del grupo. El administrador de cumpleaños es el primer módulo porque resuelve una necesidad concreta, permite validar la experiencia de miembros y administración, y establece las bases de datos, privacidad y navegación del portal.

La visión no implica ampliar el alcance actual: **la versión 1.0 implementará únicamente el módulo de cumpleaños**. Los demás módulos se considerarán después de validar esa versión, con decisiones de producto independientes y sin comprometer fechas ni funcionalidades futuras.

La arquitectura por funcionalidades permitirá añadir módulos aislados —cada uno con sus rutas, casos de uso, contratos de datos, componentes y pruebas— sin rehacer la aplicación ni acoplarlos al código de cumpleaños. Los recursos compartidos (identidad, roles, miembros, diseño, navegación, auditoría y configuración) vivirán en capas y componentes comunes; las reglas propias permanecerán dentro de cada módulo. Un módulo nuevo se incorporará mediante un límite explícito de dominio y sus adaptadores, no extendiendo condicionalmente las pantallas existentes.

Posibles módulos futuros del portal:

- Cumpleaños.
- Calendario de reuniones.
- Eventos especiales.
- Torneos.
- Directorio de miembros.
- Galería de fotos.
- Votaciones.
- Anuncios.

## Tecnologías recomendadas

| Área | Elección | Motivo |
| --- | --- | --- |
| Framework | Next.js (App Router) | Rendimiento, enrutamiento, renderizado en servidor y despliegue simple. |
| Lenguaje | TypeScript | Modelos claros y menos errores al evolucionar el producto. |
| Interfaz | React + Tailwind CSS + shadcn/ui | Componentes accesibles, consistencia visual y desarrollo ágil. |
| Formularios y validación | React Hook Form + Zod | Validación tipada y mensajes de error claros. |
| Estado de servidor | TanStack Query, si hace falta cliente | Caché y sincronización explícita; evitar estado global prematuro. |
| Persistencia futura | Supabase (PostgreSQL, Auth y Storage) | Base de datos relacional, autenticación y reglas de acceso en una sola plataforma. |
| Fechas | date-fns | Operaciones de fecha pequeñas, localizables y predecibles. |
| Calidad | ESLint, Prettier, Vitest y Playwright | Estilo consistente y cobertura de lógica y flujos críticos. |
| CI/CD | GitHub Actions + Vercel | Revisiones automáticas y despliegues de vista previa. |

Mientras no se conecte Supabase, la interfaz usará un repositorio de datos local tipado (fixtures) detrás de una interfaz de servicio. Así, la sustitución por la base de datos no obliga a reescribir los componentes.

## Arquitectura

Se utilizará una arquitectura por capas y por funcionalidades:

```text
UI (páginas y componentes)
        ↓
Casos de uso / servicios de dominio
        ↓
Puerto de datos (MemberRepository)
        ↓
Adaptador actual: fixtures locales  →  Adaptador futuro: Supabase
```

- **Presentación:** rutas de Next.js y componentes reutilizables. No accede a datos directamente.
- **Dominio:** tipos, reglas de cumpleaños y casos de uso (por ejemplo, `getUpcomingBirthdays`).
- **Datos:** contratos de repositorio y adaptadores intercambiables.
- **Infraestructura:** cliente de Supabase, autenticación, variables de entorno y observabilidad cuando se incorpore el backend.

La aplicación separará claramente las rutas públicas de consulta de las rutas protegidas de administración. Las acciones de escritura se validarán tanto en el formulario como en el servidor.

Para sostener el crecimiento hacia el portal, `features/` será el límite principal de módulos: cumpleaños será el único módulo funcional de v1.0, mientras que los futuros módulos seguirán el mismo patrón (`features/<módulo>`, rutas dedicadas y repositorios propios). `components/ui`, `components/layout`, `lib` y los contratos transversales contendrán únicamente elementos compartidos. Las dependencias entre módulos pasarán por contratos o casos de uso compartidos, nunca por imports directos de componentes internos de otro módulo.

## Estructura de carpetas

```text
src/
  app/
    (public)/                 # Calendario, próximos cumpleaños y directorio
    (admin)/                  # Rutas protegidas de administración
    api/                      # Endpoints o route handlers, si son necesarios
    layout.tsx
    page.tsx
  components/
    ui/                       # Primitivas reutilizables de shadcn/ui
    birthdays/                # Calendario, tarjetas y listas del dominio
    members/                  # Directorio y formularios de miembros
    layout/                   # Navegación, encabezado y pie
  features/
    birthdays/                # Casos de uso, selectores y tipos de cumpleaños
    members/                  # Casos de uso, validaciones y contratos
    auth/                     # Guardas y servicios de sesión
    <future-module>/          # Módulos futuros, aislados con el mismo patrón
  lib/
    dates.ts                  # Utilidades de fecha puras
    constants.ts
    utils.ts
  data/
    repositories/             # Contratos y adaptadores local/Supabase
    fixtures/                 # Datos de ejemplo, solo durante el prototipo
  types/
  styles/
tests/
  unit/
  e2e/
supabase/
  migrations/                 # Se añadirá al incorporar la base de datos
```

## Componentes principales

- **Resumen de hoy:** muestra a quienes cumplen años en la fecha actual y una celebración destacada.
- **Próximos cumpleaños:** lista ordenada con días restantes, incluyendo cambios de año.
- **Calendario mensual:** vista de mes con indicadores de cumpleaños y selección de día.
- **Directorio de miembros:** búsqueda por nombre y consulta de perfil básico.
- **Ficha de miembro:** nombre, alias opcional, fecha de nacimiento, avatar opcional y notas administrativas.
- **Panel de administración:** altas, edición, baja lógica y gestión de visibilidad.
- **Formulario de miembro:** campos accesibles y validación de fecha, nombre y duplicados.
- **Autenticación y guardas:** restringe las operaciones administrativas según el rol.

## Flujo de navegación

```text
Inicio
 ├─ Hoy y próximos cumpleaños
 ├─ Calendario mensual
 └─ Directorio de miembros
      └─ Ficha de miembro

Administración (requiere inicio de sesión)
 ├─ Panel de miembros
 │    ├─ Crear miembro
 │    └─ Editar / archivar miembro
 └─ Configuración del club (futuro)
```

La navegación principal tendrá tres destinos públicos: **Inicio**, **Calendario** y **Miembros**. Las opciones administrativas aparecerán únicamente a las personas autorizadas.

## Diseño de la base de datos

Supabase se incorporará después de validar la interfaz. El modelo inicial propuesto en PostgreSQL es el siguiente:

| Tabla | Campos esenciales | Propósito |
| --- | --- | --- |
| `members` | `id`, `full_name`, `nickname`, `birth_date`, `avatar_url`, `is_active`, `created_at`, `updated_at` | Perfil y fecha de cumpleaños de cada integrante. |
| `profiles` | `id` (FK a `auth.users`), `display_name`, `role`, `created_at` | Datos y rol de quien accede al sistema. |
| `birthday_preferences` | `member_id`, `show_year`, `is_visible`, `updated_at` | Control de la visibilidad del perfil y edad. |
| `audit_log` | `id`, `actor_id`, `entity_type`, `entity_id`, `action`, `metadata`, `created_at` | Trazabilidad de cambios administrativos. |

Consideraciones:

- `birth_date` se guarda como `date`; la interfaz muestra día y mes y nunca calcula edad por defecto.
- `members.full_name` tendrá un índice para búsqueda; `birth_date` se indexará para consultas de calendario.
- `profiles.role` iniciará con `admin` y `viewer`. Las políticas RLS permitirán lectura solo de miembros visibles y escritura exclusivamente a `admin`.
- Las bajas serán lógicas mediante `is_active`; los registros históricos y auditoría se preservan.
- Las URLs de avatar, si se habilitan, se almacenarán en Supabase Storage con reglas específicas de acceso.

## Funcionalidades

### Primer alcance

- Ver cumpleaños del día y próximos cumpleaños.
- Consultar calendario mensual.
- Buscar y filtrar el directorio de integrantes.
- Crear, editar y archivar miembros desde un área administrativa.
- Validar datos, evitar duplicados razonables y mostrar estados vacíos.
- Diseño adaptable a móvil, escritorio y lectores de pantalla.

### Posteriores

- Inicio de sesión y roles con Supabase Auth.
- Notificaciones o recordatorios configurables.
- Avatares e identidad visual del club.
- Exportación e importación de miembros mediante CSV.
- Integración opcional con calendario externo.
- Bitácora de cambios para administradores.

## Roadmap

| Versión | Enfoque | Entregables |
| --- | --- | --- |
| **v0.1** | Prototipo navegable con datos locales | Base de Next.js, design system, rutas públicas, fixtures y vistas de inicio/calendario/directorio. |
| **v0.2** | Administración local completa | Formularios, validación, CRUD sobre adaptador local, búsqueda, filtros, pruebas unitarias y de interfaz. |
| **v0.3** | Persistencia y seguridad | Supabase, migraciones, autenticación, RLS, roles, datos de migración y pruebas end-to-end críticas. |
| **v1.0** | Producto estable | Accesibilidad revisada, rendimiento, observabilidad básica, CI/CD, documentación operativa y despliegue de producción. |

**Límite de v1.0:** esta versión implementará únicamente el módulo de cumpleaños; no incorpora módulos futuros del portal.

## Buenas prácticas de desarrollo

- Trabajar en ramas pequeñas con commits descriptivos y revisables.
- Mantener TypeScript estricto; evitar `any` y validar entradas externas con Zod.
- Escribir componentes accesibles: HTML semántico, navegación por teclado, foco visible y contraste suficiente.
- Diseñar primero para móvil y comprobar los estados de carga, error y ausencia de datos.
- Mantener las reglas de negocio como funciones puras y probadas, especialmente fechas y cálculo de próximos cumpleaños.
- No acoplar los componentes a Supabase; usar contratos de repositorio y adaptadores.
- Proteger secretos en variables de entorno; nunca versionar `.env.local` ni credenciales.
- Aplicar mínimo privilegio en Supabase RLS y registrar acciones administrativas relevantes.
- Ejecutar lint, pruebas y revisión visual antes de fusionar cambios.
- Documentar decisiones de arquitectura y cambios de alcance en `PROJECT_PLAN.md`.

## Próximo paso

Revisar y aprobar este plan. Tras la aprobación, se iniciará **v0.1** con la estructura base y las primeras pantallas usando datos de ejemplo.
