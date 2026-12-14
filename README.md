# La Petite Boulangerie

Trabajo de clase: web de una sola página para La Petite Boulangerie, una panadería artesana del
centro de Palma. Hecha con HTML, CSS y JavaScript, y servida con Vite.

## Datos del negocio

- **Nombre:** La Petite Boulangerie
- **Dirección:** Carrer Ample de la Mercè, 26, 07002 Palma (Illes Balears)
- **Horario:** de martes a sábado, de 8:30 a 14:00. Domingo y lunes cerrado.
- **Instagram:** https://www.instagram.com/lapetiteboulangerie_palma/
- **Google Maps:** https://www.google.com/maps/search/?api=1&query=La+Petite+Boulangerie+Carrer+Ample+de+la+Merc%C3%A8+26+Palma
- **Valoración:** 5,0 con 142 reseñas en Google
- **Web propia:** no tiene

El teléfono y el correo no son públicos, así que la web no inventa ninguno.

## Cómo arrancarlo

Necesitas Node.js instalado.

```
npm install
npm run dev
```

Vite abre la web en http://localhost:5173. Para generar la versión de producción:

```
npm run build
npm run preview
```

## Qué hay en la web

- Carta de panes, bollería y salados con precios y aviso de alérgenos.
- Sección del obrador con una foto y una explicación breve.
- Horario con el día de hoy marcado, dirección y mapa de OpenStreetMap.
- Enlace a Google Maps para llegar.
- Formulario de encargo: pide nombre, correo, producto, cantidad, día y hora. Comprueba la fecha,
  no deja pedir domingo ni lunes y muestra un resumen. No envía nada a ningún servidor.
- Diseño adaptado a móvil, tableta y ordenador.

## Archivos

```
index.html          la página
css/styles.css      los estilos
js/main.js          fechas, día de hoy y formulario
assets/img/         las dos fotos
assets/icons/       el favicon
package.json        Vite y los comandos
vite.config.js      configuración de Vite
```

## Publicación

La web está publicada con GitHub Pages:

https://hugoventricecoll-cpu.github.io/la-petite-boulangerie-web/

## Aviso

Es un trabajo de clase, no la web oficial del negocio. La carta, los precios y las fotos son
orientativos. El formulario solo comprueba los datos y muestra el resumen en el navegador.

## Créditos

- Foto de los croissants: Herry Wibisono, Wikimedia Commons, CC0 1.0.
- Foto de las manos amasando: Shixart1985, Wikimedia Commons, CC BY 2.0.
- Logo e iconos: dibujados con SVG.
- Tipografías: Palatino y Trebuchet MS, las dos del sistema.
