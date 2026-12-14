# Diez sellos — Recetario Crispi para Sara (Web v4)

Compañero digital del libro impreso *«Diez sellos»*: fotos en color de los 10 platos, temporizadores para la Ninja CRISPi a un toque, tres menús con lista del súper guardada en el navegador y los 18 botes de la despensa con enlaces directos a Oriental Market.

Web estática **sin paso de compilación** (`index.html`, `styles.css`, `data.js`, `app.js`, `img/*.webp`).

---

## Despliegue en GitHub Pages (2 pasos)

Destino esperado: `https://xavierguinotcanelles.github.io/recetario-sara/`

### 1. Sube el contenido de esta carpeta `web/` al repositorio `recetario-sara`
Desde la raíz de `c:\Recetario Sara\web`:

```bash
git init
git branch -M main
git add .
git commit -m "Publicar web v4 de Diez sellos"
git remote add origin https://github.com/xavierguinotcanelles/recetario-sara.git
git push -u origin main
```

*(Si prefieres subir el proyecto completo al repositorio con `web/` como subcarpeta, también puedes publicar desde `Settings → Pages` con GitHub Actions o eligiendo la carpeta raíz si mantienes el contenido de `web/` en `main` o `/docs`.)*

### 2. Activa GitHub Pages en el repositorio
1. Abre `https://github.com/xavierguinotcanelles/recetario-sara/settings/pages`
2. En **Build and deployment → Source**, elige **Deploy from a branch**, selecciona la rama **`main`** y la carpeta **`/ (root)`**, y pulsa **Save**.

En ~1 minuto estará publicada en `https://xavierguinotcanelles.github.io/recetario-sara/` (lista para el código QR del libro).
