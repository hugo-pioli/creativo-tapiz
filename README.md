# Creativo Tapiz · Catálogo Web

Catálogo web de respaldos tapizados para sommier en React + Vite + TypeScript + Tailwind CSS + Supabase, listo para publicar en **Vercel**.

## Qué incluye
- Logo y fotos reales de `Catalogo_Creativo_Tapiz_web.zip` en `public/img/`
- Diseño limpio y cálido (`#fbf9f5`, `#1d1b19`, `#ffe380`, `#146c43`, fuente **Outfit**)
- Índice de navegación con los 8 modelos y sus precios "desde..."
- Tablas de medidas y precios por modelo + sección **Decorativos** + **Antes de pedir**
- Botones directos a **WhatsApp** (`099 160 534`) y **Email** (sin carrito) + botón flotante
- Panel de Administración protegido con **Supabase Auth** para editar datos de contacto, contraseña y modelos
- Prefijo de variables de entorno configurado en `APP_` (sin `VITE_`)

## 1. Configurar Supabase
1. En tu proyecto de Supabase, abrí **SQL Editor** y ejecutá el contenido de `supabase/schema.sql`.
2. Creá tu usuario administrador en **Authentication → Users → Add user**.
3. Copiá tu **Project URL** y **anon public key** desde **Project Settings → API**.

## 2. Correr en local
```bash
npm install
cp .env.example .env.local
# Editá .env.local con tus claves de Supabase
npm run dev
```

## 3. Publicar en Vercel
1. Subí esta carpeta a tu repositorio de GitHub (`hugo-pioli/creativo-tapiz`).
2. Importalo en [vercel.com/new](https://vercel.com/new).
3. En **Settings → Environment Variables**, cargá:
   - `APP_SUPABASE_URL`
   - `APP_SUPABASE_ANON_KEY`
4. Hacé clic en **Deploy**.
