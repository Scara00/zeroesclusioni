import type { ImageMetadata } from 'astro';
import cristian from '../assets/team/cristian-campo-2.jpg';
import giulio from '../assets/team/giulio-campo.jpg';
import giammarco from '../assets/team/giammarco-campo-2.jpg';
import davide from '../assets/team/davide-campo-2.jpg';
import giorgio from '../assets/team/giorgio-campo.jpg';
import mora from '../assets/team/mora-campo.jpg';
import sara from '../assets/team/sara-campo-2.jpg';
import silvia from '../assets/team/silvia-panchina.jpg';

export interface Socio {
  nome: string;
  /** Senza foto si vede l'iniziale del nome. */
  foto?: ImageMetadata;
  /** Soprannome, mostrato come «aka …». Facoltativo. */
  aka?: string;
  /** Descrizione brevissima, una riga (circa 60 caratteri). Facoltativa. */
  descrizione?: string;
}

/* Per mettere una foto:
   import davide from '../assets/team/davide.jpg';
   e poi { nome: 'Davide', foto: davide }
   Soprannome e descrizione sono facoltativi:
   { nome: 'Davide', foto: davide, aka: '…', descrizione: '…' } */
export const team: Socio[] = [
  { nome: 'Cristian', foto: cristian, aka: 'CRICRICRACRA', descrizione: 'IL NERD TENOLOGICO' },
  { nome: 'Giulio', foto: giulio, aka: 'IL PRES', descrizione: 'IL CAPO PARTENOPEO' },
  { nome: 'Davide', foto: davide, aka: 'IL SIO', descrizione: 'BUSINESS IS LIFE' },
  { nome: 'Gianmarco', foto: giammarco, aka: 'GIAM', descrizione: 'FISIO-BEACHER' },
  { nome: 'Giorgio', foto: giorgio, aka: 'QUELLO ALTO', descrizione: 'TRA LE NUVOLE' },
  { nome: 'Andrea', foto: mora, aka: 'MORA', descrizione: '' },
  { nome: 'Sara', foto: sara, aka: 'SARETS', descrizione: 'LA FASHION BLOGGER' },
  { nome: 'Silvia', foto: silvia, aka: 'SILVIETTA', descrizione: 'LA MOTIVATRICE' },
];
