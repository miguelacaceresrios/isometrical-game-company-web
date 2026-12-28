# Isometrical Game Company

Web del estudio de videojuegos de Isometrical. Cada juego es una maqueta isométrica con una sola pieza encendida, y su color tiñe el resto de la página.

![Inicio de la web, con la maqueta de BOUNDRY](docs/inicio.webp)

HTML, CSS y JavaScript, sin compilación ni dependencias en la página. Comparte tipografía y olas con [Digital Solutions](https://www.isometricaldigitalsolutions.com).

## Verla en tu equipo

```bash
npm start   # http://127.0.0.1:4173
```

## Agregar un juego

1. En `index.html`, copia un bloque `<div class="game">`, cámbiale el `id` y dibuja su maqueta en el SVG. Lo que use `currentColor` es la pieza encendida.
2. Agrega su enlace en `.tabs`, con `href="#id"`.
3. En `css/site.css`, dale su color junto a los otros tres.

Las pestañas se arman solas. Cada juego tiene su enlace directo, como `/#loopline`, y sin JavaScript se ven todos seguidos.

## Pruebas

```bash
npm ci && npx playwright install chromium && npm test
```

Comprueban el uso con ratón y teclado, los enlaces directos, la página sin JavaScript, que nada se salga entre 320 y 1440 px, y la accesibilidad con axe. El servidor de pruebas usa las cabeceras de `vercel.json`, así que también fallan si la política de seguridad bloquea algo.

## Publicarla

`vercel.json` ya trae las cabeceras. En Vercel basta con importar el repo, sin comando de compilación.

Las fuentes Inter y Michroma se usan con licencia OFL ([Inter](fonts/OFL-inter.txt), [Michroma](fonts/OFL-michroma.txt)).
