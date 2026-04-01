# PrismaMoviesFront - Movie Catalog Application

Una aplicación web moderna de catálogo de películas construida con React, Vite y CSS moderno.

## 🎬 Características

- **Búsqueda dinámica** - Busca películas por título en tiempo real
- **Filtrado por género** - Más de 10 géneros disponibles (Acción, Drama, Horror, etc.)
- **Interfaz moderna** - Diseño similar a MoodFlix con gradientes y efectos
- **Responsive Design** - Funciona perfectamente en desktop, tablet y móvil
- **Recomendaciones** - Carrusel de películas recomendadas
- **Efecto hover** - Transiciones suaves y botones interactivos

## 📋 Estructura del Proyecto

```
src/
├── components/           # Componentes React
│   ├── Header/           # Barra superior con búsqueda
│   ├── Sidebar/          # Filtres de géneros  
│   ├── SearchSection/    # Recomendaciones
│   └── MovieGrid/        # Grilla de películas
├── context/
│   └── MoviesContext.jsx # Context API para estado global
├── App.jsx              # Componente principal
├── App.css              # Estilos principales
├── index.css            # Estilos globales
└── main.jsx             # Punto de entrada
```

## 🚀 Instalación y Uso

### Requisitos
- Node.js 16+ 
- npm o yarn

### Instalación

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Compilar para producción
npm build
```

La aplicación estará disponible en `http://localhost:5173`

## 🎨 Componentes Principales

### Header
- Logo y nombre de la aplicación
- Barra de búsqueda integrada
- Sección de usuario/perfil

### Sidebar  
- Lista de géneros filtrable
- Selección con checkboxes visuales
- Estilos hover interactivos

### SearchSection
- Carrusel de películas recomendadas
- Scroll horizontal
- Efectos al pasar el ratón

### MovieGrid
- Grilla responsive de películas
- Botón de reproducción overlay
- Efectos de escala en hover

## 🛠️ Tecnologías Utilizadas

- **React 18** - Biblioteca UI
- **Vite** - Build tool y dev server
- **CSS Modules** - Estilos escalables
- **Context API** - Gestión de estado

## 🎯 Próximas Mejoras

- Integración con API de películas (TMDB, etc.)
- Sistema de favoritos
- Detalles de película (modal/página)
- Modo oscuro/claro
- Autenticación de usuarios
- Historial de visualización

## 📝 Notas

Las imágenes de películas actualmente son placeholders. Deberán reemplazarse con URLs reales de una API o servidor de imágenes.

## 📄 Licencia

MIT
