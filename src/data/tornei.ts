export const stati = {
  presto: { classe: 'st-soon', testo: 'Presto' },
  aperto: { classe: 'st-open', testo: 'Iscrizioni aperte' },
  concluso: { classe: 'st-done', testo: 'Concluso' },
} as const;

export interface Torneo {
  nome: string;
  /** Parte grande della data: anno ("2027") o giorno ("12"). */
  data: string;
  /** Parte piccola della data: "Weekend" o il mese. */
  periodo: string;
  /** true se `data` è un anno. */
  soloAnno?: boolean;
  luogo: string;
  tipo: string;
  formula: string;
  stato: keyof typeof stati;
  link: { href: string; testo: string };
}

/* Per aggiungere un torneo, aggiungi un elemento. Solo dati reali. */
export const tornei: Torneo[] = [
  {
    nome: 'Green Volley Cup',
    data: '2027',
    periodo: 'Weekend',
    soloAnno: true,
    luogo: 'Cernusco sul Naviglio',
    tipo: 'Green volley · Vibe Fest',
    formula: '4 contro 4 misto · 16 squadre',
    stato: 'presto',
    link: { href: '#festival', testo: 'Scopri il Vibe Fest' },
  },
];
