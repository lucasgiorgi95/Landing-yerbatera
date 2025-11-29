export const config = {
  whatsapp: {
    number: '5493764XXXXXX',
    messages: {
      buy: 'Hola! Me interesa comprar Yerba Selva Misionera',
      info: 'Hola! Quiero información sobre los productos',
      locations: 'Hola! ¿Dónde puedo conseguir Selva Misionera?',
    },
  },
  social: {
    instagram: 'https://instagram.com/selvamisionera',
    facebook: 'https://facebook.com/selvamisionera',
    whatsapp: 'https://wa.me/5493764XXXXXX',
  },
};

// Función helper para generar links de WhatsApp
export function getWhatsappLink(messageType: keyof typeof config.whatsapp.messages) {
  const { number, messages } = config.whatsapp;
  const message = encodeURIComponent(messages[messageType]);
  return `https://wa.me/${number}?text=${message}`;
}
