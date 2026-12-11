// Tous les guides de classe complets de src/data/guides/<slug>.ts (sauf le prêtre, écrit en MDX).
import type { GuideClasse } from './types';

const fichiers = import.meta.glob<{ guide: GuideClasse }>(
  ['./*.ts', '!./types.ts', '!./index.ts'],
  {
    eager: true,
  },
);
export const guidesClasses = Object.values(fichiers).map((f) => f.guide);

// Pages de chaque guide (chemins relatifs à /<slug>/), dans l'ordre du menu.
export const pagesGuide = [
  { href: '', label: 'Accueil' },
  { href: 'leveling/', label: 'Leveling' },
  { href: 'donjons/', label: 'Donjons' },
  { href: 'competences/', label: 'Compétences' },
  { href: 'jouer/', label: 'Jouer' },
  { href: 'stuff/', label: 'Stuff' },
  { href: 'raid/', label: 'Raid' },
  { href: 'en-jeu/', label: 'En jeu' },
];

/** Pour getStaticPaths : une page par guide. */
export const cheminsGuides = () =>
  guidesClasses.map((g) => ({ params: { classe: g.slug }, props: { g } }));

/** Nom anglais de la classe (poids RestedXP, ex. « Warrior »), tiré de l'icône classicon_warrior. */
export const nomAnglais = (g: GuideClasse) =>
  g.icone.replace('classicon_', '').replace(/^./, (c) => c.toUpperCase());
