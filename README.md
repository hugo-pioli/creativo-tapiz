# Creativo Tapiz · Catálogo Web Responsive

Catálogo web responsive en React + Vite + TypeScript + Tailwind CSS + Supabase, listo para publicar en **Vercel**.

## Novedades de esta versión (v4)
- **Layout adaptativo (móvil + escritorio):**
  - En **móvil** conserva el formato vertical limpio de `Catalogo_Creativo_Tapiz_web.zip` con botón flotante de WhatsApp.
  - En **escritorio / web** (`lg:`) se expande a una grilla elegante de ancho completo (`max-w-6xl`): barra de navegación fija con accesos rápidos, hero en dos columnas (texto + portada), índice horizontal de modelos, tarjetas de producto de lado a lado (fotos a la izquierda, descripción/precios/botones a la derecha), y sección **Antes de pedir + Formulario de Contacto** lado a lado.
- **Formulario de Contacto integrado:** envía las consultas por correo directamente a **`martingomella@gmail.com`** (configurable desde Supabase / Panel Admin). Usa **FormSubmit** (`https://formsubmit.co/ajax/...`) para envío directo sin backend extra y con fallback automático a `mailto:` si falla la red.
  - *Importante:* la primera vez que se envíe un formulario, `martingomella@gmail.com` va a recibir un correo de confirmación de FormSubmit para activar los envíos automáticos.

## 1. Configurar Supabase
1. Ejecutá `supabase/schema.sql` en el **SQL Editor** de Supabase.
2. Creá tu usuario administrador en **Authentication → Users → Add user** (tildando **Auto Confirm User**).

## 2. Correr en local
```bash
npm install
cp .env.example .env.local
# Completá APP_SUPABASE_URL y APP_SUPABASE_ANON_KEY en .env.local
npm run dev
```

## 3. Publicar en Vercel
1. Subí esta carpeta a GitHub (`hugo-pioli`).
2. Importala en Vercel y cargá `APP_SUPABASE_URL` y `APP_SUPABASE_ANON_KEY` en **Settings → Environment Variables**.
3. Hacé clic en **Deploy**.
