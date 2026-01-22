// Unsplash API Service for travel destination images
// Get your free API key at: https://unsplash.com/developers

const UNSPLASH_ACCESS_KEY = 'YOUR_UNSPLASH_ACCESS_KEY'; // Replace with your key
const UNSPLASH_API = 'https://api.unsplash.com';

// Fallback images for popular destinations (no API key needed)
const FALLBACK_IMAGES = {
  tokyo: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80',
  japan: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&q=80',
  paris: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&q=80',
  france: 'https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?w=800&q=80',
  london: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800&q=80',
  'new york': 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&q=80',
  dubai: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80',
  rome: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800&q=80',
  italy: 'https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?w=800&q=80',
  barcelona: 'https://images.unsplash.com/photo-1583422409516-2895a77efded?w=800&q=80',
  bali: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80',
  thailand: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=800&q=80',
  singapore: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=800&q=80',
  sydney: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=800&q=80',
  default: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&q=80'
};

/**
 * Get destination image from Unsplash API or fallback
 * @param {string} destination - City or country name (e.g., "Tokyo", "Paris")
 * @param {string} type - Image orientation: 'landscape' | 'portrait' | 'squarish'
 * @returns {Promise<string>} Image URL
 */
export async function getDestinationImage(destination, type = 'landscape') {
  // Check if we have a fallback image for this destination
  const normalizedDestination = destination.toLowerCase();
  if (FALLBACK_IMAGES[normalizedDestination]) {
    return FALLBACK_IMAGES[normalizedDestination];
  }

  // If no API key is set, return default image
  if (!UNSPLASH_ACCESS_KEY || UNSPLASH_ACCESS_KEY === 'YOUR_UNSPLASH_ACCESS_KEY') {
    console.warn('Unsplash API key not configured, using fallback images');
    return FALLBACK_IMAGES.default;
  }

  try {
    const query = `${destination} travel landmark`;
    const url = `${UNSPLASH_API}/search/photos?query=${encodeURIComponent(query)}&orientation=${type}&per_page=1&client_id=${UNSPLASH_ACCESS_KEY}`;
    
    const response = await fetch(url);
    const data = await response.json();
    
    if (data.results && data.results.length > 0) {
      return data.results[0].urls.regular;
    }
    
    return FALLBACK_IMAGES.default;
  } catch (error) {
    console.error('Error fetching destination image:', error);
    return FALLBACK_IMAGES.default;
  }
}

/**
 * Get random travel inspiration image
 * @returns {Promise<string>} Image URL
 */
export async function getRandomTravelImage() {
  if (!UNSPLASH_ACCESS_KEY || UNSPLASH_ACCESS_KEY === 'YOUR_UNSPLASH_ACCESS_KEY') {
    const fallbackKeys = Object.keys(FALLBACK_IMAGES).filter(k => k !== 'default');
    const randomKey = fallbackKeys[Math.floor(Math.random() * fallbackKeys.length)];
    return FALLBACK_IMAGES[randomKey];
  }

  try {
    const url = `${UNSPLASH_API}/photos/random?query=travel&orientation=landscape&client_id=${UNSPLASH_ACCESS_KEY}`;
    const response = await fetch(url);
    const data = await response.json();
    return data.urls.regular;
  } catch (error) {
    console.error('Error fetching random travel image:', error);
    return FALLBACK_IMAGES.default;
  }
}

/**
 * Preload destination image
 * @param {string} destination - City or country name
 */
export function preloadDestinationImage(destination) {
  getDestinationImage(destination).then(url => {
    const img = new Image();
    img.src = url;
  });
}

export { FALLBACK_IMAGES };
