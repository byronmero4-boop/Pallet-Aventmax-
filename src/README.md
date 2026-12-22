# PALLET AVENTMAX — prototipo Android/PWA

## Estado
Este paquete prepara el proyecto web y la configuración de Capacitor para generar una app Android. No incluye todavía un APK compilado. La compilación final requiere Android Studio/Android SDK instalado y las credenciales del proyecto Supabase.

## Ejecutar en navegador
1. Instalar Node.js LTS.
2. Ejecutar `npm install`.
3. Copiar `.env.example` a `.env`.
4. Configurar `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY` con los valores públicos del proyecto Supabase.
5. Ejecutar `npm run dev`.

## Conectar Supabase
1. Crear un proyecto Supabase.
2. Abrir SQL Editor y ejecutar `supabase/schema.sql`.
3. Copiar Project URL y anon/public key a `.env`.
4. Nunca incluir `service_role` ni claves secretas en la app móvil.

## Preparar Android
Requisitos: Android Studio con Android SDK, JDK compatible y variables ANDROID_HOME/ANDROID_SDK_ROOT configuradas.

```bash
npm install
npm run android:add
npm run android:sync
npm run android:open
```

En Android Studio:
- Esperar la sincronización de Gradle.
- Seleccionar Build > Build Bundle(s) / APK(s) > Build APK(s).
- Para pruebas se genera un APK debug.
- Para distribución, crear una clave de firma propia y generar APK/AAB release firmado.

## Datos offline
Los registros y fotografías se guardan en IndexedDB en el dispositivo. La cola de registros se sincroniza al recuperar conexión, con clave idempotente para evitar duplicados. La sincronización de fotos a Supabase Storage, autenticación, roles, conflictos y pruebas de recuperación todavía deben completarse antes del uso operativo.

## Limitaciones funcionales pendientes
- Autenticación y permisos por departamento/gerencia.
- Subida y sincronización de fotos.
- Movimientos de inventario y consumos entre procesos.
- Catálogo detallado de componentes y variantes.
- Reportes de producción/costos.
- Políticas RLS específicas.
- Validación de cubicación y porcentajes de espacios en planta.
- Pruebas de uso en varios teléfonos y operación prolongada offline.
- Configuración y validación del proceso HT según procedimiento autorizado.

No usar el prototipo como sistema de registro legal o certificación HT hasta completar validación y pruebas.
