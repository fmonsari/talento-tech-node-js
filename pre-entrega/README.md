# Pre-entrega

Programa de línea de comandos que consume la [FakeStore API](https://fakestoreapi.com) para listar, buscar, crear y eliminar productos. Los argumentos (método HTTP, endpoint y datos del producto) se pasan por terminal usando `process.argv`.

## Instalación

El proyecto no tiene dependencias externas, pero de todas formas hay que instalar antes de correrlo:

```bash
npm install
```

## Cómo correr los comandos

Se ejecuta con `npm run start`, seguido del separador `--` y luego los argumentos.

> **Importante:** el `--` es obligatorio. Sin él, npm interpreta los argumentos como propios (por ejemplo `GET` o `products`) en lugar de pasárselos al script, y el programa no va a recibirlos.

```bash
npm run start -- <GET|POST|DELETE> products[/id] [title price category]
```

### 1. Obtener todos los productos (GET)

```bash
npm run start -- GET products
```

### 2. Obtener un producto por id (GET)

```bash
npm run start -- GET products/15
```

### 3. Crear un producto (POST)

Requiere `title`, `price` y `category` como argumentos adicionales.

```bash
npm run start -- POST products T-Shirt-Rex 300 remeras
```

### 4. Eliminar un producto por id (DELETE)

```bash
npm run start -- DELETE products/7
```

Si el comando no coincide con ninguno de estos casos, o si al POST le faltan datos, el programa muestra un mensaje de error indicando qué está mal.
