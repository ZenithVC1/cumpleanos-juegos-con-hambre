# Changelog

Historial oficial de cambios del proyecto **Juegos con Hambre**. Se actualiza al concluir cada etapa importante.

## 2026-07-26 — Fase 2A: diseño de base de datos

### Implementado

- Migración versionada para `profiles`, `games`, `user_games`, `invitation_codes` y `audit_log`.
- Relaciones, claves, restricciones de integridad, índices y marcas de tiempo.
- Roles `admin` y `member`, y políticas RLS iniciales para perfiles, juegos, favoritos, invitaciones y auditoría.
- Límite de cinco juegos favoritos por miembro mediante posiciones únicas del 1 al 5.
- Estados de códigos de invitación (`active`, `used`, `disabled`) con trazabilidad de creación, uso, creador y usuario que lo canjea.

### Decisiones de arquitectura

- `auth.users` de Supabase es la tabla canónica de identidad; `public.profiles` contiene exclusivamente los datos de aplicación.
- Los códigos no guardan el valor utilizable, solo un hash SHA-256 y un prefijo para identificarlo en el panel administrativo.
- El acceso de miembros se limita a su propio perfil y sus juegos; las operaciones administrativas se protegen con RLS y `public.is_admin()`.
- La migración está versionada pero no se ha aplicado a ningún proyecto Supabase remoto.

### Correcciones importantes

- Se adopta el nombre `user_games` para la relación normalizada entre perfiles y juegos, en lugar del nombre provisional `member_favorite_games`.
