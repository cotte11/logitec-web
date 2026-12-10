# Logitec — Sitio web

Sitio estático (HTML/CSS/JS plano, sin build ni dependencias) publicado en `https://www.logitec.com.ar`.

## Estructura

```
*.html          las 14 páginas del sitio (`index.html` es la home)
css/styles.css  estilos
js/main.js      menú mobile, acordeón de FAQ y formulario de alta (abre WhatsApp)
assets/         imágenes y logos
instagram/      capturas de referencia visual de la marca (no se usan en el sitio)
vercel.json     redirige los links viejos de `/preview/` a la raíz
```

Los PDFs de Figma y las notas de trabajo se quedan en `landing page/` (no se publican).

## Ver en local

```
python3 -m http.server 8811
```

y entrar a `http://localhost:8811`.

## Deploy

El repo está conectado a Vercel: cada push a `master` publica en producción.
