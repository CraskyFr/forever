import { guidesClasses, pagesGuide } from './guides';

export const site = {
  name: 'Forever',
  title: 'Guides de classe pour WoW Forever (Alliance)',
  description:
    'Guides de classe pour WoW Forever côté Alliance : leveling avec RestedXP, donjons, talents, rotation, stuff, raids et addons, du niveau 1 au 60.',
  asOf: '11 décembre 2026',
};

export type Lien = { href: string; label: string };

// Classes qui ont un guide complet sous /<slug>/ : nom et pages du menu (chemins relatifs à /<slug>/).
// Le prêtre est écrit à la main (src/pages/pretre/) ; les autres viennent de src/data/guides/.
export const guides: Record<string, { nom: string; pages: Lien[] }> = {
  pretre: {
    nom: 'Prêtre',
    pages: [
      { href: '', label: 'Accueil' },
      { href: 'leveling/', label: 'Leveling' },
      { href: 'donjons/', label: 'Donjons' },
      { href: 'competences/', label: 'Compétences' },
      { href: 'soins/', label: 'Soins' },
      { href: 'stuff/', label: 'Stuff' },
      { href: 'raid/', label: 'Raid' },
      { href: 'metiers/', label: 'Métiers' },
      { href: 'en-jeu/', label: 'En jeu' },
      { href: 'addons/', label: 'Addons' },
    ],
  },
  ...Object.fromEntries(guidesClasses.map((g) => [g.slug, { nom: g.nom, pages: pagesGuide }])),
};

// Menu hors d'un guide de classe (accueil, fiches courtes).
export const navGenerale: Lien[] = [
  { href: '/', label: 'Choisir sa classe' },
  { href: '/classes/', label: 'Classes et races' },
];

/** Le guide de classe de la page (premier segment de l'adresse), s'il existe. */
export function guideDe(pathname: string) {
  const slug = pathname.split('/')[1];
  return slug && guides[slug] ? { slug, ...guides[slug] } : null;
}
