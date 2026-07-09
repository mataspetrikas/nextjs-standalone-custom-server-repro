const nextTranslate = require('next-translate-plugin');

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'de', 'es', 'fr', 'it', 'nl', 'pt', 'tr', 'es-es'],
    localeDetection: false,
  },
};

module.exports = nextTranslate(nextConfig);
