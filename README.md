# Creativo Tapiz

Catálogo web de tapizados y respaldos de sommier sin carrito de compras. Permite a los clientes elegir modelo, medida y tela, y derivar la consulta directamente a **WhatsApp** o **Email**. Incluye un panel de administración protegido para gestionar productos y datos de contacto.

## Cómo correrlo en local

```bash
npm install
npm run dev
```

## Cómo subirlo a GitHub y publicar en Vercel

```bash
git init
git add .
git commit -m "Versión inicial de Creativo Tapiz"
gh repo create hugo-pioli/creativo-tapiz --public --source=. --remote=origin --push
npx vercel --prod
```

## Acceso al Panel de Administración
- Botón **Admin** en el encabezado.
- Contraseña por defecto: `admin123` (se puede cambiar desde la pestaña **Contacto y Marca**).
