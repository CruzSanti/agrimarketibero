# AgriMarket | Frontend móvil

Aplicación React + TypeScript + Vite y UI Kit de la entrega del documento. **No tiene backend**. 
Las imágenes son ilustrativas.

## Requisitos
- Node.js 20.19+ o 22.12+ (recomendado: versión LTS reciente)
- npm y Visual Studio Code

## Ejecutar localmente
```bash
npm install
npm run dev
```
Abrir la URL que muestra Vite, normalmente `http://localhost:5173`. En Chrome, abrir herramientas de desarrollo y activar el modo móvil.

## Compilar y probar
```bash
npm run build
npm run preview
npm test
```

## Guía de archivos
- `index.html`: documento HTML raíz y metaetiqueta de pantalla móvil.
- `src/main.tsx`: arranque de React e importación de estilos globales.
- `src/app/App.tsx`: rutas de todas las pantallas.
- `src/app/Store.tsx`: estado compartido y persistencia de prueba en `localStorage`.
- `src/design-system/tokens/colors.css`: colores de marca y estados.
- `src/design-system/tokens/spacing.css`: espacios, radios y ancho móvil máximo.
- `src/design-system/tokens/typography.css`: tamaños y fuente.
- `src/design-system/tokens/borders.css`: bordes comunes.
- `src/design-system/tokens/shadows.css`: sombras comunes.
- `src/design-system/global.css`: estilos reutilizables, campos, botones, tarjetas y navegación.
- `src/components/Layout.tsx`: encabezado, navegación inferior y botón reutilizable.
- `src/components/ProductCard.tsx`: tarjeta del catálogo.
- `src/components/OrderCard.tsx`: tarjeta de pedidos y solicitudes con acciones.
- `src/data/mocks/catalog.ts`: productos y pedidos ficticios, tipos y formato de pesos.
- `src/modules/home/`: inicio y estilos CSS Module.
- `src/modules/auth/`: registro, ingreso y estilos CSS Module.
- `src/modules/search/`: resultados, búsqueda y categorías.
- `src/modules/product/`: detalle de producto.
- `src/modules/purchase/`: solicitud, cantidad y total.
- `src/modules/orders/`: pedidos y filtros.
- `src/modules/producer/`: panel, gestión de solicitudes y pantalla 09 `Publish.tsx` + `Publish.module.css` para publicar con foto, categoría, precio, unidad y descripción.
- `src/modules/extra/`: pantallas auxiliares de perfil, contacto, pedido y publicación simulada.
- `public/assets/`: fotos provisionales recortadas de las referencias.
- `vercel.json`: permite navegar rutas SPA en Vercel.

## Interacciones de demostración
- Búsqueda y filtros funcionan sin servidor.
- Registro valida nombre, celular, municipio y contraseña. Inicio de sesión valida campos, pero **no autentica**; entra como productor de prueba.
- Solicitar compra crea un pedido local y calcula el total.
- Aceptar, rechazar o completar solicitudes actualiza los datos locales.
- Publicar producto añade un artículo al catálogo local.
- Recuperar contraseña y contacto muestran simulaciones; no envían mensajes.
- Para restablecer datos, borrar las claves `agri-user`, `agri-orders` y `agri-products` del almacenamiento local del navegador.


## Notas
Se respetan los colores, jerarquías, módulos y composición general de las referencias. Las fotografías son ilustrativas. Las pantallas auxiliares necesarias para que los botones funcionen se diseñaron de manera coherente con el UI Kit.

## Verificacion de esta entrega
- Compilacion TypeScript y Vite: correcta.
- Pruebas automatizadas Vitest: 4 aprobadas (catalogo, formato COP, navegacion, validacion).
- Los iconos SVG se incluyen localmente en `src/components/Icons.tsx` sin dependencia de Lucide.

## Pantalla 09: Publicar producto
La foto puede seleccionarse desde el teléfono o computador mediante un campo de archivo nativo (JPG/PNG, máximo 700 KB). La vista previa es inmediata. El formulario se almacena en localStorage y el artículo aparece en resultados. La disponibilidad inicial de 100 unidades es un dato simulado, no visible en la referencia. La unidad se conserva y aparece en tarjetas, detalles, solicitudes y pedidos.
