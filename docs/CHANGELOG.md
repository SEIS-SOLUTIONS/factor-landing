# Changelog — factor-landing

Un bloque por fecha, lo más nuevo arriba. Cada entrada: qué se hizo, por qué, impacto o notas de despliegue y commits.

## 2026-12-08

### fix(seguridad): Next.js 16.5.1 y optimizador de imágenes apagado (tema `seguridad-next`)

- **Qué:** (módulo `frontend`) `next` y `eslint-config-next` pasan de 16.2.6 a 16.5.1 (versión fija). `next.config.ts` agrega `images: { unoptimized: true }`: el sitio no usa `next/image`, así que `/_next/image` deja de procesar imágenes (responde 404).
- **Por qué:** `npm audit` marcaba avisos críticos en Next.js ≤ 16.4.4. Aplican a este sitio la caída del servicio vía Server Actions (el preregistro y el contacto lo son) y la ejecución remota en el optimizador de imágenes con AVIF y SVG, que quedaba expuesto aunque no se usara. El resto (middleware, `next/og`, `use cache`, servidor propio, Windows) no aplica, pero se corrige igual con la actualización.
- **Impacto / despliegue:** sin variables nuevas. Next 16.5.1 exige Node ≥ 20.9 (el Dockerfile usa `node:20-alpine`). Sin flags experimentales afectados por la actualización.
- **Pruebas:** `npm audit --omit=dev` sin avisos de `next`. Comprobación antes y después: un PNG en `/_next/image` respondía 200 y ahora 404. `tsc` y `eslint` en verde sobre `main`. La compilación de `main` descarga Plus Jakarta Sans de Google y no se pudo correr sin red; se comprobó aplicando el mismo commit sobre `feature/home-e`: `tsc`, `eslint`, 40 pruebas, `next build` con Node 22 y Node 20.20, y las 47 comprobaciones en navegador, todo en verde.
- **Commits:** ver `git log` de `fix/next-seguridad`.

## 2026-11-28

### fix(preregistro, home): correcciones de la revisión y el QA (tema `landing-preregistro`)

- **Qué:** (módulo `frontend`) Repetir un botón con la misma ancla (`#preregistro-<perfil>`) ahora preselecciona y baja al formulario (se escucha el clic, no solo `hashchange`). El límite de intentos usa solo `cf-connecting-ip` (el resto de encabezados los escribe el cliente) y no cuenta los errores de forma. El RUT se envía normalizado `cuerpo-DV` y se rechaza con más de un guion, como en ms-core; teléfono de 20 caracteres como máximo. Se leen los dos formatos de 400 de ms-core (`campos` y `errors[].field`). Foco al primer campo con error o al título del éxito; `aria-describedby` en selectores y casilla; contraste de las notas subido a 60 %. El aviso de privacidad del consentimiento se abre en otra pestaña para no perder lo escrito. Textos: verificación de "empresas y financieras" (no de brokers), las facturas las ven financieras, ejecutivas y brokers, la valoración filtra pero no ordena, Comunidad sin "contactos de negocio" (el botón Contactar es de una ola posterior). `.env.example` con las dos variables.
- **Por qué:** hallazgos del revisor y del QA E2E (R2) del 2026-11-28.
- **Ruteo:** el revisor creyó que `/privacidad` caería en el login; en producción `www.flowis.cl/*` ya llega a la landing (verificado). La ruta se versiona en `proyectos-infra` (`seis-landing-www`).
- **Después del QA (observaciones O2 y O3):** el campo con error se centra en pantalla (antes quedaba bajo el header fijo); los mensajes de RUT y teléfono describen el formato y el largo esperados. Se repone el `hashchange` junto al clic, para que un ancla nueva sin recarga (atrás/adelante) también preseleccione el perfil.
- **Pruebas:** `tsc`, `eslint` y `next build` en verde; segunda pasada de QA E2E en verde. Lo agregado después se comprobó en el navegador: foco y etiqueta visibles bajo el header, ancla nueva sin recarga y clic repetido.
- **Commits:** `053e361`, `3b1cd7d`, `5c3fccf`, `6632342`.

### feat(home): reescribir el home con la marca Flowis y agregar el preregistro (tema `landing-preregistro`)

- **Qué:** (módulo `frontend`) Marca en una sola constante (`src/config/marca.ts`: Flowis, SEIS SpA). Home nuevo: hero, cómo funciona (publicas → recibes ofertas → eliges y conversas → cierran directamente; Flowis no mueve dinero), "No todo es la tasa" (valoración mutua), para empresas / para financieras y ejecutivas, confianza, Comunidad, preguntas frecuentes, preregistro y pie con SEIS SpA. Se eliminan la sección de mercado (material de pitch), las cifras sin fuente y las promesas que no son del producto (capital en la cuenta, liquidez en 24 h, análisis de riesgo, "inversionistas"). Formulario de preregistro (perfil, nombre, correo, teléfono, organización, RUT, región, volumen, consentimiento) con Server Action que reenvía a ms-core `POST /internal/preregistro` con `x-landing-token`; campo trampa, límite de 5 intentos por IP cada 10 min, utm desde el Referer. Los botones `#preregistro-<perfil>` preseleccionan el perfil. Página `/privacidad` (borrador para revisión legal). Metadata en español con Open Graph.
- **Por qué:** la landing describía otro producto y la lista de espera no guardaba nada. Decisión del owner (2026-11-28): preregistro de un mes, sin precios. Spec `SEIS_APP/docs/superpowers/specs/2026-11-28-landing-preregistro-design.md`.
- **Impacto / despliegue:** variables nuevas en el recurso de la landing en Coolify: `MS_CORE_URL` (p. ej. `http://ms_core:3001`, red `flowyfact-net`) y `LANDING_SERVICE_TOKEN` (el mismo valor que ms-core lee de Vault). Sin ellas el formulario muestra un error genérico y no guarda. Desplegar después de ms-core. Revisar `/privacidad` y `MARCA.correoContacto` antes de publicar.
- **Pruebas:** `tsc`, `eslint` y `next build` en verde. Prueba local con ms-core simulado: preselección por ancla, errores de RUT y consentimiento sin llamar a ms-core, perfil y datos conservados tras un error, envío válido con token, correo en minúsculas y utm; vista a 375 px sin desborde horizontal.
- **Commits:** ver `git log` de `feature/preregistro-landing`.
