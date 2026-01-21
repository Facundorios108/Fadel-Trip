# VoyageOS - Interactive Travel Timeline

## 🌍 Descripción

VoyageOS es una aplicación web mobile-first que transforma la planificación de viajes fragmentada en una experiencia interactiva y gamificada. Convierte documentos estáticos (PDFs, Excel, notas) en un timeline dinámico con tarjetas de misiones interactivas.

## ✨ Características Principales

- **Universal Importer**: Carga PDFs, archivos Excel o pega texto para crear tu itinerario automáticamente
- **Timeline Interactivo**: Visualiza tu viaje en una línea de tiempo vertical con distancias reales
- **Gamificación**: Sistema de check-in tipo "passport stamps" 
- **Mission Cards**: Cada actividad es una tarjeta interactiva con detalles, direcciones y edición
- **Diseño Moderno**: UI con glassmorphism, animaciones suaves y patrones topográficos

## 🚀 Tech Stack

- **Frontend**: React 18 + Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **Icons**: Google Material Symbols
- **Fonts**: Plus Jakarta Sans

## 📦 Instalación

```bash
# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev

# Build para producción
npm run build

# Preview del build
npm run preview
```

## 🏗️ Estructura del Proyecto

```
voyageos/
├── src/
│   ├── pages/
│   │   ├── WelcomeScreen.jsx      # Pantalla de bienvenida
│   │   ├── OnboardingScreen.jsx   # Selección de fuente de datos
│   │   └── ProcessingScreen.jsx   # Animación de procesamiento
│   ├── App.jsx                     # Componente principal con rutas
│   ├── main.jsx                    # Punto de entrada
│   └── index.css                   # Estilos globales y animaciones
├── index.html
├── package.json
├── vite.config.js
└── tailwind.config.js
```

## 🎨 Customización

### Colores

Edita `tailwind.config.js` para cambiar el esquema de colores:

```js
colors: {
  "primary": "#137fec",      // Azul principal
  "background-light": "#f6f7f8",
  "background-dark": "#101922",
}
```

### Animaciones

Las animaciones personalizadas están en `src/index.css`:
- `.animate-float-1/2/3`: Documentos flotantes
- `.glow-effect`: Efecto de brillo
- `.glass-card`: Glassmorphism

## 🔮 Roadmap

### Fase 1 (MVP) - En desarrollo
- ✅ Onboarding completo
- ⏳ Dashboard con timeline
- ⏳ Sistema de check-in
- ⏳ Edición manual de actividades

### Fase 2
- ⏭️ AI Parsing de PDFs/Excel
- ⏭️ Vista de mapa interactivo
- ⏭️ Integración con APIs de geolocalización
- ⏭️ Soporte offline (PWA)

### Fase 3
- ⏭️ Sincronización multi-dispositivo
- ⏭️ Colaboración en tiempo real
- ⏭️ Exportación a PDF/Calendar

## 📝 Licencia

MIT

## 👨‍💻 Autor

Creado con ❤️ para viajeros que aman la organización visual.
