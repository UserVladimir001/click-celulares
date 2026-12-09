# CLICK CELULARES

Proyecto de la asignatura INF460. Página web de una tienda ficticia de celulares
Estudiantes : 
Vladimir Chavarria Trujillo 
Yheimy Elvis Llanos Venegas

desarrollada con React.js, TypeScript, CSS3, React Router y Vite.

## Instalación y ejecución
```bash
npm install
npm start
```
Abra en el navegador la dirección que aparece en la terminal (normalmente http://localhost:5173).

## Compilar
```bash
npm run build
```

## Estructura del proyecto
```
src/
├── App.tsx            menú de páginas (rutas) y estado de idioma, tema y tamaño
├── main.tsx           punto de entrada
├── paginas/           Inicio, Catalogo, Ofertas, Galeria, Contacto
├── componentes/       14 componentes (encabezado, menú, banner, tarjetas, mapa, formulario...)
├── hooks/             useProductos.ts: hook personalizado con useEffect y fetch
├── datos/             tienda.ts (categorías, ubicación, contacto) y textos.ts (español e inglés)
├── utilidades/        funciones.ts: formato de precio, filtros
├── tipos/             tipos.ts: tipos de TypeScript
└── estilos/           global.css: estilos y temas
```

## Cambios útiles
- Ubicación del mapa y datos de contacto: `src/datos/tienda.ts`
- Tipo de cambio: `src/utilidades/funciones.ts` (CAMBIO)
- Textos: `src/datos/textos.ts`
