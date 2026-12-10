import { defineConfig } from 'astro/config';

export default defineConfig({
  // Quando c'è il dominio definitivo, aggiungi: site: 'https://...'
  // Gli spazi tra gli elementi restano come scritti nei componenti.
  compressHTML: false,
});
