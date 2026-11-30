# Registros de la guía gratuita en Google Sheets

- Se copian solo las cuentas que marcaron la casilla del registro (opcional, sin marcar), llegaron por la guía gratis y verificaron su correo. Nunca las del test.
- Programa de la hoja: `tools/hoja-registros/Codigo.gs` (Apps Script, aplicación web). Clave en sus propiedades: `SC_SECRET`.
- Railway, servicio `plataforma`: `SC_SHEETS_URL` (termina en `/exec`) y `SC_SHEETS_SECRET` (la misma clave). Sin ellas no se envía nada; los permisos quedan guardados y se envían después.
- Cola y prueba del permiso: tabla `sc_signup_export`. Reintenta hasta lograrlo; la hoja ignora un `event_id` repetido.

## Si alguien retira su permiso o borra su cuenta

1. Primero la cola (evita un envío posterior):
   `UPDATE sc_signup_export SET status = 'withdrawn' WHERE user_id = (SELECT id FROM "user" WHERE lower(email) = lower('correo@ejemplo.com'));`
2. Luego borrar su fila de la hoja (por `event_id` o correo) y avisar al equipo de marketing.
