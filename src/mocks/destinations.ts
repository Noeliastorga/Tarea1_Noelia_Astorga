export interface DestinationDetail {
  id: string;
  name: string;
  country: string;
  continent: string;
  description: string;
  longDescription: string;
  rating: number;
  reviewCount: number;
  price: string;
  duration: string;
  bestTime: string;
  climate: string;
  language: string;
  currency: string;
  timezone: string;
  tags: string[];
  heroImage: string;
  gallery: string[];
  transport: { type: string; icon: string; description: string; priceRange: string; link?: string }[];
  accommodation: { name: string; type: string; description: string; priceRange: string; rating: number; link?: string }[];
  food: { name: string; type: string; description: string; priceRange: string; mustTry: string; link?: string }[];
  activities: { name: string; type: string; description: string; duration: string; difficulty: string; link?: string }[];
  budget: { category: string; icon: string; low: string; mid: string; high: string }[];
  mapEmbed: string;
}

import { extraDestinations } from './destinations-extra';

export const allDestinations: DestinationDetail[] = [
  {
    id: 'kyoto',
    name: 'Kioto',
    country: 'Japón',
    continent: 'Asia',
    description: 'Templos milenarios, jardines zen y la magia de los cerezos en flor. Un viaje al corazón del Japón tradicional.',
    longDescription: 'Kioto es el epicentro cultural de Japón, una ciudad donde el pasado y el presente conviven en perfecta armonía. Con más de 2,000 templos y santuarios, 17 de ellos declarados Patrimonio de la Humanidad por la UNESCO, cada rincón cuenta una historia centenaria. Desde el icónico Fushimi Inari con sus miles de torii rojos hasta los serenos jardines de roca del Ryoan-ji, Kioto ofrece una inmersión profunda en la estética y espiritualidad japonesa. La ciudad también es famosa por sus geishas en el distrito de Gion, su exquisita cocina kaiseki y la belleza efímera de los cerezos en primavera.',
    rating: 4.8,
    reviewCount: 1247,
    price: 'Desde $1,850 USD',
    duration: '7 días recomendados',
    bestTime: 'Marzo - Mayo (cerezos en flor) y Octubre - Noviembre (colores otoñales)',
    climate: 'Subtropical húmedo. Veranos cálidos (30°C), inviernos fríos (5°C). Primavera y otoño son ideales con temperaturas entre 15-22°C.',
    language: 'Japonés',
    currency: 'Yen japonés (¥)',
    timezone: 'UTC+9',
    tags: ['Cultura', 'Gastronomía', 'Naturaleza', 'Historia'],
    heroImage: 'https://readdy.ai/api/search-image?query=Kyoto%20Japan%20panoramic%20view%20of%20Fushimi%20Inari%20shrine%20with%20thousands%20of%20vermillion%20torii%20gates%20winding%20up%20the%20mountain%2C%20cherry%20blossom%20trees%20in%20full%20bloom%2C%20warm%20golden%20morning%20light%2C%20misty%20atmosphere%2C%20travel%20photography%20with%20rich%20colors&width=1600&height=700&seq=detail-kyoto-hero&orientation=landscape',
    gallery: [
      'https://readdy.ai/api/search-image?query=Kyoto%20bamboo%20forest%20in%20Arashiyama%20with%20sunlight%20filtering%20through%20tall%20green%20bamboo%20stalks%2C%20wooden%20path%20winding%20through%2C%20peaceful%20serene%20atmosphere%2C%20travel%20photography&width=600&height=450&seq=kyoto-g1&orientation=landscape',
      'https://readdy.ai/api/search-image?query=Golden%20Pavilion%20Kinkakuji%20temple%20in%20Kyoto%20reflected%20in%20calm%20pond%20water%2C%20surrounded%20by%20Japanese%20garden%20with%20pine%20trees%2C%20clear%20blue%20sky%2C%20travel%20photography&width=600&height=450&seq=kyoto-g2&orientation=landscape',
      'https://readdy.ai/api/search-image?query=Traditional%20Japanese%20tea%20ceremony%20in%20Kyoto%20with%20matcha%20tea%20bowl%20and%20bamboo%20whisk%20on%20tatami%20mat%2C%20soft%20natural%20light%20from%20paper%20screen%2C%20zen%20minimalist%20aesthetic&width=600&height=450&seq=kyoto-g3&orientation=landscape',
      'https://readdy.ai/api/search-image?query=Geisha%20walking%20in%20Gion%20district%20Kyoto%20at%20dusk%20along%20traditional%20wooden%20machiya%20houses%2C%20warm%20lantern%20light%2C%20atmospheric%20evening%20scene&width=600&height=450&seq=kyoto-g4&orientation=landscape',
    ],
    transport: [
      { type: 'Avión', icon: 'ri-flight-takeoff-line', description: 'Vuelo internacional al Aeropuerto Internacional de Kansai (KIX) en Osaka, a 75 min en tren express de Kioto.', priceRange: '$800 - $1,500 USD', link: 'https://www.skyscanner.com/transport/flights/to/kix/' },
      { type: 'Tren bala', icon: 'ri-train-line', description: 'Shinkansen desde Tokio (2h 15min), Osaka (15min) u otras ciudades japonesas. Cómodo, puntual y panorámico.', priceRange: '$100 - $150 USD', link: 'https://japanrailpass.net/' },
      { type: 'Transporte local', icon: 'ri-bus-line', description: 'Excelente red de autobuses urbanos y metro. El Japan Rail Pass cubre trenes JR en la ciudad. Bicicleta muy recomendada.', priceRange: '$5 - $15 USD/día' },
      { type: 'Taxi / Ride-share', icon: 'ri-car-line', description: 'Taxis disponibles pero costosos. Uber opera en zonas limitadas. Recomendado solo para trayectos cortos o con equipaje.', priceRange: '$10 - $30 USD' },
    ],
    accommodation: [
      { name: 'Ryokan tradicional', type: 'Experiencia cultural', description: 'Alojamiento japonés auténtico con tatami, futones, onsen y cena kaiseki incluida. Ideal para vivir la cultura local.', priceRange: '$150 - $400 USD/noche', rating: 4.9, link: 'https://www.booking.com/searchresults.html?ss=Kyoto%2C+Japan&nflt=ht_id%3D219' },
      { name: 'Hotel boutique en Gion', type: 'Céntrico y elegante', description: 'Hoteles pequeños con diseño japonés contemporáneo en el corazón del distrito histórico. Cerca de templos y restaurantes.', priceRange: '$120 - $250 USD/noche', rating: 4.7, link: 'https://www.booking.com/searchresults.html?ss=Kyoto&district=1399' },
      { name: 'Hostal / Capsule hotel', type: 'Económico', description: 'Opción moderna y económica. Los capsule hotels japoneses son limpios, silenciosos y una experiencia única en sí misma.', priceRange: '$25 - $60 USD/noche', rating: 4.4, link: 'https://www.booking.com/searchresults.html?ss=Kyoto&nflt=ht_id%3D203' },
      { name: 'Airbnb / Machiya', type: 'Casa tradicional', description: 'Antiguas casas de madera restauradas en barrios residenciales. Cocina equipada y total privacidad para familias o grupos.', priceRange: '$80 - $180 USD/noche', rating: 4.6, link: 'https://www.airbnb.com/s/Kyoto--Japan/homes' },
    ],
    food: [
      { name: 'Kaiseki tradicional', type: 'Alta cocina', description: 'Experiencia gastronómica japonesa de varios tiempos con ingredientes de temporada presentados como obras de arte.', priceRange: '$80 - $200 USD', mustTry: 'Menú de temporada con sashimi y verduras de Kioto', link: 'https://www.tripadvisor.com/Restaurants-g298564-zfp10907209-Kyoto_Kyoto_Prefecture_Kinki.html' },
      { name: 'Mercado Nishiki', type: 'Street food', description: 'Callejón gastronómico de 400 años con más de 100 puestos. Prueba brochetas, mochi, té matcha y pepinillos tradicionales.', priceRange: '$5 - $20 USD', mustTry: 'Takoyaki, brochetas yakitori, mochi relleno', link: 'https://www.kyotonishiki.com/en/' },
      { name: 'Ramen callejero', type: 'Casual', description: 'Pequeños locales de ramen escondidos por toda la ciudad. Caldos cocinados por horas, fideos artesanales y un ambiente auténtico.', priceRange: '$8 - $15 USD', mustTry: 'Tonkotsu ramen con huevo marinado', link: 'https://www.tripadvisor.com/Restaurants-g298564-c10658-Kyoto_Kyoto_Prefecture_Kinki.html' },
      { name: 'Cafetería de té matcha', type: 'Dulces y bebidas', description: 'Kioto es famoso por su té matcha de Uji. Las cafeterías ofrecen helados, parfaits, lattes y dulces de té verde intenso.', priceRange: '$5 - $12 USD', mustTry: 'Parfait de matcha con mochi y anko', link: 'https://www.tripadvisor.com/Restaurants-g298564-c10639-Kyoto_Kyoto_Prefecture_Kinki.html' },
    ],
    activities: [
      { name: 'Fushimi Inari Taisha', type: 'Templos', description: 'El santuario más icónico de Kioto con miles de torii rojos formando túneles que serpentean por la montaña. La caminata completa dura 2-3 horas.', duration: '2-3 horas', difficulty: 'Moderada', link: 'https://www.getyourguide.com/kyoto-l398/fushimi-inari-taisha-shrine-tours-tc135/' },
      { name: 'Bosque de bambú de Arashiyama', type: 'Naturaleza', description: 'Impresionante sendero entre altísimos bambúes que se mecen con el viento. El sonido del bambú crujiendo es una experiencia sensorial única.', duration: '1-2 horas', difficulty: 'Fácil', link: 'https://www.getyourguide.com/kyoto-l398/arashiyama-bamboo-grove-tours-tc136/' },
      { name: 'Ceremonia del té', type: 'Experiencia cultural', description: 'Aprende el ritual del matcha con una maestra de té en una auténtica casa de té. Incluye explicación de la filosofía zen detrás de cada gesto.', duration: '1 hora', difficulty: 'Fácil', link: 'https://www.getyourguide.com/kyoto-l398/tea-ceremony-tc19/' },
      { name: 'Kinkaku-ji (Pabellón Dorado)', type: 'Templos', description: 'Templo cubierto en pan de oro reflejado en un estanque. Uno de los lugares más fotografiados de Japón. El jardín que lo rodea es espectacular.', duration: '1 hora', difficulty: 'Fácil', link: 'https://www.getyourguide.com/kyoto-l398/kinkakuji-temple-tours-tc137/' },
      { name: 'Barrio de Gion al atardecer', type: 'Cultura', description: 'Pasea por las calles empedradas del distrito de geishas al caer la tarde. Con suerte verás geishas y maikos dirigiéndose a sus citas.', duration: '2 horas', difficulty: 'Fácil', link: 'https://www.getyourguide.com/kyoto-l398/gion-walking-tours-tc138/' },
      { name: 'Clase de cocina japonesa', type: 'Gastronomía', description: 'Aprende a preparar sushi, tempura y sopa miso con una chef local en su casa. Termina la clase disfrutando tu creación.', duration: '3 horas', difficulty: 'Fácil', link: 'https://www.getyourguide.com/kyoto-l398/cooking-classes-tc20/' },
    ],
    budget: [
      { category: 'Alojamiento', icon: 'ri-hotel-line', low: '$25-60', mid: '$80-180', high: '$200-400+' },
      { category: 'Comida', icon: 'ri-restaurant-line', low: '$15-25', mid: '$30-60', high: '$80-200' },
      { category: 'Transporte', icon: 'ri-bus-line', low: '$5-10', mid: '$15-30', high: '$30-100' },
      { category: 'Actividades', icon: 'ri-ticket-line', low: '$0-10', mid: '$15-40', high: '$50-150' },
      { category: 'Total diario', icon: 'ri-money-dollar-circle-line', low: '$45-105', mid: '$140-310', high: '$360-850' },
    ],
    mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d209094.5960744997!2d135.61946405283046!3d35.00228549478848!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6001a8b6b0e85781%3A0x3e4c8e989029e555!2sKyoto%2C+Japan!5e0!3m2!1sen!2sus!4v1689000000000',
  },
  {
    id: 'santorini',
    name: 'Santorini',
    country: 'Grecia',
    continent: 'Europa',
    description: 'Atardeceres de ensueño sobre el Egeo, casas blancas con cúpulas azules y playas volcánicas únicas.',
    longDescription: 'Santorini es la joya del mar Egeo, una isla volcánica que parece sacada de una postal. Sus icónicas casas blancas con cúpulas azules se aferran a acantilados que caen dramáticamente sobre el mar color zafiro. La isla nació de una de las erupciones volcánicas más grandes de la historia, creando la caldera que hoy define su paisaje único. Desde los atardeceres en Oia —considerados los más bellos del mundo— hasta las playas de arena negra y roja, las bodegas de vino Assyrtiko cultivado en ceniza volcánica, y los yacimientos arqueológicos de Akrotiri (la Pompeya del Egeo), Santorini es un destino que combina romanticismo, historia y belleza natural como ningún otro.',
    rating: 4.9,
    reviewCount: 1856,
    price: 'Desde $2,200 USD',
    duration: '5 días recomendados',
    bestTime: 'Abril - Junio y Septiembre - Octubre. Julio y agosto son muy concurridos y calurosos.',
    climate: 'Mediterráneo. Veranos cálidos y secos (28-35°C), inviernos suaves (10-15°C). Pocos días de lluvia, viento Meltemi en verano.',
    language: 'Griego',
    currency: 'Euro (€)',
    timezone: 'UTC+2 (verano UTC+3)',
    tags: ['Romántico', 'Playas', 'Fotografía', 'Gastronomía'],
    heroImage: 'https://readdy.ai/api/search-image?query=Santorini%20Greece%20panoramic%20sunset%20view%20from%20Oia%20with%20whitewashed%20buildings%20and%20blue%20domes%20overlooking%20the%20caldera%20and%20Aegean%20Sea%2C%20golden%20and%20pink%20sky%20at%20dusk%2C%20windmills%20on%20horizon%2C%20luxury%20travel%20photography&width=1600&height=700&seq=detail-santorini-hero&orientation=landscape',
    gallery: [
      'https://readdy.ai/api/search-image?query=Santorini%20blue%20dome%20church%20with%20white%20walls%20and%20bell%20tower%2C%20bougainvillea%20flowers%2C%20deep%20blue%20Aegean%20Sea%20background%2C%20bright%20sunny%20day%2C%20travel%20photography&width=600&height=450&seq=santorini-g1&orientation=landscape',
      'https://readdy.ai/api/search-image?query=Red%20Beach%20Santorini%20with%20dramatic%20red%20volcanic%20cliffs%20and%20crystal%20clear%20turquoise%20water%2C%20sunbeds%20on%20dark%20sand%2C%20sunny%20day&width=600&height=450&seq=santorini-g2&orientation=landscape',
      'https://readdy.ai/api/search-image?query=Santorini%20winery%20with%20vineyards%20growing%20in%20volcanic%20soil%2C%20wine%20tasting%20with%20caldera%20view%2C%20white%20wine%20glasses%20on%20terrace%2C%20sunset%20atmosphere&width=600&height=450&seq=santorini-g3&orientation=landscape',
      'https://readdy.ai/api/search-image?query=Traditional%20Greek%20seafood%20dinner%20on%20Santorini%20terrace%20with%20grilled%20octopus%20and%20fresh%20fish%2C%20caldera%20view%2C%20candlelit%20table%2C%20romantic%20atmosphere&width=600&height=450&seq=santorini-g4&orientation=landscape',
    ],
    transport: [
      { type: 'Avión', icon: 'ri-flight-takeoff-line', description: 'Vuelo directo al Aeropuerto de Santorini (JTR) desde Atenas (45min) o vuelos estacionales desde ciudades europeas.', priceRange: '$100 - $400 USD', link: 'https://www.skyscanner.com/transport/flights/to/jtr/' },
      { type: 'Ferry', icon: 'ri-ship-line', description: 'Ferries desde Atenas (Pireo) de 5-8 horas. También conexiones con Mykonos, Creta y otras islas Cícladas.', priceRange: '$40 - $80 USD', link: 'https://www.ferryhopper.com/es/search?to=Santorini&from=Piraeus' },
      { type: 'Alquiler de vehículo', icon: 'ri-car-line', description: 'ATV, scooter o coche pequeño para explorar la isla. Las carreteras son estrechas pero manejables. Imprescindible para playas remotas.', priceRange: '$25 - $60 USD/día', link: 'https://www.rentalcars.com/es/city/gr/santorini/' },
      { type: 'Autobús local', icon: 'ri-bus-line', description: 'Red de autobuses que conecta Fira con Oia, playas y pueblos. Económico pero puede ir lleno en temporada alta.', priceRange: '$2 - $5 USD', link: 'https://www.ktel-santorini.gr/' },
    ],
    accommodation: [
      { name: 'Hotel cueva con caldera', type: 'Lujo romántico', description: 'Habitaciones excavadas en la roca volcánica con piscina privada infinita mirando al volcán. La experiencia más icónica de Santorini.', priceRange: '$350 - $900 USD/noche', rating: 4.9, link: 'https://www.booking.com/searchresults.html?ss=Santorini&nflt=ht_id%3D204' },
      { name: 'Hotel boutique en Oia', type: 'Diseño y vistas', description: 'Hoteles pequeños con terraza panorámica, desayuno incluido y el atardecer más famoso del mundo a pocos pasos.', priceRange: '$200 - $450 USD/noche', rating: 4.8, link: 'https://www.booking.com/searchresults.html?ss=Oia%2C+Santorini' },
      { name: 'Apartamento tradicional', type: 'Buena relación calidad-precio', description: 'Apartamentos y estudios en pueblos menos turísticos como Pyrgos o Megalochori con encanto auténtico.', priceRange: '$80 - $150 USD/noche', rating: 4.5, link: 'https://www.airbnb.com/s/Santorini--Greece/homes' },
    ],
    food: [
      { name: 'Taberna frente al mar', type: 'Cocina griega auténtica', description: 'Pescado fresco del día, pulpo a la parrilla, ensalada griega con alcaparras locales y vista al Egeo. La experiencia gastronómica esencial.', priceRange: '$25 - $50 USD', mustTry: 'Pulpo a la brasa, fava santoriniana, tomatekeftedes', link: 'https://www.tripadvisor.com/Restaurants-g482941-Santorini_Cyclades_South_Aegean.html' },
      { name: 'Restaurante en azotea', type: 'Gastronomía elevada', description: 'Cocina griega moderna con productos locales en terrazas con vista a la caldera. Maridaje con vinos volcánicos de la isla.', priceRange: '$60 - $120 USD', mustTry: 'Menú degustación con vinos Assyrtiko', link: 'https://www.thefork.com/restaurants/santorini-c53245' },
      { name: 'Taberna de pueblo', type: 'Casual y familiar', description: 'Pequeñas tabernas en pueblos del interior donde cenan los locales. Mousaka, souvlaki y vino de la casa a precios increíbles.', priceRange: '$12 - $20 USD', mustTry: 'Mousaka casera, cordero al horno', link: 'https://www.tripadvisor.com/Restaurants-g482941-c10653-Santorini_Cyclades_South_Aegean.html' },
    ],
    activities: [
      { name: 'Atardecer en Oia', type: 'Icónico', description: 'El espectáculo natural más famoso de Grecia. Llega temprano para encontrar buen sitio entre las callejuelas y las ruinas del castillo.', duration: '2 horas', difficulty: 'Fácil' },
      { name: 'Catamarán por la caldera', type: 'Aventura acuática', description: 'Navega por la caldera volcánica, nada en aguas termales, visita la isla del volcán y disfruta de un atardecer desde el mar con cena a bordo.', duration: '5-6 horas', difficulty: 'Fácil', link: 'https://www.getyourguide.com/santorini-l753/santorini-catamaran-tours-tc54/' },
      { name: 'Cata de vinos', type: 'Gastronomía', description: 'Recorre bodegas excavadas en roca volcánica. Prueba el Assyrtiko, un vino blanco mineral único cultivado en ceniza sin injertar.', duration: '3-4 horas', difficulty: 'Fácil', link: 'https://www.getyourguide.com/santorini-l753/wine-tasting-tours-tc53/' },
      { name: 'Akrotiri y ruinas minoicas', type: 'Historia', description: 'La Pompeya del Egeo: una ciudad minoica de 3,600 años perfectamente conservada por la ceniza volcánica. Frescos, calles y casas intactas.', duration: '2 horas', difficulty: 'Fácil', link: 'https://www.getyourguide.com/santorini-l753/akrotiri-excavations-tc55/' },
      { name: 'Senderismo Fira - Oia', type: 'Actividad al aire libre', description: 'Camino de 10km al borde del acantilado con vistas panorámicas de toda la caldera. Pasa por Firostefani e Imerovigli.', duration: '3-4 horas', difficulty: 'Moderada', link: 'https://www.alltrails.com/trail/greece/santorini/fira-to-oia-hike' },
    ],
    budget: [
      { category: 'Alojamiento', icon: 'ri-hotel-line', low: '$80-150', mid: '$200-400', high: '$450-900+' },
      { category: 'Comida', icon: 'ri-restaurant-line', low: '$20-30', mid: '$40-70', high: '$80-150' },
      { category: 'Transporte', icon: 'ri-bus-line', low: '$5-15', mid: '$25-60', high: '$60-150' },
      { category: 'Actividades', icon: 'ri-ticket-line', low: '$0-15', mid: '$30-80', high: '$100-250' },
      { category: 'Total diario', icon: 'ri-money-dollar-circle-line', low: '$105-210', mid: '$295-610', high: '$690-1450' },
    ],
    mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d25695.537762802914!2d25.41666597974224!3d36.39316583696858!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1499ce98066e51e7%3A0x15540a542e4d81!2sSantorini!5e0!3m2!1sen!2sus!4v1689000000000',
  },
  {
    id: 'cuzco',
    name: 'Cusco',
    country: 'Perú',
    continent: 'Sudamérica',
    description: 'La puerta de entrada a Machu Picchu, con calles empedradas, mercados coloridos y una cultura viva milenaria.',
    longDescription: 'Cusco, el ombligo del mundo según los incas, es una ciudad donde la historia se respira en cada esquina. Sus calles empedradas fusionan los muros de piedra inca —ensamblados con precisión milimétrica sin argamasa— con la arquitectura colonial española. A 3,400 metros sobre el nivel del mar, la antigua capital del Tahuantinsuyo es mucho más que la puerta de entrada a Machu Picchu: es un destino fascinante por sí mismo con su Plaza de Armas vibrante, el mercado de San Pedro lleno de colores y sabores, y los sitios arqueológicos que rodean la ciudad como Sacsayhuamán, Ollantaytambo y el Valle Sagrado.',
    rating: 4.7,
    reviewCount: 2103,
    price: 'Desde $1,200 USD',
    duration: '6 días recomendados',
    bestTime: 'Mayo - Septiembre (temporada seca). Evitar enero - marzo por lluvias intensas.',
    climate: 'Clima de montaña subtropical. Días soleados (18-22°C), noches frías (0-5°C). Temporada de lluvias noviembre-marzo.',
    language: 'Español y Quechua',
    currency: 'Sol peruano (S/)',
    timezone: 'UTC-5',
    tags: ['Aventura', 'Historia', 'Cultura', 'Naturaleza'],
    heroImage: 'https://readdy.ai/api/search-image?query=Cusco%20Peru%20panoramic%20view%20of%20Plaza%20de%20Armas%20at%20sunset%20with%20colonial%20cathedral%20and%20arched%20colonnades%2C%20Andes%20mountains%20in%20background%2C%20warm%20golden%20light%2C%20people%20in%20traditional%20dress%2C%20travel%20photography&width=1600&height=700&seq=detail-cusco-hero&orientation=landscape',
    gallery: [
      'https://readdy.ai/api/search-image?query=Machu%20Picchu%20ancient%20inca%20citadel%20at%20sunrise%20with%20mist%20rolling%20over%20the%20mountains%2C%20green%20terraces%20and%20stone%20structures%2C%20dramatic%20clouds%2C%20iconic%20view&width=600&height=450&seq=cusco-g1&orientation=landscape',
      'https://readdy.ai/api/search-image?query=Colorful%20textile%20market%20in%20Cusco%20San%20Pedro%20with%20handwoven%20alpaca%20blankets%20and%20traditional%20Andean%20fabrics%2C%20local%20vendors%2C%20vibrant%20colors&width=600&height=450&seq=cusco-g2&orientation=landscape',
      'https://readdy.ai/api/search-image?query=Sacsayhuaman%20massive%20inca%20stone%20walls%20with%20perfectly%20fitted%20megalithic%20stones%2C%20blue%20sky%2C%20green%20grass%2C%20overlooking%20Cusco%20city%2C%20travel%20photography&width=600&height=450&seq=cusco-g3&orientation=landscape',
      'https://readdy.ai/api/search-image?query=Traditional%20Peruvian%20ceviche%20and%20lomo%20saltado%20on%20colorful%20ceramic%20plate%2C%20pisco%20sour%20cocktail%2C%20restaurant%20terrace%20in%20Cusco&width=600&height=450&seq=cusco-g4&orientation=landscape',
    ],
    transport: [
      { type: 'Avión', icon: 'ri-flight-takeoff-line', description: 'Vuelo al Aeropuerto Internacional Alejandro Velasco Astete (CUZ) desde Lima (1h 15min). Conexiones desde otras ciudades sudamericanas.', priceRange: '$100 - $350 USD', link: 'https://www.skyscanner.com/transport/flights/to/cuz/' },
      { type: 'Tren a Machu Picchu', icon: 'ri-train-line', description: 'Trenes PeruRail o IncaRail desde Cusco/Ollantaytambo a Aguas Calientes. Opciones económicas (Expedition) hasta lujo (Hiram Bingham).', priceRange: '$60 - $500 USD', link: 'https://www.perurail.com/' },
      { type: 'Transporte local', icon: 'ri-bus-line', description: 'Taxis económicos en la ciudad, colectivos (buses pequeños) para trayectos al Valle Sagrado. Negocia el precio antes de subir.', priceRange: '$2 - $15 USD' },
    ],
    accommodation: [
      { name: 'Hotel colonial en el centro', type: 'Encanto histórico', description: 'Casonas coloniales restauradas con patios interiores, fuentes y detalles incas. La mayoría con desayuno buffet y té de coca para la altura.', priceRange: '$80 - $200 USD/noche', rating: 4.6, link: 'https://www.booking.com/searchresults.html?ss=Cusco%2C+Peru' },
      { name: 'Hostal mochilero', type: 'Económico y social', description: 'Ambiente joven y viajero. Habitaciones compartidas o privadas, terraza, cocina común. Ideal para conocer otros viajeros.', priceRange: '$10 - $35 USD/noche', rating: 4.3, link: 'https://www.booking.com/searchresults.html?ss=Cusco&nflt=ht_id%3D203' },
      { name: 'Hotel de lujo', type: 'Alta gama', description: 'Hoteles 5 estrellas en antiguos conventos o con arquitectura contemporánea. Spa, oxígeno suplementario, restaurantes gourmet.', priceRange: '$300 - $700 USD/noche', rating: 4.8, link: 'https://www.booking.com/searchresults.html?ss=Cusco&nflt=ht_id%3D204' },
    ],
    food: [
      { name: 'Cevichería tradicional', type: 'Cocina peruana', description: 'Ceviche fresco con pescado del Pacífico, leche de tigre, camote y choclo. También prueba el lomo saltado y el ají de gallina.', priceRange: '$8 - $15 USD', mustTry: 'Ceviche clásico, lomo saltado, chicha morada', link: 'https://www.tripadvisor.com/Restaurants-g294314-Cusco_Cusco_Region.html' },
      { name: 'Mercado San Pedro', type: 'Street food', description: 'El mercado central de Cusco ofrece jugos de frutas exóticas, sopas caldosas y platos andinos a precios imbatibles.', priceRange: '$2 - $5 USD', mustTry: 'Jugo de maracuyá, caldo de gallina, tamal cusqueño', link: 'https://www.tripadvisor.com/Attraction_Review-g294314-d317259-Reviews-Mercado_Central_de_San_Pedro-Cusco_Cusco_Region.html' },
      { name: 'Restaurante de altura', type: 'Alta cocina andina', description: 'Chefs peruanos reinventando ingredientes andinos como la quinua, el cuy y las papas nativas en platos de nivel internacional.', priceRange: '$25 - $50 USD', mustTry: 'Menú degustación andino con pisco sour de maracuyá', link: 'https://www.tripadvisor.com/Restaurants-g294314-zfp10907176-Cusco_Cusco_Region.html' },
    ],
    activities: [
      { name: 'Machu Picchu', type: 'Arqueología', description: 'La ciudadela inca más famosa del mundo. Entrada con horario limitado, reserva con meses de anticipación. Opción de subir Huayna Picchu.', duration: 'Día completo', difficulty: 'Moderada', link: 'https://www.getyourguide.com/machu-picchu-l475/tours-tc1/' },
      { name: 'Valle Sagrado', type: 'Exploración cultural', description: 'Recorre Pisac, Ollantaytambo, Moray y las salineras de Maras. Ruinas incas, mercados artesanales y paisajes andinos impresionantes.', duration: 'Día completo', difficulty: 'Fácil', link: 'https://www.getyourguide.com/sacred-valley-l1001/tours-tc1/' },
      { name: 'Montaña de 7 Colores', type: 'Trekking', description: 'Exigente caminata a 5,200m de altitud hasta la impresionante montaña Vinicunca con sus franjas minerales multicolores.', duration: 'Día completo', difficulty: 'Difícil', link: 'https://www.getyourguide.com/cusco-l939/rainbow-mountain-vinicunca-tours-tc61/' },
      { name: 'City tour Cusco', type: 'Historia', description: 'Visita Sacsayhuamán, Qenqo, Puka Pukara y Tambomachay. La fusión perfecta de ingeniería inca y arquitectura colonial.', duration: '4-5 horas', difficulty: 'Fácil', link: 'https://www.getyourguide.com/cusco-l939/cusco-city-tour-tc60/' },
      { name: 'Clase de cocina peruana', type: 'Gastronomía', description: 'Aprende a preparar ceviche, pisco sour y lomo saltado con ingredientes del mercado local. Incluye visita al mercado.', duration: '3-4 horas', difficulty: 'Fácil', link: 'https://www.getyourguide.com/cusco-l939/cooking-classes-tc20/' },
    ],
    budget: [
      { category: 'Alojamiento', icon: 'ri-hotel-line', low: '$10-35', mid: '$60-150', high: '$200-500' },
      { category: 'Comida', icon: 'ri-restaurant-line', low: '$5-12', mid: '$15-30', high: '$30-60' },
      { category: 'Transporte', icon: 'ri-bus-line', low: '$3-10', mid: '$15-30', high: '$100-350' },
      { category: 'Actividades', icon: 'ri-ticket-line', low: '$5-20', mid: '$40-80', high: '$100-300' },
      { category: 'Total diario', icon: 'ri-money-dollar-circle-line', low: '$23-77', mid: '$130-290', high: '$430-1210' },
    ],
    mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31031.54709786184!2d-71.98016197327026!3d-13.53195071909701!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x916dd5d826598431%3A0x2aa996cc2318315d!2sCusco%2C+Peru!5e0!3m2!1sen!2sus!4v1689000000000',
  },
  {
    id: 'bali',
    name: 'Bali',
    country: 'Indonesia',
    continent: 'Asia',
    description: 'La isla de los dioses: arrozales en terrazas, templos sagrados, playas paradisíacas y una espiritualidad única.',
    longDescription: 'Bali es mucho más que una isla tropical: es un estado de ánimo. Conocida como la Isla de los Dioses, Bali seduce con sus arrozales en terrazas que brillan como esmeraldas bajo el sol ecuatorial, templos hindúes adornados con ofrendas de flores cada mañana, y un ambiente espiritual que impregna cada aspecto de la vida cotidiana. Desde las olas legendarias de Uluwatu que atraen surfistas de todo el mundo, hasta los retiros de yoga en Ubud rodeados de selva, pasando por las playas de arena volcánica negra del norte y las islas Nusa Penida con sus acantilados dramáticos, Bali ofrece una diversidad que pocos destinos pueden igualar.',
    rating: 4.8,
    reviewCount: 3456,
    price: 'Desde $1,500 USD',
    duration: '10 días recomendados',
    bestTime: 'Abril - Octubre (temporada seca). Julio y agosto son los meses más concurridos.',
    climate: 'Tropical monzónico. Temperatura estable 26-32°C todo el año. Temporada seca abril-octubre, lluvias noviembre-marzo.',
    language: 'Indonesio (Bahasa Indonesia) y Balinés',
    currency: 'Rupia indonesia (Rp)',
    timezone: 'UTC+8',
    tags: ['Naturaleza', 'Espiritualidad', 'Playas', 'Bienestar'],
    heroImage: 'https://readdy.ai/api/search-image?query=Bali%20Indonesia%20panoramic%20view%20of%20lush%20rice%20terraces%20with%20traditional%20Balinese%20temple%20gate%20in%20foreground%2C%20palm%20trees%20silhouetted%20against%20sunrise%20sky%2C%20morning%20mist%2C%20tropical%20paradise%20vibe%2C%20travel%20photography&width=1600&height=700&seq=detail-bali-hero&orientation=landscape',
    gallery: [
      'https://readdy.ai/api/search-image?query=Balinese%20Hindu%20temple%20Pura%20Ulun%20Danu%20on%20lake%20with%20mountain%20background%2C%20reflection%20in%20calm%20water%2C%20traditional%20thatched%20roof%20shrines%2C%20misty%20atmosphere&width=600&height=450&seq=bali-g1&orientation=landscape',
      'https://readdy.ai/api/search-image?query=Tropical%20beach%20in%20Uluwatu%20Bali%20with%20turquoise%20waves%20crashing%20on%20white%20sand%2C%20dramatic%20limestone%20cliffs%2C%20surfers%20in%20the%20distance%2C%20sunny%20day&width=600&height=450&seq=bali-g2&orientation=landscape',
      'https://readdy.ai/api/search-image?query=Traditional%20Balinese%20massage%20and%20spa%20treatment%20with%20frangipani%20flowers%2C%20essential%20oils%2C%20open%20air%20pavilion%20overlooking%20rice%20fields&width=600&height=450&seq=bali-g3&orientation=landscape',
      'https://readdy.ai/api/search-image?query=Kelingking%20Beach%20Nusa%20Penida%20Bali%20with%20iconic%20T-Rex%20shaped%20cliff%2C%20turquoise%20water%2C%20white%20sand%20beach%2C%20stunning%20aerial%20view%2C%20travel%20photography&width=600&height=450&seq=bali-g4&orientation=landscape',
    ],
    transport: [
      { type: 'Avión', icon: 'ri-flight-takeoff-line', description: 'Vuelo internacional al Aeropuerto Ngurah Rai (DPS) en Denpasar. Conexiones desde las principales ciudades asiáticas y australianas.', priceRange: '$600 - $1,200 USD', link: 'https://www.skyscanner.com/transport/flights/to/dps/' },
      { type: 'Scooter', icon: 'ri-motorbike-line', description: 'El medio de transporte por excelencia en Bali. Alquila una moto para moverte con libertad. Necesitas licencia internacional.', priceRange: '$5 - $8 USD/día', link: 'https://www.rentalcars.com/es/city/id/bali/' },
      { type: 'Coche con conductor', icon: 'ri-car-line', description: 'Conductor privado para excursiones de día completo. Cómodo, climatizado y te llevan a los mejores spots.', priceRange: '$35 - $55 USD/día', link: 'https://www.getyourguide.com/bali-l347/private-drivers-tc131/' },
      { type: 'App de transporte', icon: 'ri-smartphone-line', description: 'Grab y Gojek funcionan bien en zonas turísticas. Útiles para trayectos cortos o cuando no quieres conducir.', priceRange: '$2 - $10 USD' },
    ],
    accommodation: [
      { name: 'Villa privada con piscina', type: 'Lujo tropical', description: 'Villas independientes con piscina infinita entre arrozales o junto al mar. La experiencia balinesa por excelencia.', priceRange: '$150 - $500 USD/noche', rating: 4.9, link: 'https://www.booking.com/searchresults.html?ss=Bali&nflt=ht_id%3D204' },
      { name: 'Retiro de yoga en Ubud', type: 'Bienestar', description: 'Alojamientos enfocados en yoga, meditación y alimentación saludable en medio de la selva. Clases incluidas.', priceRange: '$60 - $150 USD/noche', rating: 4.7, link: 'https://www.booking.com/searchresults.html?ss=Ubud%2C+Bali' },
      { name: 'Guesthouse local', type: 'Económico y auténtico', description: 'Habitaciones en casas de familia balinesas. Desayuno incluido, jardín tropical y la calidez de la hospitalidad local.', priceRange: '$15 - $35 USD/noche', rating: 4.5, link: 'https://www.booking.com/searchresults.html?ss=Bali&nflt=ht_id%3D203' },
    ],
    food: [
      { name: 'Warung tradicional', type: 'Cocina local', description: 'Pequeños restaurantes familiares con recetas balinesas auténticas. Nasi goreng, mie goreng y satay a precios increíbles.', priceRange: '$2 - $5 USD', mustTry: 'Nasi campur, sate lilit, babi guling', link: 'https://www.tripadvisor.com/Restaurants-g294226-Bali.html' },
      { name: 'Cafetería saludable', type: 'Bowls y smoothies', description: 'Ubud es la capital mundial de los smoothie bowls. Acai, pitaya, coco, granola casera en cafeterías con vistas a los arrozales.', priceRange: '$5 - $10 USD', mustTry: 'Smoothie bowl de pitaya, café de civeta (kopi luwak)', link: 'https://www.tripadvisor.com/Restaurants-g297701-Ubud_Gianyar_Regency_Bali.html' },
      { name: 'Restaurante frente al mar', type: 'Pescado y marisco', description: 'Cenas con los pies en la arena en Jimbaran. Pescado fresco a la parrilla, langosta y calamares bajo las estrellas.', priceRange: '$15 - $30 USD', mustTry: 'Pescado a la parrilla estilo Jimbaran, calamares fritos', link: 'https://www.tripadvisor.com/Restaurants-g469392-Jimbaran_South_Kuta_Bali.html' },
    ],
    activities: [
      { name: 'Templos sagrados', type: 'Cultura y espiritualidad', description: 'Visita Tanah Lot al atardecer, el templo en el acantilado de Uluwatu con danza Kecak al fuego, y el sereno Ulun Danu Bratan.', duration: 'Día completo', difficulty: 'Fácil', link: 'https://www.getyourguide.com/bali-l347/temple-tours-tc24/' },
      { name: 'Cascadas secretas', type: 'Naturaleza', description: 'Explora cascadas escondidas en la selva como Tegenungan, Sekumpul o Banyumala. Aguas cristalinas rodeadas de vegetación exuberante.', duration: 'Medio día', difficulty: 'Moderada', link: 'https://www.getyourguide.com/bali-l347/waterfall-tours-tc86/' },
      { name: 'Surf en Uluwatu', type: 'Deporte', description: 'Clases de surf para todos los niveles en una de las mecas mundiales del surf. Olas consistentes y agua cálida todo el año.', duration: '2-3 horas', difficulty: 'Moderada', link: 'https://www.getyourguide.com/bali-l347/surfing-lessons-tc34/' },
      { name: 'Masaje balinés', type: 'Bienestar', description: 'Relájate con un masaje tradicional balinés de 90 minutos en un spa abierto a la selva. Aceites esenciales y técnicas ancestrales.', duration: '1.5 horas', difficulty: 'Fácil', link: 'https://www.getyourguide.com/bali-l347/spa-and-massage-tc158/' },
      { name: 'Excursión a Nusa Penida', type: 'Aventura', description: 'Viaje en lancha rápida a la isla vecina con acantilados imposibles, playas escondidas y mantarrayas nadando en aguas cristalinas.', duration: 'Día completo', difficulty: 'Moderada', link: 'https://www.getyourguide.com/nusa-penida-l85610/tours-tc1/' },
    ],
    budget: [
      { category: 'Alojamiento', icon: 'ri-hotel-line', low: '$15-35', mid: '$60-180', high: '$200-500+' },
      { category: 'Comida', icon: 'ri-restaurant-line', low: '$5-10', mid: '$15-30', high: '$30-80' },
      { category: 'Transporte', icon: 'ri-bus-line', low: '$5-12', mid: '$15-55', high: '$55-100' },
      { category: 'Actividades', icon: 'ri-ticket-line', low: '$0-10', mid: '$15-50', high: '$60-150' },
      { category: 'Total diario', icon: 'ri-money-dollar-circle-line', low: '$25-67', mid: '$105-315', high: '$345-830' },
    ],
    mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63131.17463488437!2d115.1282481979432!3d-8.40951778827479!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd22f7520f31327%3A0x1a2a1f0b5a8e0b0a!2sBali%2C+Indonesia!5e0!3m2!1sen!2sus!4v1689000000000',
  },
  {
    id: 'paris',
    name: 'París',
    country: 'Francia',
    continent: 'Europa',
    description: 'La ciudad del amor y la luz: arte, gastronomía de clase mundial, boulevards elegantes y una atmósfera inigualable.',
    longDescription: 'París no necesita presentación: es la ciudad más visitada del mundo por una razón. Cada rincón respira arte, historia y un cierto je ne sais quoi imposible de replicar. Desde la icónica Torre Eiffel iluminada cada noche hasta los tesoros del Louvre —donde la Mona Lisa sonríe a 10 millones de visitantes al año—, pasando por las callejuelas empedradas de Montmartre donde los artistas aún pintan al aire libre. Pero París es también sus bistrós con terraza donde un café con croissant sabe mejor que en ningún otro lugar, sus jardines secretos como el Musée Rodin, las boutiques del Marais y los mercados callejeros donde comprar queso, pan y vino para un picnic perfecto junto al Sena.',
    rating: 4.6,
    reviewCount: 5123,
    price: 'Desde $2,500 USD',
    duration: '5 días recomendados',
    bestTime: 'Abril - Junio y Septiembre - Octubre. Clima agradable y menos turistas que en verano.',
    climate: 'Oceánico. Inviernos fríos (3-7°C), veranos suaves (20-25°C). Primavera y otoño ofrecen las temperaturas más agradables.',
    language: 'Francés',
    currency: 'Euro (€)',
    timezone: 'UTC+1 (verano UTC+2)',
    tags: ['Romántico', 'Gastronomía', 'Arte', 'Compras'],
    heroImage: 'https://readdy.ai/api/search-image?query=Paris%20France%20elegant%20panoramic%20view%20of%20the%20Seine%20river%20with%20Eiffel%20Tower%20in%20background%20at%20sunrise%2C%20beautiful%20bridges%2C%20Haussmann%20architecture%2C%20soft%20pink%20and%20golden%20sky%2C%20romantic%20travel%20photography&width=1600&height=700&seq=detail-paris-hero&orientation=landscape',
    gallery: [
      'https://readdy.ai/api/search-image?query=Louvre%20Museum%20glass%20pyramid%20at%20twilight%20with%20golden%20lights%20reflecting%2C%20historic%20palace%20facade%2C%20dusk%20sky%2C%20elegant%20Parisian%20scene&width=600&height=450&seq=paris-g1&orientation=landscape',
      'https://readdy.ai/api/search-image?query=Montmartre%20Paris%20charming%20cobblestone%20street%20with%20artists%20painting%2C%20Sacre%20Coeur%20basilica%20in%20background%2C%20cafe%20terraces%2C%20colorful%20buildings&width=600&height=450&seq=paris-g2&orientation=landscape',
      'https://readdy.ai/api/search-image?query=Elegant%20French%20pastries%20and%20macarons%20in%20a%20Parisian%20patisserie%20window%2C%20croissants%2C%20colorful%20macarons%2C%20chocolate%20eclairs%2C%20beautiful%20display&width=600&height=450&seq=paris-g3&orientation=landscape',
      'https://readdy.ai/api/search-image?query=Luxembourg%20Gardens%20Paris%20with%20people%20sitting%20on%20green%20metal%20chairs%2C%20palace%20in%20background%2C%20flower%20beds%2C%20fountain%2C%20sunny%20spring%20day&width=600&height=450&seq=paris-g4&orientation=landscape',
    ],
    transport: [
      { type: 'Avión', icon: 'ri-flight-takeoff-line', description: 'Vuelo internacional a Charles de Gaulle (CDG) u Orly (ORY). Excelentes conexiones desde todo el mundo.', priceRange: '$500 - $1,200 USD', link: 'https://www.skyscanner.com/transport/flights/to/pari/' },
      { type: 'Metro', icon: 'ri-train-line', description: 'El metro de París es una obra maestra de eficiencia. 16 líneas, 300 estaciones. Un abono semanal cuesta muy poco.', priceRange: '$2 - $3 USD/viaje', link: 'https://www.ratp.fr/en' },
      { type: 'A pie / Bicicleta', icon: 'ri-walk-line', description: 'París es sorprendentemente caminable. Vélib ofrece bicicletas públicas por toda la ciudad a precios mínimos.', priceRange: 'Gratis - $5 USD/día', link: 'https://www.velib-metropole.fr/' },
      { type: 'Taxi / VTC', icon: 'ri-car-line', description: 'Taxis oficiales y Uber ampliamente disponibles. Útil para llegar al aeropuerto o tarde noche.', priceRange: '$10 - $50 USD' },
    ],
    accommodation: [
      { name: 'Hotel boutique en Le Marais', type: 'Encanto parisino', description: 'Pequeños hoteles con mucha personalidad en el barrio más trendy. Calles medievales, boutiques y cafés a la puerta.', priceRange: '$200 - $400 USD/noche', rating: 4.7, link: 'https://www.booking.com/searchresults.html?ss=Le+Marais%2C+Paris' },
      { name: 'Apartamento con vistas', type: 'Vive como un local', description: 'Alquila un estudio o apartamento con vistas a los tejados de París. Cocina equipada para comprar en el mercado.', priceRange: '$120 - $250 USD/noche', rating: 4.5, link: 'https://www.airbnb.com/s/Paris--France/homes' },
      { name: 'Hotel económico', type: 'Budget-friendly', description: 'Cadenas como Ibis u hoteles independientes en barrios como Montparnasse. Limpios, funcionales y bien comunicados.', priceRange: '$70 - $130 USD/noche', rating: 4.2, link: 'https://www.booking.com/searchresults.html?ss=Paris&nflt=ht_id%3D203' },
    ],
    food: [
      { name: 'Bistró clásico', type: 'Cocina francesa', description: 'El corazón gastronómico de París. Entrecôte con salsa bearnesa, sopa de cebolla, confit de pato y una carta de vinos por copas.', priceRange: '$25 - $45 USD', mustTry: 'Steak frites, soupe à l\'oignon, crème brûlée', link: 'https://www.thefork.com/restaurants/paris-c415144' },
      { name: 'Boulangerie artesanal', type: 'Panadería', description: 'Las panaderías francesas son templos. Croissants de mantequilla, pain au chocolat, baguettes crujientes. Cada barrio tiene su favorita.', priceRange: '$3 - $8 USD', mustTry: 'Croissant de mantequilla, pain au chocolat, éclair de chocolate', link: 'https://www.tripadvisor.com/Restaurants-g187147-c10807-Paris_Ile_de_France.html' },
      { name: 'Restaurante con estrella', type: 'Alta gastronomía', description: 'París alberga algunos de los mejores restaurantes del mundo. Experiencias gastronómicas que justifican el viaje por sí solas.', priceRange: '$100 - $350 USD', mustTry: 'Menú degustación de temporada', link: 'https://www.thefork.com/restaurants/paris-c415144/michelin-starred' },
    ],
    activities: [
      { name: 'Museo del Louvre', type: 'Arte', description: 'El museo más grande del mundo. Obras maestras como la Mona Lisa, la Venus de Milo y la Victoria de Samotracia. Reserva con anticipación.', duration: '4-6 horas', difficulty: 'Fácil', link: 'https://www.getyourguide.com/louvre-museum-l3213/tickets-tc107/' },
      { name: 'Torre Eiffel al atardecer', type: 'Icónico', description: 'Sube al mirador para ver París a tus pies. El atardecer desde la cima es mágico. Cena en el restaurante Jules Verne si quieres algo especial.', duration: '2-3 horas', difficulty: 'Fácil', link: 'https://www.getyourguide.com/eiffel-tower-l2601/tickets-tc106/' },
      { name: 'Montmartre y Sacré-Cœur', type: 'Barrios', description: 'Explora el barrio bohemio, visita la basílica blanca y déjate retratar por un artista en Place du Tertre. Las mejores vistas de París.', duration: '3-4 horas', difficulty: 'Fácil', link: 'https://www.getyourguide.com/montmartre-l3411/tours-tc1/' },
      { name: 'Crucero por el Sena', type: 'Paseo', description: 'Navega por el corazón de París pasando bajo sus puentes históricos. Opciones con cena, champagne o simplemente audioguía.', duration: '1-2 horas', difficulty: 'Fácil', link: 'https://www.getyourguide.com/seine-river-l2605/cruises-tc108/' },
      { name: 'Museo de Orsay', type: 'Arte', description: 'Impresionismo en una antigua estación de tren. Monet, Renoir, Van Gogh, Degas en un edificio tan bello como las obras que alberga.', duration: '2-3 horas', difficulty: 'Fácil', link: 'https://www.getyourguide.com/musee-d-orsay-l3218/tickets-tc109/' },
    ],
    budget: [
      { category: 'Alojamiento', icon: 'ri-hotel-line', low: '$70-130', mid: '$150-280', high: '$300-600+' },
      { category: 'Comida', icon: 'ri-restaurant-line', low: '$15-25', mid: '$35-60', high: '$100-350' },
      { category: 'Transporte', icon: 'ri-bus-line', low: '$5-10', mid: '$15-25', high: '$30-80' },
      { category: 'Actividades', icon: 'ri-ticket-line', low: '$0-20', mid: '$30-60', high: '$80-200' },
      { category: 'Total diario', icon: 'ri-money-dollar-circle-line', low: '$90-185', mid: '$230-425', high: '$510-1230' },
    ],
    mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d83998.91853044036!2d2.2646344337701924!3d48.85877493948568!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e66e1f06e2b70f%3A0x40b82c3688c9460!2sParis%2C+France!5e0!3m2!1sen!2sus!4v1689000000000',
  },
  {
    id: 'marrakech',
    name: 'Marrakech',
    country: 'Marruecos',
    continent: 'África',
    description: 'Zocos laberínticos, riads de ensueño y el aroma a especias y té de menta que flota en el aire.',
    longDescription: 'Marrakech es un festín para los sentidos. La ciudad roja, llamada así por el color de sus murallas y edificios de adobe, es la puerta de entrada perfecta al exotismo de Marruecos. Su medina, Patrimonio de la Humanidad, es un laberinto de callejuelas donde el tiempo parece haberse detenido: zocos llenos de alfombras bereberes, lámparas de bronce, especias en montañas de colores, cerámica pintada a mano y curtidores trabajando como hace siglos. Al caer la tarde, la plaza Jemaa el-Fna se transforma en el mayor espectáculo al aire libre del mundo: encantadores de serpientes, músicos, cuentacuentos y puestos de comida humeante.',
    rating: 4.5,
    reviewCount: 1890,
    price: 'Desde $900 USD',
    duration: '4 días recomendados',
    bestTime: 'Marzo - Mayo y Septiembre - Noviembre. Evitar julio-agosto por el calor extremo (40°C+).',
    climate: 'Semiárido. Veranos muy calurosos (38-42°C), inviernos suaves (8-18°C). Primavera y otoño son ideales con 20-28°C.',
    language: 'Árabe y Francés',
    currency: 'Dírham marroquí (MAD)',
    timezone: 'UTC+1',
    tags: ['Cultura', 'Gastronomía', 'Aventura', 'Compras'],
    heroImage: 'https://readdy.ai/api/search-image?query=Marrakech%20Morocco%20panoramic%20view%20of%20Jemaa%20el-Fna%20square%20at%20sunset%20with%20Koutoubia%20mosque%20minaret%20in%20background%2C%20food%20stalls%20with%20rising%20smoke%2C%20warm%20orange%20and%20pink%20sky%2C%20busy%20exotic%20atmosphere&width=1600&height=700&seq=detail-marrakech-hero&orientation=landscape',
    gallery: [
      'https://readdy.ai/api/search-image?query=Beautiful%20Moroccan%20riad%20courtyard%20with%20ornate%20zellige%20tiles%2C%20fountain%20pool%2C%20orange%20trees%2C%20carved%20plaster%20details%2C%20natural%20light%20from%20open%20roof&width=600&height=450&seq=marrakech-g1&orientation=landscape',
      'https://readdy.ai/api/search-image?query=Colorful%20Moroccan%20spice%20market%20with%20cones%20of%20vibrant%20spices%2C%20turmeric%20yellow%2C%20paprika%20red%2C%20cumin%20brown%2C%20traditional%20stall%20in%20Marrakech%20souk&width=600&height=450&seq=marrakech-g2&orientation=landscape',
      'https://readdy.ai/api/search-image?query=Majorelle%20Garden%20Marrakech%20with%20vibrant%20cobalt%20blue%20buildings%2C%20exotic%20cacti%20and%20bamboo%2C%20yellow%20pots%2C%20sunlight%20filtering%20through%20palm%20leaves&width=600&height=450&seq=marrakech-g3&orientation=landscape',
      'https://readdy.ai/api/search-image?query=Traditional%20Moroccan%20tagine%20with%20lamb%2C%20prunes%20and%20almonds%20served%20in%20ceramic%20dish%2C%20mint%20tea%20in%20ornate%20silver%20teapot%2C%20candlelit%20dinner%20setting&width=600&height=450&seq=marrakech-g4&orientation=landscape',
    ],
    transport: [
      { type: 'Avión', icon: 'ri-flight-takeoff-line', description: 'Vuelo internacional al Aeropuerto de Marrakech-Menara (RAK). Conexiones directas desde las principales ciudades europeas.', priceRange: '$200 - $600 USD', link: 'https://www.skyscanner.com/transport/flights/to/rak/' },
      { type: 'Taxi', icon: 'ri-car-line', description: 'Taxis petit (beige) para la ciudad. Negocia el precio antes de subir o pide que usen taxímetro. Muy económicos.', priceRange: '$2 - $5 USD' },
      { type: 'A pie', icon: 'ri-walk-line', description: 'La medina se explora mejor caminando. Callejuelas estrechas donde los coches no entran. Contrata un guía local para no perderte.', priceRange: 'Gratis - $20 USD', link: 'https://www.getyourguide.com/marrakech-l208/walking-tours-tc34/' },
    ],
    accommodation: [
      { name: 'Riad tradicional', type: 'Experiencia auténtica', description: 'Casas tradicionales con patio interior, fuente y azulejos artesanales. Pequeños hoteles de 5-10 habitaciones con terraza panorámica.', priceRange: '$80 - $200 USD/noche', rating: 4.8, link: 'https://www.booking.com/searchresults.html?ss=Marrakech&nflt=ht_id%3D219' },
      { name: 'Palacio de lujo', type: 'Cinco estrellas', description: 'Hoteles de lujo en antiguos palacios restaurados. Jardines exuberantes, piscinas, hammam y una decoración de cuento de hadas.', priceRange: '$300 - $800 USD/noche', rating: 4.9, link: 'https://www.booking.com/searchresults.html?ss=Marrakech&nflt=ht_id%3D204' },
      { name: 'Hostal en la medina', type: 'Económico', description: 'Pequeños hostales con terraza y desayuno incluido. Ambiente mochilero, ideal para viajeros jóvenes.', priceRange: '$15 - $40 USD/noche', rating: 4.3, link: 'https://www.booking.com/searchresults.html?ss=Marrakech&nflt=ht_id%3D203' },
    ],
    food: [
      { name: 'Puesto callejero en Jemaa el-Fna', type: 'Street food', description: 'Cenas al aire libre bajo las estrellas. Brochetas de cordero, merguez, sopa harira y zumo de naranja recién exprimido.', priceRange: '$3 - $8 USD', mustTry: 'Brochetas de kefta, sopa harira, caracoles especiados', link: 'https://www.tripadvisor.com/Restaurants-g293734-c10653-Marrakech_Marrakech_Safi.html' },
      { name: 'Restaurante en la azotea', type: 'Vistas panorámicas', description: 'Cenas con vistas a la medina, la mezquita Koutoubia y las montañas del Atlas. Cocina marroquí moderna.', priceRange: '$15 - $30 USD', mustTry: 'Tajín de cordero con ciruelas, pastela de pollo', link: 'https://www.tripadvisor.com/Restaurants-g293734-zfp10907222-Marrakech_Marrakech_Safi.html' },
      { name: 'Salón de té tradicional', type: 'Pausa dulce', description: 'Té de menta con piñones, dulces de almendra, ghriba y chebakia. Rituales que llevan siglos perfeccionándose.', priceRange: '$2 - $5 USD', mustTry: 'Té de menta, cornes de gazelle, chebakia con miel', link: 'https://www.tripadvisor.com/Restaurants-g293734-c10639-Marrakech_Marrakech_Safi.html' },
    ],
    activities: [
      { name: 'Perderse en los zocos', type: 'Compras y cultura', description: 'El laberinto de la medina ofrece desde alfombras bereberes hasta especias, cuero, lámparas y cerámica. El arte del regateo es obligatorio.', duration: 'Medio día', difficulty: 'Fácil' },
      { name: 'Jardín Majorelle', type: 'Naturaleza y arte', description: 'El oasis creado por Yves Saint Laurent. Azul cobalto vibrante, cactus exóticos, fuentes y el museo bereber. Un remanso de paz.', duration: '2 horas', difficulty: 'Fácil', link: 'https://www.getyourguide.com/majorelle-garden-l3371/tickets-tc107/' },
      { name: 'Hammam tradicional', type: 'Bienestar', description: 'Baño de vapor marroquí con jabón negro, exfoliación con guante kessa y masaje con aceite de argán. Una experiencia purificadora.', duration: '2 horas', difficulty: 'Fácil', link: 'https://www.getyourguide.com/marrakech-l208/spa-and-massage-tc158/' },
      { name: 'Excursión al Atlas', type: 'Naturaleza', description: 'Escápate a las montañas del Atlas, visita pueblos bereberes, cascadas de Ourika y el valle. A solo 1-2 horas de la ciudad.', duration: 'Día completo', difficulty: 'Fácil', link: 'https://www.getyourguide.com/atlas-mountains-l2161/tours-tc1/' },
      { name: 'Clase de cocina marroquí', type: 'Gastronomía', description: 'Aprende a hacer tajín, cuscús y pastela desde cero. Incluye compra en el mercado y comida de lo que has cocinado.', duration: '4 horas', difficulty: 'Fácil', link: 'https://www.getyourguide.com/marrakech-l208/cooking-classes-tc20/' },
    ],
    budget: [
      { category: 'Alojamiento', icon: 'ri-hotel-line', low: '$15-40', mid: '$80-200', high: '$300-800' },
      { category: 'Comida', icon: 'ri-restaurant-line', low: '$5-10', mid: '$15-30', high: '$30-60' },
      { category: 'Transporte', icon: 'ri-bus-line', low: '$2-5', mid: '$10-25', high: '$40-150' },
      { category: 'Actividades', icon: 'ri-ticket-line', low: '$0-15', mid: '$20-50', high: '$60-120' },
      { category: 'Total diario', icon: 'ri-money-dollar-circle-line', low: '$22-70', mid: '$125-305', high: '$430-1130' },
    ],
    mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3397.731144735451!2d-7.989168084848331!3d31.629472981337284!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xdafee8d96179e51%3A0x5950b6534f87adb8!2sMarrakech%2C+Morocco!5e0!3m2!1sen!2sus!4v1689000000000',
  },
  {
    id: 'nyc',
    name: 'Nueva York',
    country: 'Estados Unidos',
    continent: 'Norteamérica',
    description: 'La ciudad que nunca duerme: rascacielos icónicos, museos de clase mundial y una energía imposible de describir.',
    longDescription: 'Nueva York es mucho más que una ciudad: es un universo en sí misma. Desde los rascacielos de Manhattan que perforan el cielo hasta los barrios con identidad propia como Brooklyn, Queens o Harlem, la Gran Manzana vibra con una energía que no se encuentra en ningún otro lugar del planeta. Central Park ofrece un respiro verde de 341 hectáreas, Broadway deslumbra con los mejores musicales del mundo, y la oferta gastronómica abarca desde carritos de hot dogs hasta restaurantes con estrellas Michelin. Museos como el MET, el MoMA o el Museo de Historia Natural albergan algunas de las colecciones más importantes del mundo, y cada barrio —Little Italy, Chinatown, SoHo, Greenwich Village— tiene su propia personalidad.',
    rating: 4.7,
    reviewCount: 4521,
    price: 'Desde $2,800 USD',
    duration: '6 días recomendados',
    bestTime: 'Abril - Junio y Septiembre - Noviembre. Primavera y otoño ofrecen el clima ideal.',
    climate: 'Continental húmedo. Inviernos fríos (-5 a 5°C), veranos calurosos (25-35°C). Primavera y otoño templados (12-22°C).',
    language: 'Inglés',
    currency: 'Dólar estadounidense ($)',
    timezone: 'UTC-5 (verano UTC-4)',
    tags: ['Urbano', 'Cultura', 'Gastronomía', 'Compras'],
    heroImage: 'https://readdy.ai/api/search-image?query=New%20York%20City%20skyline%20panoramic%20view%20at%20sunset%20with%20Empire%20State%20Building%20and%20One%20World%20Trade%20Center%2C%20Manhattan%20bridges%2C%20Hudson%20River%2C%20warm%20golden%20light%2C%20iconic%20cityscape&width=1600&height=700&seq=detail-nyc-hero&orientation=landscape',
    gallery: [
      'https://readdy.ai/api/search-image?query=Central%20Park%20New%20York%20in%20autumn%20with%20colorful%20fall%20foliage%2C%20skyline%20visible%20above%20trees%2C%20rowboats%20on%20lake%2C%20people%20walking%20on%20path%2C%20beautiful%20day&width=600&height=450&seq=nyc-g1&orientation=landscape',
      'https://readdy.ai/api/search-image?query=Broadway%20theater%20district%20Times%20Square%20New%20York%20at%20night%20with%20neon%20billboards%2C%20yellow%20cabs%2C%20crowds%2C%20theater%20marquees%20lit%20up%2C%20vibrant%20city%20energy&width=600&height=450&seq=nyc-g2&orientation=landscape',
      'https://readdy.ai/api/search-image?query=Brooklyn%20Bridge%20New%20York%20at%20sunrise%20with%20Manhattan%20skyline%20in%20background%2C%20cable%20pattern%2C%20warm%20morning%20light%2C%20empty%20walkway&width=600&height=450&seq=nyc-g3&orientation=landscape',
      'https://readdy.ai/api/search-image?query=New%20York%20style%20pizza%20slice%20and%20bagel%20on%20wooden%20table%2C%20coffee%20cup%2C%20diner%20aesthetic%2C%20casual%20food%20photography&width=600&height=450&seq=nyc-g4&orientation=landscape',
    ],
    transport: [
      { type: 'Avión', icon: 'ri-flight-takeoff-line', description: 'Tres aeropuertos: JFK, Newark (EWR) y LaGuardia (LGA). Conexiones directas desde todo el mundo.', priceRange: '$400 - $1,000 USD', link: 'https://www.skyscanner.com/transport/flights/to/nyca/' },
      { type: 'Metro', icon: 'ri-train-line', description: 'El metro de NYC funciona 24/7 con 472 estaciones. La forma más rápida y económica de moverse. Pase ilimitado semanal recomendado.', priceRange: '$2.90 USD/viaje', link: 'https://new.mta.info/' },
      { type: 'A pie', icon: 'ri-walk-line', description: 'Manhattan es una de las ciudades más caminables del mundo. Cada barrio se explora mejor a pie.', priceRange: 'Gratis' },
      { type: 'Taxi / Uber', icon: 'ri-car-line', description: 'Los icónicos yellow cabs y Uber. Útiles para trayectos con maletas o tarde noche.', priceRange: '$10 - $40 USD' },
    ],
    accommodation: [
      { name: 'Hotel boutique en SoHo', type: 'Estilo y ubicación', description: 'Hoteles con personalidad en el corazón del downtown. A pasos de tiendas, galerías y restaurantes de moda.', priceRange: '$250 - $500 USD/noche', rating: 4.6, link: 'https://www.booking.com/searchresults.html?ss=SoHo%2C+New+York' },
      { name: 'Hotel económico en Midtown', type: 'Práctico', description: 'Hoteles funcionales y bien ubicados cerca de Times Square, Central Park y las principales atracciones.', priceRange: '$120 - $220 USD/noche', rating: 4.2, link: 'https://www.booking.com/searchresults.html?ss=Midtown%2C+New+York' },
      { name: 'Apartamento en Brooklyn', type: 'Alternativa local', description: 'Alquila un apartamento en Williamsburg o Brooklyn Heights. Vistas al skyline sin el precio de Manhattan.', priceRange: '$100 - $200 USD/noche', rating: 4.5, link: 'https://www.airbnb.com/s/Brooklyn--NY/homes' },
    ],
    food: [
      { name: 'Deli y bagels', type: 'Clásico neoyorquino', description: 'Bagels recién horneados con cream cheese y salmón, sándwiches de pastrami en delis históricos como Katz.', priceRange: '$8 - $20 USD', mustTry: 'Bagel con cream cheese y salmón ahumado, pastrami on rye', link: 'https://www.tripadvisor.com/Restaurants-g60763-c10646-New_York_City_New_York.html' },
      { name: 'Food truck y street food', type: 'Rápido y sabroso', description: 'La cultura de food trucks de NYC es legendaria. Halal carts, tacos, falafel, hot dogs. Comida de calidad a cualquier hora.', priceRange: '$5 - $12 USD', mustTry: 'Chicken over rice con salsa blanca, hot dog con todo', link: 'https://www.tripadvisor.com/Restaurants-g60763-c10653-New_York_City_New_York.html' },
      { name: 'Restaurante de barrio', type: 'Diversidad culinaria', description: 'Desde dim sum en Chinatown hasta pasta casera en Little Italy. La diversidad de NYC se saborea.', priceRange: '$20 - $50 USD', mustTry: 'Dumplings en Chinatown, pizza napolitana en East Village', link: 'https://www.thefork.com/restaurants/new-york-city-c415173' },
    ],
    activities: [
      { name: 'Central Park', type: 'Naturaleza urbana', description: 'El pulmón verde de Manhattan. Alquila un bote, visita el zoo, el castillo Belvedere o simplemente disfruta de un picnic.', duration: '3-4 horas', difficulty: 'Fácil', link: 'https://www.getyourguide.com/central-park-l2611/tours-tc1/' },
      { name: 'Museos de clase mundial', type: 'Arte y cultura', description: 'El MET, el MoMA, el Museo de Historia Natural y el Guggenheim. Cada uno merece al menos medio día.', duration: '3-5 horas c/u', difficulty: 'Fácil', link: 'https://www.getyourguide.com/new-york-city-l59/museum-tickets-tc110/' },
      { name: 'Broadway', type: 'Espectáculo', description: 'Un musical en Broadway es una experiencia obligatoria. Entradas con descuento mismo día en TKTS.', duration: '2.5-3 horas', difficulty: 'Fácil', link: 'https://www.getyourguide.com/broadway-l6756/shows-tc111/' },
      { name: 'Brooklyn Bridge y Dumbo', type: 'Exploración', description: 'Cruza el puente de Brooklyn al amanecer. Llega a Dumbo para fotos icónicas del skyline y explora el barrio.', duration: 'Medio día', difficulty: 'Fácil', link: 'https://www.getyourguide.com/brooklyn-bridge-l3317/tours-tc1/' },
      { name: 'Miradores', type: 'Vistas', description: 'Top of the Rock, Empire State, One World Observatory o The Edge. Las mejores vistas de la ciudad.', duration: '1-2 horas c/u', difficulty: 'Fácil', link: 'https://www.getyourguide.com/empire-state-building-l2608/tickets-tc106/' },
    ],
    budget: [
      { category: 'Alojamiento', icon: 'ri-hotel-line', low: '$100-150', mid: '$200-350', high: '$400-700+' },
      { category: 'Comida', icon: 'ri-restaurant-line', low: '$15-25', mid: '$30-60', high: '$60-150' },
      { category: 'Transporte', icon: 'ri-bus-line', low: '$5-15', mid: '$15-35', high: '$35-80' },
      { category: 'Actividades', icon: 'ri-ticket-line', low: '$0-15', mid: '$25-60', high: '$80-200' },
      { category: 'Total diario', icon: 'ri-money-dollar-circle-line', low: '$120-205', mid: '$270-505', high: '$575-1130' },
    ],
    mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d387193.305935303!2d-74.25986548248684!3d40.69714941932609!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew+York%2C+NY%2C+USA!5e0!3m2!1sen!2sus!4v1689000000000',
  },
  {
    id: 'reykjavik',
    name: 'Reikiavik',
    country: 'Islandia',
    continent: 'Europa',
    description: 'La puerta de entrada a paisajes de otro planeta: auroras boreales, glaciares, volcanes y aguas termales.',
    longDescription: 'Islandia es el país donde la Tierra muestra su fuerza en estado puro. Desde Reikiavik, la capital más septentrional del mundo, se abre un universo de paisajes que desafían la imaginación: géiseres que explotan hacia el cielo cada pocos minutos, cascadas que caen desde alturas imposibles como Seljalandsfoss y Skógafoss, playas de arena negra en Vík, glaciares eternos donde caminar entre el hielo azul, y aguas termales geotérmicas como la famosa Blue Lagoon. En invierno, las auroras boreales danzan en el cielo como cortinas de fuego verde, mientras que en verano el sol de medianoche permite explorar sin límite de horas. Islandia es naturaleza indómita, diseño contemporáneo y una cultura vikinga fascinante.',
    rating: 4.8,
    reviewCount: 1678,
    price: 'Desde $2,800 USD',
    duration: '7 días recomendados',
    bestTime: 'Junio - Agosto (sol de medianoche, clima más suave) o Septiembre - Marzo (auroras boreales).',
    climate: 'Subártico oceánico. Veranos frescos (10-15°C), inviernos no tan fríos como se espera (-3 a 5°C). Cambios meteorológicos impredecibles.',
    language: 'Islandés',
    currency: 'Corona islandesa (ISK)',
    timezone: 'UTC+0',
    tags: ['Naturaleza', 'Aventura', 'Fotografía', 'Relax'],
    heroImage: 'https://readdy.ai/api/search-image?query=Iceland%20panoramic%20view%20of%20northern%20lights%20aurora%20borealis%20dancing%20green%20and%20purple%20over%20snowy%20mountain%20landscape%2C%20stars%20in%20night%20sky%2C%20frozen%20waterfall%2C%20magical%20winter%20scene&width=1600&height=700&seq=detail-iceland-hero&orientation=landscape',
    gallery: [
      'https://readdy.ai/api/search-image?query=Blue%20Lagoon%20Iceland%20geothermal%20spa%20with%20milky%20blue%20water%2C%20steam%20rising%2C%20black%20lava%20rocks%20surrounding%2C%20people%20bathing%2C%20winter%20snow%20landscape&width=600&height=450&seq=iceland-g1&orientation=landscape',
      'https://readdy.ai/api/search-image?query=Seljalandsfoss%20waterfall%20Iceland%20with%20sunset%20light%20behind%2C%20green%20moss%20cliffs%2C%20person%20walking%20behind%20the%20cascade%2C%20dramatic%20sky&width=600&height=450&seq=iceland-g2&orientation=landscape',
      'https://readdy.ai/api/search-image?query=Iceland%20glacier%20ice%20cave%20with%20intense%20blue%20translucent%20ice%20walls%2C%20natural%20light%20filtering%20through%2C%20frozen%20ground%2C%20adventure%20exploration&width=600&height=450&seq=iceland-g3&orientation=landscape',
      'https://readdy.ai/api/search-image?query=Icelandic%20horses%20with%20thick%20fur%20in%20green%20lupine%20field%2C%20snowy%20mountains%20background%2C%20curious%20expression%2C%20golden%20summer%20light&width=600&height=450&seq=iceland-g4&orientation=landscape',
    ],
    transport: [
      { type: 'Avión', icon: 'ri-flight-takeoff-line', description: 'Vuelo al Aeropuerto de Keflavík (KEF), a 45 min de Reikiavik. Conexiones desde Europa y Norteamérica.', priceRange: '$400 - $900 USD', link: 'https://www.skyscanner.com/transport/flights/to/kef/' },
      { type: 'Coche de alquiler', icon: 'ri-car-line', description: 'La mejor forma de explorar Islandia. Recorre la Ring Road (ruta 1) que rodea toda la isla. Imprescindible vehículo 4x4 en invierno.', priceRange: '$70 - $200 USD/día', link: 'https://www.rentalcars.com/es/city/is/reykjavik/' },
      { type: 'Excursiones guiadas', icon: 'ri-bus-line', description: 'Tours organizados en minibús o superjeep para ver auroras, glaciares o la costa sur. Guías expertos incluidos.', priceRange: '$80 - $250 USD', link: 'https://www.getyourguide.com/reykjavik-l30/tours-tc1/' },
      { type: 'Autobús local', icon: 'ri-bus-line', description: 'Strætó conecta Reikiavik y alrededores. Limitado fuera de la capital. No es práctico para explorar la isla completa.', priceRange: '$5 - $15 USD', link: 'https://www.straeto.is/en' },
    ],
    accommodation: [
      { name: 'Hotel boutique en Reikiavik', type: 'Diseño nórdico', description: 'Hoteles con diseño escandinavo minimalista en el centro de la capital. Cerca de cafeterías, tiendas y vida nocturna.', priceRange: '$150 - $300 USD/noche', rating: 4.6, link: 'https://www.booking.com/searchresults.html?ss=Reykjavik%2C+Iceland' },
      { name: 'Guesthouse rural', type: 'Encanto local', description: 'Casas de huéspedes en granjas y pueblos por la Ring Road. Desayuno casero y anfitriones que te cuentan los secretos de la zona.', priceRange: '$80 - $150 USD/noche', rating: 4.5, link: 'https://www.booking.com/searchresults.html?ss=Iceland&nflt=ht_id%3D219' },
      { name: 'Hotel de lujo con spa', type: 'Relax premium', description: 'Hoteles con spa geotérmico y vistas a paisajes imposibles. Perfectos para noches de relax tras un día de aventura.', priceRange: '$300 - $600 USD/noche', rating: 4.8, link: 'https://www.booking.com/searchresults.html?ss=Iceland&nflt=ht_id%3D204' },
    ],
    food: [
      { name: 'Marisquería local', type: 'Pescado fresco', description: 'El bacalao, el salmón y el langostino islandés están entre los mejores del mundo. Preparaciones simples que respetan el producto.', priceRange: '$25 - $45 USD', mustTry: 'Sopa de langostino, bacalao fresco, fish and chips islandés', link: 'https://www.tripadvisor.com/Restaurants-g189970-Reykjavik_Capital_Region.html' },
      { name: 'Puesto de perritos calientes', type: 'Street food', description: 'El Bæjarins Beztu Pylsur de Reikiavik es legendario. Perritos calientes de cordero con cebolla crujiente, ketchup y mostaza dulce.', priceRange: '$3 - $5 USD', mustTry: 'Hot dog con todo (eina með öllu)', link: 'https://www.tripadvisor.com/Restaurant_Review-g189970-d1234567-Reviews-Baejarins_Beztu_Pylsur-Reykjavik_Capital_Region.html' },
      { name: 'Cafetería acogedora', type: 'Pausa cálida', description: 'Los islandeses son grandes consumidores de café. Cafeterías con diseño nórdico, bollería casera y ambiente acogedor para días fríos.', priceRange: '$5 - $10 USD', mustTry: 'Café con leche, kleina (rosquilla islandesa), pastel de arándanos', link: 'https://www.tripadvisor.com/Restaurants-g189970-c10639-Reykjavik_Capital_Region.html' },
    ],
    activities: [
      { name: 'Auroras boreales', type: 'Fenómeno natural', description: 'La experiencia más mágica de Islandia. De septiembre a marzo, sal a cazar auroras en la oscuridad de la noche islandesa.', duration: '3-5 horas', difficulty: 'Fácil', link: 'https://www.getyourguide.com/reykjavik-l30/northern-lights-tours-tc62/' },
      { name: 'Golden Circle', type: 'Ruta clásica', description: 'El recorrido imprescindible: Parque Nacional Thingvellir, géiseres de Geysir y Strokkur, y la majestuosa cascada Gullfoss.', duration: 'Día completo', difficulty: 'Fácil', link: 'https://www.getyourguide.com/reykjavik-l30/golden-circle-tours-tc59/' },
      { name: 'Caminata glaciar', type: 'Aventura', description: 'Camina sobre glaciares milenarios con crampones y guía experto. Hielo azul profundo y formaciones imposibles.', duration: '3-4 horas', difficulty: 'Moderada', link: 'https://www.getyourguide.com/reykjavik-l30/glacier-hiking-tc75/' },
      { name: 'Blue Lagoon', type: 'Spa geotermal', description: 'Relájate en aguas termales color azul lechoso rodeado de lava negra. Mascarilla de sílice incluida. Reserva indispensable.', duration: '2-3 horas', difficulty: 'Fácil', link: 'https://www.getyourguide.com/blue-lagoon-l3373/tickets-tc107/' },
      { name: 'Cascadas de la costa sur', type: 'Naturaleza', description: 'Seljalandsfoss, Skógafoss, Reynisfjara (playa de arena negra). Una ruta de cascadas y paisajes épicos.', duration: 'Día completo', difficulty: 'Fácil', link: 'https://www.getyourguide.com/reykjavik-l30/south-coast-tours-tc60/' },
    ],
    budget: [
      { category: 'Alojamiento', icon: 'ri-hotel-line', low: '$60-120', mid: '$150-280', high: '$300-600' },
      { category: 'Comida', icon: 'ri-restaurant-line', low: '$15-25', mid: '$30-55', high: '$60-120' },
      { category: 'Transporte', icon: 'ri-bus-line', low: '$10-20', mid: '$70-150', high: '$150-300' },
      { category: 'Actividades', icon: 'ri-ticket-line', low: '$0-30', mid: '$60-150', high: '$150-350' },
      { category: 'Total diario', icon: 'ri-money-dollar-circle-line', low: '$85-195', mid: '$310-635', high: '$660-1370' },
    ],
    mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d17457.872363484515!2d-21.9639718772105!3d64.14658198576015!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48d674b9eedb97c9%3A0x9f5f0a9256b27!2sReykjavik%2C+Iceland!5e0!3m2!1sen!2sus!4v1689000000000',
  },
  {
    id: 'argentina',
    name: 'Argentina',
    country: 'Argentina',
    continent: 'Sudamérica',
    description: 'De los glaciares patagónicos a la pasión del tango en Buenos Aires, Argentina es un país de contrastes que se vive con los cinco sentidos.',
    longDescription: 'Argentina es un país que te atrapa desde el primer momento con su intensidad y diversidad. Buenos Aires, la capital porteña, seduce con sus cafés centenarios, el tango que se baila en San Telmo, la arquitectura europea de la Recoleta y la energía inagotable de Palermo. Pero Argentina es mucho más: al sur, la Patagonia despliega glaciares monumentales como el Perito Moreno que se desmorona en lagos turquesa, montañas nevadas en Bariloche, y la mística ruta 40 que atraviesa paisajes infinitos. Al norte, las Cataratas del Iguazú —una de las siete maravillas naturales del mundo— rugen en medio de la selva subtropical, y los viñedos de Mendoza producen algunos de los mejores Malbec del planeta al pie de los Andes.',
    rating: 4.7,
    reviewCount: 2891,
    price: 'Desde $1,600 USD',
    duration: '10 días recomendados',
    bestTime: 'Octubre - Marzo para la Patagonia, Marzo - Mayo y Septiembre - Noviembre para Buenos Aires, todo el año para el norte.',
    climate: 'Muy variado: subtropical en el norte (Iguazú), templado en Buenos Aires (10-30°C), árido en Mendoza, y frío en la Patagonia (-5 a 15°C).',
    language: 'Español',
    currency: 'Peso argentino (ARS)',
    timezone: 'UTC-3',
    tags: ['Naturaleza', 'Gastronomía', 'Cultura', 'Aventura'],
    heroImage: 'https://readdy.ai/api/search-image?query=Perito%20Moreno%20glacier%20in%20Patagonia%20Argentina%20with%20massive%20blue%20ice%20wall%20calving%20into%20turquoise%20lake%20water%2C%20dramatic%20Patagonian%20landscape%2C%20snow-capped%20Andes%20mountains%20in%20background%2C%20bright%20sunny%20day%2C%20travel%20photography&width=1600&height=700&seq=detail-argentina-hero&orientation=landscape',
    gallery: [
      'https://readdy.ai/api/search-image?query=Buenos%20Aires%20Argentina%20colorful%20La%20Boca%20neighborhood%20Caminito%20street%20with%20tango%20dancers%2C%20vibrant%20painted%20houses%20in%20yellow%20blue%20and%20red%2C%20street%20art%2C%20sunny%20afternoon&width=600&height=450&seq=argentina-g1&orientation=landscape',
      'https://readdy.ai/api/search-image?query=Iguazu%20Falls%20Argentina%20side%20panoramic%20view%20with%20massive%20waterfalls%20surrounded%20by%20lush%20green%20jungle%2C%20rainbow%20in%20mist%2C%20Devil%5Cs%20Throat%20cascade%2C%20dramatic%20natural%20wonder&width=600&height=450&seq=argentina-g2&orientation=landscape',
      'https://readdy.ai/api/search-image?query=Mendoza%20Argentina%20vineyard%20with%20Malbec%20grapes%20at%20sunset%2C%20Andes%20mountains%20silhouette%20in%20background%2C%20wine%20glasses%20on%20wooden%20table%2C%20golden%20light&width=600&height=450&seq=argentina-g3&orientation=landscape',
      'https://readdy.ai/api/search-image?query=Bariloche%20Argentina%20Lake%20Nahuel%20Huapi%20with%20snow-capped%20mountains%2C%20Cerro%20Catedral%2C%20autumn%20colors%2C%20Swiss-style%20architecture%2C%20alpine%20landscape&width=600&height=450&seq=argentina-g4&orientation=landscape',
    ],
    transport: [
      { type: 'Avión internacional', icon: 'ri-flight-takeoff-line', description: 'Vuelo al Aeropuerto Internacional de Ezeiza (EZE) en Buenos Aires. Conexiones directas desde las principales ciudades de América y Europa.', priceRange: '$500 - $1,200 USD', link: 'https://www.skyscanner.com/transport/flights/to/buea/' },
      { type: 'Vuelos internos', icon: 'ri-flight-takeoff-line', description: 'Argentina es enorme. Vuelos domésticos de Aerolíneas Argentinas o low-cost (Flybondi, JetSMART) para moverte entre Buenos Aires, Patagonia y el norte.', priceRange: '$60 - $250 USD', link: 'https://www.aerolineas.com.ar/' },
      { type: 'Autobús de larga distancia', icon: 'ri-bus-line', description: 'Micros con asientos cama para viajes largos. Excelente calidad, cena incluida y paisajes increíbles desde la ventana.', priceRange: '$30 - $120 USD', link: 'https://www.plataforma10.com.ar/' },
      { type: 'Transporte urbano', icon: 'ri-subway-line', description: 'Buenos Aires tiene un extenso sistema de subte y colectivos. Bariloche y Mendoza son caminables. Para la Patagonia, alquila un auto.', priceRange: '$0.50 - $5 USD' },
    ],
    accommodation: [
      { name: 'Hotel boutique en Palermo', type: 'Trendy y moderno', description: 'Hoteles con diseño vanguardista en el barrio más cool de Buenos Aires. Rodeado de bares, restaurantes y vida nocturna.', priceRange: '$100 - $250 USD/noche', rating: 4.6, link: 'https://www.booking.com/searchresults.html?ss=Palermo%2C+Buenos+Aires' },
      { name: 'Estancia patagónica', type: 'Experiencia rural', description: 'Antiguas haciendas convertidas en hoteles de lujo en medio de la estepa patagónica. Cabalgatas, avistaje de fauna y cenas con cordero patagónico.', priceRange: '$300 - $800 USD/noche', rating: 4.9, link: 'https://www.booking.com/searchresults.html?ss=Patagonia%2C+Argentina&nflt=ht_id%3D204' },
      { name: 'Hostel mochilero', type: 'Económico y social', description: 'Argentina tiene cultura mochilera. Hostels bien equipados en todas las ciudades con desayuno y actividades grupales incluidas.', priceRange: '$12 - $30 USD/noche', rating: 4.3, link: 'https://www.booking.com/searchresults.html?ss=Argentina&nflt=ht_id%3D203' },
      { name: 'Cabaña en Bariloche', type: 'Alpino y acogedor', description: 'Cabañas de madera con vista al lago Nahuel Huapi. Chimenea, cocina equipada y el aroma a pino de los bosques patagónicos.', priceRange: '$80 - $180 USD/noche', rating: 4.7, link: 'https://www.booking.com/searchresults.html?ss=Bariloche%2C+Argentina' },
    ],
    food: [
      { name: 'Parrilla tradicional', type: 'Asado argentino', description: 'El ritual sagrado argentino: cortes de carne premium cocinados lentamente a la parrilla con solo sal. Bife de chorizo, entraña, vacío y chinchulines.', priceRange: '$15 - $35 USD', mustTry: 'Bife de chorizo jugoso, provoleta, choripán', link: 'https://www.tripadvisor.com/Restaurants-g312741-c10654-Buenos_Aires_Capital_Federal_District.html' },
      { name: 'Café notable', type: 'Historia y cultura', description: 'Cafés centenarios como Tortoni o Las Violetas. Medialunas, café con leche y submarino en ambientes que respiraron tango y literatura.', priceRange: '$3 - $10 USD', mustTry: 'Café con leche con medialunas, submarino, churros con chocolate', link: 'https://www.tripadvisor.com/Restaurants-g312741-c10639-Buenos_Aires_Capital_Federal_District.html' },
      { name: 'Bodega mendocina', type: 'Alta cocina', description: 'Almuerzos de varios pasos maridados con Malbec entre viñedos y los Andes. Ingredientes de estación con toques modernos.', priceRange: '$40 - $90 USD', mustTry: 'Menú de pasos con Malbec, empanadas mendocinas, cordero a las brasas', link: 'https://www.tripadvisor.com/Restaurants-g312781-Mendoza_Province_of_Mendoza_Cuyo.html' },
      { name: 'Heladería artesanal', type: 'Dulce pasión', description: 'Argentina tiene el mejor helado del mundo fuera de Italia. Cremoso, intenso y con sabores como dulce de leche, sambayón y tramontana.', priceRange: '$3 - $8 USD', mustTry: 'Dulce de leche granizado, sambayón, chocolate amargo', link: 'https://www.tripadvisor.com/Restaurants-g312741-c10646-Buenos_Aires_Capital_Federal_District.html' },
    ],
    activities: [
      { name: 'Perito Moreno', type: 'Naturaleza', description: 'Camina por las pasarelas frente al glaciar más famoso del mundo. Escucha el trueno del hielo al desprenderse. Navegación opcional hasta la pared de hielo.', duration: 'Día completo', difficulty: 'Fácil', link: 'https://www.getyourguide.com/el-calafate-l335/perito-moreno-glacier-tours-tc58/' },
      { name: 'Cataratas del Iguazú', type: 'Maravilla natural', description: 'Explora los senderos del Parque Nacional Iguazú, camina hasta la Garganta del Diablo y siente la fuerza del agua bajo tus pies.', duration: '2 días recomendados', difficulty: 'Fácil', link: 'https://www.getyourguide.com/puerto-iguazu-l948/iguazu-falls-tours-tc56/' },
      { name: 'Tour de tango en Buenos Aires', type: 'Cultura', description: 'Clase de tango para principiantes, paseo por las milongas de San Telmo y cena show en una casa de tango tradicional.', duration: '4-5 horas', difficulty: 'Fácil', link: 'https://www.getyourguide.com/buenos-aires-l7/tango-shows-tc127/' },
      { name: 'Ruta de los 7 Lagos', type: 'Road trip', description: 'Uno de los recorridos en auto más bellos del mundo entre San Martín de los Andes y Villa La Angostura. Lagos cristalinos, bosques y montañas.', duration: 'Día completo', difficulty: 'Fácil', link: 'https://www.rentalcars.com/es/city/ar/san-carlos-de-bariloche/' },
      { name: 'Bodegas de Mendoza', type: 'Gastronomía', description: 'Recorre los viñedos de Luján de Cuyo y el Valle de Uco. Cata de Malbec, almuerzo gourmet y paisajes andinos de fondo.', duration: 'Día completo', difficulty: 'Fácil', link: 'https://www.getyourguide.com/mendoza-l331/wine-tasting-tours-tc53/' },
      { name: 'Cerro Catedral', type: 'Aventura', description: 'El centro de esquí más grande de Sudamérica en invierno. En verano, senderismo y mountain bike con vistas increíbles al lago Nahuel Huapi.', duration: 'Día completo', difficulty: 'Moderada', link: 'https://www.getyourguide.com/bariloche-l901/cerro-catedral-tours-tc142/' },
    ],
    budget: [
      { category: 'Alojamiento', icon: 'ri-hotel-line', low: '$12-35', mid: '$80-200', high: '$250-500+' },
      { category: 'Comida', icon: 'ri-restaurant-line', low: '$8-15', mid: '$20-40', high: '$45-100' },
      { category: 'Transporte', icon: 'ri-bus-line', low: '$5-15', mid: '$30-80', high: '$100-300' },
      { category: 'Actividades', icon: 'ri-ticket-line', low: '$0-15', mid: '$25-60', high: '$80-200' },
      { category: 'Total diario', icon: 'ri-money-dollar-circle-line', low: '$25-80', mid: '$155-380', high: '$475-1100' },
    ],
    mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2964153.462956123!2d-66.24804014069268!3d-38.41609749542609!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95a334d38361d5dd%3A0xe0d1cafb3b9d6e7e!2sArgentina!5e0!3m2!1sen!2sus!4v1689000000000',
  },
  {
    id: 'butan',
    name: 'Bután',
    country: 'Bután',
    continent: 'Asia',
    description: 'El último reino del Himalaya: monasterios suspendidos en acantilados, naturaleza intacta y el país que mide la Felicidad Nacional Bruta.',
    longDescription: 'Bután es un pequeño reino enclavado en el corazón del Himalaya que parece sacado de un sueño. Es el único país del mundo que mide su éxito en Felicidad Nacional Bruta en lugar de PIB, y se nota: aquí la espiritualidad budista impregna cada aspecto de la vida. El icónico monasterio Tigre Nest (Taktsang) se aferra milagrosamente a un acantilado a 3,120 metros de altura, los dzongs —fortalezas monásticas— dominan los valles con su arquitectura blanca y roja, y las banderas de oración ondean al viento esparciendo bendiciones por las montañas. Bután limita el turismo mediante una tarifa diaria que incluye todo, garantizando una experiencia auténtica sin masificaciones. Sus paisajes van desde bosques subtropicales hasta picos nevados de más de 7,000 metros, con una biodiversidad asombrosa.',
    rating: 4.9,
    reviewCount: 726,
    price: 'Desde $2,500 USD (incluye tarifa diaria obligatoria de $100-250 USD)',
    duration: '8 días recomendados',
    bestTime: 'Marzo - Mayo (primavera, rododendros en flor) y Septiembre - Noviembre (cielo despejado, festivales).',
    climate: 'Varía con la altitud: subtropical en el sur, templado en los valles centrales (15-28°C), alpino en el norte. Monzón de junio a agosto.',
    language: 'Dzongkha',
    currency: 'Ngultrum butanés (BTN) y rupia india (INR)',
    timezone: 'UTC+6',
    tags: ['Cultura', 'Espiritualidad', 'Naturaleza', 'Historia'],
    heroImage: 'https://readdy.ai/api/search-image?query=Bhutan%20Taktsang%20Monastery%20Tiger%20Nest%20clinging%20to%20dramatic%20vertical%20cliff%20face%20in%20Paro%20valley%2C%20Himalayan%20mountains%20with%20prayer%20flags%20in%20foreground%2C%20misty%20morning%20atmosphere%2C%20golden%20sunlight%2C%20spiritual%20travel%20photography&width=1600&height=700&seq=detail-bhutan-hero&orientation=landscape',
    gallery: [
      'https://readdy.ai/api/search-image?query=Punakha%20Dzong%20Bhutan%20fortress%20monastery%20with%20purple%20jacaranda%20trees%20in%20bloom%2C%20white%20walls%20and%20red%20roofs%2C%20reflection%20in%20river%2C%20Himalayan%20valley&width=600&height=450&seq=bhutan-g1&orientation=landscape',
      'https://readdy.ai/api/search-image?query=Bhutanese%20Buddhist%20monks%20in%20red%20robes%20walking%20across%20wooden%20bridge%20with%20prayer%20flags%20fluttering%2C%20green%20valley%2C%20Himalayan%20mountains%20background%2C%20spiritual%20atmosphere&width=600&height=450&seq=bhutan-g2&orientation=landscape',
      'https://readdy.ai/api/search-image?query=Traditional%20Bhutanese%20festival%20dance%20with%20colorful%20masks%20and%20silk%20costumes%2C%20dzong%20courtyard%2C%20crowd%20of%20locals%20in%20traditional%20dress%2C%20vibrant%20cultural%20scene&width=600&height=450&seq=bhutan-g3&orientation=landscape',
      'https://readdy.ai/api/search-image?query=Bhutan%20Himalayas%20Dochula%20Pass%20with%20108%20memorial%20chortens%20white%20stupas%2C%20snow-capped%20mountain%20peaks%20on%20horizon%2C%20prayer%20flags%2C%20clear%20blue%20sky%2C%20panoramic%20view&width=600&height=450&seq=bhutan-g4&orientation=landscape',
    ],
    transport: [
      { type: 'Avión', icon: 'ri-flight-takeoff-line', description: 'Vuelo al Aeropuerto Internacional de Paro (PBH) —uno de los aterrizajes más espectaculares del mundo—, solo operado por Druk Air y Bhutan Airlines desde Bangkok, Delhi, Katmandú o Singapur.', priceRange: '$600 - $1,200 USD', link: 'https://www.drukair.com.bt/' },
      { type: 'Vehículo con guía', icon: 'ri-car-line', description: 'El turismo independiente no está permitido. Viajarás con guía y conductor privado incluido en la tarifa diaria obligatoria.', priceRange: 'Incluido en tarifa diaria' },
      { type: 'Trekking', icon: 'ri-walk-line', description: 'Bután es un paraíso del trekking. Rutas de varios días como el Druk Path Trek o el Snowman Trek (una de las más difíciles del mundo).', priceRange: 'Incluido en paquete', link: 'https://www.getyourguide.com/bhutan-l80616/trekking-tc75/' },
    ],
    accommodation: [
      { name: 'Lodge de lujo', type: 'Cinco estrellas himalayo', description: 'Cadenas como Aman, Six Senses o COMO ofrecen alojamientos espectaculares con diseño butanés y vistas panorámicas del Himalaya.', priceRange: '$800 - $2,000 USD/noche', rating: 4.9, link: 'https://www.booking.com/searchresults.html?ss=Bhutan&nflt=ht_id%3D204' },
      { name: 'Hotel boutique butanés', type: 'Encanto local', description: 'Hoteles de gestión familiar con arquitectura tradicional, madera tallada, pinturas budistas y jardines llenos de flores.', priceRange: '$150 - $300 USD/noche', rating: 4.7, link: 'https://www.booking.com/searchresults.html?ss=Bhutan' },
      { name: 'Granja familiar', type: 'Inmersión cultural', description: 'Alojamiento en casas de familia en aldeas rurales. Habitaciones sencillas, comida casera y la oportunidad de vivir la vida cotidiana butanesa.', priceRange: '$40 - $80 USD/noche', rating: 4.5, link: 'https://www.airbnb.com/s/Bhutan/homes' },
    ],
    food: [
      { name: 'Restaurante tradicional', type: 'Cocina butanesa', description: 'La gastronomía local gira en torno al arroz rojo, los chiles y el queso. Ema datshi (chiles con queso) es el plato nacional, adictivo y sorprendente.', priceRange: '$10 - $20 USD', mustTry: 'Ema datshi, momos de verduras, arroz rojo, té con mantequilla', link: 'https://www.tripadvisor.com/Restaurants-g293844-Bhutan.html' },
      { name: 'Cena en granja', type: 'Experiencia cultural', description: 'Cena preparada por una familia local con ingredientes de su huerta. Platos caseros, explicaciones de cada preparación y la calidez de la hospitalidad butanesa.', priceRange: '$15 - $25 USD', mustTry: 'Phaksha paa (cerdo con chiles), jasha maroo (pollo especiado), suja (té salado)', link: 'https://www.getyourguide.com/bhutan-l80616/cooking-classes-tc20/' },
      { name: 'Hotel internacional', type: 'Opción suave', description: 'La mayoría de hoteles ofrecen buffets con platos butaneses, indios y occidentales para todos los paladares.', priceRange: 'Incluido en tarifa', mustTry: 'Curry de verduras del Himalaya, dal, pan naan recién horneado' },
    ],
    activities: [
      { name: 'Taktsang (Nido del Tigre)', type: 'Icono espiritual', description: 'La caminata más emblemática de Bután: 2-3 horas de ascenso hasta el monasterio colgado en el acantilado. El esfuerzo vale cada gota de sudor.', duration: '5-7 horas', difficulty: 'Moderada', link: 'https://www.getyourguide.com/paro-l80617/taktsang-monastery-tours-tc137/' },
      { name: 'Festival Tsechu', type: 'Cultura viva', description: 'Festivales budistas con danzas sagradas de máscaras que narran historias milenarias. Los locales visten sus mejores galas y el ambiente es mágico.', duration: '2-3 días', difficulty: 'Fácil', link: 'https://www.getyourguide.com/bhutan-l80616/festivals-tc128/' },
      { name: 'Dzongs y templos', type: 'Arquitectura sagrada', description: 'Visita los dzongs de Paro, Punakha y Thimphu. Fortalezas que funcionan como centros administrativos y monásticos con una arquitectura imponente.', duration: '2-3 horas c/u', difficulty: 'Fácil', link: 'https://www.getyourguide.com/bhutan-l80616/temple-tours-tc24/' },
      { name: 'Meditación con monjes', type: 'Bienestar', description: 'Sesión privada de meditación guiada por monjes budistas en un monasterio. Aprende técnicas de respiración y mindfulness himalayo.', duration: '1-2 horas', difficulty: 'Fácil', link: 'https://www.getyourguide.com/bhutan-l80616/meditation-tc159/' },
      { name: 'Trekking por el Himalaya', type: 'Aventura', description: 'Rutas de varios días atravesando bosques de rododendros, pueblos remotos y pasos de montaña con vistas a los picos más altos del planeta.', duration: '3-7 días', difficulty: 'Moderada a Difícil', link: 'https://www.getyourguide.com/bhutan-l80616/trekking-tc75/' },
    ],
    budget: [
      { category: 'Alojamiento', icon: 'ri-hotel-line', low: '$40-80', mid: '$150-300', high: '$500-1500+' },
      { category: 'Comida', icon: 'ri-restaurant-line', low: 'Incluido', mid: 'Incluido', high: '$30-60' },
      { category: 'Tarifa diaria', icon: 'ri-passport-line', low: '$100-200', mid: '$200-250', high: '$250+' },
      { category: 'Actividades', icon: 'ri-ticket-line', low: 'Incluido', mid: 'Incluido', high: '$50-150' },
      { category: 'Total diario', icon: 'ri-money-dollar-circle-line', low: '$140-280', mid: '$350-550', high: '$830-1960' },
    ],
    mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d28363.123333333334!2d89.63333333333334!3d27.466666666666665!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39e0a5b5b5b5b5b5%3A0x5b5b5b5b5b5b5b5b!2sBhutan!5e0!3m2!1sen!2sus!4v1689000000000',
  },
  {
    id: 'rajasthan',
    name: 'Rajastán',
    country: 'India',
    continent: 'Asia',
    description: 'La tierra de los maharajás: fuertes majestuosos, palacios de cuento, desiertos dorados y el caos más hermoso del planeta.',
    longDescription: 'Rajastán es el sueño indio hecho realidad: la tierra de los reyes donde cada ciudad parece salida de un cuento de Las Mil y Una Noches. Jaipur, la Ciudad Rosa, deslumbra con el Hawa Mahal —el Palacio de los Vientos— y el fuerte Amber dominando las colinas. En Jodhpur, la Ciudad Azul, las casas pintadas de añil crean un mosaico hipnótico bajo el imponente fuerte Mehrangarh. Udaipur, la Venecia del Este, flota sobre lagos con palacios de mármol blanco que reflejan en el agua. Y en el desierto del Thar, las dunas de Jaisalmer brillan doradas al atardecer mientras los camellos recortan su silueta contra el sol. Rajastán es también su gente, sus saris de colores imposibles, su comida especiada, sus festivales y una espiritualidad que se respira en cada templo.',
    rating: 4.6,
    reviewCount: 2105,
    price: 'Desde $1,200 USD',
    duration: '10 días recomendados',
    bestTime: 'Octubre - Marzo. Clima ideal con temperaturas agradables (15-28°C). Evitar mayo-junio por el calor extremo (45°C+).',
    climate: 'Semiárido y desértico. Inviernos frescos (10-25°C), veranos extremadamente calurosos (35-48°C). Monzón moderado julio-septiembre.',
    language: 'Hindi, Inglés y dialectos locales (Marwari, Mewari)',
    currency: 'Rupia india (INR)',
    timezone: 'UTC+5:30',
    tags: ['Cultura', 'Historia', 'Aventura', 'Fotografía'],
    heroImage: 'https://readdy.ai/api/search-image?query=Jaipur%20Rajasthan%20India%20Hawa%20Mahal%20Palace%20of%20Winds%20at%20sunrise%20with%20warm%20golden%20light%20on%20pink%20sandstone%20facade%2C%20street%20life%20below%20with%20rickshaws%20and%20locals%2C%20dramatic%20sky%2C%20travel%20photography&width=1600&height=700&seq=detail-rajasthan-hero&orientation=landscape',
    gallery: [
      'https://readdy.ai/api/search-image?query=Jodhpur%20India%20Blue%20City%20panoramic%20view%20from%20Mehrangarh%20Fort%2C%20hundreds%20of%20blue%20painted%20houses%2C%20massive%20fortress%20walls%2C%20golden%20afternoon%20light%2C%20Rajasthan&width=600&height=450&seq=rajasthan-g1&orientation=landscape',
      'https://readdy.ai/api/search-image?query=Udaipur%20India%20Lake%20Pichola%20with%20Taj%20Lake%20Palace%20white%20marble%20hotel%20floating%20on%20water%2C%20City%20Palace%20in%20background%2C%20sunset%20golden%20light%20reflecting%20on%20lake&width=600&height=450&seq=rajasthan-g2&orientation=landscape',
      'https://readdy.ai/api/search-image?query=Jaisalmer%20Rajasthan%20India%20camel%20safari%20at%20sunset%20in%20Thar%20Desert%2C%20golden%20sand%20dunes%2C%20silhouettes%20of%20camels%20and%20riders%2C%20orange%20and%20purple%20sky%2C%20traditional%20turbans&width=600&height=450&seq=rajasthan-g3&orientation=landscape',
      'https://readdy.ai/api/search-image?query=Rajasthani%20thali%20traditional%20Indian%20food%20with%20colorful%20curries%2C%20dal%20baati%20churma%2C%20naan%20bread%2C%20served%20on%20silver%20platter%2C%20vibrant%20spices%20and%20garnishes&width=600&height=450&seq=rajasthan-g4&orientation=landscape',
    ],
    transport: [
      { type: 'Avión', icon: 'ri-flight-takeoff-line', description: 'Vuelo internacional a Delhi (DEL) o Bombay (BOM), luego vuelo doméstico a Jaipur (JAI), Jodhpur (JDH) o Udaipur (UDR).', priceRange: '$500 - $1,000 USD', link: 'https://www.skyscanner.com/transport/flights/to/jai/' },
      { type: 'Tren', icon: 'ri-train-line', description: 'La red ferroviaria india conecta todas las ciudades de Rajastán. Trenes nocturnos con literas: una experiencia en sí misma. Reserva anticipada.', priceRange: '$5 - $30 USD', link: 'https://www.irctc.co.in/' },
      { type: 'Coche con conductor', icon: 'ri-car-line', description: 'La forma más cómoda y flexible. Conductor privado que te lleva de ciudad en ciudad por $40-60 USD al día. Recomendadísimo.', priceRange: '$40 - $60 USD/día', link: 'https://www.getyourguide.com/rajasthan-l2424/private-drivers-tc131/' },
      { type: 'Tuk-tuk / Rickshaw', icon: 'ri-motorbike-line', description: 'Para moverte dentro de las ciudades. Negocia el precio antes de subir. Uber y Ola funcionan en Jaipur y ciudades grandes.', priceRange: '$1 - $5 USD' },
    ],
    accommodation: [
      { name: 'Palacio heritage', type: 'Sueño real', description: 'Antiguos palacios y havelis de maharajás convertidos en hoteles. Dormir entre mármol, frescos y jardines de ensueño. Una experiencia que justifica el viaje.', priceRange: '$150 - $500 USD/noche', rating: 4.8, link: 'https://www.booking.com/searchresults.html?ss=Rajasthan&nflt=ht_id%3D219' },
      { name: 'Hotel boutique en el fuerte', type: 'Vistas y encanto', description: 'Hoteles dentro o junto a los fuertes con vistas panorámicas de las ciudades. Terrazas para cenar bajo las estrellas.', priceRange: '$80 - $200 USD/noche', rating: 4.6, link: 'https://www.booking.com/searchresults.html?ss=Rajasthan%2C+India' },
      { name: 'Guesthouse familiar', type: 'Económico y auténtico', description: 'Habitaciones en casas de familia con comida casera y azoteas con vistas. La hospitalidad india brilla en estos alojamientos.', priceRange: '$10 - $30 USD/noche', rating: 4.4, link: 'https://www.booking.com/searchresults.html?ss=Rajasthan&nflt=ht_id%3D203' },
      { name: 'Campamento de lujo en el desierto', type: 'Aventura premium', description: 'Tiendas de campaña de lujo en medio de las dunas del Thar. Cena bajo las estrellas, música tradicional y atardeceres inolvidables.', priceRange: '$200 - $400 USD/noche', rating: 4.7, link: 'https://www.booking.com/searchresults.html?ss=Jaisalmer&nflt=ht_id%3D204' },
    ],
    food: [
      { name: 'Thali tradicional', type: 'Cocina rajastaní', description: 'Bandeja metálica con pequeñas porciones de curries, dal, verduras, pan, arroz y dulces. Cada bocado es una explosión de especias.', priceRange: '$3 - $8 USD', mustTry: 'Dal baati churma, gatte ki sabzi, laal maas (si toleras el picante)', link: 'https://www.tripadvisor.com/Restaurants-g297665-Rajasthan.html' },
      { name: 'Puesto callejero', type: 'Street food', description: 'Kachoris recién fritas, samosas crujientes, chaat con tamarindo y yogur. La comida callejera india es un viaje gastronómico sin igual.', priceRange: '$0.50 - $3 USD', mustTry: 'Pyaaz kachori, samosa, pani puri, masala chai', link: 'https://www.tripadvisor.com/Restaurants-g297665-c10653-Rajasthan.html' },
      { name: 'Cena en azotea', type: 'Ambiente mágico', description: 'Restaurantes en terrazas con vista a los fuertes y lagos iluminados. Cocina india e internacional en un ambiente de cuento.', priceRange: '$8 - $20 USD', mustTry: 'Curry de cordero, palak paneer, naan de ajo, lassi de mango', link: 'https://www.tripadvisor.com/Restaurants-g297665-zfp10907222-Rajasthan.html' },
    ],
    activities: [
      { name: 'Fuerte Amber en elefante', type: 'Experiencia real', description: 'Sube al majestuoso fuerte Amber de Jaipur como los antiguos maharajás (ahora en jeep o a pie). Salones de espejos, patios y vistas épicas.', duration: '3-4 horas', difficulty: 'Fácil', link: 'https://www.getyourguide.com/amber-fort-l3367/tours-tc1/' },
      { name: 'Safari en camello por el Thar', type: 'Aventura', description: 'Cabalga en camello por las dunas doradas de Jaisalmer al atardecer. Cena junto a la fogata, música rajastaní y noche bajo las estrellas.', duration: 'Medio día a 2 días', difficulty: 'Fácil', link: 'https://www.getyourguide.com/jaisalmer-l438/camel-safaris-tc57/' },
      { name: 'Paseo en bote por Udaipur', type: 'Romántico', description: 'Navega por el lago Pichola al atardecer pasando frente al Taj Lake Palace y el City Palace. La vista más romántica de la India.', duration: '1 hora', difficulty: 'Fácil', link: 'https://www.getyourguide.com/udaipur-l429/lake-pichola-boat-tours-tc108/' },
      { name: 'Mercados y bazares', type: 'Compras', description: 'Explora los bazares de Jaipur (Johari Bazaar), Jodhpur (Sardar Market) y Udaipur. Telas, joyas, especias, artesanía. El arte del regateo es obligatorio.', duration: 'Medio día', difficulty: 'Fácil' },
      { name: 'Clase de cocina india', type: 'Gastronomía', description: 'Aprende los secretos de las especias, el curry y el pan naan con una familia local. Incluye visita al mercado y comida de lo preparado.', duration: '3-4 horas', difficulty: 'Fácil', link: 'https://www.getyourguide.com/jaipur-l331/cooking-classes-tc20/' },
      { name: 'Fuerte Mehrangarh al atardecer', type: 'Historia', description: 'Recorre uno de los fuertes más impresionantes de la India. Museos, patios, vistas de la Ciudad Azul y un atardecer que te deja sin palabras.', duration: '3-4 horas', difficulty: 'Fácil', link: 'https://www.getyourguide.com/mehrangarh-fort-l3368/tours-tc1/' },
    ],
    budget: [
      { category: 'Alojamiento', icon: 'ri-hotel-line', low: '$10-30', mid: '$60-180', high: '$200-500' },
      { category: 'Comida', icon: 'ri-restaurant-line', low: '$3-10', mid: '$10-25', high: '$25-60' },
      { category: 'Transporte', icon: 'ri-bus-line', low: '$5-15', mid: '$40-80', high: '$80-200' },
      { category: 'Actividades', icon: 'ri-ticket-line', low: '$0-10', mid: '$15-50', high: '$60-200' },
      { category: 'Total diario', icon: 'ri-money-dollar-circle-line', low: '$18-65', mid: '$125-335', high: '$365-960' },
    ],
    mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7279108.212345678!2d70.12345678901234!3d26.123456789012345!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396a3c5773b3b3b3%3A0xb3b3b3b3b3b3b3b3!2sRajasthan%2C+India!5e0!3m2!1sen!2sus!4v1689000000000',
  },
];

