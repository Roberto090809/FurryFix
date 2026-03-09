# FurryFix — Sitio web + Backend

Página web profesional para negocio de reparación de computadoras con panel admin para gestionar solicitudes de contacto en MongoDB.

## Estructura del proyecto

```
Pagina web-Reparacion de PC/
├── index.html              (página principal)
├── styles.css              (estilos frontend)
├── script.js               (lógica frontend)
├── admin/                  (panel de administración)
│   ├── index.html
│   ├── styles.css
│   └── script.js
├── backend/                (servidor Node.js + Express)
│   ├── server.js
│   ├── package.json
│   ├── .env.example
│   └── README.md
├── vercel.json             (config para Vercel)
└── README.md               (este archivo)
```

## Instalación y configuración

### 1. Clonar / descargar el repositorio

```bash
git clone https://github.com/TU_USUARIO/pagina-furryfix.git
cd pagina-furryfix
```

### 2. Instalar dependencias del backend

```bash
cd backend
npm install
```

### 3. Crear base de datos MongoDB

- Ve a https://www.mongodb.com/cloud/atlas
- Crea una cuenta gratis
- Crea un cluster M0 (gratis)
- Ve a "Database" → "Connect" → "Drivers"
- Copia la cadena de conexión (MONGO_URI)

### 4. Configurar variables de entorno

Crea `backend/.env`:

```
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/furryfix
JWT_SECRET=tu_secreto_bien_seguro_aqui
PORT=3001
```

### 5. Crear usuario admin en MongoDB

En MongoDB Atlas, ve a Collections y crea:
- BD: `furryfix`
- Colección: `admins`

Inserta este documento (con contraseña hasheada):

```javascript
// Primero genera el hash:
const bcrypt = require('bcryptjs');
bcrypt.hash('tu_contraseña_aqui', 10).then(h => console.log(h));

// Luego inserta en MongoDB:
{
  "username": "admin",
  "password": "$2a$10$TuHashGenerado"
}
```

## Uso local

### Iniciar el backend

```bash
cd backend
npm start
```

El servidor estará en `http://localhost:3001`

### Abrir el frontend

- Abre `index.html` en el navegador
- El formulario de contacto enviará datos a la API

### Acceder al panel admin

- Ve a `admin/index.html`
- Inicia sesión con tu usuario y contraseña
- Verás todas las solicitudes de contacto en tiempo real

## Despliegue en Vercel

### Frontend + Backend juntos en Vercel

```bash
git add .
git commit -m "FurryFix con backend"
git push origin main
```

En Vercel:
1. Importa el repo de GitHub
2. Vercel detectará `vercel.json` y `backend/` automáticamente
3. Añade variables de entorno en "Settings" → "Environment Variables":
   - `MONGO_URI` 
   - `JWT_SECRET`
4. Deploy automático

Tu sitio estará en: `https://tu-dominio.vercel.app`

El backend estará en: `https://tu-dominio.vercel.app/api/`

### Actualizar API_URL en el frontend

En `script.js` y `admin/script.js`, cambia:

```javascript
const API_URL = 'http://localhost:3001';
```

Por:

```javascript
const API_URL = 'https://tu-dominio.vercel.app';
```

## Endpoints de la API

- `POST /api/contactos` - Guardar solicitud de contacto
- `POST /api/admin/login` - Login del admin (retorna JWT token)
- `GET /api/admin/contactos` - Obtener todas las solicitudes (requiere token)

## Contacto y redes sociales

Edita los enlaces en `script.js`:

```javascript
const SOCIAL_LINKS = {
  github: 'tu_url',
  facebook: 'tu_url',
  instagram: 'tu_url'
};
```

---

**Notas:**
- Mantén `.env` privado (está en `.gitignore`)
- Cambia las credenciales del admin en MongoDB
- Usa HTTPS en producción
- Considera añadir un CAPTCHA al formulario para evitar spam
