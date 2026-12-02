# ☕ Café Andino

Aplicación web full stack (PERN) para una cafetería. Permite a los visitantes conocer los productos, crear una cuenta e iniciar sesión como **cliente** o **administrador**, y accede a un panel distinto según el rol.

- **Repositorio:** https://github.com/Mapu0825/t3_react
- **Frontend (Vercel):** `[t3-react-weld.vercel.app]`
- **Backend (Render):** `[https://t3-react-12va.onrender.com]`

## Descripción

Café Andino es un proyecto académico que integra un frontend en React con Material UI y un backend en Node.js y Express conectado a una base de datos PostgreSQL alojada en Neon. El sistema maneja autenticación con dos roles:

- **Cliente:** se registra desde la página, inicia sesión y ve su panel personal.
- **Administrador:** se crea desde el servidor (no desde el formulario público) y ve un panel de administración.

## Características

- Página de inicio con presentación de la cafetería y productos destacados.
- Barra de navegación que cambia según haya o no una sesión iniciada.
- Formulario de **crear cuenta**, con validación de contraseñas coincidentes. Siempre crea usuarios con rol `cliente`.
- Formulario de **iniciar sesión** con selector de rol (cliente o administrador), validado en el servidor.
- Formulario de **recuperar cuenta** (interfaz; aún no envía correos reales).
- **Dashboard de cliente** y **dashboard de administrador**.
- Contraseñas cifradas con `bcrypt`; nunca se guardan en texto plano.
- Sesión con **JWT** y persistencia al recargar la página.
- Ruta protegida solo para administradores (`GET /api/admin/usuarios`).
- Consultas SQL parametrizadas para evitar inyección SQL.
- Diseño responsivo con Material UI.

## Tecnologías

| Capa | Tecnología |
|---|---|
| Frontend | React, Vite, Material UI |
| Backend | Node.js, Express |
| Base de datos | PostgreSQL en Neon (`pg`) |
| Seguridad | `bcryptjs`, `jsonwebtoken`, `cors`, `dotenv` |
| Despliegue | Vercel (frontend), Render (backend), Neon (base de datos) |

## Estructura del proyecto

```
t3_react/
├── frontend/
│   ├── public/                  # imágenes de los productos
│   └── src/
│       ├── App.jsx
│       ├── main.jsx
│       ├── shared/api.js        # función para llamar al backend
│       └── feature/
│           ├── auth/components/ # login, signUp, RecuperarCuenta, AuthCard
│           ├── landing/components/ # Navbar, Home, footer
│           ├── dashboard1/      # panel del cliente
│           └── dashboard2/      # panel del administrador
└── backend/
    └── src/
        ├── index.js             # servidor Express
        ├── db.js                # conexión a Neon
        ├── middleware/auth.js   # verificación de token y rol
        ├── routes/auth.js       # registro, login, sesión
        ├── routes/admin.js      # rutas de administrador
        └── scripts/crearAdmin.js
```

## Requisitos previos

- Node.js 18 o superior
- Git
- Una cuenta gratuita en [Neon](https://neon.com)

## Instalación y ejecución local

### 1. Clonar el repositorio

```bash
git clone https://github.com/Mapu0825/t3_react.git
cd t3_react
```

### 2. Crear la base de datos

En Neon, abre el **SQL Editor** y ejecuta:

```sql
CREATE TABLE IF NOT EXISTS usuarios (
  id            SERIAL PRIMARY KEY,
  nombre        VARCHAR(100) NOT NULL,
  email         VARCHAR(150) NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  rol           VARCHAR(10) NOT NULL DEFAULT 'cliente'
                CHECK (rol IN ('cliente', 'admin')),
  creado_en     TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

### 3. Configurar y ejecutar el backend

```bash
cd backend
npm install
```

Crea un archivo `.env` dentro de `backend/`:

```
DATABASE_URL=tu_connection_string_de_neon
JWT_SECRET=una_cadena_larga_y_aleatoria
FRONTEND_URL=http://localhost:5173
PORT=4000
```

Crea un administrador y arranca el servidor:

```bash
npm run crear-admin -- "Administrador" admin@ejemplo.com TuClaveSegura123
npm run dev
```

El servidor queda en `http://localhost:4000`.

### 4. Configurar y ejecutar el frontend

En otra terminal:

```bash
cd frontend
npm install
```

Crea un archivo `.env` dentro de `frontend/`:

```
VITE_API_URL=http://localhost:4000
```

Y arranca la aplicación:

```bash
npm run dev
```

Abre `http://localhost:5173`.

## API

| Método | Ruta | Acceso | Descripción |
|---|---|---|---|
| POST | `/api/auth/register` | Público | Crea una cuenta con rol `cliente` |
| POST | `/api/auth/login` | Público | Inicia sesión y devuelve un token |
| GET | `/api/auth/me` | Con sesión | Devuelve el usuario de la sesión actual |
| GET | `/api/admin/usuarios` | Solo administrador | Lista los usuarios registrados |

Las rutas protegidas reciben el token en el encabezado `Authorization: Bearer <token>`.

## Roles y permisos

| Acción | Cliente | Administrador |
|---|---|---|
| Ver la página de inicio | ✅ | ✅ |
| Entrar a su panel | ✅ (panel de cliente) | ✅ (panel de administración) |
| Consultar la lista de usuarios | ❌ | ✅ |

## Despliegue

- **Frontend en Vercel:** el proyecto usa `frontend` como *Root Directory* y la variable `VITE_API_URL` apunta a la URL del backend en Render.
- **Backend en Render:** servicio web con *Root Directory* `backend`, comando de compilación `npm install` y de inicio `npm start`. Variables de entorno: `DATABASE_URL`, `JWT_SECRET` y `FRONTEND_URL` (la URL de Vercel, sin barra final).
- **Base de datos en Neon:** la misma instancia sirve para desarrollo y producción.

> En el plan gratuito de Render el servicio se apaga tras unos minutos sin uso, por lo que la primera petición puede tardar hasta un minuto.

## Autora

María Paula Rivera