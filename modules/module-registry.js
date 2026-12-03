/**
 * GLOSAURIO CMS — module-registry.js
 *
 * Catálogo central de módulos y schemas de datos del CMS.
 * Permite que las vistas de lista y de edición se autogeneren dinámicamente
 * a partir de la definición de campos de cada módulo.
 */

window.Glosaurio = window.Glosaurio || {};

window.Glosaurio.CMS_MODULES = {
  // ── 📚 MÓDULO TÉRMINOS / GLOSARIO ────────────────────────────
  terms: {
    id: 'terms',
    label: 'Entrada',
    icon: 'menu_book',
    description: 'Gestiona las entradas, metodologías y prompts.',
    collection: 'terms',
    titleField: 'title', // campo representativo para títulos
    schema: [
      { id: 'title', label: 'Título de la Entrada', type: 'text', required: true, placeholder: 'Ej: Vibe Coding Essentials' },
      {
        id: 'category',
        label: 'Categoría',
        type: 'dynamic-select',
        required: true
      },
      { id: 'description', label: 'Descripción Corta', type: 'textarea', required: true, rows: 3, placeholder: 'Descripción concisa para la tarjeta...' },
      { id: 'url', label: 'Enlace URL (Documentación / Web)', type: 'url', placeholder: 'Ej: https://ejemplo.com' },
      { id: 'videoUrl', label: 'Enlace a Video (URL)', type: 'url', placeholder: 'Ej: https://www.youtube.com/watch?v=...' },
      {
        id: 'steps',
        label: 'Proceso Paso a Paso',
        type: 'steps', // tipo especial para colecciones estructuradas de pasos
        placeholderTitle: 'Título del paso',
        placeholderDetail: 'Descripción del paso...'
      },
      { id: 'problems', label: 'Problemas que Resuelve', type: 'lines', placeholder: 'Un problema por línea...' },
      { id: 'benefits', label: 'Beneficios Clave', type: 'lines', placeholder: 'Un beneficio por línea...' },
      { id: 'results', label: 'Entregables Esperados', type: 'textarea', rows: 2, placeholder: '¿Qué entregable se obtiene?' },
      { id: 'metrics', label: 'Métricas de Éxito', type: 'textarea', rows: 2, placeholder: '¿Cómo se mide el éxito?' },
      { id: 'tools', label: 'Herramientas Asociadas', type: 'tags', placeholder: 'Separadas por coma. Ej: Figma, VS Code' },
      { id: 'promptVars', label: 'Variables del Prompt', type: 'tags', placeholder: 'Variables entre corchetes. Ej: marca, sector' },
      { id: 'prompt', label: 'Prompt Template', type: 'code', placeholder: 'Actúa como experto en...' },
      { id: 'isDraft', label: 'Estado de Borrador', type: 'boolean', default: true }
    ]
  },

  // ── 📝 MÓDULO BLOG / POSTS ────────────────────────────────────
  blog: {
    id: 'blog',
    label: 'Blog / Artículos',
    icon: 'edit_note',
    description: 'Escribe y gestiona los artículos de noticias, tutoriales o posts.',
    collection: 'cms_posts',
    titleField: 'title',
    schema: [
      { id: 'title', label: 'Título del Post', type: 'text', required: true, placeholder: 'Ej: Cómo dominar Cursor en 2026' },
      { id: 'slug', label: 'Slug / URL', type: 'text', required: true, placeholder: 'Ej: dominar-cursor-2026' },
      { id: 'author', label: 'Autor', type: 'text', required: true, placeholder: 'Ej: Andrea Calvo' },
      {
        id: 'category',
        label: 'Categoría',
        type: 'dynamic-select',
        required: true
      },
      { id: 'summary', label: 'Resumen o Extracto', type: 'textarea', required: true, rows: 2, placeholder: 'Breve texto introductorio...' },
      { id: 'content', label: 'Contenido del Artículo', type: 'markdown', placeholder: 'Escribe tu post usando formato Markdown...' },
      { id: 'coverImage', label: 'Imagen de Portada (URL)', type: 'text', placeholder: 'https://ejemplo.com/imagen.jpg' },
      { id: 'tags', label: 'Etiquetas', type: 'tags', placeholder: 'Ej: ai, dev, ui' },
      { id: 'readTime', label: 'Tiempo de lectura (min)', type: 'number', placeholder: 'Ej: 5' },
      { id: 'isDraft', label: 'Estado de Borrador', type: 'boolean', default: true }
    ]
  },

  // ── 🛍️ MÓDULO PRODUCTOS ───────────────────────────────────────
  products: {
    id: 'products',
    label: 'Viajes / Productos',
    icon: 'travel_explore',
    description: 'Catálogo dinámico de viajes, itinerarios, precios y destinos.',
    collection: 'cms_products',
    titleField: 'name',
    schema: [
      { id: 'name', label: 'Nombre del Viaje', type: 'text', required: true, placeholder: 'Ej: Egipto: El Legado de los Faraones' },
      { id: 'name_en', label: 'Nombre del Viaje (Inglés)', type: 'text', placeholder: 'Ej: Egypt: The Legacy of the Pharaohs' },
      { id: 'subtitle', label: 'Subtítulo / Lema', type: 'text', placeholder: 'Ej: Un viaje de 10 días a través del tiempo...' },
      { id: 'subtitle_en', label: 'Subtítulo / Lema (Inglés)', type: 'text' },
      { id: 'sku', label: 'Código SKU / Identificador', type: 'text', required: true, placeholder: 'Ej: EGI-LEGADO-10D' },
      { id: 'price', label: 'Precio base', type: 'number', required: true, placeholder: 'Ej: 2990' },
      { id: 'comparePrice', label: 'Precio Anterior (Oferta)', type: 'number', placeholder: 'Ej: 3490' },
      { id: 'imageUrl', label: 'Imagen del Viaje (URL)', type: 'text', placeholder: 'https://ejemplo.com/viaje.jpg' },
      { id: 'overview', label: 'Descripción general (La Magia del Destino)', type: 'textarea', rows: 4, placeholder: 'Egipto no es solo un destino; es un portal...' },
      { id: 'overview_en', label: 'Descripción general (Inglés)', type: 'textarea', rows: 4 },
      { id: 'duration', label: 'Duración (Días)', type: 'number', placeholder: 'Ej: 10' },
      { id: 'itineraryJson', label: 'Itinerario JSON', type: 'textarea', rows: 6, placeholder: '[\n  {"day": "Día 01", "title": "Llegada", "desc": "Detalle...", "info": "Mena House"}\n]' },
      { id: 'bestSeason', label: 'Mejor Época', type: 'text', placeholder: 'Ej: Octubre a Abril' },
      { id: 'currency', label: 'Moneda y Pagos', type: 'text', placeholder: 'Ej: Libra Egipcia (EGP) y Tarjetas' },
      { id: 'visa', label: 'Visado', type: 'text', placeholder: 'Ej: Visa gestionada a la llegada' },
      { id: 'mapUrl', label: 'URL de Imagen de Mapa', type: 'text', placeholder: 'https://ejemplo.com/mapa.jpg' },
      { id: 'galleryUrls', label: 'Galería de fotos (Una URL por línea)', type: 'lines', placeholder: 'https://ejemplo.com/foto1.jpg' },
      {
        id: 'status',
        label: 'Estado de Disponibilidad',
        type: 'select',
        required: true,
        options: [
          { value: 'active', label: '🟢 Activo / Visible' },
          { value: 'hidden', label: '⚪ Oculto' }
        ]
      },
      { id: 'isDraft', label: 'Borrador', type: 'boolean', default: true }
    ]
  },

  // ── 🎨 MÓDULO DESIGN TOKENS ───────────────────────────────────
  design_tokens: {
    id: 'design_tokens',
    label: 'UI Kit',
    icon: 'palette',
    description: 'Gestiona los UI Kits, paletas de colores, tipografías y logos SVG.',
    collection: 'design_tokens',
    titleField: 'brandName',
    schema: [
      { id: 'brandName', label: 'Nombre de la Marca', type: 'text', required: true, placeholder: 'Ej: Glosaurio, Nike' },
      { id: 'url', label: 'Enlace URL (UI Kit / Web)', type: 'url', placeholder: 'Ej: https://figma.com/... o https://ejemplo.com' },
      { id: 'colors', label: 'Colores', type: 'json' },
      { id: 'typographies', label: 'Tipografías', type: 'json' },
      { id: 'logos', label: 'Logos SVG', type: 'json' },
      { id: 'isDraft', label: 'Borrador', type: 'boolean', default: true }
    ]
  },

  // ── ✈️ MÓDULO VIAJE ───────────────────────────────────────────
  travel: {
    id: 'travel',
    label: 'Viaje',
    icon: 'flight_takeoff',
    description: 'Gestiona itinerarios, destinos, vuelos, cotizaciones y guías de viajes.',
    collection: 'tours',
    titleField: 'title',
    schema: [
      { id: 'title', label: 'Título del Viaje', type: 'text', required: true, placeholder: 'Ej: Aventura por la Patagonia' },
      { id: 'title_en', label: 'Título del Viaje (Inglés)', type: 'text' },
      { id: 'destination', label: 'Destino', type: 'text', required: true, placeholder: 'Ej: Patagonia Chilena' },
      { id: 'destination_en', label: 'Destino (Inglés)', type: 'text' },
      { id: 'duration', label: 'Duración (Días)', type: 'text', placeholder: 'Ej: 7 días' },
      { id: 'price', label: 'Precio Base ($)', type: 'number', placeholder: 'Ej: 1500' },
      { id: 'description', label: 'Descripción', type: 'textarea', rows: 4, placeholder: 'Detalles del viaje...' },
      { id: 'description_en', label: 'Descripción (Inglés)', type: 'textarea', rows: 4 },
      { id: 'isDraft', label: 'Borrador', type: 'boolean', default: true }
    ]
  },

  // ── 📍 MÓDULO UBICACIÓN / LUGAR ────────────────────────────────
  location: {
    id: 'location',
    label: 'Ubicación / Lugar',
    icon: 'pin_drop',
    description: 'Administra regiones, ciudades, atracciones turísticas y puntos de interés.',
    collection: 'cms_locations',
    titleField: 'name',
    schema: [
      { id: 'name', label: 'Nombre', type: 'text', required: true, placeholder: 'Ej: Chile Costa o Casa de Pablo Neruda' },
      { id: 'name_en', label: 'Nombre (Inglés)', type: 'text' },
      { id: 'type', label: 'Tipo de Entrada', type: 'select', required: true, default: 'attraction', options: [
        { value: 'region', label: '📍 Región (Macro / Inspiración y Contexto)' },
        { value: 'city', label: '🏙️ Ciudad o Área (Meso / Contexto Intermedio)' },
        { value: 'attraction', label: '📌 Atracción (Micro / Punto de Interés)' }
      ]},
      // Región específicos
      { id: 'subtitle', label: 'Subtítulo inspirador', type: 'text', placeholder: 'Ej: Playas, gastronomía marina...' },
      { id: 'subtitle_en', label: 'Subtítulo inspirador (Inglés)', type: 'text' },
      { id: 'travelStyles', label: 'Etiquetas de estilo de viaje', type: 'tags', placeholder: 'Ej: Familiar, Gastronomía, Relax' },
      { id: 'guideBestSeason', label: 'Mejor época para visitar', type: 'text', placeholder: 'Ej: De Octubre a Marzo...' },
      { id: 'guideBestSeason_en', label: 'Mejor época para visitar (Inglés)', type: 'text' },
      { id: 'guideHowToGetAround', label: 'Cómo moverse', type: 'text', placeholder: 'Ej: Conviene rentar auto...' },
      { id: 'guideHowToGetAround_en', label: 'Cómo moverse (Inglés)', type: 'text' },
      { id: 'guideRecommendedDuration', label: 'Duración recomendada', type: 'text', placeholder: 'Ej: 3 a 5 días' },
      { id: 'mapUrl', label: 'URL de Imagen del Mapa de la Región', type: 'text', placeholder: 'https://ejemplo.com/mapa-region.jpg' },
      { id: 'suggestedItineraries', label: 'Itinerarios sugeridos', type: 'json' },
      // Ubicación específicos
      { id: 'locationType', label: 'Categoría / Tipo de Ubicación', type: 'text', placeholder: 'Ej: Museo / Sitio Histórico o Ciudad Costera' },
      { id: 'parentRegionId', label: 'Región Padre', type: 'text', placeholder: 'ID de la región' },
      { id: 'parentCityId', label: 'Ciudad o Área Padre', type: 'text', placeholder: 'ID de la ciudad/área' },
      { id: 'mapPosX', label: 'Posición X en el mapa (%)', type: 'number', placeholder: 'Ej: 45.5' },
      { id: 'mapPosY', label: 'Posición Y en el mapa (%)', type: 'number', placeholder: 'Ej: 60.2' },
      { id: 'address', label: 'Dirección', type: 'text', placeholder: 'Ej: Av. Costanera 123' },
      { id: 'city', label: 'Ciudad', type: 'text', placeholder: 'Ej: Viña del Mar' },
      { id: 'country', label: 'País', type: 'text', placeholder: 'Ej: Chile' },
      { id: 'geolocationUrl', label: 'URL de Geolocalización (Google Maps / Waze)', type: 'text', placeholder: 'https://maps.app.goo.gl/...' },
      { id: 'openingHours', label: 'Horarios de apertura', type: 'textarea', rows: 2, placeholder: 'Ej: Martes a Domingo 10:00 - 18:00' },
      { id: 'pricing', label: 'Tarifas / Precios', type: 'textarea', rows: 2, placeholder: 'Ej: Adultos: $4.000, Niños gratis' },
      { id: 'ticketUrl', label: 'Enlace para comprar tickets', type: 'url', placeholder: 'https://...' },
      { id: 'estimatedVisitTime', label: 'Tiempo de visita estimado', type: 'text', placeholder: 'Ej: 1 a 2 horas' },
      { id: 'amenities', label: 'Servicios / Amenidades', type: 'json' },
      { id: 'description', label: 'Descripción de la Experiencia', type: 'textarea', rows: 4, placeholder: 'Breve reseña o historia...' },
      { id: 'description_en', label: 'Descripción de la Experiencia (Inglés)', type: 'textarea', rows: 4 },
      { id: 'highlights', label: 'Qué no te puedes perder (Highlights)', type: 'lines', placeholder: 'Un highlight por línea...' },
      { id: 'highlights_en', label: 'Qué no te puedes perder (Highlights) (Inglés)', type: 'lines' },
      { id: 'travelerTips', label: 'Tips de viajero', type: 'textarea', rows: 3, placeholder: 'Ej: Sube temprano para evitar la fila...' },
      { id: 'travelerTips_en', label: 'Tips de viajero (Inglés)', type: 'textarea', rows: 3 },
      { id: 'nearbyLocations', label: 'Lugares cercanos recomendados', type: 'lines', placeholder: 'Un lugar cercano por línea...' },
      { id: 'isDraft', label: 'Borrador', type: 'boolean', default: true }
    ]
  },

  // ── 📅 MÓDULO SALIDAS DE VIAJE ──────────────────────────────
  departure: {
    id: 'departure',
    label: 'Salidas de Viaje',
    icon: 'calendar_month',
    description: 'Gestiona fechas específicas, cupos y pasajeros para los viajes programados.',
    collection: 'cms_departures',
    titleField: 'departureDate',
    schema: [
      { id: 'travelId', label: 'Viaje Base', type: 'select', required: true },
      { id: 'departureDate', label: 'Fecha de Salida', type: 'date', required: true },
      { id: 'endDate', label: 'Fecha de Retorno', type: 'date' },
      { id: 'capacity', label: 'Cupos Totales', type: 'number', required: true, default: 10 },
      { id: 'passengersCount', label: 'Pasajeros Registrados', type: 'number', default: 0 },
      { id: 'priceOverride', label: 'Precio Especial', type: 'number', placeholder: 'En blanco para precio base' },
      {
        id: 'status',
        label: 'Estado de la Salida',
        type: 'select',
        required: true,
        default: 'open',
        options: [
          { value: 'open', label: 'Abierta / Recibiendo Reservas' },
          { value: 'confirmed', label: 'Confirmada / Salida Asegurada' },
          { value: 'closed', label: 'Cerrada / Sin Cupos' },
          { value: 'cancelled', label: 'Cancelada' }
        ]
      },
      { id: 'isDraft', label: 'Borrador', type: 'boolean', default: true }
    ]
  },

  // ── 💬 MÓDULO TESTIMONIOS ───────────────────────────────────
  testimonial: {
    id: 'testimonial',
    label: 'Testimonios',
    icon: 'format_quote',
    description: 'Gestiona historias de viajeros y elige en qué páginas mostrarlas (Home, Viajes o Destinos).',
    collection: 'cms_testimonials',
    titleField: 'title',
    schema: [
      { id: 'title', label: 'Nombre del Viajero o Grupo', type: 'text', required: true },
      { id: 'locationLabel', label: 'Lugar / Ruta Visitada', type: 'text', required: true },
      { id: 'testimonialText', label: 'Testimonio', type: 'textarea', required: true, rows: 3 },
      { id: 'showOnHome', label: 'Mostrar en Página Principal', type: 'boolean', default: true },
      { id: 'isDraft', label: 'Borrador', type: 'boolean', default: false }
    ]
  }
};
