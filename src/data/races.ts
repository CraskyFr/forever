// Fiches courtes des races de l'Alliance dans WoW Forever ; pages /races/<slug>/ générées à partir d'ici.
import type { Source } from './classes';

export interface Race {
  slug: string;
  nom: string;
  classes: string[]; // slugs de src/data/classes.ts (prêtre : « pretre », guide complet)
  raciaux: { nom: string; effet: string }[];
  depart: string; // zone de départ et premières zones
  rxp: string; // premier chapitre RestedXP
  conseil: string;
  sources: Source[];
}

export const races: Race[] = [
  {
    slug: 'humain',
    nom: 'Humain',
    classes: ['guerrier', 'paladin', 'chasseur', 'voleur', 'pretre', 'mage', 'demoniste'],
    raciaux: [
      { nom: "L'esprit humain", effet: "+10 % d'Esprit (5 % dans Classic)" },
      {
        nom: 'Ruthless',
        effet: "+1 % de critique avec les sorts et les attaques, quelle que soit l'arme",
      },
      { nom: 'Volonté de survie', effet: 'retire tous les étourdissements, 3 min de recharge' },
      {
        nom: 'Perception',
        effet: 'détection des personnages camouflés fortement accrue pendant 20 s',
      },
      { nom: 'Prêtre', effet: 'Grâce divine (10) et Réaction (20) ; plus de Prière du désespoir' },
    ],
    depart: "Northshire puis forêt d'Elwynn",
    rxp: '1-6 Northshire',
    conseil:
      "La race la plus polyvalente de l'Alliance (7 classes) : bonne Esprit pour les soigneurs, critique pour tous, et une protection contre les étourdissements. Chasseur nouveau dans Forever.",
    sources: [
      { nom: 'WoW Classic Forever — humain', url: 'https://wowclassicforever.info/races/human/' },
      { nom: 'WoW Classic Forever — races', url: 'https://wowclassicforever.info/races/' },
      { nom: 'Classic WoW Forever — raciaux', url: 'https://classicwowforever.com/racials/' },
      { nom: 'Forever WoW — raciaux', url: 'https://foreverwow.com/racials/' },
    ],
  },
  {
    slug: 'nain',
    nom: 'Nain',
    classes: ['guerrier', 'paladin', 'chasseur', 'voleur', 'pretre', 'chaman'],
    raciaux: [
      {
        nom: 'Forme de pierre',
        effet:
          'retire et immunise saignements, poisons et maladies ; -10 % de dégâts physiques pendant 8 s',
      },
      { nom: "Artisan's Precision", effet: '+1 % de chance de toucher (sorts et attaques)' },
      { nom: 'Chasseur de gros gibiers', effet: '+5 % de dégâts contre les bêtes' },
      {
        nom: 'Découverte de trésors',
        effet: "montre les trésors proches et donne une chance d'objets en plus dans les coffres",
      },
      { nom: 'Prêtre', effet: 'Prière du désespoir (10) et Châtier (20)' },
    ],
    depart: 'Vallée de Frigefaille puis Dun Morogh',
    rxp: '1-5 Vallée des Frigères',
    conseil:
      "Seule race Chaman de l'Alliance (nouveau dans Forever) ; Forme de pierre et le toucher en plus en font un excellent choix pour les guerriers et les chasseurs.",
    sources: [
      { nom: 'WoW Classic Forever — nain', url: 'https://wowclassicforever.info/races/dwarf/' },
      { nom: 'WoW Classic Forever — races', url: 'https://wowclassicforever.info/races/' },
      { nom: 'Classic WoW Forever — raciaux', url: 'https://classicwowforever.com/racials/' },
      { nom: 'Forever WoW — raciaux', url: 'https://foreverwow.com/racials/' },
    ],
  },
  {
    slug: 'elfe-de-la-nuit',
    nom: 'Elfe de la nuit',
    classes: ['guerrier', 'chasseur', 'voleur', 'pretre', 'druide'],
    raciaux: [
      {
        nom: "Elune's Light",
        effet: '+10 % de critique (sorts et attaques) pendant 15 s, 3 min de recharge',
      },
      {
        nom: "Camouflage dans l'ombre",
        effet:
          "camouflage tant qu'on ne bouge pas ; en combat, les ennemis sont moins portés à t'attaquer",
      },
      { nom: 'Quickness', effet: "+1 % d'esquive et +2 % de vitesse de déplacement" },
      { nom: 'Esprit feu follet', effet: '+75 % de vitesse en esprit après la mort' },
      { nom: 'Prêtre', effet: "Eclats stellaires (10) et Grâce d'Elune (20)" },
    ],
    depart: 'Sombrevallon puis Teldrassil',
    rxp: '1-6 Sombrevallon',
    conseil:
      "Seule race Druide de l'Alliance hors Skyborne ; Elune's Light donne une fenêtre de critique utile à toutes les classes.",
    sources: [
      {
        nom: 'WoW Classic Forever — elfe de la nuit',
        url: 'https://wowclassicforever.info/races/night-elf/',
      },
      { nom: 'WoW Classic Forever — races', url: 'https://wowclassicforever.info/races/' },
      { nom: 'Classic WoW Forever — raciaux', url: 'https://classicwowforever.com/racials/' },
      { nom: 'Forever WoW — raciaux', url: 'https://foreverwow.com/racials/' },
    ],
  },
  {
    slug: 'gnome',
    nom: 'Gnome',
    classes: ['guerrier', 'voleur', 'pretre', 'mage', 'demoniste'],
    raciaux: [
      {
        nom: 'Eureka!',
        effet:
          'pendant 8 s, sorts directs 10 % moins chers et 10 % plus forts (soins et Mot de pouvoir : Bouclier compris pour un prêtre), 2 min de recharge',
      },
      { nom: 'Pensée expansive', effet: '+5 % de mana, rage ou énergie maximum' },
      {
        nom: "Maître de l'évasion",
        effet:
          'se libère de tout ralentissement ou entrave et en est immunisé 3 s, 2 min de recharge',
      },
      {
        nom: 'Spécialisation',
        effet: "les objets d'ingénierie ratent 20 % moins souvent",
      },
      { nom: 'Prêtre', effet: 'Confounding Flash (10) et Contingency Plan (20)' },
    ],
    depart: 'Vallée de Frigefaille puis Dun Morogh',
    rxp: '1-5 Vallée des Frigères',
    conseil:
      'Le meilleur choix de mana pour les lanceurs de sorts (Pensée expansive, Eureka!) ; Prêtre nouveau dans Forever.',
    sources: [
      { nom: 'WoW Classic Forever — gnome', url: 'https://wowclassicforever.info/races/gnome/' },
      { nom: 'WoW Classic Forever — races', url: 'https://wowclassicforever.info/races/' },
      { nom: 'Classic WoW Forever — raciaux', url: 'https://classicwowforever.com/racials/' },
      { nom: 'Forever WoW — raciaux', url: 'https://foreverwow.com/racials/' },
    ],
  },
  {
    slug: 'skyborne',
    nom: 'Skyborne (High Order)',
    classes: ['guerrier', 'chasseur', 'voleur', 'mage', 'druide'],
    raciaux: [
      { nom: 'Wind Blessed', effet: '+2 % de hâte (sorts, mêlée et distance)' },
      { nom: 'Walk on Air', effet: 'planer 10 s en dirigeant la trajectoire, 90 s de recharge' },
      {
        nom: 'Read Leyline',
        effet:
          "+50 % de régénération de vie et de mana pendant 15 s (+100 % près d'une ligne de ley), 2 min de recharge",
      },
      { nom: 'Elemental Insight', effet: '+5 % de dégâts contre les élémentaires' },
    ],
    depart: "Île de Zephras (niveaux 1 à 12), puis Shen'dralas",
    rxp: '1-9 Zephras Isle',
    conseil:
      'Nouvelle race de Forever, payante (Skyborne Heroic Pack). Pas de paladin, prêtre ni démoniste ; la hâte profite à tout le monde.',
    sources: [
      {
        nom: 'WoW Classic Forever — Skyborne',
        url: 'https://wowclassicforever.info/races/skyborne/',
      },
      { nom: 'WoW Classic Forever — races', url: 'https://wowclassicforever.info/races/' },
      { nom: 'Classic WoW Forever — raciaux', url: 'https://classicwowforever.com/racials/' },
      { nom: 'Forever WoW — raciaux', url: 'https://foreverwow.com/racials/' },
    ],
  },
];
