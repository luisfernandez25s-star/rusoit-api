# Revisión de la app móvil (ROR-IT-MOVIL) contra la API

App Android nativa: Kotlin + Jetpack Compose + Retrofit/OkHttp + DataStore + Socket.IO.

## Ya está conectado
- `RetrofitInstance.DEFAULT_BASE_URL = https://rusoit-api.onrender.com/` → coincide con el servicio de `render.yaml`.
- Login OTP (`POST /auth` → `POST /auth/verify-otp`), header `Authorization: Bearer` y las rutas REST de `OpsApiService` existen en la API.
- Tiene reintentos en 502/503 y timeouts de 60 s, pensados para el "despertar" del plan gratuito de Render.

## Desajustes encontrados (de mayor a menor impacto)
1. **Sin renovación de token.** El access token dura 20 min y la app nunca llama a `POST /auth/refresh`
   (guarda el refresh_token pero no lo usa; tampoco maneja 401). Pasados 20 min las llamadas fallan hasta volver a iniciar sesión.
   Solución: un `okhttp3.Authenticator` que ante un 401 llame a `/auth/refresh`, guarde el nuevo token y reintente.
2. **Tiempo real inexistente en la API.** La app se conecta a `/realtime` (Socket.IO) y escucha `workforce.assigned` y `service.updated`,
   pero la API no tiene gateway ni dependencias de websocket. No rompe nada (el error de conexión se ignora), pero no hay actualizaciones en vivo.
   Solución: agregar `@nestjs/websockets` + `@nestjs/platform-socket.io` con un gateway `/realtime` que valide el JWT y emita esos eventos.
3. **`GET /folio/last` no existía** (caía en `/folio/:id`). Corregido en `src/folio/*` de esta carpeta.
4. **Logs con datos sensibles:** `HttpLoggingInterceptor` está en nivel BODY siempre, así que el código OTP y los tokens salen en logcat.
   Usa `if (BuildConfig.DEBUG) BODY else NONE`.
5. **Tráfico en claro habilitado** (`usesCleartextTraffic="true"` y `cleartextTrafficPermitted="true"`). Con Render (HTTPS) no hace falta; quítalo en release.
6. **URL del servidor editable y persistida** en DataStore: si alguien guardó una IP local, la app seguirá usándola en lugar de Render.
   Para producción conviene ocultar esa opción o validar que sea `https`.
7. Tokens en DataStore sin cifrar: considera `EncryptedSharedPreferences` / Keystore.
8. `isMinifyEnabled = false` en release.
