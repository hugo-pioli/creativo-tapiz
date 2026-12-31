# Creativo Tapiz

Catálogo web de tapizados y respaldos de sommier sin carrito de compras. Permite a los clientes elegir modelo, medida y tela, y derivar la consulta directamente a **WhatsApp** o **Email**. Incluye un panel de administración conectado a **Supabase** (Auth + Postgres).

## Configuración rápida

1. Instalar dependencias:
```bash
npm install
```

2. Crear un archivo `.env.local` basado en `.env.example` con tus credenciales de Supabase:
```env
APP_SUPABASE_URL=https://tu-proyecto.supabase.co
APP_SUPABASE_ANON_KEY=tu-clave-anon-publica
```

3. Correr en local:
```bash
npm run dev
```

## Variables de entorno en Vercel
Cargar en **Settings → Environment Variables**:
- `APP_SUPABASE_URL`
- `APP_SUPABASE_ANON_KEY`

## Subir a GitHub y publicar en Vercel
```bash
git init
git add .
git commit -m "Versión con Supabase y prefijo APP_"
gh repo create hugo-pioli/creativo-tapiz --public --source=. --remote=origin --push
npx vercel --prod
```
