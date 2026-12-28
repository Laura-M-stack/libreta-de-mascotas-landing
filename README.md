# Libreta de Mascotas: landing

Página de venta de Libreta de Mascotas. Es HTML y CSS sin dependencias ni build: se sube tal cual.

- `config.js`: precio, link de Mercado Libre, link de descarga y mail de soporte. **Todo lo que cambia se cambia acá.**
  El mail no se ve escrito en la página principal: el pie y la caja de precio muestran "Escribime por mail" (abre el correo con el asunto puesto) y un botón "Copiar mail". En términos y privacidad sí se ve la dirección, porque la Resolución 37/2019 pide informar el correo de atención al consumidor.
- `index.html`, `terminos.html`, `privacidad.html`
- `img/`: capturas de la app con datos ficticios

## Publicar en Cloudflare Pages (gratis)

1. Subí este repo a GitHub (`Laura-M-stack/libreta-de-mascotas-landing`, puede ser privado).
2. En Cloudflare: Workers & Pages > Create > Pages > Connect to Git > elegí el repo.
3. Build command: vacío. Build output directory: `/`.
4. Cada `git push` publica solo.

## Probar en la compu

Abrí `index.html` con doble clic, o: `npx serve .`
