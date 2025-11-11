# CIONA Frontend (Ionic + React) – Prototipo Figma-like

Este `src/` está listo para pegar en tu proyecto Ionic + React y se ve similar al prototipo:
- Header con logo y gradiente
- Tabs (Líneas, Paraderos, Buscar, Tarifas)
- Detalle de línea (recorridos + horarios)
- Login con redirección por rol (admin → /admin, cliente → /tabs/lines)
- Panel Admin básico (Líneas/Paraderos)

## Integración rápida
1. Crea/abre tu app Ionic React.
2. Reemplaza la carpeta `src/` por la de este ZIP.
3. Asegúrate de tener las dependencias:
   ```bash
   npm i @ionic/react @ionic/react-router ionicons axios
   ```
4. Ejecuta:
   ```bash
   npm run dev
   ```
5. API: configura `VITE_API_URL` si usas otra URL (por defecto `http://localhost:3000/api`).

## Notas
- Estilos principales en `src/theme/variables.css` y `src/theme/global.css`.
- Para personalizar colores según tu Figma, cambia los `--ion-color-*` y el gradiente.
- El botón de logout está en el header.
