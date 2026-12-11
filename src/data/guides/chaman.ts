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
  nom: 'Timesaver — Restoration Shaman',
  url: 'https://timesaver.gg/guides/wow-forever/shaman/restoration',
};
const tsEnh = {
  nom: 'Timesaver — Enhancement Shaman',
  url: 'https://timesaver.gg/guides/wow-forever/shaman/enhancement',
};
const tsEle = {
  nom: 'Timesaver — Elemental Shaman',
  url: 'https://timesaver.gg/guides/wow-forever/shaman/elemental',
};

export const guide: GuideClasse = {
  slug: 'chaman',
  nom: 'Chaman',
  icone: 'classicon_shaman',
  roles: 'Soigneur, DPS mêlée, DPS distance',
  resume:
    "Monte en Amélioration (18/25/8) : c'est la spé la plus rapide en solo. Au 60, passe Restauration pour les raids et donjons (0/17/34) : Chain Heal fait du chaman un soigneur très demandé.",
  maj: '11 décembre 2026',

  plan: [
    {
      niveaux: '1-10',
      spe: 'Pas de talents',
      objectif:
        'Totem de Terre au 4 (Teo Hammerstorm, Anvilmar), Rockbiter Weapon et Lightning Shield au 8, totem de Feu au 10.',
    },
    {
      niveaux: '10-25',
      spe: 'Amélioration',
      objectif:
        'Thundering Strikes, Mental Dexterity, Elemental Weapons, puis Stormstrike au 25. Totem d’Eau au 20 et Ghost Wolf.',
    },
    {
      niveaux: '25-34',
      spe: 'Amélioration',
      objectif:
        'Improved Ghost Wolf, Flurry, Improved Stormstrike. Totem d’Air et Windfury Weapon au 30.',
    },
    {
      niveaux: '35-52',
      spe: 'Élémentaire (points de soutien)',
      objectif:
        'Concussion, Elemental Devastation, Call of Flame, Convection, Trial by Fire, Earthbound. Chain Heal au 40 : tu peux soigner les donjons.',
    },
    {
      niveaux: '53-60',
      spe: 'Restauration (points de soutien)',
      objectif:
        'Tidal Focus (+5 % de toucher) et Mindfulness. Au 60, respec 0/17/34 pour soigner les raids.',
    },
  ],
  conseilsRace:
    "Côté Alliance, le chaman est forcément Nain. Ses raciaux sur Forever : Artisan's Precision (+1 % de toucher aux sorts et attaques), Stoneform (retire et immunise contre saignements, poisons et maladies, −10 % de dégâts physiques pendant 8 s), Big Game Hunter (+5 % de dégâts contre les bêtes) et Find Treasure. Timesaver le classe en « top pick » Alliance ; l'écart entre races reste faible.",

  arbres: [
    {
      id: 'elementaire',
      name: 'Élémentaire',
      tiers: [
        [
          t('Convection', 5, 'spell_nature_wispsplode'),
          t('Concussion', 5, 'spell_nature_earthshock'),
        ],
        [
          t('Elemental Devastation', 3, 'spell_fire_elementaldevastation'),
          t('Reverberation', 5, 'spell_frost_frostward'),
          t('Elemental Alacrity', 3, 'spell_lightning_lightningbolt01'),
          t('Call of Flame', 3, 'spell_fire_immolation'),
        ],
        [
          t('Elemental Focus', 1, 'spell_shadow_manaburn'),
          t('Elemental Warding', 3, 'spell_nature_spiritarmor'),
        ],
        [
          t('Trial by Fire', 2, 'spell_fire_sealoffire'),
          t('Eye of the Storm', 3, 'spell_nature_eyeofthestorm'),
          t('Earthbound', 1, 'spell_nature_stranglevines'),
        ],
        [
          t('Elemental Reach', 2, 'spell_nature_stormreach'),
          t('Call of Thunder', 1, 'spell_nature_callstorm'),
          t('Lightning Overload', 3, 'spell_nature_lightningoverload'),
        ],
        [t('Elemental Fury', 5, 'spell_fire_volcano')],
        [t('Lightning Mastery', 1, 'spell_nature_unrelentingstorm')],
      ],
    },
    {
      id: 'amelioration',
      name: 'Amélioration',
      tiers: [
        [
          t("Earth's Grasp", 2, 'spell_nature_stoneclawtotem'),
          t('Thundering Strikes', 5, 'ability_thunderbolt'),
          t('Ancestral Knowledge', 5, 'spell_shadow_grimward'),
        ],
        [
          t('Guardian Totems', 2, 'spell_nature_stoneskintotem'),
          t('Mental Dexterity', 3, 'spell_nature_mentalquickness'),
          t('Improved Lightning Shield', 3, 'spell_nature_lightningshield'),
        ],
        [
          t('Elemental Weapons', 3, 'spell_fire_flametounge'),
          t('Shamanistic Focus', 1, 'spell_nature_elementalabsorption'),
          t('Anticipation', 3, 'spell_nature_mirrorimage'),
        ],
        [
          t('Toughness', 5, 'spell_holy_devotion'),
          t('Flurry', 5, 'ability_ghoulfrenzy'),
          t('Stormstrike', 1, 'ability_shaman_stormstrike'),
          t('Improved Ghost Wolf', 2, 'spell_nature_spiritwolf'),
        ],
        [
          t('Spirit Weapons', 1, 'ability_parry'),
          t('Mental Quickness', 2, 'spell_nature_sleep'),
          t('Improved Stormstrike', 2, 'spell_shaman_improvedstormstrike'),
        ],
        [t('Maelstrom Weapon', 5, 'spell_shaman_maelstromweapon')],
        [t('Rage of the Farseer', 1, 'spell_nature_bloodlust')],
      ],
    },
    {
      id: 'restauration',
      name: 'Restauration',
      tiers: [
        [
          t('Improved Healing Wave', 5, 'spell_nature_magicimmunity'),
          t('Tidal Focus', 5, 'spell_frost_manarecharge'),
        ],
        [
          t('Mindfulness', 3, 'spell_nature_sleep'),
          t('Natural Grace', 3, 'spell_nature_healingtouch'),
          t('Totemic Focus', 5, 'spell_nature_moonglow'),
          t('Improved Reincarnation', 2, 'spell_nature_reincarnation'),
        ],
        [
          t('Ancestral Healing', 3, 'spell_nature_undyingstrength'),
          t('Healing Focus', 3, 'spell_nature_healingwavelesser'),
          t('Water Shield', 1, 'ability_shaman_watershield'),
        ],
        [
          t('Tidal Mastery', 5, 'spell_nature_tranquility'),
          t('Restorative Totems', 5, 'spell_nature_manaregentotem'),
          t('Mana Tide Totem', 1, 'spell_frost_summonwaterelemental'),
        ],
        [
          t('Healing Way', 3, 'spell_nature_healingway'),
          t("Nature's Swiftness", 1, 'spell_nature_ravenform'),
        ],
        [t('Purification', 5, 'spell_frost_wizardmark')],
        [t('Riptide', 1, 'spell_nature_riptide')],
      ],
    },
  ],

  builds: [
    {
      titre: 'Niveaux 10-60 : Amélioration (18/25/8)',
      intro:
        'Le build de leveling de Timesaver, le plus rapide en solo : Stormstrike dès le 25, Windfury Weapon au 30. Les points du 35 au 60 vont en Élémentaire puis en Restauration.',
      source: ts,
      etapes: [
        {
          levels: '10-14',
          picks: [{ talent: 'Thundering Strikes', points: 5 }],
          note: '+5 % de critique',
        },
        {
          levels: '15-17',
          picks: [{ talent: 'Mental Dexterity', points: 3 }],
          note: "puissance d'attaque = 100 % de ton Intelligence",
        },
        { levels: '18-19', picks: [{ talent: 'Improved Lightning Shield', points: 2 }] },
        { levels: '20-22', picks: [{ talent: 'Elemental Weapons', points: 3 }] },
        {
          levels: '23',
          picks: [{ talent: 'Shamanistic Focus', points: 1 }],
          note: 'Shocks et Lightning Shield 45 % moins chers',
        },
        { levels: '24', picks: [{ talent: 'Anticipation', points: 1 }] },
        { levels: '25', picks: [{ talent: 'Stormstrike', points: 1 }] },
        {
          levels: '26-27',
          picks: [{ talent: 'Improved Ghost Wolf', points: 2 }],
          note: 'Ghost Wolf instantané et utilisable en intérieur',
        },
        { levels: '28-29', picks: [{ talent: 'Flurry', points: 2 }] },
        {
          levels: '30-31',
          picks: [{ talent: 'Improved Stormstrike', points: 2 }],
          note: 'régénération de mana après Stormstrike',
        },
        { levels: '32-33', picks: [{ talent: 'Mental Quickness', points: 2 }] },
        { levels: '34', picks: [{ talent: 'Spirit Weapons', points: 1 }] },
        { levels: '35-39', picks: [{ talent: 'Concussion', points: 5 }] },
        { levels: '40-42', picks: [{ talent: 'Elemental Devastation', points: 3 }] },
        { levels: '43-45', picks: [{ talent: 'Call of Flame', points: 3 }] },
        { levels: '46', picks: [{ talent: 'Elemental Focus', points: 1 }] },
        { levels: '47-49', picks: [{ talent: 'Convection', points: 3 }] },
        { levels: '50-51', picks: [{ talent: 'Trial by Fire', points: 2 }] },
        { levels: '52', picks: [{ talent: 'Earthbound', points: 1 }] },
        { levels: '53-57', picks: [{ talent: 'Tidal Focus', points: 5 }], note: '+5 % de toucher' },
        { levels: '58-60', picks: [{ talent: 'Mindfulness', points: 3 }] },
      ],
    },
    {
      titre: 'Niveaux 10-60 : Restauration (0/10/41)',
      intro:
        'Pour une deuxième spé de soin en donjon (Riptide dès le 40). Lent en solo : quête en Amélioration, soigne en Restauration.',
      source: tsResto,
      etapes: [
        { levels: '10-14', picks: [{ talent: 'Tidal Focus', points: 5 }] },
        { levels: '15-17', picks: [{ talent: 'Mindfulness', points: 3 }] },
        { levels: '18-19', picks: [{ talent: 'Improved Healing Wave', points: 2 }] },
        { levels: '20', picks: [{ talent: 'Water Shield', points: 1 }] },
        { levels: '21-23', picks: [{ talent: 'Improved Healing Wave', points: 3 }] },
        { levels: '24', picks: [{ talent: 'Ancestral Healing', points: 1 }] },
        { levels: '25', picks: [{ talent: 'Mana Tide Totem', points: 1 }] },
        { levels: '26-30', picks: [{ talent: 'Tidal Mastery', points: 5 }] },
        { levels: '31', picks: [{ talent: "Nature's Swiftness", points: 1 }] },
        { levels: '32-34', picks: [{ talent: 'Healing Way', points: 3 }] },
        { levels: '35-39', picks: [{ talent: 'Purification', points: 5 }] },
        { levels: '40', picks: [{ talent: 'Riptide', points: 1 }] },
        { levels: '41-45', picks: [{ talent: 'Thundering Strikes', points: 5 }] },
        { levels: '46-47', picks: [{ talent: 'Ancestral Healing', points: 2 }] },
        { levels: '48-52', picks: [{ talent: 'Restorative Totems', points: 5 }] },
        { levels: '53-55', picks: [{ talent: 'Healing Focus', points: 3 }] },
        { levels: '56-60', picks: [{ talent: 'Ancestral Knowledge', points: 5 }] },
      ],
    },
    {
      titre: 'Niveau 60 : Restauration raid et donjons (0/17/34)',
      intro:
        'Le build de raid de Timesaver. Par rapport au 0/10/41, il lâche Restorative Totems et 2 points de Tidal Focus pour Improved Ghost Wolf (loup en intérieur). Sur un combat statique, tu peux garder le 0/10/41.',
      source: tsResto,
      etapes: [
        {
          levels: '60',
          note: 'respec complet, rangée par rangée',
          picks: [
            { talent: "Earth's Grasp", points: 2 },
            { talent: 'Thundering Strikes', points: 5 },
            { talent: 'Ancestral Knowledge', points: 5 },
            { talent: 'Guardian Totems', points: 2 },
            { talent: 'Shamanistic Focus', points: 1 },
            { talent: 'Improved Ghost Wolf', points: 2 },
            { talent: 'Improved Healing Wave', points: 5 },
            { talent: 'Tidal Focus', points: 3 },
            { talent: 'Mindfulness', points: 3 },
            { talent: 'Ancestral Healing', points: 3 },
            { talent: 'Healing Focus', points: 3 },
            { talent: 'Water Shield', points: 1 },
            { talent: 'Tidal Mastery', points: 5 },
            { talent: 'Mana Tide Totem', points: 1 },
            { talent: 'Healing Way', points: 3 },
            { talent: "Nature's Swiftness", points: 1 },
            { talent: 'Purification', points: 5 },
            { talent: 'Riptide', points: 1 },
          ],
        },
      ],
    },
    {
      titre: 'Niveau 60 : Amélioration raid (17/34/0)',
      intro:
        "Le leveling s'arrête avant Maelstrom Weapon et Rage of the Farseer : respec au 60. En donjon, avec peu de toucher sur ton stuff, Timesaver propose aussi un 17/26/8 qui garde Tidal Focus.",
      source: tsEnh,
      etapes: [
        {
          levels: '60',
          note: 'respec complet, rangée par rangée',
          picks: [
            { talent: 'Concussion', points: 5 },
            { talent: 'Elemental Devastation', points: 3 },
            { talent: 'Reverberation', points: 3 },
            { talent: 'Call of Flame', points: 3 },
            { talent: 'Elemental Focus', points: 1 },
            { talent: 'Trial by Fire', points: 2 },
            { talent: 'Thundering Strikes', points: 5 },
            { talent: 'Ancestral Knowledge', points: 3 },
            { talent: 'Mental Dexterity', points: 3 },
            { talent: 'Elemental Weapons', points: 3 },
            { talent: 'Shamanistic Focus', points: 1 },
            { talent: 'Flurry', points: 5 },
            { talent: 'Stormstrike', points: 1 },
            { talent: 'Improved Ghost Wolf', points: 2 },
            { talent: 'Spirit Weapons', points: 1 },
            { talent: 'Mental Quickness', points: 2 },
            { talent: 'Improved Stormstrike', points: 2 },
            { talent: 'Maelstrom Weapon', points: 5 },
            { talent: 'Rage of the Farseer', points: 1 },
          ],
        },
      ],
    },
    {
      titre: 'Niveau 60 : Élémentaire raid et donjons (32/11/8)',
      intro:
        "Le build de raid Élémentaire de Timesaver : Élémentaire jusqu'à Lightning Mastery, plus Tidal Focus pour 5 % de toucher. Spé classée C en DPS par Timesaver : à jouer pour le style.",
      source: tsEle,
      etapes: [
        {
          levels: '60',
          note: 'respec complet, rangée par rangée',
          picks: [
            { talent: 'Convection', points: 5 },
            { talent: 'Concussion', points: 5 },
            { talent: 'Elemental Alacrity', points: 3 },
            { talent: 'Call of Flame', points: 3 },
            { talent: 'Elemental Focus', points: 1 },
            { talent: 'Trial by Fire', points: 2 },
            { talent: 'Eye of the Storm', points: 3 },
            { talent: 'Call of Thunder', points: 1 },
            { talent: 'Lightning Overload', points: 3 },
            { talent: 'Elemental Fury', points: 5 },
            { talent: 'Lightning Mastery', points: 1 },
            { talent: 'Thundering Strikes', points: 5 },
            { talent: 'Ancestral Knowledge', points: 5 },
            { talent: 'Shamanistic Focus', points: 1 },
            { talent: 'Tidal Focus', points: 5 },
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
        'Earth Shock (4), Healing Wave et Earthbind Totem (6), Lightning Shield, Lightning Bolt, Stoneclaw Totem, Rockbiter Weapon (8), Flametongue Weapon, Flame Shock, Strength of Earth Totem (10)',
      utiliser:
        'Rockbiter Weapon sur ton arme, Lightning Shield avant chaque pull, Earth Shock pour finir ou interrompre.',
      achats: 'Rien d’obligatoire. Fais la quête du totem de Terre au 4 et celle du Feu au 10.',
    },
    {
      niveaux: '12-20',
      sorts:
        'Purge, Ancestral Spirit, Fire Nova (12), Stoneskin Totem (14), Cure Poison (16), Tremor Totem (18), Ghost Wolf, Searing Totem, Lesser Healing Wave, Frostbrand Weapon, Frost Shock, Totemic Recall, Call of the Elements (20)',
      utiliser: 'Ghost Wolf pour voyager. Call of the Elements pose tes totems en un sort.',
      achats:
        'Skinning + Leatherworking conseillés : le cuir finance la formation. Quête du totem d’Eau au 20.',
    },
    {
      niveaux: '22-30',
      sorts:
        'Water Breathing, Cure Disease, Poison Cleansing Totem, Totemic Call (22), Frost Resistance Totem (24), Mana Spring Totem, Far Sight, Magma Totem (26), Water Walking, Fire Resistance Totem, Flametongue Totem (28), Astral Recall, Healing Stream Totem, Grounding Totem, Windfury Weapon, Nature Resistance Totem, Reincarnation, Call of the Ancestors (30)',
      utiliser: 'Windfury Weapon remplace Rockbiter Weapon au 30. Stormstrike dès qu’il est prêt.',
      achats:
        'Une arme à deux mains lente : Windfury et Stormstrike en dépendent. Quête du totem d’Air au 30.',
    },
    {
      niveaux: '32-40',
      sorts:
        'Chain Lightning, Windfury Totem (32), Sentry Totem (34), Windwall Totem (36), Disease Cleansing Totem (38), Chain Heal, Call of the Spirits (40) + nouveaux rangs',
      utiliser:
        'Chain Heal au 40 : tu peux soigner les donjons. Riptide aussi si tu joues Restauration.',
      achats:
        'Prends une deuxième spé Restauration pour les donjons, à côté de la spé de quête (conseil Timesaver).',
    },
    {
      niveaux: '42-50',
      sorts:
        'Grace of Air Totem (42) + nouveaux rangs (Lightning Bolt, Chain Heal, Windfury Weapon, Healing Stream Totem…)',
      utiliser:
        'Garde tes rangs à jour à chaque niveau pair : le formateur ajoute des rangs presque à chaque visite.',
      achats: 'Rangs du formateur.',
    },
    {
      niveaux: '52-60',
      sorts:
        'Derniers rangs : Lightning Bolt et Chain Lightning (56), Earth Shock et Windfury Weapon (60), Riptide si talent (50 et 60)',
      utiliser: 'Au 60, respec : 0/17/34 pour soigner, 17/34/0 pour la mêlée.',
      achats:
        'Consommables de raid : Flask of Distilled Wisdom, Greater Mageblood Elixir, Major Mana Potion (soin).',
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
        'Avant le pull : Lightning Shield et tes totems (Strength of Earth, Searing, Grace of Air).',
        'Pull à distance avec Lightning Bolt rang 1 : le plus rapide et le moins cher.',
        "Ne coupe jamais l'attaque auto : elle fait l'essentiel des dégâts.",
        'Stormstrike dès qu’il est prêt, y compris juste après une esquive ou une parade qui le réinitialise.',
        'Earth Shock au rang max, ou garde-le pour interrompre un lanceur de sorts.',
        'Fire Nova seulement avec du mana en trop.',
      ],
      note: 'Au-delà de deux monstres, ça devient dur. Si le pull tourne mal : Stoneclaw Totem et Healing Wave.',
    },
    {
      titre: 'Soin du tank (Restauration)',
      etapes: [
        'Avant le pull : Water Shield et tes totems (Strength of Earth Totem).',
        'Riptide sur le tank, recasté à la fin.',
        'Healing Wave comme soin principal, rang plus bas si le tank est peu touché.',
        'Lesser Healing Wave si le tank risque de mourir avant que Healing Wave arrive.',
        "Urgence : Nature's Swiftness puis Healing Wave au rang max.",
      ],
    },
    {
      titre: 'Soin de groupe (Restauration)',
      etapes: [
        'Riptide gardé sur le tank.',
        'Chain Heal dès que deux joueurs ou plus sont blessés, lancé sur la cible de Riptide (+25 %).',
        'Rangs plus bas de Chain Heal sur les longs combats.',
        "Healing Wave d'un rang plus bas sur un joueur trop loin pour Chain Heal.",
        'Mana Tide Totem vers 80 % de mana.',
      ],
    },
    {
      titre: 'DPS mono-cible (Élémentaire)',
      etapes: [
        'Searing Totem avant le pull.',
        'Lightning Bolt pour ouvrir.',
        'Flame Shock, recasté quand il expire (pas sur un monstre presque mort).',
        'Lightning Mastery dès qu’il est prêt.',
        'Chain Lightning sur un proc de Clearcasting hors Lightning Mastery.',
        'Lightning Bolt dans chaque trou.',
      ],
      note: 'Pas de Lava Burst sur Forever : Call of Thunder l’a remplacé.',
    },
    {
      titre: 'Packs (Élémentaire)',
      etapes: [
        'Magma Totem là où les monstres vont se tenir.',
        'Lightning Mastery.',
        'Chain Lightning et Fire Nova dès qu’ils sont prêts.',
        "Flame Shock sur jusqu'à trois cibles.",
        'Lightning Bolt avec le mana restant.',
      ],
    },
  ],
  stats: [
    {
      contexte: 'Amélioration',
      ordre:
        "Dégâts de l'arme > Toucher > Force > Intelligence > Critique > Agilité > Endurance. 1 Force = 2 puissance d'attaque ; 1 Intelligence = 1 PA via Mental Dexterity.",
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
        "Ta mêlée rate 8 % du temps contre un boss. Le Nain a +1 % (Artisan's Precision), Tidal Focus 5/5 donne +5 %.",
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
          objet: 'Driving Gloves (quête Operation Recombobulation, Dun Morogh)',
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
        { emplacement: 'Tête', objet: "Defender's Leather Hood (Leatherworking)" },
        { emplacement: 'Cou', objet: 'Snake Eye Kaleidoscope (Wailing Caverns, Lady Anacondra)' },
        { emplacement: 'Épaules', objet: "Serpent's Shoulders (Wailing Caverns, Lady Anacondra)" },
        { emplacement: 'Dos', objet: 'Glowing Lizardscale Cloak (Wailing Caverns, Skum)' },
        {
          emplacement: 'Torse',
          objet: 'Tunic of Westfall (quête The Defias Brotherhood, Deadmines)',
        },
        {
          emplacement: 'Poignets',
          objet: "Bravo's Armbands (quête Underground Assault, Deadmines)",
        },
        { emplacement: 'Mains', objet: 'Gloves of the Fang (Wailing Caverns)' },
        { emplacement: 'Taille', objet: 'Blackened Defias Belt (Deadmines, Captain Greenskin)' },
        { emplacement: 'Jambes', objet: 'Leggings of the Fang (Wailing Caverns, Lord Cobrahn)' },
        { emplacement: 'Pieds', objet: 'Footpads of the Fang (Wailing Caverns, Lord Serpentis)' },
        {
          emplacement: 'Doigts',
          objet: 'First Mate Band (Mr. Smite) et Lavishly Jeweled Ring (Gilnid), Deadmines',
        },
        { emplacement: 'Bijou', objet: "Lookie's Spyglass (Deadmines, Cookie)" },
        { emplacement: 'Arme', objet: "Smite's Mighty Hammer (Deadmines, Mr. Smite)" },
      ],
    },
    {
      tranche: 'Niveau 30 (Amélioration)',
      pieces: [
        { emplacement: 'Tête', objet: "Humbert's Helm (Dun Garok Rifleman, Hillsbrad Foothills)" },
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
        { emplacement: 'Mains', objet: 'Thorncursed Grips (Razorfen Kraul, Aggem Thorncurse)' },
        { emplacement: 'Taille', objet: 'Demolition Girdle (Stockade, Kam Deepfury)' },
        { emplacement: 'Jambes', objet: 'Ferine Leggings (Razorfen Kraul, Agathelos the Raging)' },
        {
          emplacement: 'Pieds',
          objet: "Disjointed Shoes (quête WANTED: Incinerator Gar'im, Redridge Mountains)",
        },
        {
          emplacement: 'Doigts',
          objet:
            "Seal of Wrynn (quête An Audience with the King) et Bonebinder's Signet (City of Dalaran)",
        },
        {
          emplacement: 'Bijoux',
          objet: "Worgenbane Talisman (Shadowfang Keep) et Roogug's Severed Head (Razorfen Kraul)",
        },
        { emplacement: 'Arme', objet: 'Corpsemaker (Razorfen Kraul, Overlord Ramtusk)' },
      ],
    },
    {
      tranche: 'Niveau 40 (Amélioration)',
      pieces: [
        { emplacement: 'Tête', objet: "Raging Berserker's Helm (Scarlet Monastery, Herod)" },
        {
          emplacement: 'Cou',
          objet: "Archmagister's Faceted Pendant (City of Dalaran, Shade of the Archmage)",
        },
        { emplacement: 'Épaules', objet: 'Viscera Spaulders (The Drowned City, Deathless Marrow)' },
        {
          emplacement: 'Dos',
          objet: 'Waterlogged Burial Shroud (The Drowned City, Primeval Elemental)',
        },
        { emplacement: 'Torse', objet: 'Kolkar Marauder Chain (quête Khan Hratha, Desolace)' },
        {
          emplacement: 'Poignets',
          objet: 'Stromgarde Bracers (quête WANTED: Marez Cowl, Arathi Highlands)',
        },
        { emplacement: 'Mains', objet: 'Scarlet Gauntlets (Scarlet Monastery, Scarlet Centurion)' },
        { emplacement: 'Taille', objet: "Boar Champion's Belt (Razorfen Downs, Ragglesnout)" },
        {
          emplacement: 'Jambes',
          objet: 'Undertow Legguards (quête The Curse of the Tides, Stranglethorn Vale)',
        },
        { emplacement: 'Pieds', objet: 'Manascale Treads (City of Dalaran, Mana Devourer)' },
        {
          emplacement: 'Doigts',
          objet:
            "Purified Ring (quête Bring the Light) et Zarmok's Plated Signet (Krol'dok Stronghold)",
        },
        {
          emplacement: 'Arme',
          objet: 'Bonebiter (quête In the Name of the Light, Scarlet Monastery)',
        },
      ],
    },
    {
      tranche: 'Niveau 50 (Amélioration)',
      pieces: [
        { emplacement: 'Cou', objet: 'Sentimental Locket (Alcaz Prison, Katerina the Cleaner)' },
        { emplacement: 'Épaules', objet: 'Rockshard Pauldrons (Uldaman, Ancient Stone Keeper)' },
        {
          emplacement: 'Dos',
          objet: 'Blackveil Cape (Blackrock Depths, High Interrogator Gerstahn)',
        },
        {
          emplacement: 'Torse',
          objet: 'Cutthroat Chestguard (Alcaz Prison, Katerina the Cleaner)',
        },
        {
          emplacement: 'Poignets',
          objet: 'Bracers of the Stone Princess (Maraudon, Princess Theradras)',
        },
        { emplacement: 'Mains', objet: 'Rockgrip Gauntlets (Maraudon, Landslide)' },
        { emplacement: 'Jambes', objet: 'Infernal Trickster Leggings (Maraudon, Lord Vyletongue)' },
        {
          emplacement: 'Pieds',
          objet: 'Greaves of Withering Despair (Blackrock Depths, High Interrogator Gerstahn)',
        },
        {
          emplacement: 'Doigts',
          objet:
            "Blackstone Ring (Maraudon) et Cyclopean Band (Blackrock Depths, Ok'thor the Breaker)",
        },
        {
          emplacement: 'Bijoux',
          objet:
            'Cleansed Vilebranch Medallion (quête Saving Sharpbeak, Hinterlands) et Emblem of Slamming',
        },
        { emplacement: 'Arme', objet: 'The Rockpounder (Uldaman, Archaedas)' },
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
        "Resto : Animated Chain Necklace (Stratholme) · Amélio : Beads of Ogre Might (quête Falrin's Vendetta) · Élém : Orb of the Darkmoon (Darkmoon, 1200 tickets)",
    },
    {
      emplacement: 'Épaules',
      objet:
        'Resto : Eternity Pauldrons (LW) · Amélio : Truestrike Shoulders (Blackrock Spire) · Élém : Spiritcaller Mantle (LW)',
    },
    {
      emplacement: 'Dos',
      objet:
        'Resto : Hide of the Wild (LW) · Amélio : Cape of the Black Baron (Stratholme) · Élém : Cloak of Earth and Sky (couture)',
    },
    {
      emplacement: 'Torse',
      objet:
        'Resto : Red Dragonscale Breastplate (LW) · Amélio : Dawn Armor (LW) · Élém : Tunic of the Crescent Moon (Stratholme)',
    },
    {
      emplacement: 'Poignets',
      objet:
        'Resto : Loomguard Armbraces (Scholomance) · Amélio : Slashclaw Bracers (Blackrock Spire) · Élém : Brazecore Armguards (Blackrock Spire)',
    },
    {
      emplacement: 'Mains',
      objet:
        'Resto : Harmonious Gauntlets (Dire Maul) · Amélio et Élém : Skyfury Gauntlets (quête The Darkreaver Menace)',
    },
    {
      emplacement: 'Taille',
      objet:
        'Resto : Eyestalk Cord (Dire Maul) · Amélio : Might of the Timbermaw (LW) · Élém : Barrage Girdle (Stratholme)',
    },
    {
      emplacement: 'Jambes',
      objet:
        'Resto : Legplates of the Chromatic Defier (quête, Western Plaguelands) · Amélio : Pristine Scorpid Leggings (LW) · Élém : Ironfeather Leggings (LW)',
    },
    {
      emplacement: 'Pieds',
      objet:
        'Resto : Spiritcaller Greaves (LW) · Amélio : Windreaver Greaves (Scholomance) · Élém : Spiritcaller Boots (LW)',
    },
    {
      emplacement: 'Doigt 1',
      objet:
        'Resto : Fordring’s Seal (quête In Dreams) · Amélio : Blackstone Ring (Maraudon) · Élém : Rune Band of Wizardry (Blackrock Spire)',
    },
    {
      emplacement: 'Doigt 2',
      objet:
        "Resto : Emerald Flame Ring (Dire Maul) · Amélio : Ring of Demonic Guile (Dire Maul) · Élém : Don Mauricio's Band of Domination (Scholomance)",
    },
    {
      emplacement: 'Bijou 1',
      objet:
        "Resto : Second Wind (Blackrock Depths) · Amélio et Élém : Smolderweb's Eye (Blackrock Spire)",
    },
    {
      emplacement: 'Bijou 2',
      objet:
        'Resto et Élém : Cleansed Vilebranch Icon · Amélio : Cleansed Vilebranch Medallion (quête Saving Sharpbeak, Hinterlands)',
    },
    {
      emplacement: 'Main droite',
      objet:
        "Resto : Hammer of Revitalization (Dire Maul) · Amélio : Forest Defender's Axe (forge) · Élém : Mastersmith's Hammer (Blackrock Spire)",
    },
    {
      emplacement: 'Main gauche',
      objet:
        'Resto : Evergreen Shield (forge) · Élém : Draconian Aegis of the Legion (Blackrock Spire)',
    },
  ],

  raid: [
    'Restauration est la spé la mieux classée pour les raids (tier S chez les soigneurs selon Timesaver). Respec en 0/17/34.',
    'Garde Riptide sur ton tank : Chain Heal lancé sur lui soigne 25 % de plus.',
    'Mana Tide Totem vers 80 % de mana, pour ne pas le gaspiller.',
    "Nature's Swiftness + Healing Wave en macro : ton soin d'urgence instantané.",
    'Totemic Call déplace tes totems actifs vers toi quand le raid bouge : pas besoin de les reposer.',
    'Les totems ne touchent que ton groupe : place-toi avec les joueurs qui en profitent le plus (Windfury Totem pour la mêlée, Mana Spring pour les lanceurs) (repère Classic, à confirmer).',
    "Tremor Totem libère ton groupe d'une peur : utile contre Onyxia (repère Classic, à confirmer).",
    'Élémentaire : dans un raid avec plusieurs lanceurs, Timesaver signale une variante 31/4/16 avec Mana Tide Totem.',
    'Les premiers épiques de niveau 60 de décembre ne sont pas encore attribués à des boss précis : Timesaver les note « source à confirmer ».',
  ],

  macros: [
    {
      titre: 'Interruption',
      code: '#showtooltip Earth Shock\n/stopcasting\n/cast Earth Shock',
      note: 'Coupe ton incantation et interrompt tout de suite.',
    },
    {
      titre: 'Tous les totems',
      code: '#showtooltip\n/cast [mod:shift] Call of the Ancestors; [mod:ctrl] Call of the Spirits; Call of the Elements',
      note: 'Call of the Elements au 20, Call of the Ancestors au 30, Call of the Spirits au 40.',
    },
    {
      titre: 'Ramasser ou déplacer les totems',
      code: '#showtooltip\n/cast [mod:shift] Totemic Call; Totemic Recall',
    },
    {
      titre: 'Tremor Totem',
      code: '#showtooltip Tremor Totem\n/stopcasting\n/cast Tremor Totem',
      note: 'À poser avant la peur.',
    },
    { titre: 'Ghost Wolf sans annulation', code: '#showtooltip Ghost Wolf\n/cast !Ghost Wolf' },
    {
      titre: 'Riptide au survol',
      code: '#showtooltip Riptide\n/cast [@mouseover,help,nodead] Riptide; Riptide',
    },
    {
      titre: 'Chain Heal au survol',
      code: '#showtooltip Chain Heal\n/cast [@mouseover,help,nodead] Chain Heal; Chain Heal',
    },
    {
      titre: "Nature's Swiftness + Healing Wave",
      code: "#showtooltip Healing Wave\n/stopcasting\n/cast Nature's Swiftness\n/cast [@mouseover,help,nodead] Healing Wave; Healing Wave",
      note: 'Si le soin ne part pas au premier appui, appuie une deuxième fois.',
    },
    {
      titre: 'Poison ou maladie',
      code: '#showtooltip\n/cast [mod:shift,@mouseover,help,nodead] Cure Disease; [mod:shift] Cure Disease; [@mouseover,help,nodead] Cure Poison; Cure Poison',
    },
    { titre: 'Stormstrike', code: '#showtooltip Stormstrike\n/startattack\n/cast Stormstrike' },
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
    "En leveling : Skinning + Leatherworking. Le Leatherworking fabrique douze pièces de la liste pré-raid du chaman (Living Crown, Dawn Armor, Spiritcaller Mantle…). Au 60 : Leatherworking + Alchemy pour la Restauration (Flask of Distilled Wisdom), ou + Enchanting pour l’Élémentaire et l’Amélioration (Frozen Heart of the Mountain). Engineering pour le JcJ. N’apprends pas Blacksmithing ni Tailoring : achète Forest Defender's Axe, Evergreen Shield et Cloak of Earth and Sky.",

  sources: [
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
      nom: 'Timesaver — stuff Enhancement',
      url: 'https://timesaver.gg/tools/wow-forever/leveling-gear/shaman/enhancement',
    },
    {
      nom: 'Timesaver — stuff Restoration',
      url: 'https://timesaver.gg/tools/wow-forever/leveling-gear/shaman/restoration',
    },
    {
      nom: 'Timesaver — stuff Elemental',
      url: 'https://timesaver.gg/tools/wow-forever/leveling-gear/shaman/elemental',
    },
    { nom: 'WoW Forever Addons — chaman', url: 'https://wowforeveraddons.com/classes/shaman' },
  ],
};