export const continentLabels: Record<string, string> = {
  'Asia': 'Asia',
  'Europa': 'Europa',
  'Sudamérica': 'Sudamérica',
  'África': 'África',
  'Norteamérica': 'Norteamérica',
  'Oceanía': 'Oceanía',
};

export const tagLabels = [
  'Cultura',
  'Gastronomía',
  'Naturaleza',
  'Aventura',
  'Romántico',
  'Playas',
  'Historia',
  'Fotografía',
  'Espiritualidad',
  'Bienestar',
  'Urbano',
  'Compras',
  'Arte',
  'Relax',
];

export const durationOptions = [
  { label: 'Cualquier duración', value: '' },
  { label: '1-3 días', value: 'short' },
  { label: '4-6 días', value: 'medium' },
  { label: '7+ días', value: 'long' },
];

export const budgetOptions = [
  { label: 'Cualquier presupuesto', value: '' },
  { label: 'Económico (-$1,500)', value: 'low' },
  { label: 'Medio ($1,500-$2,500)', value: 'mid' },
  { label: 'Premium ($2,500+)', value: 'high' },
];

export function getDestinationsByContinent(continent: string) {
  return allDestinations.concat(extraDestinations).filter((d) => d.continent === continent);
}

export function getDestinationById(id: string) {
  const all = allDestinations.concat(extraDestinations);
  return all.find((d) => d.id === id);
}

