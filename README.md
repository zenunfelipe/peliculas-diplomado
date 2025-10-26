# Pelicul-APP 

Una aplicación web moderna para explorar películas utilizando la API de TMDB (The Movie Database). Desarrollada con React, TypeScript, Material UI y Vite.

## Instalación y Configuración

### Prerrequisitos
- Node.js (versión 18 o superior)
- npm o yarn

### Pasos para levantar la aplicación

1. **Clonar el repositorio**
```bash
git clone <url-del-repositorio>
cd pelicul-app
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Configurar API Key de TMDB**
- Regístrate en [TMDB](https://www.themoviedb.org/settings/api)
- Obtén tu API Key
- Agrega tu API Key en el archivo `src/components/Peliculas/Peliculas.tsx` en la línea que contiene:
```typescript
const API_KEY = 'tu_api_key_aqui';
```

4. **Ejecutar la aplicación**
```bash
npm run dev
```

5. **Abrir en el navegador**
- La aplicación estará disponible en `http://localhost:5173`

## Tecnologías Utilizadas

- **React 19.1.1** - Framework de JavaScript
- **TypeScript** - Tipado estático
- **Material UI 7.3.4** - Biblioteca de componentes UI
- **React Router DOM 7.9.4** - Navegación entre páginas
- **Vite** - Build tool y servidor de desarrollo
- **TMDB API** - Base de datos de películas

## Estructura de Componentes

### `App.tsx`
Componente principal que maneja el enrutamiento de la aplicación:
- Configuración de React Router
- Renderizado condicional del navbar
- Rutas principales: Home (`/`), Películas (`/peliculas`), About (`/about`)

### `Navbar.tsx`
Barra de navegación responsiva con Material UI:
- AppBar con menú hamburguesa
- Drawer lateral para navegación
- Enlaces a todas las secciones de la app

### `Home.tsx`
Página de inicio de la aplicación:
- Página de bienvenida
- Enlaces de navegación hacia otras secciones

### `Peliculas.tsx`
Componente principal para mostrar películas:
- **Integración con TMDB API**: Obtiene las películas populares
- **Funcionalidad de búsqueda**: Filtrado en tiempo real por nombre
- **Cards responsivas**: Grid layout adaptable a diferentes tamaños de pantalla
- **Modal de detalles**: Información expandida de cada película
- **Estados de carga**: Indicadores visuales durante las peticiones API

### `About.tsx`
Página informativa sobre la aplicación:
- Información detallada sobre Pelicul-APP
- FAQ con preguntas frecuentes
- Lista de películas destacadas
- Diseño consistente con el resto de la aplicación

## API de TMDB

La aplicación utiliza la API de TMDB para obtener información de películas:

### Endpoints utilizados:
- **Películas populares**: `https://api.themoviedb.org/3/movie/popular`
- **Imágenes**: `https://image.tmdb.org/t/p/w500/[poster_path]`

### Configuración:
```typescript
const API_KEY = '[Dentro del Proyecto]';
const BASE_URL = 'https://api.themoviedb.org/3';
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';
```

### Interfaz de datos:
```typescript
interface Pelicula {
  id: number;
  title: string;
  overview: string;
  poster_path: string;
  release_date: string;
  vote_average: number;
}
```

## Características

- **Diseño responsivo** - Se adapta a móviles, tablets y desktop
- **Búsqueda en tiempo real** - Filtra películas mientras escribes
- **Modal de detalles** - Información completa de cada película
- **Navegación SPA** - Navegación fluida sin recargas
- **Interfaz moderna** - Diseño limpio con Material UI
- **TypeScript** - Código tipado y robusto

## Scripts Disponibles

```bash
npm run dev      # Servidor de desarrollo
npm run build    # Build de producción
npm run preview  # Preview del build
npm run lint     # Linting del código
```

## Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request
