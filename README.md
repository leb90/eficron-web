# Eficron, sitio web

Sitio nuevo de Eficron en español (`/`) e inglés (`/en`). Next.js, sin librerías de interfaz.

```bash
npm install
npm run build
npm run start   # http://localhost:4310
```

Para editar con recarga automática: `npm run dev`.

## Dónde está cada cosa

- Textos: `src/content/es.ts` y `src/content/en.ts`. Los legales, en `src/content/legal.json`.
- Secciones de la página: `src/components/Paginas.tsx`.
- Cámara de la portada: `src/components/Visor.tsx`. El dibujo sobre el video está en `src/lib/trazo.ts`.
- Grabaciones: `public/clips`. Las cajas de cada persona o vehículo, cuadro por cuadro, en `src/data`.

## Contenido de muestra

Los eventos, los nombres de cámaras, las horas y el resumen del día son ejemplos. Las detecciones sobre los videos y las fotos las calculó un modelo YOLOX.

## Créditos

Videos: [Intel IoT DevKit, sample-videos](https://github.com/intel-iot-devkit/sample-videos), licencia [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), recortados y con el color ajustado. El crédito tiene que seguir visible en el pie del sitio.
