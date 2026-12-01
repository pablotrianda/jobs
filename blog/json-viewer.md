---
title: "JSON Viewer: un editor local para trabajar con JSON sin regalar tus datos"
description: "Pestañas, vista dividida, filtro jq, modo vi, guardado con nombre y descarga a disco. Las ventajas de json.ptrianda.com frente a los visores que suben tu JSON a un servidor."
date: "2026-11-30"
image: "/blog/img/json-viewer-jq.png"
imageAlt: "JSON Viewer con el filtro jq activo y el indicador vi en la barra de estado"
tags: "json, herramientas, privacidad, react, typescript, frontend"
---

Pegar un JSON en un visor online es cómodo hasta que el JSON tiene datos de un cliente, una respuesta de API con tokens o un log de producción.

En ese momento aparece la pregunta incómoda: ¿a dónde se está subiendo esto?

Muchos visores populares procesan el contenido en un backend, cargan trackers o limitan el tamaño en el plan gratis. Aunque prometan borrar el archivo, no hay forma de verificarlo desde el navegador.

Por eso construí **JSON Viewer**: un editor que valida, formatea y explora JSON sin enviar nada a ningún servidor. Está disponible en [json.ptrianda.com](https://json.ptrianda.com).

## Qué lo hace distinto

### Todo ocurre en el navegador

El parseo, el formateo, el árbol y el copiado se ejecutan en el cliente. No hay backend, no hay cuentas y no hay llamadas a APIs externas. La aplicación tampoco usa `fetch` para procesar el documento.

Eso significa que el JSON que pegás no sale de tu equipo. Es la diferencia principal frente a un visor que primero sube el archivo y después lo muestra.

### Validación con ubicación exacta

Mientras escribís, el documento se analiza con `JSON.parse`. Si hay un error, se muestra el mensaje normalizado y la línea y columna donde ocurrió. También se distingue entre un documento vacío, válido, inválido y en proceso.

### Formateo en un clic

Con `Ctrl/Cmd + Shift + F` o el botón **Formatear**, el JSON se reindenta con dos espacios. Si el documento es inválido, el contenido original no se toca y se muestra el error.

### Árbol navegable con JSONPath

El árbol permite recorrer objetos y arrays, expandir y contraer nodos, y ver el tipo de cada valor. Al seleccionar un nodo se muestra su ruta en formato JSONPath, por ejemplo `$.users[0].email`.

Desde cada fila se puede copiar el valor, la estructura completa o la ruta. Para logs y respuestas grandes, eso ahorra bastante trabajo manual.

### Filtro jq para el árbol

El árbol alcanza para explorar, pero cuando el documento tiene cientos de nodos conviene preguntar en vez de buscar a mano. Con el filtro jq se escribe una expresión y el panel muestra solo el resultado:

- `.users[] | select(.active)`
- `[.users[].name]`
- `.users | length`
- `.users[] | select(.age > 30) | {nombre: .name}`
- `keys`

El filtro se evalúa en el navegador con un subconjunto de jq (`@elastic/micro-jq`): acceso a campos e índices, iteración, pipes, `select`, construcción de arrays y objetos, `keys`, `length` y comparaciones. No es jq completo; si la expresión usa algo que no soporta, el panel muestra el error en lugar de fallar en silencio.

El motor se carga recién cuando escribís el primer filtro, así que el resto de la aplicación no paga ese peso. El resultado se recorre y se copia como cualquier otro nodo, con su propia ruta.

### Modo vi, si venís de Vim

El editor puede usar los atajos de Vim: `h`, `j`, `k`, `l`, `dd`, `ciw` y el resto del keymap de CodeMirror Vim. Al activarlo aparece un indicador `vi` en la barra de estado.

Es una capa de teclado sobre el mismo editor: no cambia cómo se guarda ni cómo se valida el documento.

### Configuración discreta

El engranaje del encabezado abre dos opciones: **Modo vi** y **Filtro jq**.

Las dos vienen apagadas. Hasta que las activás, la aplicación se comporta como antes. La elección se guarda con el resto del espacio de trabajo, así que sobrevive a la recarga y vale para todas las pestañas y paneles.

![Configuración de JSON Viewer con las opciones de modo vi y filtro jq](/blog/img/json-viewer-settings.png)

### Pestañas independientes

Cada pestaña conserva su propio texto, resultado del parser y nodo seleccionado. Se pueden crear, renombrar y cerrar sin perder el contenido de las demás.

Esto sirve para tener varios payloads abiertos al mismo tiempo sin mezclarlos.

### Vista dividida en dos columnas

La vista dividida muestra dos archivos en la misma pantalla, cada uno con su editor y su árbol. Es útil para comparar una request con una response, un JSON viejo con uno nuevo o dos configuraciones parecidas.

Cada panel tiene su propio selector de archivo. Si elegís en un panel el archivo que ya está en el otro, los paneles se intercambian para no duplicar el documento.

### Persistencia local

Las pestañas, el texto, la selección, el estado de la vista dividida y las opciones de configuración se guardan en `localStorage`. Al recargar la página, el espacio de trabajo sigue como lo dejaste.

Los nombres se fijan al usar **Guardar**; hasta entonces la pestaña conserva el nombre automático. El texto, en cambio, se guarda solo mientras escribís.

El resultado del parser no se guarda: se recalcula al cargar. Así se evita persistir datos derivados y se mantiene el almacenamiento más chico.

### Atajos y diseño responsive

Además del formateo, hay atajos para limpiar el editor y copiar el JSON completo. En pantallas chicas los paneles se apilan y la vista dividida se oculta para priorizar el archivo activo.

La interfaz usa la paleta **Catppuccin Mocha**, con estados visuales por pestaña y notificaciones discretas.

## Decisiones técnicas

El stack es React 19, TypeScript, Vite, Tailwind CSS 4, CodeMirror 6 y Zustand.

Algunas decisiones que vale la pena destacar:

- **Sin `eval` ni `new Function`**: todo el análisis pasa por `JSON.parse`.
- **Parseo con debounce**: el texto se analiza 150 ms después de la última edición para no bloquear la escritura.
- **Persistencia validada**: al leer `localStorage` se comprueba la forma de los datos; si algo está corrupto, se descarta en lugar de romper la aplicación.
- **Vi sin recrear el editor**: el keymap de `@replit/codemirror-vim` vive en un `Compartment`, así que se activa y desactiva sin perder el cursor ni el historial.
- **jq acotado y bajo demanda**: el subconjunto de `@elastic/micro-jq` se importa en un chunk aparte, solo cuando usás el filtro.
- **Árbol propio**: permite controlar tipos, rutas, copiado y estilos sin sumar una dependencia pesada.
- **Límites de rendimiento**: el árbol renderiza hasta 1000 hijos por contenedor y expande hasta 5000 nodos con “Expandir todo”.
- **Nginx con CSP**: la build de producción se sirve con una política de contenido restrictiva y sin recursos externos.

## El detalle de la privacidad

“Local” no significa mágico. El contenido se guarda sin cifrar en `localStorage`, así que en una computadora compartida otra persona con acceso al mismo navegador podría verlo. Para datos sensibles conviene limpiar el editor al terminar o usar un perfil de navegador separado.

Dicho eso, la diferencia importante sigue siendo otra: el JSON no viaja a un servidor de terceros para poder verlo.

## Actualización

Hay tres novedades desde la primera versión. Al entrar aparece una bienvenida con las instrucciones básicas y un enlace a [ptrianda.com](https://ptrianda.com); se descarta con “No volver a mostrar” o, directamente, cuando guardás el primer archivo. El botón **Guardar** ahora pide un nombre y persiste esa pestaña en `localStorage` con ese nombre. Y desde el mismo diálogo podés **Descargar** el documento como `<nombre>.json`: la descarga se arma en el navegador con un `Blob`, así que el JSON sigue sin pasar por ningún servidor.

## Probalo

JSON Viewer está en [json.ptrianda.com](https://json.ptrianda.com). Es gratis, no requiere cuenta y no tiene límites de tamaño impuestos por un backend.

Si lo usás para trabajar con APIs, logs o configuraciones, me interesa saber qué extrañás o qué mejorarías.

#json #privacidad #frontend #typescript #herramientas
