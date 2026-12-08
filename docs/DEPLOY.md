# Desplegar rusoit-api en Render y conectarla con la app móvil

## Lo que encontré
- API: NestJS 11 + Prisma 6 + PostgreSQL. La base de datos **ya está en Render** (`rusoit_bd`, Oregon).
- El webapp ya apunta a `https://rusoit-api.onrender.com`, así que usa ese nombre de servicio.
- Login: OTP por correo (`POST /auth`, luego `POST /auth/verify-otp`). Los tokens vienen **en el body** y las rutas exigen `Authorization: Bearer <token>`. Ya sirve para móvil sin cambiar la auth.
- CORS: las apps nativas no envían `Origin`, así que no les afecta; `main.ts` se ajustó por si usas Expo web u otro dominio.

## Seguridad antes de subir a GitHub
1. `certs/` (llave privada JWT) **no está en `.gitignore`**: agrégalo (`certs/`, `*.pem`, `*.key`).
2. `cloudinary.provider.ts` traía `api_key` y `api_secret` escritos en el código. Esta versión ya los quita, pero como estuvieron en el código, **rota esas credenciales** en Cloudinary.
3. Tu `.env` tiene la contraseña de la base de datos: no lo subas. Si ya lo compartiste, cámbiala (también `SMTP_PASS`).
4. Recomendado: genera llaves JWT nuevas para producción:
   `openssl genrsa -out jwtRS256.key 2048 && openssl rsa -in jwtRS256.key -pubout -out jwtRS256.key.pub`

## Pasos
1. Copia a tu repo de la API: `src/main.ts`, `src/cloudinary/cloudinary.provider.ts` y `render.yaml`. Haz push a GitHub.
2. Render → **New → Blueprint** → elige el repo (o **New → Web Service** con los comandos del `render.yaml`).
3. En el servicio → **Environment → Secret Files** crea `jwtRS256.key` y `jwtRS256.key.pub`.
4. Llena las variables `sync: false`:
   - `DATABASE_URL`: la *Internal Database URL* de tu Postgres (misma región).
   - `PUBLIC_API_URL`: `https://rusoit-api.onrender.com`
   - `SMTP_*` y `CLOUDINARY_*`.
5. Deploy y verifica `https://rusoit-api.onrender.com/health` → `{"status":"ok"}`; Swagger en `/api`.
6. Si la BD está vacía, ejecuta `db_init.sql` y `functions.sql`, o `pnpm exec prisma db push` con la External URL. El repo no trae migraciones de Prisma.

## Conectar la app móvil
- Base URL: `https://rusoit-api.onrender.com` (siempre HTTPS).
- Flujo:
  1. `POST /auth` `{ "identifier": "correo o número de empleado" }` → `challenge_id`.
  2. `POST /auth/verify-otp` `{ "challenge_id": "...", "code": "123456" }` → `access_token` (20 min) y `refresh_token` (24 h).
  3. Siguientes llamadas con `Authorization: Bearer <access_token>`.
  4. Al expirar: `POST /auth/refresh` `{ "refresh_token": "..." }`.
- Guarda los tokens en almacenamiento seguro (Keychain/Keystore, `expo-secure-store`).
- En el plan gratuito el servicio se duerme tras ~15 min; la primera petición tarda ~30–60 s.
- Si el OTP no llega: Render puede bloquear SMTP saliente; en ese caso usa un proveedor por API HTTP (Resend, SendGrid, Brevo).
