/**
 * CONTENIDO DE LA LANDING
 *
 * Este archivo centraliza TODO el texto editable.
 * Para cambiar algo de la landing, buscar aquí primero.
 *
 * Estructura:
 * - brand: Nombre y eslogan
 * - hero: Contenido de la primera pantalla
 * - products: Array de productos
 * - etc...
 */

export const content = {
  brand: {
    name: 'Yerba Selva Misionera',
    tagline: 'La auténtica yerba de las tierras rojas',
  },
  hero: {
    title: 'SELVA MISIONERA',
    subtitle: 'Cultivada con pasión en el corazón de Misiones',
    cta1: 'Conocé nuestra yerba',
    cta2: 'Ver puntos de venta',
  },
  products: [
    {
      name: 'Selva Misionera Clásica',
      tag: 'La tradicional',
      description:
        'Suave, con palo, perfecta para todo el día. El sabor auténtico que buscás.',
      features: ['Con palo', 'Suave', 'Ideal para principiantes'],
    },
    {
      name: 'Selva Misionera Barbacuá',
      tag: 'Intenso y ahumado',
      description:
        'Secado a fuego de leña, sabor intenso y tradicional. Para los amantes del mate fuerte.',
      features: ['Sabor intenso', 'Ahumado natural', 'Tradición pura'],
    },
    {
      name: 'Selva Misionera Orgánica',
      tag: 'Certificada orgánica',
      description:
        'Sin agroquímicos, 100% natural. Cuidamos la tierra y tu salud.',
      features: ['Certificación orgánica', 'Sustentable', 'Sabor puro'],
    },
  ],
  historia: {
    title: 'De las tierras rojas misioneras a tu mate',
    paragraph1:
      'En Selva Misionera cultivamos yerba mate con el mismo amor y dedicación de generaciones. Nuestras plantas crecen bajo la sombra de los árboles nativos, en las características tierras rojas de Misiones, tierra que le da a nuestra yerba ese sabor único e inconfundible.',
    paragraph2:
      'Cada hoja es seleccionada cuidadosamente, respetando los tiempos de la naturaleza y las tradiciones de nuestros ancestros. El resultado: una yerba de calidad premium que mantiene viva la esencia del mate argentino.',
    stats: ['50+ años de tradición', '100% Natural', 'Origen Misiones'],
  },
  proceso: [
    { icon: 'sprout', title: 'Cultivo', description: 'Nuestras plantas crecen bajo sombra natural durante 3-4 años antes de la primera cosecha' },
    { icon: 'scissors', title: 'Cosecha', description: 'Recolección manual entre abril y septiembre, respetando el ciclo natural de la planta' },
    { icon: 'flame', title: 'Secado', description: 'Proceso de secado tradicional que conserva el sabor y propiedades de la yerba' },
    { icon: 'package', title: 'Envasado', description: 'Empaque hermético que mantiene la frescura y aroma hasta tu primer mate' },
  ],
  beneficios: [
    { icon: 'award', title: 'Calidad Premium', description: 'Seleccionamos solo las mejores hojas para garantizar un sabor excepcional en cada mate' },
    { icon: 'leaf', title: '100% Natural', description: 'Sin aditivos químicos ni conservantes. Solo yerba mate pura de nuestros campos' },
    { icon: 'map-pin', title: 'Origen Misionero', description: 'De las auténticas tierras rojas de Misiones, donde la mejor yerba argentina encuentra su hogar' },
    { icon: 'heart', title: 'Tradición Familiar', description: 'Más de 50 años cultivando yerba con el mismo amor y dedicación de siempre' },
  ],
  testimonios: [
    { name: 'María Rodríguez', location: 'Buenos Aires', rating: 5, text: 'Desde que probé Selva Misionera no cambio más. El sabor es increíble y se nota que es yerba de verdad, sin rellenos. Mi familia entera está enganchada.' },
    { name: 'Carlos Gómez', location: 'Rosario', rating: 5, text: 'Soy muy exigente con mi mate y esta yerba superó mis expectativas. El barbacuá es lo más parecido al mate que tomaba mi abuelo.' },
    { name: 'Laura Fernández', location: 'Córdoba', rating: 5, text: 'Me encanta la orgánica. Rinde mucho, no se lava y el sabor es suave pero con cuerpo. La recomiendo 100%.' },
  ],
  dondeComprar: {
    online: { title: 'Comprá Online', description: 'Enviamos a todo el país. Recibí tu yerba en la puerta de tu casa en 48-72hs.', cta: 'Ir a la tienda' },
    puntosVenta: { title: 'Encontrá tu local', description: 'Disponible en más de 200 puntos de venta en todo el país. Buscá el más cercano.', cta: 'Ver mapa' },
  },
  ctaFinal: {
    title: '¿Listo para el mejor mate de tu vida?',
    subtitle: 'Probá Selva Misionera y descubrí la diferencia',
    cta: 'Quiero probar',
    disclaimer: 'También podés escribirnos por email o llamarnos',
  },
  contacto: {
    email: 'info@selvamisionera.com',
    phone: '+54 9 3764 XX-XXXX',
    address: 'Posadas, Misiones, Argentina',
    hours: 'Lun-Vie 9-18hs',
  },
  footer: {
    about: 'Yerba mate auténtica de Misiones. Tradición, calidad y sabor en cada mate.',
    links: ['Inicio', 'Nuestra Yerba', 'Dónde Comprar', 'Contacto', 'Preguntas Frecuentes'],
    copyright: '© 2024 Selva Misionera. Todos los derechos reservados.',
  },
};
