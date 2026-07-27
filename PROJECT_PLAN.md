# Plan de construcción

## 1. Principios y límites del primer producto

El producto resolverá una necesidad acotada: que el club pueda recordar y consultar cumpleaños sin depender de hojas de cálculo dispersas o mensajes manuales. Se diseñará para unas 50 personas, pero sin introducir decisiones que impidan crecer a varios cientos.

Las fechas de nacimiento son datos personales. La aplicación mostrará por defecto solo día y mes; el año no será público. Solo el rol administrativo podrá crear, modificar o archivar registros. No se implementarán notificaciones, eventos ni integración con calendarios hasta que el flujo principal sea fiable.

## Visión a largo plazo

**Juegos con Hambre** podrá evolucionar de administrador de cumpleaños a portal oficial del grupo. Esta visión define cómo estructuraremos el sistema, no un compromiso de implementar todos sus módulos ahora: **v1.0 incluye únicamente el módulo de cumpleaños**.

El portal futuro podrá incluir los siguientes módulos, sujetos a descubrimiento, priorización y diseño propios:

- Cumpleaños.
- Calendario de reuniones.
- Eventos especiales.
- Torneos.
- Directorio de miembros.
- Galería de fotos.
- Votaciones.
- Anuncios.

Cada módulo tendrá un límite de dominio propio: rutas, componentes, casos de uso, validaciones, repositorios y pruebas bajo `features/<módulo>`. Los elementos compartidos —identidad y roles, perfil de miembro, navegación, diseño, auditoría y configuración— se expondrán como contratos o servicios transversales. De esta manera, la adición de un módulo nuevo no obliga a modificar la lógica de cumpleaños ni a rehacer las pantallas existentes.

### Criterios de éxito de v0.1

- Una persona puede identificar los cumpleaños de hoy en menos de cinco segundos.
- Una persona puede consultar los próximos cumpleaños y el mes completo desde móvil.
- El prototipo usa datos de ejemplo verosímiles, sin información personal real.
- La futura conexión a Supabase puede sustituir el origen de datos sin cambiar la interfaz pública.

## 2. Decisiones de arquitectura

### Frontend

Se iniciará un proyecto de Next.js con App Router, TypeScript estricto y Tailwind CSS. La mayoría de las pantallas se renderizarán en el servidor cuando sea posible. Los componentes cliente se reservarán para interacción: filtros, búsqueda, diálogo de formulario y calendario.

El diseño se basará en tokens simples (color, espaciado, radio y tipografía) y componentes de shadcn/ui. Esto evita construir primitivas complejas desde cero y mantiene una estética coherente.

### Dominio y datos

El tipo central será `Member`. Contendrá una fecha de nacimiento completa para administración, pero los selectores de presentación expondrán el día y mes necesarios para cada vista. Los casos de uso operarán contra un contrato `MemberRepository`.

```ts
interface MemberRepository {
  list(filters?: MemberFilters): Promise<Member[]>;
  findById(id: string): Promise<Member | null>;
  create(input: CreateMemberInput): Promise<Member>;
  update(id: string, input: UpdateMemberInput): Promise<Member>;
  archive(id: string): Promise<void>;
}
```

Durante v0.1 y v0.2, `LocalMemberRepository` servirá fixtures o una persistencia local de desarrollo. En v0.3, `SupabaseMemberRepository` aplicará el mismo contrato. Los componentes no conocerán cuál se está usando.

### Extensibilidad por módulos

`features/` será la frontera de módulos del portal. Dentro de cada módulo, la presentación depende de sus casos de uso y estos de contratos de datos, igual que en cumpleaños. Solo los contratos explícitamente compartidos podrán cruzar fronteras; un módulo no importará componentes internos, mutará datos ajenos ni impondrá sus reglas de negocio a otro.

La navegación se compondrá a partir de una configuración de módulos habilitados. En v1.0 esa configuración expondrá solo cumpleaños. Cuando se apruebe un módulo futuro, se agregará a la navegación y se activará gradualmente sin alterar las URLs ni permisos existentes.

### Fechas

Las fechas exigen reglas explícitas:

- El orden de próximos cumpleaños considera el año actual y cruza al siguiente cuando sea necesario.
- El 29 de febrero tendrá una política documentada y probada para años no bisiestos (propuesta: celebrarlo el 28 de febrero).
- Las comparaciones se realizarán con una zona horaria configurada para el club; se evitará usar conversiones implícitas de `Date` para fechas sin hora.
- La edad no se mostrará ni se almacenará como dato derivado.

## 3. Modelo funcional

| Área | Responsabilidad | Prioridad |
| --- | --- | --- |
| Cumpleaños | Cumpleaños de hoy, próximos y calendario mensual | Alta; único módulo de v1.0 |
| Inicio | Cumpleaños de hoy, próximos y enlace al calendario | Alta |
| Calendario | Vista mensual, indicador por día y detalle seleccionado | Alta |
| Directorio | Búsqueda por nombre o alias y acceso a ficha | Alta |
| Administración | Alta, edición y archivado de miembros | Alta, desde v0.2 |
| Autenticación | Identidad, rol y protección de rutas | Alta, desde v0.3 |
| Preferencias | Visibilidad y reglas de datos personales | Media |
| Importación/exportación | Operación inicial y respaldo manual | Media |
| Recordatorios | Avisos antes de cumpleaños | Baja |

## 4. Plan por versiones

### v0.1 — Prototipo público con fixtures

