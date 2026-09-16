# The Eye Code · Frontend

Base creada con `create-vue`: Vue 3, TypeScript estricto, Vite, Vue Router, Vitest, ESLint, Oxlint y Prettier.

## Desarrollo

Usa Node 24 LTS (24.12 o posterior) y npm. Desde esta carpeta:

```sh
npm ci
npm run dev
```

## Comandos

| Comando             | Función                               |
| ------------------- | ------------------------------------- |
| `npm run dev`       | Servidor de desarrollo                |
| `npm run check`     | Tipos, lint, formato, pruebas y build |
| `npm run lint:fix`  | Correcciones automáticas de lint      |
| `npm run format`    | Formatear archivos                    |
| `npm run test:unit` | Pruebas en modo observación           |
| `npm run build`     | Comprobar tipos y generar dist/       |
| `npm run preview`   | Revisar el build localmente           |

## Organización

```text
src/
  assets/styles/       # Variables de diseño y estilos globales
  components/home/    # Secciones independientes de la página de inicio
  components/layout/  # Cabecera y pie compartidos
  layouts/            # Estructura común de las páginas
  router/             # Rutas y navegación
  views/              # Componentes asociados a una ruta
  __tests__/          # Pruebas de integración
  App.vue             # Conecta layout y vista activa
  main.ts             # Inicialización
public/               # Archivos sin transformación
```

Usa `@/` para importar desde `src/`. Componentes en PascalCase con estilos `scoped`. Las vistas coordinan secciones. Añadir `composables/` para lógica reactiva reutilizable y `components/ui/` para elementos compartidos cuando sean necesarios. Mantener los componentes y datos exclusivos de una funcionalidad cerca entre sí cuando crezcan los módulos.

`HomeView.vue` solo importa y ordena las secciones. Cada sección en `components/home/` contiene su contenido, datos locales y estilos `scoped`. Los estilos editoriales compartidos (títulos y espaciado de sección) están en `assets/styles/editorial.css`, importados una sola vez desde `main.css`. Evitar que los estilos de una vista controlen el interior de sus componentes hijos.

El contacto sigue pendiente de conectar con datos reales. Las rutas se cargan bajo demanda y existe una vista de página no encontrada.

## Calidad y publicación

La integración continua ejecuta `npm ci` y `npm run check` desde `FRONT/`. Verificar también teclado, móvil y comportamiento visual en navegador.

Esta base usa una SPA con historial HTML5. El alojamiento debe redirigir las rutas de aplicación a `index.html`; la vista 404 de Vue no configura el estado HTTP. Antes de publicar, cerrar la estrategia de prerenderizado/SSG y SEO descrita en el README raíz.

No incluir credenciales en código ni variables `VITE_*`. Añadir `.env.example` sin secretos cuando la primera integración necesite configuración. Definir tamaños, formatos y carga diferida de imágenes y vídeo con los contenidos reales.
