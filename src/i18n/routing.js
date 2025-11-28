import {defineRouting} from 'next-intl/routing';

export const routing = {
  locales: ['en', 'fr', 'de'],
  defaultLocale: 'en',
  pathnames: {
    '/': '/',
    '/pathnames': {
      en: '/pathnames',
      de: '/pfadnamen', 
      fr: '/noms-de-route'
    }
  }
};

export default defineRouting(routing);