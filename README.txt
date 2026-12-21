TIENDA ONLINE PARA GITHUB PAGES

CONTENIDO
- index.html: página principal.
- assets/styles.css: diseño adaptable.
- assets/app.js: búsqueda, filtros, carrito y pedido WhatsApp.
- assets/products.js: catálogo editable.
- assets/config.js: nombre de tienda y número WhatsApp.

PUBLICAR
1. Descomprime el ZIP en tu computadora.
2. En tu repositorio GitHub, entra a Add file > Upload files.
3. Sube index.html y la carpeta assets completa (mantén esa estructura).
4. Pulsa Commit changes.
5. En Settings > Pages selecciona Deploy from a branch, branch main, folder /(root).
6. Espera la publicación y abre https://TUUSUARIO.github.io/NOMBRE-REPOSITORIO/

PERSONALIZAR
1. Abre assets/config.js y cambia name y whatsapp. Para Perú usa 51 + tu número, solo dígitos.
2. Abre assets/products.js para editar productos. Cada producto tiene id, name, category, price, description, image, badge y featured.
3. Para usar fotos propias, súbelas dentro de assets/images/ y coloca por ejemplo image: "assets/images/producto.jpg".
4. Guarda y vuelve a subir los archivos modificados al repositorio.

QUÉ FUNCIONA
- Catálogo con productos de ejemplo editables.
- Búsqueda, filtros y ordenamiento.
- Carrito con cantidades, persistente en el navegador con LocalStorage.
- Generación de pedido con detalle y total para enviar por WhatsApp.
- Diseño responsive para móviles y escritorio.

LÍMITES IMPORTANTES DE GITHUB PAGES
GitHub Pages solo aloja contenido estático. Esta versión sí permite mostrar el catálogo y recibir pedidos por WhatsApp, pero no incluye administración multiusuario, inventario sincronizado entre clientes, base de datos, cuentas de usuario ni pagos online. El contenido de products.js se actualiza editando y publicando el archivo. El carrito se guarda en el navegador de cada comprador. Para esas funciones se requiere un backend y una base de datos en otro servicio.
