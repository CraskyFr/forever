// Données de « Où j'en suis » (accueil). Niveaux inclus : [min, max].
// shortcut: noms et niveaux des donjons recopiés de src/pages/donjons.mdx ; à tenir en phase à la main
// (passer la page Donjons sur ces données si on la modifie souvent).

export interface Donjon {
  nom: string;
  min: number;
  max: number;
  obligatoire: boolean;
}

export const donjons: Donjon[] = [
  { nom: 'Hall of Thanes', min: 13, max: 18, obligatoire: true },
  { nom: 'Ruines de Lordaeron', min: 15, max: 20, obligatoire: true },
  { nom: 'Les Mortemines', min: 18, max: 23, obligatoire: true },
  { nom: 'La Prison', min: 22, max: 30, obligatoire: true },
  { nom: 'Profondeurs de Brassenoire (Sceptre du tombeau)', min: 24, max: 32, obligatoire: false },
  { nom: 'Excavation Site: Wetlands', min: 26, max: 31, obligatoire: true },
  { nom: 'Monastère écarlate', min: 28, max: 45, obligatoire: false },
  { nom: 'City of Dalaran', min: 28, max: 33, obligatoire: true },
  { nom: 'Gnomeregan', min: 29, max: 38, obligatoire: true },
  { nom: 'Souilles de Tranchebauge', min: 40, max: 50, obligatoire: true },
  { nom: "Krol'dok Stronghold", min: 42, max: 46, obligatoire: true },
  { nom: 'Uldaman', min: 42, max: 52, obligatoire: true },
  { nom: "Zul'Farrak", min: 44, max: 54, obligatoire: true },
  { nom: 'Maraudon', min: 45, max: 57, obligatoire: true },
  { nom: 'Alcaz Prison', min: 54, max: 54, obligatoire: true },
  { nom: 'Profondeurs de Blackrock', min: 52, max: 60, obligatoire: true },
];

export interface Palier {
  id: string;
  titre: string;
  min: number;
  max: number;
  taches: string[];
}

export const paliers: Palier[] = [
  {
    id: '1-10',
    titre: '1-10',
    min: 1,
    max: 9,
    taches: [
      'Prendre Couture et Enchantement à Hurlevent',
      'Mot de pouvoir : Bouclier avant chaque pull dès 6',
      "Baguette magique inférieure (5) à l'HV si possible",
      'Premiers sacs',
    ],
  },
  {
    id: '10',
    titre: '10',
    min: 10,
    max: 10,
    taches: [
      'Apprendre Attaque mentale',
      'Quête de Grâce divine chez le maître de Hurlevent',
      'Talent : Spécialisation Baguette',
    ],
  },
  {
    id: '10-20',
    titre: '10-20',
    min: 10,
    max: 19,
    taches: [
      'Baguette magique supérieure (13), à enchanter ou acheter',
      'Connexion spirituelle 5/5',
      'Hall of Thanes : Dwarven Tome et Deepblaze (quêtes)',
      "Mortemines : Bâton de la marche de l'Ouest, Baguette en martre, Bâton à touiller de Macaron",
    ],
  },
  {
    id: '20-30',
    titre: '20-30',
    min: 20,
    max: 29,
    taches: [
      'Apprendre Soins rapides et Gardien de peur (20)',
      'Sceptre du tombeau (quête dans BFD)',
      "Excavation Site: Wetlands : Healer's Staff",
      'Un ou deux donjons en soignant',
    ],
  },
  {
    id: '30-40',
    titre: '30-40',
    min: 30,
    max: 39,
    taches: [
      'Méditation (talent) et Esprit divin',
      'Dalaran : clé des égouts, puis Arcane Infused Rod',
      'Mini-set de heal dans les sacs',
      '150 po de côté pour le niveau 40',
    ],
  },
  {
    id: '40',
    titre: '40',
    min: 40,
    max: 40,
    taches: [
      'Apprenti cavalier (100 po)',
      'Double spé (50 po)',
      "Spé 2 Discipline jusqu'à Infusion de puissance",
    ],
  },
  {
    id: '40-50',
    titre: '40-50',
    min: 40,
    max: 49,
    taches: ['Quêtes en Ombre, donjons en Discipline', 'Uldaman : White Obsidian Wand'],
  },
  {
    id: '50-60',
    titre: '50-60',
    min: 50,
    max: 59,
    taches: [
      'Alcaz Prison (54) : Tidesong Wand',
      'Profondeurs de Blackrock',
      '1 000 po de côté pour la monture rapide',
    ],
  },
  {
    id: '60',
    titre: '60',
    min: 60,
    max: 60,
    taches: [
      'Compagnon cavalier (1 000 po)',
      'Spé 2 en Sacré pour les raids (page Compétences)',
      'Enchantements : arme +55 soins, main gauche Sagesse',
      'Pré-raid : Stratholme, Scholomance, Hache-Tripes, Pic Rochenoire',
    ],
  },
];
