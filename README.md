# Aula virtual: Inteligencia emocional

Sitio web estático desarrollado a partir del documento **DISEÑO INSTRUCCIONAL LISTO.docx**. Está preparado para ejecutarse en un navegador y publicarse mediante GitHub Pages.

## Contenido del proyecto

```text
curso-virtual-inteligencia-emocional/
├── index.html
├── README.md
├── css/
│   ├── styles.css
│   └── modules.css
├── js/
│   ├── app.js
│   └── course-data.js
├── assets/
│   ├── images/
│   ├── icons/
│   └── documents/
└── modules/
    ├── modulo-1.html
    └── modulo-2.html
```

## Ejecutar localmente

1. Descarga y descomprime el ZIP.
2. Abre `index.html` con un navegador actualizado.
3. También puedes usar la extensión Live Server de Visual Studio Code para servir la carpeta localmente.

No requiere instalación de paquetes, backend, base de datos ni claves API. La tipografía se carga desde Google Fonts cuando hay conexión; si no, se utilizan fuentes alternativas del sistema.

## Publicar en GitHub Pages

1. Inicia sesión en GitHub y crea un repositorio nuevo, por ejemplo `curso-inteligencia-emocional`.
2. Descomprime el ZIP en tu computador.
3. Sube **el contenido de la carpeta** del proyecto al nivel raíz del repositorio. El archivo `index.html` debe quedar en la raíz.
4. En el repositorio, entra a **Settings**.
5. En el menú lateral, selecciona **Pages**.
6. En **Build and deployment**, elige **Deploy from a branch**.
7. Selecciona la rama `main` y la carpeta `/(root)`.
8. Haz clic en **Save**.
9. Espera a que GitHub termine la publicación. El enlace público aparecerá en la sección Pages, normalmente con la forma `https://TU-USUARIO.github.io/NOMBRE-DEL-REPOSITORIO/`.

Las rutas internas son relativas para que funcionen en GitHub Pages, incluso cuando el sitio se publica dentro de un repositorio cuyo nombre no sea el dominio raíz.

## Funcionalidades incluidas

- Página de inicio, presentación del curso y ruta de aprendizaje.
- Dos módulos con contenidos, tiempos, videos, lecturas, foros y actividades.
- Enlaces a los recursos externos originales disponibles en el documento.
- Rúbricas de coevaluación incorporadas en cada actividad.
- Cuestionarios de 10 preguntas por módulo, con orden aleatorio, calificación automática y retroalimentación por pregunta.
- Indicador visual de avance, opción para marcar cada módulo como completado y acceso para continuar desde el último módulo visitado.
- Campos de notas de actividades que guardan borradores en el navegador.
- Diseño adaptable a computadores, tabletas y celulares.

## Guardado y privacidad

El progreso, las marcas de módulos y los borradores de las actividades se guardan en `localStorage` del navegador. No se envían a un servidor y no se sincronizan entre dispositivos. Pueden perderse si se borran los datos del navegador o se cambia de dispositivo.

Las evaluaciones son autoevaluaciones locales: la puntuación no se almacena en un servidor ni se transmite a un docente. No hay autenticación, libro de calificaciones ni seguimiento administrativo.

## Consideraciones sobre el diseño instruccional

- El documento presenta dos módulos de 10 horas cada uno.
- La ponderación indicada es: foro 20 %, actividades 30 % y evaluación 50 %.
- Se conserva el resultado de aprendizaje explícito del Tema 1.
- El documento no redacta un objetivo general independiente ni un resultado de aprendizaje específico para el Tema 2; la plataforma lo señala en lugar de inventarlo.
- El documento indica Kahoot, Genially y Padlet como herramientas del curso. Los enlaces externos se abren en una nueva pestaña. Los cuestionarios incluidos en esta web son autoevaluaciones locales y no sustituyen una eventual configuración del curso en Kahoot o en un LMS.
- El diseño instruccional describe 10 preguntas por módulo. La evaluación local presenta las 10 preguntas del banco en orden aleatorio. En el Tema 2 se aplican dos intentos por navegador y se muestra un tiempo sugerido de 30 minutos; el resultado de esta web no se reporta a una plataforma institucional.

## Edición de contenidos

Los textos, preguntas, enlaces, lecturas y rúbricas se encuentran en `js/course-data.js`. Los estilos generales están en `css/styles.css` y los estilos de las páginas de módulo en `css/modules.css`. La lógica de interacción está en `js/app.js`.
