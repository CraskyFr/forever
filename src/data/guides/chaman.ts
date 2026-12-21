import type { GuideClasse } from './types';

// Guide du chaman (Alliance : Nain uniquement), patch 1.60.1.
// Arbres : wowclassicforever.info/talent/shaman/ (icônes) recoupé avec classicwowforever.com/talents/shaman/.
// Builds, sorts, quêtes, stuff : timesaver.gg (pages lues le 11 décembre 2026).
const t = (name: string, max: number, icon: string) => ({ name, max, icon });

const ts = {
  nom: 'Timesaver — Shaman leveling',
  url: 'https://timesaver.gg/guides/wow-forever/shaman/leveling',
};
const tsResto = {
  nom: 'Timesaver — Restauration Shaman',
  url: 'https://timesaver.gg/guides/wow-forever/shaman/restoration',
};
const tsEnh = {
  nom: 'Timesaver — Amélioration Shaman',
  url: 'https://timesaver.gg/guides/wow-forever/shaman/enhancement',
};
const tsEle = {
  nom: 'Timesaver — Élémentaire Shaman',
  url: 'https://timesaver.gg/guides/wow-forever/shaman/elemental',
};

export const guide: GuideClasse = {
  slug: 'chaman',
  nom: 'Chaman',
  icone: 'classicon_shaman',
  roles: 'Soigneur, DPS mêlée, DPS distance',
  resume:
    "Monte en Amélioration (18/25/8) : c'est la spé la plus rapide en solo. Au 60, passe Restauration pour les raids et donjons (0/17/34) : Salve de guérison fait du chaman un soigneur très demandé.",
  maj: '11 décembre 2026',

  plan: [
    {
      niveaux: '1-10',
      spe: 'Pas de talents',
      objectif:
        'Totem de Terre au 4 (Teo Hammerstorm, Anvilmar), Arme Croque-roc et Bouclier de foudre au 8, totem de Feu au 10.',
    },
    {
      niveaux: '10-25',
      spe: 'Amélioration',
      objectif:
        'Frappe foudroyante, Dextérité mentale, Armes élémentaires, puis Courroux naturel au 25. Totem d’Eau au 20 et Loup fantôme.',
    },
    {
      niveaux: '25-34',
      spe: 'Amélioration',
      objectif:
        'Loup fantôme amélioré, Rafale, Improved Stormstrike. Totem d’Air et Arme Furie-des-vents au 30.',
    },
    {
      niveaux: '35-52',
      spe: 'Élémentaire (points de soutien)',
      objectif:
        'Commotion, Dévastation élémentaire, Appel des flammes, Convection, Trial by Feu, Earthbound. Salve de guérison au 40 : tu peux soigner les donjons.',
    },
    {
      niveaux: '53-60',
      spe: 'Restauration (points de soutien)',
      objectif:
        'Focalisation des flots (+5 % de toucher) et Mindfulness. Au 60, respec 0/17/34 pour soigner les raids.',
    },
  ],
  conseilsRace:
    "Côté Alliance, le chaman est forcément Nain. Ses raciaux sur Forever : Artisan's Precision (+1 % de toucher aux sorts et attaques), Forme de pierre (retire et immunise contre saignements, poisons et maladies, −10 % de dégâts physiques pendant 8 s), Chasseur de gros gibiers (+5 % de dégâts contre les bêtes) et Découverte de trésors. Timesaver le classe en « top pick » Alliance ; l'écart entre races reste faible.",

  arbres: [
    {
      id: 'elementaire',
      name: 'Élémentaire',
      tiers: [
        [
          t('Convection', 5, 'spell_nature_wispsplode'),
          t('Commotion', 5, 'spell_nature_earthshock'),
        ],
        [
          t('Dévastation élémentaire', 3, 'spell_fire_elementaldevastation'),
          t('Réverbération', 5, 'spell_frost_frostward'),
          t('Elemental Alacrity', 3, 'spell_lightning_lightningbolt01'),
          t('Appel des flammes', 3, 'spell_fire_immolation'),
        ],
        [
          t('Focalisation élémentaire', 1, 'spell_shadow_manaburn'),
          t('Protection contre les éléments', 3, 'spell_nature_spiritarmor'),
        ],
        [
          t('Trial by Fire', 2, 'spell_fire_sealoffire'),
          t('Oeil du cyclone', 3, 'spell_nature_eyeofthestorm'),
          t('Earthbound', 1, 'spell_nature_stranglevines'),
        ],
        [
          t('Allonge élémentaire', 2, 'spell_nature_stormreach'),
          t('Appel de la foudre', 1, 'spell_nature_callstorm'),
          t('Lightning Overload', 3, 'spell_nature_lightningoverload'),
        ],
        [t('Fureur élémentaire', 5, 'spell_fire_volcano')],
        [t('Maîtrise de la foudre', 1, 'spell_nature_unrelentingstorm')],
      ],
    },
    {
      id: 'amelioration',
      name: 'Amélioration',
      tiers: [
        [
          t('Emprise de la terre', 2, 'spell_nature_stoneclawtotem'),
          t('Frappe foudroyante', 5, 'ability_thunderbolt'),
          t('Connaissance ancestrale', 5, 'spell_shadow_grimward'),
        ],
        [
          t('Totems gardiens', 2, 'spell_nature_stoneskintotem'),
          t('Dextérité mentale', 3, 'spell_nature_mentalquickness'),
          t('Bouclier de foudre amélioré', 3, 'spell_nature_lightningshield'),
        ],
        [
          t('Armes élémentaires', 3, 'spell_fire_flametounge'),
          t('Shamanistic Focus', 1, 'spell_nature_elementalabsorption'),
          t('Anticipation', 3, 'spell_nature_mirrorimage'),
        ],
        [
          t('Résistance', 5, 'spell_holy_devotion'),
          t('Rafale', 5, 'ability_ghoulfrenzy'),
          t('Courroux naturel', 1, 'ability_shaman_stormstrike'),
          t('Loup fantôme amélioré', 2, 'spell_nature_spiritwolf'),
        ],
        [
          t('Spirit Weapons', 1, 'ability_parry'),
          t('Rapidité mentale', 2, 'spell_nature_sleep'),
          t('Improved Stormstrike', 2, 'spell_shaman_improvedstormstrike'),
        ],
        [t('Arme du Maelström', 5, 'spell_shaman_maelstromweapon')],
        [t('Rage of the Farseer', 1, 'spell_nature_bloodlust')],
      ],
    },
    {
      id: 'restauration',
      name: 'Restauration',
      tiers: [
        [
          t('Vague de soins améliorée', 5, 'spell_nature_magicimmunity'),
          t('Focalisation des flots', 5, 'spell_frost_manarecharge'),
        ],
        [
          t('Mindfulness', 3, 'spell_nature_sleep'),
          t('Natural Grace', 3, 'spell_nature_healingtouch'),
          t('Focalisation totémique', 5, 'spell_nature_moonglow'),
          t('Réincarnation améliorée', 2, 'spell_nature_reincarnation'),
        ],
        [
          t('Guérison des anciens', 3, 'spell_nature_undyingstrength'),
          t('Focalisation des soins', 3, 'spell_nature_healingwavelesser'),
          t("Bouclier d'eau", 1, 'ability_shaman_watershield'),
        ],
        [
          t('Maîtrise des flots', 5, 'spell_nature_tranquility'),
          t('Totems de restauration', 5, 'spell_nature_manaregentotem'),
          t('Totem de Vague de mana', 1, 'spell_frost_summonwaterelemental'),
        ],
        [
          t('Flots de soins', 3, 'spell_nature_healingway'),
          t('Rapidité de la nature', 1, 'spell_nature_ravenform'),
        ],
        [t('Purification', 5, 'spell_frost_wizardmark')],
        [t('Remous', 1, 'spell_nature_riptide')],
      ],
    },
  ],

  builds: [
    {
      titre: 'Niveaux 10-60 : Amélioration (18/25/8)',
      intro:
        'Le build de leveling de Timesaver, le plus rapide en solo : Courroux naturel dès le 25, Arme Furie-des-vents au 30. Les points du 35 au 60 vont en Élémentaire puis en Restauration.',
      source: ts,
      etapes: [
        {
          levels: '10-14',
          picks: [{ talent: 'Frappe foudroyante', points: 5 }],
          note: '+5 % de critique',
        },
        {
          levels: '15-17',
          picks: [{ talent: 'Dextérité mentale', points: 3 }],
          note: "puissance d'attaque = 100 % de ton Intelligence",
        },
        { levels: '18-19', picks: [{ talent: 'Bouclier de foudre amélioré', points: 2 }] },
        { levels: '20-22', picks: [{ talent: 'Armes élémentaires', points: 3 }] },
        {
          levels: '23',
          picks: [{ talent: 'Shamanistic Focus', points: 1 }],
          note: 'Shocks et Bouclier de foudre 45 % moins chers',
        },
        { levels: '24', picks: [{ talent: 'Anticipation', points: 1 }] },
        { levels: '25', picks: [{ talent: 'Courroux naturel', points: 1 }] },
        {
          levels: '26-27',
          picks: [{ talent: 'Loup fantôme amélioré', points: 2 }],
          note: 'Loup fantôme instantané et utilisable en intérieur',
        },
        { levels: '28-29', picks: [{ talent: 'Rafale', points: 2 }] },
        {
          levels: '30-31',
          picks: [{ talent: 'Improved Stormstrike', points: 2 }],
          note: 'régénération de mana après Courroux naturel',
        },
        { levels: '32-33', picks: [{ talent: 'Rapidité mentale', points: 2 }] },
        { levels: '34', picks: [{ talent: 'Spirit Weapons', points: 1 }] },
        { levels: '35-39', picks: [{ talent: 'Commotion', points: 5 }] },
        { levels: '40-42', picks: [{ talent: 'Dévastation élémentaire', points: 3 }] },
        { levels: '43-45', picks: [{ talent: 'Appel des flammes', points: 3 }] },
        { levels: '46', picks: [{ talent: 'Focalisation élémentaire', points: 1 }] },
        { levels: '47-49', picks: [{ talent: 'Convection', points: 3 }] },
        { levels: '50-51', picks: [{ talent: 'Trial by Fire', points: 2 }] },
        { levels: '52', picks: [{ talent: 'Earthbound', points: 1 }] },
        {
          levels: '53-57',
          picks: [{ talent: 'Focalisation des flots', points: 5 }],
          note: '+5 % de toucher',
        },
        { levels: '58-60', picks: [{ talent: 'Mindfulness', points: 3 }] },
      ],
    },
    {
      titre: 'Niveaux 10-60 : Restauration (0/10/41)',
      intro:
        'Pour une deuxième spé de soin en donjon (Remous dès le 40). Lent en solo : quête en Amélioration, soigne en Restauration.',
      source: tsResto,
      etapes: [
        { levels: '10-14', picks: [{ talent: 'Focalisation des flots', points: 5 }] },
        { levels: '15-17', picks: [{ talent: 'Mindfulness', points: 3 }] },
        { levels: '18-19', picks: [{ talent: 'Vague de soins améliorée', points: 2 }] },
        { levels: '20', picks: [{ talent: "Bouclier d'eau", points: 1 }] },
        { levels: '21-23', picks: [{ talent: 'Vague de soins améliorée', points: 3 }] },
        { levels: '24', picks: [{ talent: 'Guérison des anciens', points: 1 }] },
        { levels: '25', picks: [{ talent: 'Totem de Vague de mana', points: 1 }] },
        { levels: '26-30', picks: [{ talent: 'Maîtrise des flots', points: 5 }] },
        { levels: '31', picks: [{ talent: 'Rapidité de la nature', points: 1 }] },
        { levels: '32-34', picks: [{ talent: 'Flots de soins', points: 3 }] },
        { levels: '35-39', picks: [{ talent: 'Purification', points: 5 }] },
        { levels: '40', picks: [{ talent: 'Remous', points: 1 }] },
        { levels: '41-45', picks: [{ talent: 'Frappe foudroyante', points: 5 }] },
        { levels: '46-47', picks: [{ talent: 'Guérison des anciens', points: 2 }] },
        { levels: '48-52', picks: [{ talent: 'Totems de restauration', points: 5 }] },
        { levels: '53-55', picks: [{ talent: 'Focalisation des soins', points: 3 }] },
        { levels: '56-60', picks: [{ talent: 'Connaissance ancestrale', points: 5 }] },
      ],
    },
    {
      titre: 'Niveau 60 : Restauration raid et donjons (0/17/34)',
      intro:
        'Le build de raid de Timesaver. Par rapport au 0/10/41, il lâche Totems de restauration et 2 points de Focalisation des flots pour Loup fantôme amélioré (loup en intérieur). Sur un combat statique, tu peux garder le 0/10/41.',
      source: tsResto,
      etapes: [
        {
          levels: '60',
          note: 'respec complet, rangée par rangée',
          picks: [
            { talent: 'Emprise de la terre', points: 2 },
            { talent: 'Frappe foudroyante', points: 5 },
            { talent: 'Connaissance ancestrale', points: 5 },
            { talent: 'Totems gardiens', points: 2 },
            { talent: 'Shamanistic Focus', points: 1 },
            { talent: 'Loup fantôme amélioré', points: 2 },
            { talent: 'Vague de soins améliorée', points: 5 },
            { talent: 'Focalisation des flots', points: 3 },
            { talent: 'Mindfulness', points: 3 },
            { talent: 'Guérison des anciens', points: 3 },
            { talent: 'Focalisation des soins', points: 3 },
            { talent: "Bouclier d'eau", points: 1 },
            { talent: 'Maîtrise des flots', points: 5 },
            { talent: 'Totem de Vague de mana', points: 1 },
            { talent: 'Flots de soins', points: 3 },
            { talent: 'Rapidité de la nature', points: 1 },
            { talent: 'Purification', points: 5 },
            { talent: 'Remous', points: 1 },
          ],
        },
      ],
    },
    {
      titre: 'Niveau 60 : Amélioration raid (17/34/0)',
      intro:
        "Le leveling s'arrête avant Arme du Maelström et Rage of the Farseer : respec au 60. En donjon, avec peu de toucher sur ton stuff, Timesaver propose aussi un 17/26/8 qui garde Focalisation des flots.",
      source: tsEnh,
      etapes: [
        {
          levels: '60',
          note: 'respec complet, rangée par rangée',
          picks: [
            { talent: 'Commotion', points: 5 },
            { talent: 'Dévastation élémentaire', points: 3 },
            { talent: 'Réverbération', points: 3 },
            { talent: 'Appel des flammes', points: 3 },
            { talent: 'Focalisation élémentaire', points: 1 },
            { talent: 'Trial by Fire', points: 2 },
            { talent: 'Frappe foudroyante', points: 5 },
            { talent: 'Connaissance ancestrale', points: 3 },
            { talent: 'Dextérité mentale', points: 3 },
            { talent: 'Armes élémentaires', points: 3 },
            { talent: 'Shamanistic Focus', points: 1 },
            { talent: 'Rafale', points: 5 },
            { talent: 'Courroux naturel', points: 1 },
            { talent: 'Loup fantôme amélioré', points: 2 },
            { talent: 'Spirit Weapons', points: 1 },
            { talent: 'Rapidité mentale', points: 2 },
            { talent: 'Improved Stormstrike', points: 2 },
            { talent: 'Arme du Maelström', points: 5 },
            { talent: 'Rage of the Farseer', points: 1 },
          ],
        },
      ],
    },
    {
      titre: 'Niveau 60 : Élémentaire raid et donjons (32/11/8)',
      intro:
        "Le build de raid Élémentaire de Timesaver : Élémentaire jusqu'à Maîtrise de la foudre, plus Focalisation des flots pour 5 % de toucher. Spé classée C en DPS par Timesaver : à jouer pour le style.",
      source: tsEle,
      etapes: [
        {
          levels: '60',
          note: 'respec complet, rangée par rangée',
          picks: [
            { talent: 'Convection', points: 5 },
            { talent: 'Commotion', points: 5 },
            { talent: 'Elemental Alacrity', points: 3 },
            { talent: 'Appel des flammes', points: 3 },
            { talent: 'Focalisation élémentaire', points: 1 },
            { talent: 'Trial by Fire', points: 2 },
            { talent: 'Oeil du cyclone', points: 3 },
            { talent: 'Appel de la foudre', points: 1 },
            { talent: 'Lightning Overload', points: 3 },
            { talent: 'Fureur élémentaire', points: 5 },
            { talent: 'Maîtrise de la foudre', points: 1 },
            { talent: 'Frappe foudroyante', points: 5 },
            { talent: 'Connaissance ancestrale', points: 5 },
            { talent: 'Shamanistic Focus', points: 1 },
            { talent: 'Focalisation des flots', points: 5 },
            { talent: 'Mindfulness', points: 3 },
          ],
        },
      ],
    },
  ],

  paliers: [
    {
      niveaux: '1-10',
      sorts:
        'Horion de terre (4), Vague de soins et Totem de lien terrestre (6), Bouclier de foudre, Eclair, Totem de Griffes de pierre, Arme Croque-roc (8), Arme Langue de feu, Horion de flammes, Totem de Force de la Terre (10)',
      utiliser:
        'Arme Croque-roc sur ton arme, Bouclier de foudre avant chaque pull, Horion de terre pour finir ou interrompre.',
      achats: 'Rien d’obligatoire. Fais la quête du totem de Terre au 4 et celle du Feu au 10.',
    },
    {
      niveaux: '12-20',
      sorts:
        'Expiation, Esprit ancestral, Nova de feu (12), Totem de Peau de pierre (14), Guérison du poison (16), Totem de Séisme (18), Loup fantôme, Totem incendiaire, Vague de soins inférieurs, Arme de givre, Horion de givre, Rappel totémique, Call of the Elements (20)',
      utiliser: 'Loup fantôme pour voyager. Call of the Elements pose tes totems en un sort.',
      achats:
        'Dépeçage + Travail du cuir conseillés : le cuir finance la formation. Quête du totem d’Eau au 20.',
    },
    {
      niveaux: '22-30',
      sorts:
        "Respiration aquatique, Guérison des maladies, Totem de Purification du poison, Totemic Call (22), Totem de résistance au Givre (24), Totem Fontaine de mana, Double vue, Totem de Magma (26), Marche sur l'eau, Totem de résistance au Feu, Totem Langue de feu (28), Rappel astral, Totem guérisseur, Totem de Glèbe, Arme Furie-des-vents, Totem de résistance à la Nature, Réincarnation, Call of the Ancestors (30)",
      utiliser:
        'Arme Furie-des-vents remplace Arme Croque-roc au 30. Courroux naturel dès qu’il est prêt.',
      achats:
        'Une arme à deux mains lente : Furie des vents et Courroux naturel en dépendent. Quête du totem d’Air au 30.',
    },
    {
      niveaux: '32-40',
      sorts:
        "Chaîne d'éclairs, Totem Furie-des-vents (32), Totem Sentinelle (34), Totem de Mur des vents (36), Totem de Purification des maladies (38), Salve de guérison, Call of the Spirits (40) + nouveaux rangs",
      utiliser:
        'Salve de guérison au 40 : tu peux soigner les donjons. Remous aussi si tu joues Restauration.',
      achats:
        'Prends une deuxième spé Restauration pour les donjons, à côté de la spé de quête (conseil Timesaver).',
    },
    {
      niveaux: '42-50',
      sorts:
        'Totem de Grâce aérienne (42) + nouveaux rangs (Eclair, Salve de guérison, Arme Furie-des-vents, Totem guérisseur…)',
      utiliser:
        'Garde tes rangs à jour à chaque niveau pair : le formateur ajoute des rangs presque à chaque visite.',
      achats: 'Rangs du formateur.',
    },
    {
      niveaux: '52-60',
      sorts:
        "Derniers rangs : Eclair et Chaîne d'éclairs (56), Horion de terre et Arme Furie-des-vents (60), Remous si talent (50 et 60)",
      utiliser: 'Au 60, respec : 0/17/34 pour soigner, 17/34/0 pour la mêlée.',
      achats:
        'Consommables de raid : Flacon de sagesse distillée, Greater Mageblood Elixir, Potion de mana majeure (soin).',
    },
  ],
  quetes: [
    {
      niveau: '4',
      quete: 'Totem de Terre',
      detail: 'Teo Hammerstorm, à Anvilmar (Dun Morogh), pour les Nains.',
    },
    {
      niveau: '10',
      quete: 'Totem de Feu',
      detail: 'Ingrid Dunwald à Kharanos, ou Eldrun Stormbreaker à Ironforge.',
    },
    { niveau: '20', quete: 'Totem d’Eau', detail: 'Eldrun Stormbreaker, à Ironforge.' },
    { niveau: '30', quete: 'Totem d’Air', detail: 'Eldrun Stormbreaker, à Ironforge.' },
  ],

  rotations: [
    {
      titre: 'Solo (Amélioration)',
      etapes: [
        'Avant le pull : Bouclier de foudre et tes totems (Force de la Terre, Searing, Grâce aérienne).',
        'Pull à distance avec Eclair rang 1 : le plus rapide et le moins cher.',
        "Ne coupe jamais l'attaque auto : elle fait l'essentiel des dégâts.",
        'Courroux naturel dès qu’il est prêt, y compris juste après une esquive ou une parade qui le réinitialise.',
        'Horion de terre au rang max, ou garde-le pour interrompre un lanceur de sorts.',
        'Nova de feu seulement avec du mana en trop.',
      ],
      note: 'Au-delà de deux monstres, ça devient dur. Si le pull tourne mal : Totem de Griffes de pierre et Vague de soins.',
    },
    {
      titre: 'Soin du tank (Restauration)',
      etapes: [
        "Avant le pull : Bouclier d'eau et tes totems (Totem de Force de la Terre).",
        'Remous sur le tank, recasté à la fin.',
        'Vague de soins comme soin principal, rang plus bas si le tank est peu touché.',
        'Vague de soins inférieurs si le tank risque de mourir avant que Vague de soins arrive.',
        'Urgence : Rapidité de la nature puis Vague de soins au rang max.',
      ],
    },
    {
      titre: 'Soin de groupe (Restauration)',
      etapes: [
        'Remous gardé sur le tank.',
        'Salve de guérison dès que deux joueurs ou plus sont blessés, lancé sur la cible de Remous (+50 % depuis le hotfix du 15 décembre 2026, 25 % avant).',
        'Rangs plus bas de Salve de guérison sur les longs combats.',
        "Vague de soins d'un rang plus bas sur un joueur trop loin pour Salve de guérison.",
        'Totem de Vague de mana vers 80 % de mana.',
      ],
    },
    {
      titre: 'DPS mono-cible (Élémentaire)',
      etapes: [
        'Totem incendiaire avant le pull.',
        'Eclair pour ouvrir.',
        'Horion de flammes, recasté quand il expire (pas sur un monstre presque mort).',
        'Maîtrise de la foudre dès qu’il est prêt.',
        "Chaîne d'éclairs sur un proc de Idées claires hors Maîtrise de la foudre.",
        'Eclair dans chaque trou.',
      ],
      note: 'Pas de Explosion de lave sur Forever : Appel de la foudre l’a remplacé.',
    },
    {
      titre: 'Packs (Élémentaire)',
      etapes: [
        'Totem de Magma là où les monstres vont se tenir.',
        'Maîtrise de la foudre.',
        "Chaîne d'éclairs et Nova de feu dès qu’ils sont prêts.",
        "Horion de flammes sur jusqu'à trois cibles.",
        'Eclair avec le mana restant.',
      ],
    },
  ],
  stats: [
    {
      contexte: 'Amélioration',
      ordre:
        "Dégâts de l'arme > Toucher > Force > Intelligence > Critique > Agilité > Endurance. 1 Force = 2 puissance d'attaque ; 1 Intelligence = 1 PA via Dextérité mentale.",
    },
    {
      contexte: 'Restauration',
      ordre: 'Puissance de soin > Critique des sorts > Hâte > Intelligence > Esprit > Mp5.',
    },
    {
      contexte: 'Élémentaire',
      ordre:
        'Hâte > Toucher (17 %) > Critique des sorts > Spell Piercing > Puissance des sorts > Dégâts Nature/Feu > Intelligence > Esprit.',
    },
    {
      contexte: 'Toucher',
      ordre:
        "Ta mêlée rate 8 % du temps contre un boss. Le Nain a +1 % (Artisan's Precision), Focalisation des flots 5/5 donne +5 %.",
    },
  ],

  stuff: [
    {
      tranche: 'Niveau 10 (Amélioration)',
      pieces: [
        { emplacement: 'Dos', objet: "Forest Oracle's Cloak (quête Teldrassil)" },
        { emplacement: 'Torse', objet: "Martyr's Armor (quête Avenged Tenfold, Zephras Isle)" },
        {
          emplacement: 'Poignets',
          objet: "Defender's Bracers (quête Tower Defense, Zephras Isle)",
        },
        {
          emplacement: 'Mains',
          objet: 'Gants de pilotage (quête Operation Recombobulation, Dun Morogh)',
        },
        { emplacement: 'Taille', objet: 'Belt of Blades (quête Confront Lorthuna, Zephras Isle)' },
        { emplacement: 'Jambes', objet: "Tracker's Pants (quête Unfortunate News, Zephras Isle)" },
        { emplacement: 'Pieds', objet: 'Empyrean Treads (quête Confront Lorthuna, Zephras Isle)' },
        {
          emplacement: 'Arme',
          objet: 'Honed Greathammer (quête Return to Valanaar, Zephras Isle)',
        },
      ],
    },
    {
      tranche: 'Niveau 20 (Amélioration)',
      pieces: [
        { emplacement: 'Tête', objet: "Defender's Leather Hood (Travail du cuir)" },
        {
          emplacement: 'Cou',
          objet: 'Snake Eye Kaleidoscope (Cavernes des Lamentations, Lady Anacondra)',
        },
        {
          emplacement: 'Épaules',
          objet: 'Epaulières ophidiennes (Cavernes des Lamentations, Lady Anacondra)',
        },
        {
          emplacement: 'Dos',
          objet: 'Cape en écailles de lézard luminescentes (Cavernes des Lamentations, Skum)',
        },
        {
          emplacement: 'Torse',
          objet: "Tunique de la marche de l'Ouest (quête The Defias Brotherhood, Mortemines)",
        },
        {
          emplacement: 'Poignets',
          objet: "Bravo's Armbands (quête Underground Assault, Mortemines)",
        },
        { emplacement: 'Mains', objet: 'Gloves of the Fang (Cavernes des Lamentations)' },
        { emplacement: 'Taille', objet: 'Ceinture défias noircie (Mortemines, Captain Greenskin)' },
        {
          emplacement: 'Jambes',
          objet: 'Leggings of the Fang (Cavernes des Lamentations, Lord Cobrahn)',
        },
        {
          emplacement: 'Pieds',
          objet: 'Footpads of the Fang (Cavernes des Lamentations, Lord Serpentis)',
        },
        {
          emplacement: 'Doigts',
          objet: 'First Mate Band (Mr. Châtiment) et Anneau somptueux (Gilnid), Mortemines',
        },
        { emplacement: 'Bijou', objet: "Lookie's Spyglass (Mortemines, Cookie)" },
        { emplacement: 'Arme', objet: 'Puissant marteau de Smite (Mortemines, Mr. Châtiment)' },
      ],
    },
    {
      tranche: 'Niveau 30 (Amélioration)',
      pieces: [
        {
          emplacement: 'Tête',
          objet: "Casque d'Humbert (Dun Garok Rifleman, Contreforts d'Hillsbrad)",
        },
        {
          emplacement: 'Cou',
          objet: 'Thermaplugg Medal of Honor (Gnomeregan, Crowd Pummeler 9-60)',
        },
        {
          emplacement: 'Épaules',
          objet: 'Unstable Crystalline Shoulderpads (City of Dalaran, Unstable Sentinel)',
        },
        {
          emplacement: 'Dos',
          objet: "Explorer's League Dustcover (quête Prehistoric Prism, Excavation Site: Wetlands)",
        },
        {
          emplacement: 'Torse',
          objet: 'Garb of Florid Feathers (Excavation Site: Wetlands, Shadetooth)',
        },
        { emplacement: 'Poignets', objet: "Technician's Bracers (quête A Fine Mess, Gnomeregan)" },
        {
          emplacement: 'Mains',
          objet: 'Thorncursed Grips (Kraal de Tranchebauge, Aggem Thorncurse)',
        },
        { emplacement: 'Taille', objet: 'Demolition Girdle (Stockade, Kam Deepfury)' },
        {
          emplacement: 'Jambes',
          objet: 'Jambières de Ferine (Kraal de Tranchebauge, Agathelos the Raging)',
        },
        {
          emplacement: 'Pieds',
          objet: "Disjointed Shoes (quête WANTED: Incinerator Gar'im, Les Carmines)",
        },
        {
          emplacement: 'Doigts',
          objet:
            "Sceau de Wrynn (quête An Audience with the King) et Bonebinder's Signet (City of Dalaran)",
        },
        {
          emplacement: 'Bijoux',
          objet:
            "Worgenbane Talisman (Donjon d'Ombrecroc) et Roogug's Severed Head (Kraal de Tranchebauge)",
        },
        { emplacement: 'Arme', objet: 'Démembreur (Kraal de Tranchebauge, Overlord Ramtusk)' },
      ],
    },
    {
      tranche: 'Niveau 40 (Amélioration)',
      pieces: [
        { emplacement: 'Tête', objet: 'Heaume du berserker enragé (Monastère écarlate, Herod)' },
        {
          emplacement: 'Cou',
          objet: "Archmagister's Faceted Pendant (City of Dalaran, Shade of the Archmage)",
        },
        { emplacement: 'Épaules', objet: 'Viscera Spaulders (The Drowned City, Deathless Marrow)' },
        {
          emplacement: 'Dos',
          objet: 'Waterlogged Burial Shroud (The Drowned City, Primeval Elemental)',
        },
        { emplacement: 'Torse', objet: 'Kolkar Marauder Chain (quête Khan Hratha, Désolace)' },
        {
          emplacement: 'Poignets',
          objet: "Stromgarde Bracers (quête WANTED: Marez Cowl, Hautes-terres d'Arathi)",
        },
        {
          emplacement: 'Mains',
          objet: 'Gantelets écarlates (Monastère écarlate, Scarlet Centurion)',
        },
        {
          emplacement: 'Taille',
          objet: 'Ceinture de champion sanglier (Souilles de Tranchebauge, Ragglesnout)',
        },
        {
          emplacement: 'Jambes',
          objet: 'Undertow Legguards (quête The Curse of the Tides, Vallée de Strangleronce)',
        },
        { emplacement: 'Pieds', objet: 'Manascale Treads (City of Dalaran, Mana Devourer)' },
        {
          emplacement: 'Doigts',
          objet:
            "Purified Ring (quête Bring the Light) et Zarmok's Plated Signet (Krol'dok Stronghold)",
        },
        {
          emplacement: 'Arme',
          objet: 'Mordos (quête In the Name of the Light, Monastère écarlate)',
        },
      ],
    },
    {
      tranche: 'Niveau 50 (Amélioration)',
      pieces: [
        { emplacement: 'Cou', objet: 'Sentimental Locket (Alcaz Prison, Katerina the Cleaner)' },
        { emplacement: 'Épaules', objet: 'Espauliers Rockshard (Uldaman, Ancient Stone Keeper)' },
        {
          emplacement: 'Dos',
          objet: 'Cape du voile noir (Profondeurs de Blackrock, High Interrogator Gerstahn)',
        },
        {
          emplacement: 'Torse',
          objet: 'Cutthroat Chestguard (Alcaz Prison, Katerina the Cleaner)',
        },
        {
          emplacement: 'Poignets',
          objet: 'Bracers of the Stone Princess (Maraudon, Princess Theradras)',
        },
        { emplacement: 'Mains', objet: 'Gantelets poigne-de-roc (Maraudon, Landslide)' },
        {
          emplacement: 'Jambes',
          objet: 'Jambières des Entourloupeurs infernaux (Maraudon, Lord Vyletongue)',
        },
        {
          emplacement: 'Pieds',
          objet:
            'Grèves du désespoir cinglant (Profondeurs de Blackrock, High Interrogator Gerstahn)',
        },
        {
          emplacement: 'Doigts',
          objet:
            "Anneau de noirepierre (Maraudon) et Anneau des Cyclopes (Profondeurs de Blackrock, Ok'thor the Breaker)",
        },
        {
          emplacement: 'Bijoux',
          objet:
            'Cleansed Vilebranch Medallion (quête Saving Sharpbeak, Hinterlands) et Emblem of Slamming',
        },
        { emplacement: 'Arme', objet: 'Frappe-roche (Uldaman, Archaedas)' },
      ],
    },
  ],
  bis60: [
    {
      emplacement: 'Tête',
      objet:
        'Resto : Living Crown (LW) · Amélio : Mask of the Unforgiven (Stratholme) · Élém : Blue Dragonscale Helm (LW)',
    },
    {
      emplacement: 'Cou',
      objet:
        "Resto : Chaîne de cou animée (Stratholme) · Amélio : Perles de puissance ogre (quête Falrin's Vendetta) · Élém : Orb of the Darkmoon (Darkmoon, 1200 tickets)",
    },
    {
      emplacement: 'Épaules',
      objet:
        'Resto : Eternity Pauldrons (LW) · Amélio : Epaulières de précision (Pic Blackrock) · Élém : Spiritcaller Mantle (LW)',
    },
    {
      emplacement: 'Dos',
      objet:
        'Resto : Hide of the Wild (LW) · Amélio : Cape of the Black Baron (Stratholme) · Élém : Cloak of Earth and Sky (couture)',
    },
    {
      emplacement: 'Torse',
      objet:
        'Resto : Cuirasse en écailles de dragon rouge (LW) · Amélio : Dawn Armor (LW) · Élém : Tunic of the Crescent Moon (Stratholme)',
    },
    {
      emplacement: 'Poignets',
      objet:
        "Resto : Bracières en faisceaux renforcés (Scholomance) · Amélio : Brassards griffes-tranchantes (Pic Blackrock) · Élém : Garde-bras coeur-d'airain (Pic Blackrock)",
    },
    {
      emplacement: 'Mains',
      objet:
        "Resto : Gantelets d'harmonie (Hache-tripes) · Amélio et Élém : Skyfury Gauntlets (quête The Darkreaver Menace)",
    },
    {
      emplacement: 'Taille',
      objet:
        'Resto : Corde de pédoncule (Hache-tripes) · Amélio : Might of the Timbermaw (LW) · Élém : Ceinturon du barrage (Stratholme)',
    },
    {
      emplacement: 'Jambes',
      objet:
        "Resto : Legplates of the Chromatic Defier (quête, Maleterres de l'ouest) · Amélio : Pristine Scorpid Leggings (LW) · Élém : Ironfeather Leggings (LW)",
    },
    {
      emplacement: 'Pieds',
      objet:
        'Resto : Spiritcaller Greaves (LW) · Amélio : Bottes du Déchirevent (Scholomance) · Élém : Spiritcaller Boots (LW)',
    },
    {
      emplacement: 'Doigt 1',
      objet:
        'Resto : Sceau de Fordring (quête In Dreams) · Amélio : Anneau de noirepierre (Maraudon) · Élém : Anneau runique de sorcellerie (Pic Blackrock)',
    },
    {
      emplacement: 'Doigt 2',
      objet:
        'Resto : Anneau de flamme émeraude (Hache-tripes) · Amélio : Anneau de fourberie démoniaque (Hache-tripes) · Élém : Anneau de domination de Don Mauricio (Scholomance)',
    },
    {
      emplacement: 'Bijou 1',
      objet:
        'Resto : Second souffle (Profondeurs de Blackrock) · Amélio et Élém : Oeil de Couveuse (Pic Blackrock)',
    },
    {
      emplacement: 'Bijou 2',
      objet:
        'Resto et Élém : Cleansed Vilebranch Icon · Amélio : Cleansed Vilebranch Medallion (quête Saving Sharpbeak, Hinterlands)',
    },
    {
      emplacement: 'Main droite',
      objet:
        "Resto : Marteau de revitalisation (Hache-tripes) · Amélio : Forest Defender's Axe (forge) · Élém : Marteau du maître-forgeron (Pic Blackrock)",
    },
    {
      emplacement: 'Main gauche',
      objet:
        'Resto : Evergreen Shield (forge) · Élém : Draconian Aegis of the Legion (Pic Blackrock)',
    },
  ],

  raid: [
    'Restauration est la spé la mieux classée pour les raids (tier S chez les soigneurs selon Timesaver). Respec en 0/17/34.',
    'Garde Remous sur ton tank : Salve de guérison lancé sur lui soigne 50 % de plus (hotfix du 15 décembre 2026 ; Remous : recharge 8 s et un premier tick dès la pose).',
    'Totem de Vague de mana vers 80 % de mana, pour ne pas le gaspiller.',
    "Rapidité de la nature + Vague de soins en macro : ton soin d'urgence instantané.",
    'Totemic Call déplace tes totems actifs vers toi quand le raid bouge : pas besoin de les reposer.',
    'Les totems ne touchent que ton groupe : place-toi avec les joueurs qui en profitent le plus (Totem Furie-des-vents pour la mêlée, Fontaine de mana pour les lanceurs) (repère Classic, à confirmer).',
    "Totem de Séisme libère ton groupe d'une peur : utile contre Onyxia (repère Classic, à confirmer).",
    'Élémentaire : dans un raid avec plusieurs lanceurs, Timesaver signale une variante 31/4/16 avec Totem de Vague de mana.',
    'Les premiers épiques de niveau 60 de décembre ne sont pas encore attribués à des boss précis : Timesaver les note « source à confirmer ».',
  ],

  macros: [
    {
      titre: 'Interruption',
      code: '#showtooltip Horion de terre\n/stopcasting\n/cast Horion de terre',
      note: 'Coupe ton incantation et interrompt tout de suite.',
    },
    {
      titre: 'Tous les totems',
      code: '#showtooltip\n/cast [mod:shift] Call of the Ancestors; [mod:ctrl] Call of the Spirits; Call of the Elements',
      note: 'Call of the Elements au 20, Call of the Ancestors au 30, Call of the Spirits au 40.',
    },
    {
      titre: 'Ramasser ou déplacer les totems',
      code: '#showtooltip\n/cast [mod:shift] Totemic Call; Rappel totémique',
    },
    {
      titre: 'Totem de Séisme',
      code: '#showtooltip Totem de Séisme\n/stopcasting\n/cast Totem de Séisme',
      note: 'À poser avant la peur.',
    },
    {
      titre: 'Loup fantôme sans annulation',
      code: '#showtooltip Loup fantôme\n/cast !Loup fantôme',
    },
    {
      titre: 'Remous au survol',
      code: '#showtooltip Remous\n/cast [@mouseover,help,nodead] Remous; Remous',
    },
    {
      titre: 'Salve de guérison au survol',
      code: '#showtooltip Salve de guérison\n/cast [@mouseover,help,nodead] Salve de guérison; Salve de guérison',
    },
    {
      titre: 'Rapidité de la nature + Vague de soins',
      code: '#showtooltip Vague de soins\n/stopcasting\n/cast Rapidité de la nature\n/cast [@mouseover,help,nodead] Vague de soins; Vague de soins',
      note: 'Si le soin ne part pas au premier appui, appuie une deuxième fois.',
    },
    {
      titre: 'Poison ou maladie',
      code: '#showtooltip\n/cast [mod:shift,@mouseover,help,nodead] Guérison des maladies; [mod:shift] Guérison des maladies; [@mouseover,help,nodead] Guérison du poison; Guérison du poison',
    },
    {
      titre: 'Courroux naturel',
      code: '#showtooltip Courroux naturel\n/startattack\n/cast Courroux naturel',
    },
    {
      titre: 'Burst Amélioration',
      code: '#showtooltip Rage of the Farseer\n/startattack\n/cast Rage of the Farseer\n/use 13\n/use 14',
    },
  ],
  addons: [
    {
      addon: 'VuhDo',
      pourquoi:
        'Cadres de raid et soins au clic pour la Restauration (version Forever disponible).',
    },
    { addon: 'Grid2', pourquoi: 'Cadres compacts pour la Restauration, plus légers que VuhDo.' },
    {
      addon: 'Deadly Boss Mods',
      pourquoi: 'Prévient des techniques des boss : sortir, arrêter de lancer, changer de cible.',
    },
    { addon: 'Details! Damage Meter', pourquoi: 'Compteur de dégâts avec journal de mort.' },
    {
      addon: 'TellMeWhen',
      pourquoi:
        'Icônes de recharges et de buffs ; teste chaque icône, Forever limite ce qu’il lit en combat. Pas d’addon de minuteur de totems recommandé.',
    },
    {
      addon: 'Bartender4',
      pourquoi: 'Barres d’action en plus pour ranger totems et sorts utilitaires.',
    },
  ],
  metiers:
    "En leveling : Dépeçage + Travail du cuir. Le Travail du cuir fabrique douze pièces de la liste pré-raid du chaman (Living Crown, Dawn Armor, Spiritcaller Mantle…). Au 60 : Travail du cuir + Alchimie pour la Restauration (Flacon de sagesse distillée), ou + Enchantement pour l’Élémentaire et l’Amélioration (Frozen Heart of the Mountain). Ingénieur pour le JcJ. N’apprends pas Forge ni Couture : achète Forest Defender's Axe, Evergreen Shield et Cloak of Earth and Sky.",

  sources: [
    {
      nom: 'Blizzard — WoW: Forever Hotfixes (15 décembre 2026)',
      url: 'https://news.blizzard.com/en-us/article/24315281/wow-forever-hotfixes-december-15-2026',
    },
    {
      nom: 'WoW Classic Forever Info — talents du chaman',
      url: 'https://wowclassicforever.info/talent/shaman/',
    },
    {
      nom: 'Classic WoW Forever — talents du chaman',
      url: 'https://classicwowforever.com/talents/shaman/',
    },
    { nom: 'Timesaver — Shaman guide', url: 'https://timesaver.gg/guides/wow-forever/shaman' },
    ts,
    tsResto,
    tsEnh,
    tsEle,
    {
      nom: 'Timesaver — Shaman races',
      url: 'https://timesaver.gg/guides/wow-forever/shaman/races',
    },
    {
      nom: 'Timesaver — Shaman macros',
      url: 'https://timesaver.gg/guides/wow-forever/shaman/macros',
    },
    {
      nom: 'Timesaver — Shaman professions',
      url: 'https://timesaver.gg/guides/wow-forever/shaman/professions',
    },
    {
      nom: 'Timesaver — stuff Amélioration',
      url: 'https://timesaver.gg/tools/wow-forever/leveling-gear/shaman/enhancement',
    },
    {
      nom: 'Timesaver — stuff Restauration',
      url: 'https://timesaver.gg/tools/wow-forever/leveling-gear/shaman/restoration',
    },
    {
      nom: 'Timesaver — stuff Élémentaire',
      url: 'https://timesaver.gg/tools/wow-forever/leveling-gear/shaman/elemental',
    },
    { nom: 'WoW Forever Addons — chaman', url: 'https://wowforeveraddons.com/classes/shaman' },
  ],
};
