/**
 * Personal contact links
 * Edit these values once and they update everywhere.
 */

export const siteConfig = {
  name: 'webbyaayu.',
  email: 'webbyaayu@gmail.com',

  // WhatsApp number (India country code + number)
  whatsappNumber: '917667943870',

  // Prefilled WhatsApp message
  whatsappMessage:
    'Hi Aayu, I came across your portfolio and would like to discuss a website project.',

  instagramUrl: '',
  githubUrl: '',
};

export const whatsappLink = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
  siteConfig.whatsappMessage
)}`;