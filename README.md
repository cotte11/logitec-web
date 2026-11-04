# Logitec — Sitio en construcción

Landing estática de una sola pantalla (sin scroll, responsive) con el branding de Logitec, mientras se define el sitio definitivo.

## Estructura

```
index.html      pantalla "en construcción"
style.css       estilos (colores de marca, tipografía Poppins, layout responsive)
assets/logo.jpg logo
instagram/      capturas de referencia visual/comunicacional de la marca (no se usan en el sitio)
```

No requiere build ni dependencias: es HTML/CSS plano.

## Ver en local

Abrir `index.html` con Live Server (VS Code) o correr un servidor estático, por ejemplo:

```
python3 -m http.server 8811
```

y entrar a `http://localhost:8811`.

## Deploy (GitHub + Vercel/v0)

1. Crear un repo vacío en GitHub (sin README/licencia, para no pisar el historial local).
2. Conectar este repo local como remoto y pushear:
   ```
   git remote add origin <URL-del-repo>
   git push -u origin master
   ```
3. En Vercel (o importando el repo desde v0), crear un nuevo proyecto apuntando a este repo. Al ser HTML estático con `index.html` en la raíz, Vercel lo detecta y despliega sin configuración adicional (framework preset: "Other").
4. Apuntar el dominio (`www.logitec.com.ar`) al proyecto de Vercel desde el DNS.

## Preview de la web nueva

`preview/` contiene la web nueva completa (14 páginas, HTML/CSS/JS plano). Se sirve en `/preview/` (por ejemplo `https://<dominio>/preview/`) mientras la raíz sigue mostrando "en construcción". Es pública para quien tenga el link, pero con `noindex` (meta robots + header `X-Robots-Tag` en `vercel.json`) para que no se indexe.

Los PDFs de Figma y las notas de trabajo se quedan en `landing page/` (no se publican).

### Pasar a producción

1. Mover el contenido de `preview/` a la raíz (reemplazando el `index.html` y `style.css` de "en construcción").
2. Quitar `<meta name="robots" content="noindex, nofollow" />` de los HTML y la regla de headers de `vercel.json`.
