# Ángel Núñez Zamudio | Portafolio

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3.8-7952B3?style=flat-square&logo=bootstrap&logoColor=white)
![Font Awesome](https://img.shields.io/badge/Font_Awesome-7.0.1-538DD7?style=flat-square&logo=fontawesome&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-222222?style=flat-square&logo=githubpages&logoColor=white)

[**Visitar el portafolio**](https://angelnz18.github.io/Portafolio/)

## Acerca del proyecto

Portafolio web personal y profesional de **Ángel Núñez Zamudio**, publicado con GitHub Pages.

Reúne mi perfil, formación académica, experiencia, proyectos y acreditaciones en un solo sitio, con enlaces a mis repositorios, mis datos de contacto y mi CV descargable. Está pensado para actualizarse conforme avance mi formación y mi carrera profesional.

## Secciones del sitio

| Página | Contenido |
| --- | --- |
| Inicio | Presentación, fotografía, datos de contacto, botón para descargar el CV y proyectos destacados. |
| Acerca de mí | Biografía, intereses profesionales, lenguajes y tecnologías, idiomas, objetivos y hobbies. |
| Experiencia | Formación académica y experiencia profesional. |
| Proyectos | Tarjetas con filtros por área y detalle de cada proyecto con sus enlaces. |
| Acreditaciones | Certificaciones y acreditaciones, con enlace de verificación cuando existe. |
| Contacto | Correos de trabajo y personal, GitHub y LinkedIn. |

## Características

- Sitio estático, sin backend, compatible con GitHub Pages.
- Proyectos, experiencia y acreditaciones cargados desde archivos JSON en `data/`.
- Filtros de proyectos por área y detalle de cada proyecto en una ventana modal, con dirección propia para compartirlo (`projects.html#id-del-proyecto`).
- Modo claro y oscuro que respeta la preferencia del sistema y recuerda la elección del visitante.
- Diseño responsivo para computadoras, tabletas y celulares.
- Navegación con teclado, textos alternativos y animaciones que se desactivan si el sistema pide reducir movimiento.
- Política de seguridad de contenido (CSP) y enlaces externos validados antes de mostrarse.
- Página 404 personalizada.

## Tecnologías utilizadas

| Tecnología | Aplicación |
| --- | --- |
| HTML5 | Estructura y contenido de las páginas. |
| CSS3 | Estilos, paleta de colores, tema claro/oscuro y diseño adaptable. |
| JavaScript | Navegación, lectura de los JSON, tarjetas, filtros y detalle de proyectos. |
| JSON | Datos de proyectos, experiencia y acreditaciones. |
| Bootstrap 5.3.8 | Menú colapsable, ventana modal y componentes base. |
| Font Awesome 7.0.1 | Iconos. |
| Google Fonts | Tipografías Anton, Barlow Condensed y Montserrat. |
| GitHub Pages | Publicación del sitio. |


## Estructura

```text
Portafolio/
├── index.html              # Inicio
├── about.html              # Acerca de mí
├── experience.html         # Experiencia
├── projects.html           # Proyectos
├── certifications.html     # Acreditaciones
├── contact.html            # Contacto
├── 404.html                # Página no encontrada
├── assets/
│   ├── css/
│   │   └── styles.css      # Estilos del sitio
│   ├── js/
│   │   ├── tema.js         # Tema claro/oscuro
│   │   ├── main.js         # Datos de contacto, barra, pie y funciones generales
│   │   ├── proyectos.js    # Tarjetas, filtros y detalle de proyectos
│   │   ├── experiencia.js  # Formación y experiencia
│   │   └── acreditaciones.js
│   ├── files/
│   │   └── CV_Angel_Nunez_Zamudio.pdf
│   └── img/                # Foto de perfil, iconos, hobbies y proyectos
├── data/
│   ├── proyectos.json
│   ├── experiencia.json
│   └── acreditaciones.json
├── .nojekyll
└── README.md
```

---

**Ángel Núñez Zamudio · Portafolio · 2026**
