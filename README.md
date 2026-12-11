## ☕ Casa Tueste

Plantilla web para cafeterías, hecha con HTML, CSS y JavaScript, sin frameworks ni librerías. Es un **proyecto de práctica** que puedes usar como punto de partida para la web de tu local.

> Texto, precios, horarios, teléfonos y enlaces de ejemplo: sustitúyelos por los de tu local. Casa Tueste es un negocio ficticio.

🌐 **Demo:** https://websbyjimenez.github.io/Web-Cafeteria/

|                                 Versión Escritorio                                 |                              Versión Móvil                               |
| :--------------------------------------------------------------------------------: | :----------------------------------------------------------------------: |
| <img src="doc/captura-escritorio.png" alt="Casa Tueste en escritorio" width="500"> | <img src="doc/captura-movil.png" alt="Casa Tueste en móvil" width="220"> |

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/es/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/es/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/es/docs/Web/JavaScript)

## ✨ Características

- Diseño adaptable (responsive) para ordenador, tablet y móvil.
- Carrusel principal con cambio automático cada 5 segundos, flechas y puntos. Se pausa al pasar el ratón o al navegar con teclado, y respeta la preferencia de "reducir movimiento". Hecho con JavaScript, sin librerías.
- Menú de navegación fijo. En móvil y tablet se despliega con la API `popover` de HTML y se cierra al pulsar un enlace.
- Secciones con composiciones distintas: tueste propio, para comer, para beber, nuestro espacio y visítanos.
- Página de carta (`carta.html`) con desayunos y bebidas, con puntos guía entre el nombre y el precio.
- Sección de contacto con dirección, horario, teléfono y botón "Cómo llegar" de demostración (muestra un aviso, no abre ningún mapa).
- Pie de página con enlaces, redes sociales y aviso de proyecto de práctica.
- Accesibilidad: textos alternativos en las imágenes, etiquetas `aria-label`, foco visible y navegación con teclado.
- SEO básico: `meta description` y etiquetas Open Graph para compartir el enlace.
- Colores y tipografías centralizados en variables CSS, fáciles de cambiar.

## 💻 Tecnologías

- HTML5
- CSS3 (variables, Flexbox, Grid, anidamiento, `:has()` y `@media`)
- JavaScript (vanilla)
- Tipografías Gilda Display y Work Sans, alojadas en local (carpeta `fonts/`)

Usa funciones recientes de HTML y CSS (`popover`, `:has()`, anidamiento), así que necesita un navegador actual.

## 📂 Estructura del proyecto

```text
casa-tueste/
├── index.html
├── carta.html
├── .gitignore
├── LICENSE
├── README.md
├── css/
│   └── estilos.css
├── doc/
│   ├── captura-escritorio.png
│   └── captura-movil.png
├── fonts/
│   ├── gilda-display-v20-latin-regular.woff2
│   ├── work-sans-v24-latin-regular.woff2
│   ├── work-sans-v24-latin-500.woff2
│   ├── work-sans-v24-latin-600.woff2
│   ├── OFL-GildaDisplay.txt
│   └── OFL-WorkSans.txt
├── js/
│   └── main.js
└── img/
    ├── header1.webp
    ├── header2.webp
    ├── header3.webp
    ├── header4.webp
    ├── tueste.webp
    ├── desayunos.webp
    ├── bebidas.webp
    ├── nuestroEspacio.webp
    ├── exterior.webp
    ├── og-image.png
    ├── favicon.svg
    ├── logo-casa-tueste.svg
    ├── facebook.svg
    ├── instagram.svg
    ├── tiktok.svg
    └── whatsapp.svg
```

## ▶️ Cómo ejecutarlo en local

1. Descarga o clona el repositorio.
2. Abre `index.html` en el navegador.

No necesita instalación, servidor ni conexión a internet. Solo la imagen de Open Graph depende de la red.

## 🛠️ Cómo adaptarlo a tu cafetería

- **Textos y datos:** edita `index.html` y `carta.html` (secciones, dirección, horario, teléfono, platos y precios).
- **Colores:** cambia las variables del bloque `:root` al principio de `css/estilos.css`.
- **Imágenes:** sustituye los archivos de `img/` (puedes conservar los nombres) y revisa el `alt` de cada una.
- **Logo:** está como SVG dentro del `<nav>`, tanto en `index.html` como en `carta.html`; `img/logo-casa-tueste.svg` es el mismo logo como archivo independiente. El favicon está en `img/favicon.svg`.
- **Enlaces y metadatos:** actualiza `og:url` y `og:image` con los de tu local.
- **Botón "Cómo llegar":** en la demo muestra un aviso y no abre ningún mapa. Para activarlo, borra el bloque "Toast de aviso de botones inactivos" de `js/main.js` y pon en `index.html` el enlace de Google Maps de tu local.
- **Aviso del pie de página:** quita el aviso de proyecto de práctica cuando publiques tu web.

## ⭐ Créditos de imágenes

Todas las imágenes del proyecto están generadas con inteligencia artificial, para su uso en demos, ejemplos y proyectos educativos de cafeterías y restauración. El logo y el favicon también se crearon con ayuda de IA.

## 🔤 Créditos de tipografía

Las tipografías [Gilda Display](https://fonts.google.com/specimen/Gilda+Display) y [Work Sans](https://fonts.google.com/specimen/Work+Sans) se distribuyen bajo la licencia [SIL Open Font License 1.1](https://openfontlicense.org/) y se incluyen en la carpeta `fonts/`, junto con el texto de su licencia. Los archivos se obtuvieron con [google-webfonts-helper](https://gwfh.mranftl.com/fonts).

## 🧩 Créditos de iconos

- El icono del menú es de [Boxicons](https://boxicons.com/). Su licencia está enlazada en el comentario del código.
- Los iconos de redes sociales (Facebook, Instagram, TikTok y WhatsApp) representan los logotipos de sus respectivas marcas, que pertenecen a sus propietarios. Se usan solo como enlaces a redes en esta plantilla de práctica.

## ⚖️ Licencia

Código bajo licencia MIT: puedes usarlo, copiarlo y modificarlo siempre que mantengas el aviso de copyright. Consulta el archivo [LICENSE](LICENSE). La licencia cubre el código; las imágenes y las tipografías se rigen por lo indicado en los créditos.

## 👤 Autor

**WebsByJiménez** · [GitHub](https://github.com/WebsByJimenez)