1. Inicializar Next.js, TypeScript, ESLint, Prettier, Tailwind y la configuración de pruebas.
2. Crear tokens visuales, layout global y navegación responsive.
3. Definir los modelos `Member`, entradas de datos y el contrato de repositorio.
4. Construir fixtures que cubran casos normales, cumpleaños del día, cambio de año y 29 de febrero.
5. Implementar utilidades puras de fecha con pruebas unitarias.
6. Crear las rutas Inicio, Calendario, Directorio y Ficha de miembro.
7. Añadir estados vacío, carga y error simulados donde aplique.
8. Ejecutar una revisión básica de accesibilidad y dispositivos pequeños.

**Salida:** demostración navegable sin escritura ni autenticación.

### v0.2 — Administración y calidad de interacción

1. Crear el área administrativa y una guarda temporal de desarrollo.
2. Implementar formulario de miembro con React Hook Form y esquema Zod.
3. Añadir creación, edición y archivado usando el adaptador local.
4. Implementar búsqueda, filtros, confirmaciones y mensajes de éxito/error.
5. Añadir pruebas de componentes y flujos e2e de consulta y edición.
6. Mejorar comportamiento de foco, teclado y anuncios de cambios.

**Salida:** prototipo administrable completamente en entorno local.

### v0.3 — Supabase y seguridad

1. Diseñar migraciones y sembrado de desarrollo para las tablas propuestas.
2. Configurar Supabase Auth y `profiles` con roles.
3. Implementar RLS y probar que un `viewer` no puede modificar registros.
4. Crear `SupabaseMemberRepository` y eliminar dependencias del adaptador local en producción.
5. Añadir auditoría de escrituras administrativas.
6. Preparar importación CSV validada para la carga inicial, si el club lo necesita.
7. Gestionar variables de entorno para desarrollo, vista previa y producción.

**Salida:** aplicación persistente con acceso controlado.

### v1.0 — Preparación para producción

1. Completar pruebas de rutas públicas, administración, permisos y casos de fecha.
2. Revisar rendimiento, metadatos, mensajes de error y recuperación ante fallos.
3. Realizar auditoría de accesibilidad con teclado, lector de pantalla y contraste.
4. Configurar GitHub Actions para lint, pruebas y build en cada pull request.
5. Desplegar en Vercel con entornos separados y validar el flujo de datos real.
6. Documentar operación: alta de administradores, respaldo, recuperación y soporte.

**Salida:** versión estable y operable por el club.

**Límite de v1.0:** esta versión se limita explícitamente al módulo de cumpleaños. Los módulos de calendario de reuniones, eventos, torneos, galería, votaciones y anuncios permanecen fuera de v1.0.

## 5. Diseño de datos y seguridad futura

### Reglas de integridad

- `full_name` es obligatorio y se normaliza para búsquedas.
- `birth_date` es obligatoria y no puede estar en el futuro.
- Se alertará, pero no se bloqueará automáticamente, ante coincidencias de nombre y día/mes; puede haber homónimos.
- Un miembro archivado no aparece en listas públicas ni en los próximos cumpleaños.
- Un registro de auditoría se escribe al crear, editar, archivar o cambiar visibilidad.

### Roles iniciales

| Rol | Consultar visibles | Crear/editar | Archivar | Configurar roles |
| --- | --- | --- | --- | --- |
| `viewer` | Sí | No | No | No |
| `admin` | Sí | Sí | Sí | Sí |

La configuración de roles solo se expondrá cuando sea necesaria; al inicio puede realizarse de forma controlada desde Supabase para reducir superficie de riesgo.

## 6. Estrategia de pruebas

- **Unitarias (Vitest):** orden de cumpleaños, años bisiestos, validadores y selectores.
- **Componentes:** formulario, resultados de búsqueda, calendario y estados de error.
- **End-to-end (Playwright):** consultar próximos cumpleaños; buscar un miembro; crear, editar y archivar como admin; bloqueo de escritura como viewer.
- **Manual:** Chrome, Firefox y Safari recientes; ancho móvil; teclado; lector de pantalla; contraste.

Cada cambio debe pasar lint, comprobación de tipos y las pruebas aplicables. Un bug de fecha debe acompañarse de una prueba de regresión.

## 7. Convenciones de trabajo

- Nombres de archivos en `kebab-case`; componentes en `PascalCase`; variables y funciones en `camelCase`.
- Un componente tiene una responsabilidad y se acompaña de props tipadas.
- No se usan valores de configuración, secretos ni URLs de producción codificados en el cliente.
- Se prefieren funciones puras y composición a estado global.
- Las solicitudes de cambio se revisan por alcance, accesibilidad y seguridad de datos personales.
- Las decisiones relevantes se registran en este documento o en ADRs cortos dentro de `docs/adr/` cuando el proyecto lo requiera.

## 8. Riesgos y mitigaciones

| Riesgo | Mitigación |
| --- | --- |
| Exponer información personal | Mínima información pública, RLS, visibilidad configurable y sin edad por defecto. |
| Errores de zona horaria o fechas | Funciones de fecha centralizadas, pruebas de cambio de año y política de 29 de febrero. |
| Aumentar el alcance sin validar valor | Respetar el roadmap y priorizar el flujo consulta → administración → persistencia. |
| Acoplamiento prematuro a proveedor | Contrato de repositorio y adaptadores independientes. |
| Experiencia pobre en móvil | Diseño mobile-first y revisión visual obligatoria antes de cada versión. |
| Crecimiento desordenado hacia el portal | Límites por módulo, contratos transversales explícitos y activación de módulos solo tras su priorización. |

## 9. Definición de terminado por versión

Una versión se considera terminada cuando sus flujos principales están implementados, probados y documentados; no hay errores críticos conocidos; sus rutas son accesibles con teclado; y el build de producción se completa sin advertencias relevantes. La aceptación final se hará con una persona del club utilizando datos de prueba antes de introducir datos reales.
