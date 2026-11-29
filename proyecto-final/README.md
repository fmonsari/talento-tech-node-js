# Proyecto Final - API REST de Productos

API REST hecha con Node.js y Express para administrar el catálogo de productos de una tienda. Los productos se guardan en **Firestore (Firebase)** y las rutas que modifican datos están protegidas con **JWT**.

## Tecnologías

- express
- cors
- body-parser
- dotenv
- firebase (Firestore)
- jsonwebtoken

## Estructura

```
proyecto-final/
├── index.js                  Servidor Express, CORS, body-parser, 404 y manejo de errores
├── .env.example              Variables de entorno necesarias
└── src/
    ├── routes/               Definición de rutas (products.routes.js, auth.routes.js)
    ├── controllers/          Reciben la petición, validan y responden
    ├── services/             Lógica de negocio, conectan controladores con modelos
    ├── models/               Acceso a Firestore (leer, crear, eliminar)
    ├── data/                 Configuración y conexión a Firebase
    ├── middlewares/          Middleware de autenticación JWT
    └── utils/                Generación del token JWT
```

## Instalación

1. Instalar las dependencias:

```bash
npm install
```

2. Copiar `.env.example` a un archivo `.env` y completar los valores:
   - `PORT`: puerto del servidor (por defecto 3000).
   - `JWT_SECRET_KEY`: clave secreta para firmar los tokens.
   - `ADMIN_EMAIL` y `ADMIN_PASSWORD`: credenciales del usuario habilitado para hacer login.
   - `FIREBASE_*`: datos del `firebaseConfig` de la app web registrada en Firebase (Project settings → General → Your apps).

3. En Firestore tiene que existir la colección `products`, con documentos de esta forma:

| Campo | Tipo |
|---|---|
| `title` | string |
| `price` | number (int64 o double) |
| `category` | string |

## Ejecución

```bash
npm run start
```

El servidor queda escuchando en `http://localhost:3000`.

## Endpoints

### Autenticación

| Método | Ruta | Descripción |
|---|---|---|
| POST | `/auth/login` | Recibe `email` y `password` en el body y devuelve un token válido por 1 hora |

Ejemplo de body:

```json
{
  "email": "<ADMIN_EMAIL>",
  "password": "<ADMIN_PASSWORD>"
}
```

Respuesta:

```json
{ "token": "eyJhbGciOi..." }
```

### Productos

| Método | Ruta | Protegida | Descripción |
|---|---|---|---|
| GET | `/api/products` | No | Devuelve todos los productos |
| GET | `/api/products/:id` | No | Devuelve el producto con el id indicado |
| POST | `/api/products/create` | Sí | Crea un producto con los datos del body |
| DELETE | `/api/products/:id` | Sí | Elimina el producto con el id indicado |

Las rutas protegidas necesitan el header:

```
Authorization: Bearer <token>
```

Ejemplo de body para crear un producto:

```json
{
  "title": "Remera Básica",
  "price": 300,
  "category": "remeras"
}
```

Los ids son los que genera Firestore (por ejemplo `7BYjnEpwI1LWE6DFBgce`), no números.

## Códigos de estado

| Código | Cuándo |
|---|---|
| 200 | Petición exitosa |
| 201 | Producto creado |
| 400 | Body con JSON inválido, datos faltantes o con tipo incorrecto |
| 401 | Login con credenciales incorrectas, o ruta protegida sin token |
| 403 | Token inválido o vencido |
| 404 | Ruta inexistente, o producto que no existe |
| 500 | Error interno o Firestore no responde |
