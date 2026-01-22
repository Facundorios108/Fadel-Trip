# Configuración de API de Imágenes de Destinos

## Opción 1: Usar Imágenes Fallback (Sin API Key) ✅ RECOMENDADO

El proyecto ya viene configurado con imágenes de alta calidad de Unsplash para los destinos más populares. **No necesitas configurar ninguna API key** para empezar a usar la aplicación.

Destinos con imágenes incluidas:
- Tokyo, Japan
- Paris, France  
- London, UK
- New York, USA
- Dubai, UAE
- Rome, Italy
- Barcelona, Spain
- Bali, Indonesia
- Thailand
- Singapore
- Sydney, Australia

## Opción 2: Configurar Unsplash API (Opcional)

Si quieres obtener imágenes dinámicas para cualquier destino del mundo:

### 1. Crear cuenta en Unsplash Developers
1. Ve a [https://unsplash.com/developers](https://unsplash.com/developers)
2. Haz clic en "Register as a developer"
3. Completa el formulario de registro

### 2. Crear una aplicación
1. Una vez registrado, ve a [https://unsplash.com/oauth/applications](https://unsplash.com/oauth/applications)
2. Haz clic en "New Application"
3. Acepta los términos y condiciones
4. Completa los campos:
   - **Application name**: VoyageOS
   - **Description**: Travel itinerary app with destination images
5. Haz clic en "Create application"

### 3. Obtener tu Access Key
1. En la página de tu aplicación, verás "Keys"
2. Copia tu **Access Key** (no confundir con Secret Key)

### 4. Configurar en tu proyecto
Abre el archivo `src/services/unsplashService.js` y reemplaza:
```javascript
const UNSPLASH_ACCESS_KEY = 'YOUR_UNSPLASH_ACCESS_KEY';
```

Por:
```javascript
const UNSPLASH_ACCESS_KEY = 'tu-access-key-aqui';
```

### 5. Límites de la API (Tier Gratuito)
- **50 requests por hora**
- **50,000 requests por mes**
- Perfecto para desarrollo y uso personal

## Alternativas Gratuitas

### Pexels API
- Sin límite de requests
- API key gratuita
- URL: https://www.pexels.com/api/

### Pixabay API  
- 100 requests por minuto
- API key gratuita
- URL: https://pixabay.com/api/docs/

## Uso en tu código

```javascript
import { getDestinationImage, FALLBACK_IMAGES } from './services/unsplashService';

// Obtener imagen de un destino
const imageUrl = await getDestinationImage('Tokyo');

// Usar imagen directamente sin API
const tokyoImage = FALLBACK_IMAGES.tokyo;
```

## Recomendación

**Para desarrollo inicial y demostración, usa las imágenes fallback incluidas.** Son de alta calidad y no requieren configuración. Configura la API de Unsplash solo si necesitas imágenes dinámicas para destinos personalizados.
