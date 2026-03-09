# FurryFix Backend

Backend Node.js + Express + MongoDB para gestionar solicitudes de contacto y panel admin.

## Requisitos

- Node.js 16+
- MongoDB Atlas (gratis)

## Instalación

1. **Instala dependencias:**
```bash
cd backend
npm install
```

2. **Crea un archivo `.env`** (copia de `.env.example`):
```bash
cp .env.example .env
```

3. **Configura MongoDB Atlas (y/o Compass):**
   - Ve a https://www.mongodb.com/cloud/atlas y regístrate si no lo has hecho.
   - Haz clic en **"Build a Cluster"** y elige el plan gratuito (M0). Sigue el asistente para crear el clúster; normalmente solo toma unos minutos.
   - Una vez el clúster esté listo, verás su nombre (ej. `Cluster0`).
   - Añade tu dirección IP en **Network Access → Add IP Address** (puedes usar `0.0.0.0/0` temporalmente).
   - Crea un usuario de base de datos en **Database Access → Add New Database User**. Este será el `usuario` y `contraseña` de la URI.
   - Haz clic en **"Clusters"**, después en **"Connect" → "Connect your application"** y copia la URI que proporciona Atlas.
   - Pega esa cadena en `.env` como `MONGO_URI`.
   - Si prefieres usar **MongoDB Compass** (interfaz gráfica), abre Compass e introduce la misma URI para conectarte al clúster `furryfix`.

   La URI tendrá formato similar a:
   ```
   mongodb+srv://<usuario>:<contraseña>@cluster0.xyz.mongodb.net/furryfix?retryWrites=true&w=majority
   ```
   reemplaza `<usuario>`/`<contraseña>` por las credenciales que definiste.

4. **Usuario admin inicial:**
   Al arrancar el servidor, el código comprobará si la colección `admins` está vacía.
   Si lo está, se creará automáticamente un registro con las credenciales:
   - **usuario:** `r0bert0`  
   - **contraseña:** `Pelusa94`  
   (la contraseña se guarda ya encriptada con bcrypt).

   Puedes cambiar estos valores editando `backend/server.js` o insertando manualmente otro documento en Atlas.

5. **Inicia el servidor:**
```bash
npm start
```

El backend estará en `http://localhost:3001`

## Endpoints

- `POST /api/contactos` - Guardar solicitud de contacto
- `POST /api/admin/login` - Login del admin
- `GET /api/admin/contactos` - Obtener todas las solicitudes (requiere token)

## Despliegue en Vercel

Vercel soporta Node.js. Crea un archivo `vercel.json`:

```json
{
  "version": 2,
  "builds": [
    {"src": "server.js", "use": "@vercel/node"}
  ],
  "routes": [
    {"src": "/(.*)", "dest": "server.js"}
  ]
}
```

Luego `git push` y Vercel lo deployará automáticamente.
