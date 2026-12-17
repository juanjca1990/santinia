# Web de Santinia · versión React (Vite)

## Archivos principales
- `index.html` → página base (solo tiene el `<div id="root">`).
- `src/App.jsx` → toda la web: inicio + ficha de cada viaje. **Los datos de los viajes están arriba de todo, en la lista `VIAJES`**.
- `src/app.css` → todos los estilos.
- `public/img/` y `public/viajes/` → logos, stickers, fotos y videos (se copian tal cual al publicar).

## Cómo correrlo
```
npm install
npm run dev      # para verlo en la compu
npm run build    # genera la carpeta dist/
```

## Cómo subirlo a santinia.tur.ar
Subí **todo el contenido de `dist/`** (index.html, assets/, img/, viajes/, .htaccess) a la carpeta pública del hosting.
Antes, hacé una copia de seguridad de la web vieja.

## Direcciones
- Inicio: `https://santinia.tur.ar/`
- Ficha de un viaje: `https://santinia.tur.ar/?v=punta-tombo` (también `trekking-costa` y `san-nicolas`).

## Para sumar un viaje
1. Carpeta nueva en `public/viajes/<id>/` con las fotos y videos livianos.
2. Copiar un bloque `{ ... }` de la lista `VIAJES` en `src/App.jsx` y cambiar los datos.
3. `npm run build` y subir `dist/` de nuevo.

Dominio y hosting los paga Santinia aparte.
