# Aula virtual: Inteligencia emocional

Proyecto estático desarrollado a partir del documento **DISEÑO INSTRUCCIONAL LISTO.docx**. Está preparado para ejecutarse en un navegador y publicarse mediante GitHub Pages.

## Estructura

```text
curso-virtual-inteligencia-emocional/
├── index.html
├── README.md
├── css/
│   └── styles.css
├── js/
│   └── script.js
├── assets/
│   ├── documents/
│   └── images/
└── modules/
    ├── modulo-1.html
    └── modulo-2.html
```

## Ejecutar localmente

1. Descarga y descomprime el proyecto.
2. Abre `index.html` en un navegador moderno.
3. Para una prueba más cercana a GitHub Pages, puedes abrir la carpeta con Visual Studio Code y utilizar una extensión de servidor local, o ejecutar `python -m http.server 8000` desde la carpeta y visitar `http://localhost:8000`.

No requiere backend, base de datos, autenticación ni instalación de paquetes.

## Publicar en GitHub Pages

1. Inicia sesión en GitHub y crea un repositorio nuevo.
2. Sube todos los archivos y carpetas de este proyecto a la raíz del repositorio.
3. Entra en **Settings** del repositorio.
4. En el menú lateral selecciona **Pages**.
5. En **Build and deployment**, selecciona **Deploy from a branch**.
6. En **Branch**, selecciona `main` y la carpeta `/(root)`.
7. Pulsa **Save**.
8. Espera a que GitHub Pages publique el sitio. La dirección aparecerá en la sección Pages y tendrá normalmente la forma `https://TU-USUARIO.github.io/NOMBRE-REPOSITORIO/`.

Las rutas internas de CSS, JavaScript y módulos son relativas, por lo que funcionan desde un repositorio de proyecto.

## Funcionalidades

- Navegación adaptable a móviles y computadores.
- Página de presentación, descripción del curso y ruta de dos módulos.
- Contenidos, actividades, foros, rúbricas, videos, lecturas y bibliografía del diseño instruccional.
- Dos autoevaluaciones interactivas con 10 preguntas, orden aleatorio, calificación y retroalimentación.
- Formularios de apoyo para el diario emocional y el plan de acompañamiento.
- Seguimiento local del avance mediante `localStorage`.

## Importante sobre los datos

Los cuestionarios son **autoevaluaciones locales**: la calificación se calcula en el navegador y no se envía ni se almacena en un servidor. Los borradores de actividades y el progreso se guardan en `localStorage` del navegador del participante. Pueden perderse si se borran los datos del navegador o se cambia de dispositivo. Las publicaciones oficiales de foros y los productos de Genially/Padlet deben realizarse en los enlaces externos del curso.

## Alcance y fidelidad al diseño instruccional

Se conservaron los dos temas, las 20 horas, la distribución horaria, los porcentajes (20 % foro, 30 % actividades, 50 % evaluación), las herramientas mencionadas, los enlaces originales, las actividades, las rúbricas y las referencias disponibles.

El documento base formula explícitamente un resultado de aprendizaje para el tema 1. Para el tema 2 describe el propósito y las acciones esperadas, pero no formula un resultado independiente en formato explícito; la plataforma lo señala sin inventarlo. Tampoco presenta un objetivo general separado ni una lista formal de competencias. La página muestra el propósito formativo textual y las capacidades que se desprenden de los contenidos, sin atribuirles la condición de resultados oficiales.

Los bancos de preguntas interactivos de la página son ejercicios de práctica creados a partir de los contenidos y criterios del documento; no reemplazan los cuestionarios originales alojados en Genially. Los enlaces institucionales originales se mantienen para consulta.

## Compatibilidad

HTML5, CSS3 y JavaScript nativo. La fuente tipográfica remota utiliza Google Fonts cuando hay conexión; si no, se aplican fuentes de respaldo del sistema.
