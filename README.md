# PALLET AVENTMAX — aplicación de producción (entrega conectada)

## Incluye en esta entrega
- Aplicación React + Vite preparada para PWA y Android con Capacitor.
- Inicio de sesión con Supabase Auth (solo acceso a cuentas ya creadas; no hay registro público desde la app).
- Carga del perfil `public.profiles` y validación de usuario activo.
- Presentación del cargo, departamento y rol del usuario.
- Restricción de captura en pantalla según departamento asignado; la cuenta de Jefe de Producción captura en Producción y consulta registros generales.
- Captura local en IndexedDB/Dexie para continuidad sin conexión.
- Cola de sincronización con Supabase y reintento al recuperar conexión.
- Consulta de los últimos 200 registros cloud (sujeto a RLS).
- Carga de fotografías a Storage privado `pallet-evidencias` antes de sincronizar el registro.
- Migración SQL para el campo `position` y perfil del Jefe de Producción.

## Proyecto Supabase ya configurado
- Project URL: `https://dgvxewkgpxjjlxqamino.supabase.co`
- La clave publishable está en `.env.example`. Es una clave pública, no una `service_role`.
- Perfil configurado y verificado: `Jefe de Producción`, `supervisor`, departamento `Producción`, activo.

## Ejecutar en web
Requiere Node.js LTS y conexión a internet para instalar dependencias.

```bash
npm install
cp .env.example .env
npm run dev
```

## Generar APK Android
Requiere Android Studio, Android SDK y JDK compatible.

```bash
npm install
npm run android:add
npm run android:sync
npm run android:open
```

En Android Studio: **Build > Build Bundle(s) / APK(s) > Build APK(s)**.

## Importante antes de operación real
- Esta entrega actualiza la autenticación, el perfil, la captura por departamento, la consulta cloud y la sincronización de fotos/registros.
- El acceso de Jefe de Producción solo permite registrar en `Producción`; las demás pantallas de captura quedan en modo consulta para ese perfil. Gerencia conserva la administración.
- Las fotografías se suben al bucket privado y su ruta se guarda dentro del payload del registro.
- No se ha generado una APK en este entorno porque no hay Android SDK instalado y la instalación de dependencias no pudo completarse por tiempo de espera de red.
- No se ha realizado una prueba end-to-end con Android ni una prueba multiusuario concurrente. Antes de usar en planta, validar con registros de prueba y comprobar los permisos RLS con cuentas de cada departamento.
- El formulario HT y otras áreas requieren completar su flujo específico hacia las tablas especializadas `ht_batches` e `inventory_movements`; esta versión todavía los conserva como registro operativo básico y no debe considerarse liberación final.
- No reemplaza registros oficiales ni certificaciones fitosanitarias.

## Seguridad
No introducir `service_role`, contraseñas ni secretos en el frontend. La app utiliza únicamente URL del proyecto y clave publishable. Los permisos efectivos los impone Supabase RLS, no solo la interfaz.
