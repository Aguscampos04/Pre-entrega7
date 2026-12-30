# Pre-entrega 7

En esta entrega pasé mi simulador de tienda a la pantalla, usando DOM y eventos. Ya no usa prompt, alert ni console.log.

## Qué se puede hacer
- Ver los productos
- Agregar un producto nuevo con el formulario
- Eliminar un producto
- Buscar un producto por su nombre

## Cómo abrirlo
Descargar el proyecto y abrir el archivo `index.html` en el navegador.

## Cómo probarlo
1. Al abrir la página se ven los 7 productos.
2. Escribir un nombre y un precio, y tocar "Agregar". El producto aparece al final y sale un aviso.
3. Tocar "Eliminar" en cualquier producto. Se borra ese y sale un aviso.
4. Escribir "mo" en el buscador. Quedan solo los productos que tienen "mo" en el nombre.

## Qué usé
- `querySelector` para buscar los elementos del HTML
- `innerHTML` y `forEach` para mostrar los productos
- Eventos `submit`, `click` y `keyup`
- `filter` para el buscador