export function filterDestinations(
  search: string,
  continent: string,
  tags: string[],
  duration: string,
  budget: string
) {
  let filtered = allDestinations.concat(extraDestinations);

  if (search) {
    const s = search.toLowerCase();
    filtered = filtered.filter(
      (d) =>
        d.name.toLowerCase().includes(s) ||
        d.country.toLowerCase().includes(s) ||
        d.description.toLowerCase().includes(s)
    );
  }

  if (continent) {
    filtered = filtered.filter((d) => d.continent === continent);
  }

  if (tags.length > 0) {
    filtered = filtered.filter((d) => tags.some((t) => d.tags.includes(t)));
  }

  if (duration === 'short') {
    filtered = filtered.filter((d) => parseInt(d.duration) <= 3);
  } else if (duration === 'medium') {
    filtered = filtered.filter((d) => {
      const days = parseInt(d.duration);
      return days >= 4 && days <= 6;
    });
  } else if (duration === 'long') {
    filtered = filtered.filter((d) => parseInt(d.duration) >= 7);
  }

  if (budget === 'low') {
    filtered = filtered.filter((d) => {
      const price = parseInt(d.price.replace(/[^0-9]/g, ''));
      return price <= 1500;
    });
  } else if (budget === 'mid') {
    filtered = filtered.filter((d) => {
      const price = parseInt(d.price.replace(/[^0-9]/g, ''));
      return price > 1500 && price <= 2500;
    });
  } else if (budget === 'high') {
    filtered = filtered.filter((d) => {
      const price = parseInt(d.price.replace(/[^0-9]/g, ''));
      return price > 2500;
    });
  }

  return filtered;
}