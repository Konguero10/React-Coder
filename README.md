# TechZone

TechZone es una Single Page Application de e-commerce desarrollada con React para el proyecto final de React JS. La tienda permite listar productos tecnologicos desde Firestore, ver detalles, agregar productos al carrito y generar una orden de compra.

## Funcionalidades

- Catalogo completo de productos.
- Filtro por categorias: notebooks, auriculares, teclados, monitores y accesorios.
- Detalle de producto con selector de cantidad.
- Carrito global con React Context.
- Validacion de stock al agregar productos.
- Eliminacion de productos y vaciado del carrito.
- Checkout con validacion de formulario.
- Creacion de ordenes de compra en Firestore.
- Diseno responsive con CSS puro por componentes.

## Tecnologias utilizadas

- React
- Vite
- React Router DOM
- Firebase
- Firestore
- JavaScript
- CSS puro

## Instalacion

```bash
npm install
```

## Configuracion de Firebase

1. Crear un proyecto en Firebase.
2. Crear una base de datos Firestore.
3. Copiar la configuracion web del proyecto.
4. Reemplazar los placeholders en `src/firebase/config.js`:

```js
const firebaseConfig = {
  apiKey: "TU_API_KEY",
  authDomain: "TU_AUTH_DOMAIN",
  projectId: "TU_PROJECT_ID",
  storageBucket: "TU_STORAGE_BUCKET",
  messagingSenderId: "TU_MESSAGING_SENDER_ID",
  appId: "TU_APP_ID"
};
```

## Como cargar productos en Firestore

Crear una coleccion llamada `products`.

Cada documento debe tener estos campos:

```js
{
  name: "Notebook Lenovo IdeaPad",
  category: "notebooks",
  description: "Notebook para uso diario con buen rendimiento para estudio y trabajo.",
  price: 650000,
  stock: 8,
  image: "https://placehold.co/600x400?text=Notebook+Lenovo"
}
```

El archivo `src/data/products.js` incluye 10 productos mock que se pueden copiar manualmente en Firestore. Las categorias deben escribirse en minuscula para que coincidan con las rutas.

## Rutas disponibles

- `/`: catalogo completo.
- `/category/:categoryId`: productos filtrados por categoria.
- `/item/:itemId`: detalle de producto.
- `/cart`: carrito.
- `/checkout`: formulario de compra.

## Conceptos de React aplicados

- Componentizacion por responsabilidad.
- Props para comunicar componentes.
- Hooks `useState`, `useEffect` y `useParams`.
- Eventos en formularios y botones.
- Estado global con React Context.
- Navegacion SPA con React Router DOM.
- Renderizado condicional para loaders, mensajes y estados del carrito.

## Como ejecutar el proyecto

```bash
npm run dev
```

Luego abrir la URL que muestra Vite en la terminal.

## Como hacer build

```bash
npm run build
```

## Notas del desarrollador

- La app no usa backend propio ni Redux.
- Firestore se usa para leer productos y guardar ordenes.
- Si Firebase no esta configurado, la app compila pero mostrara mensajes de error al intentar consultar Firestore.
- No se usan `alert`, `prompt` ni `confirm` nativos.

## Posibles mejoras futuras

- Agregar control de stock al confirmar la compra.
- Persistir el carrito en localStorage.
- Incorporar busqueda por nombre.
- Agregar estados visuales para ordenes en proceso.
- Mejorar reglas de seguridad de Firestore segun usuarios autenticados.
