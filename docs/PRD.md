# Habit Quest — PRD

## Contexto y problema

El usuario ya tiene el conocimiento y las herramientas para seguir su plan de hábitos (nutricionista, báscula, pulsera que anota comidas), pero esa información está desperdigada en varias apps y su seguimiento no resuelve el problema real: **motivación y constancia**, no falta de información.

Habit Quest no es un tracker de datos — ya existen de sobra. Es un asistente que gamifica la constancia: ciclos cortos con premio, una regla de progreso que no castiga los días malos, y un recordatorio en vídeo grabado por el propio usuario de por qué está haciendo esto.

Es además un proyecto de portfolio: demuestra criterio de producto (alcance deliberadamente pequeño, decisiones explícitas) y capacidad de construir con un stack real (no un mock) para hablar de ello en una entrevista de PM/builder.

## Objetivo

Que el usuario mantenga una racha de hábitos diarios durante ciclos de 15 días, con una experiencia que:
- No es todo-o-nada: un día imperfecto no destruye el progreso.
- Da una recompensa tangible y autodefinida al completar un ciclo.
- Refuerza el "por qué" antes de que empiece el día, con la propia voz del usuario.

## Usuario objetivo

De momento, una sola persona (el propio creador). La app se construye multi-usuario desde el día 1 (auth real con Supabase, RLS por usuario) porque es parte del ejercicio de portfolio, no porque haya usuarios adicionales previstos a corto plazo.

## Stack

- Frontend: React + Vite + Tailwind
- Backend: Supabase (Auth + Postgres + Storage) — sin backend propio ni frameworks extra
- Repo: `rosmayogit/habits`

## Alcance v1 (MVP)

### 1. Autenticación
Registro e inicio de sesión reales con Supabase Auth, email + contraseña. Multi-usuario a nivel de datos (Row Level Security: cada usuario solo puede leer/escribir sus propias filas), aunque hoy lo use una sola persona.

### 2. Dashboard diario
- Contador "Día X de 15".
- 3 checkboxes diarios: Ejercicio / Comí bien / Leí.
- Input manual de peso (kg). Se guarda pero no se muestra histórico en v1.
- Un "día" se define por la medianoche local del navegador del usuario.

### 3. Progreso con gracia
- Un día **cuenta** para el contador si se completó ≥1 de los 3 hábitos (no hace falta 3/3).
- Un día en blanco (0 de 3, incluye un día sin ningún registro) **corta la racha activa**: el contador vuelve a 0, pero el ciclo (y su premio) **no se reinicia** — se sigue intentando llegar a 15 dentro del mismo ciclo.
- Nada de todo-o-nada, ni puntos, niveles o badges — solo el contador de días y la racha.

### 4. Ciclos y recompensa
- Cada ciclo dura hasta acumular 15 días contados (no necesariamente 15 días de calendario consecutivos, si hay rachas cortadas de por medio).
- El premio de cada ciclo lo define el propio usuario, editable desde la UI antes de empezar el ciclo (no hardcodeado).
- Al llegar a 15 días contados: pantalla de recompensa mostrando el premio definido, y arranque automático de un ciclo nuevo (que pide su propio premio antes de mostrar el dashboard).

### 5. Vídeo ritual
- El usuario graba o sube un vídeo desde el móvil explicando "por qué hago esto".
- Un único vídeo activo (sin galería); subir uno nuevo reemplaza al anterior.
- Se reproduce automáticamente la primera vez que se abre la app en el día, antes de mostrar el dashboard.
- Almacenado en Supabase Storage, en un bucket privado con acceso restringido al propio usuario.

## Explícitamente fuera de v1

- Integración con APIs de báscula o pulsera — todo input es manual.
- Notificaciones push.
- Galería de varios vídeos.
- Puntos, niveles o badges.
- Histórico o gráfico de peso visible en el dashboard.
- SMTP/emails transaccionales personalizados (se usa el servicio de email por defecto de Supabase, pensado solo para desarrollo).

## Modelo de datos (resumen)

Ver `supabase/schema.sql` para el detalle completo (incluye políticas de RLS).

- **cycles**: un ciclo de hasta 15 días por usuario, con su `reward_text` y si está `completed_at` o activo.
- **daily_logs**: un registro por usuario y fecha, con los 3 booleanos de hábitos y el peso. Único por `(user_id, log_date)`.
- **ritual_videos**: un vídeo por usuario (constraint único), referenciando su ruta en Storage.

## Decisiones de producto ya tomadas

| Decisión | Elegido | Razón |
|---|---|---|
| Límite del día | Medianoche hora local del navegador | Simplicidad; sin lógica de timezone en servidor |
| Unidad de peso | kg | — |
| Histórico de peso en v1 | No se muestra, solo se guarda | Evitar sobre-construir antes de saber si hace falta |
| Premio del ciclo | Editable en la UI, por ciclo | Más "producto real"; evita depender de editar la base de datos a mano |
| Método de login | Email + contraseña | Estándar reconocible, mejor para hablar de ello en entrevista que magic link |
| Confirmación de email en signup | Desactivada en Supabase (dev) | Un solo usuario real de momento; se puede reactivar antes de abrir la app a más gente |
| Qué corta cuando hay un día en blanco | Solo el contador de racha (vuelve a 0); el ciclo y su premio se mantienen | Consistente con "nada de todo-o-nada": un mal día no debería borrar el progreso hacia el premio, solo la racha |

## Métricas de éxito

Al ser uso personal (n=1), no hay métricas de producto en el sentido tradicional. Los indicadores que importan:
- Ciclos de 15 días completados a lo largo del tiempo.
- % de días con ≥1 hábito registrado (adherencia con gracia) frente a intentos previos sin la app.
- Uso continuado del vídeo ritual (¿se sigue reproduciendo/viendo cada día, o el usuario empieza a saltárselo?).

## Roadmap / ideas futuras (no comprometidas, no se construyen todavía)

- Integraciones automáticas con báscula y pulsera (dejar de depender de input manual).
- Notificaciones push como recordatorio diario.
- Histórico y gráfico de peso en el dashboard.
- Galería/diario de vídeos ritual a lo largo del tiempo, en vez de uno solo.
- Longitud de ciclo configurable (no fija en 15 días).
- Hábitos personalizables (no fijos en los 3 actuales).
- Gamificación adicional (puntos, niveles, badges) si el contador simple deja de ser suficiente motivador.
- SMTP propio si la app pasa a tener usuarios reales más allá del creador.

## Preguntas abiertas

- ¿Qué pasa si el usuario quiere cambiar el premio de un ciclo ya en marcha (no solo al crearlo)? Hoy no hay UI para editarlo después del onboarding.
- ¿Debe la racha romperse por días sin abrir la app en absoluto, o solo por días donde se abrió y se dejó en blanco? La implementación actual trata ambos casos igual (un día de calendario sin ≥1 hábito registrado corta la racha), lo cual es una interpretación, no algo pedido explícitamente.
