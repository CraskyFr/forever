// Format commun des guides de classe complets (hors prêtre, écrit à la main dans src/pages/pretre/).
// Un fichier src/data/guides/<slug>.ts par classe exporte `guide` ; les pages /<slug>/… en sont générées.
// Texte en français ; noms de sorts, talents et objets en anglais (comme le client et RestedXP).
// Ce qui n'est pas sourcé pour Forever est écrit « repère Classic, à confirmer » : jamais de chiffre inventé.
import type { Step, Tree } from '../talents';
import type { Source } from '../classes';

export interface GuideClasse {
  slug: string; // ex. 'guerrier' (adresse /guerrier/)
  nom: string; // ex. 'Guerrier'
  icone: string; // fichier de public/icons sans .jpg, ex. 'classicon_warrior'
  roles: string; // ex. 'Tank, DPS mêlée'
  resume: string; // accroche de l'accueil de la classe : la stratégie en une ou deux phrases
  maj: string; // date des données, ex. '11 décembre 2026'

  // Accueil
  plan: { niveaux: string; spe: string; objectif: string }[]; // « le plan en une minute », 4 à 6 lignes de 1 à 60
  conseilsRace: string; // quelle race de l'Alliance choisir et pourquoi (raciaux de Forever)

  // Compétences : les trois arbres de la classe (paliers sûrs, icônes Wowhead) et les builds point par point
  arbres: Tree[];
  builds: {
    titre: string; // ex. 'Niveaux 10-40 : Protection (10/10/31)'
    intro: string; // une ou deux phrases : pourquoi ce build
    source: Source;
    etapes: Step[]; // ordre des points ; respecte les paliers (5 points par rangée), vérifié au build du site
  }[];

  // Leveling : sorts et achats par palier, quêtes de classe
  paliers: { niveaux: string; sorts: string; utiliser: string; achats: string }[];
  quetes: { niveau: string; quete: string; detail: string }[];

  // Jouer : rotations (solo, puis chaque rôle de groupe)
  rotations: { titre: string; etapes: string[]; note?: string }[];
  stats: { contexte: string; ordre: string }[];

  // Stuff : équipement de leveling par tranche (Alliance) et pré-raid au 60
  stuff: { tranche: string; pieces: { emplacement: string; objet: string }[] }[];
  bis60: { emplacement: string; objet: string }[];

  // Raid : conseils propres au rôle de la classe (les infos communes des raids sont partagées)
  raid: string[];

  // En jeu : macros utiles et addons conseillés
  macros: { titre: string; code: string; note?: string }[];
  addons: { addon: string; pourquoi: string }[];
  metiers: string; // métiers conseillés pour la classe et pourquoi

  sources: Source[];
}
