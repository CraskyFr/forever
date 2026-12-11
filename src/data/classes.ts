// Fiches courtes des classes jouables côté Alliance (le prêtre a son guide complet dans le reste du site).
// Une fiche = un objet ; les pages /classes/<slug>/ sont générées à partir d'ici.

export interface Source {
  nom: string;
  url: string;
}

export interface Classe {
  slug: string;
  nom: string;
  icone: string; // fichier de public/icons, sans .jpg
  roles: string; // ex. « Tank, DPS »
  resume: string; // une phrase : ce qu'il faut retenir
  leveling: { spe: string; talents: string }; // spé et talents clés pour monter
  a60: { role: string; spe: string; detail: string }[];
  stats: { leveling: string; a60: string };
  equipement: string;
  forever: string[]; // changements propres à Forever qui comptent
  conseils: string[];
  sources: Source[];
}

export const classes: Classe[] = [
  {
    slug: 'guerrier',
    nom: 'Guerrier',
    icone: 'classicon_warrior',
    roles: 'Tank, DPS mêlée',
    resume:
      "Monte en Protection jusqu'à 35-40 avec Victory Rush après chaque kill ; au 60, Fury en DPS ou Protection en tank, tous deux bien classés en raid.",
    leveling: {
      spe: 'Protection (10/10/31)',
      talents:
        'Shield Specialization, Improved Revenge, Master of Defense, Vanguard, Bastion, Shield Slam. Alternatives : Fury 11/40/0 ou Arms 34/15/2.',
    },
    a60: [
      { role: 'DPS', spe: 'Fury (11/40/0)', detail: 'Classé A en raid ; deux armes' },
      { role: 'DPS', spe: 'Arms (34/15/2)', detail: 'Classé C en raid ; arme à deux mains' },
      { role: 'Tank', spe: 'Protection (10/10/31)', detail: 'Classé A, parmi les meilleurs tanks' },
    ],
    stats: {
      leveling:
        "Repère Classic, à confirmer : Force, puis critique et toucher ; l'arme compte plus que tout.",
      a60: "Repère Classic, à confirmer : toucher jusqu'au plafond, Force, critique.",
    },
    equipement:
      "L'arme d'abord (« ton arme est tout »). Deux mains en Arms, deux armes en Fury (possible dès 20), bouclier en Protection.",
    forever: [
      "Rage normalisée selon la vitesse de l'arme",
      'Victory Rush au niveau 20 (soigne 10 % de la vie)',
      'Tactical Mastery de base au 14 ; Thunder Clap en posture défensive',
      "Rend profite de la puissance d'attaque et peut faire des critiques",
      'Shield Wall et Retaliation : 15 min de recharge',
      'Berserker Rage au niveau 30, Whirlwind avec deux armes sans talent',
    ],
    conseils: [
      'Victory Rush après chaque kill',
      'Ne pas enchaîner Heroic Strike : il remplace le coup suivant',
      'Rend sur tout ce qui vit longtemps',
      'Monte Secourisme (bandages) et groupe-toi avec un soigneur quand tu peux',
    ],
    sources: [
      { nom: 'Timesaver — guerrier', url: 'https://timesaver.gg/guides/wow-forever/warrior' },
      {
        nom: 'Timesaver — leveling guerrier',
        url: 'https://timesaver.gg/guides/wow-forever/warrior/leveling',
      },
      {
        nom: 'Timesaver — classement raid',
        url: 'https://timesaver.gg/guides/wow-forever/tier-list/raid',
      },
      {
        nom: 'Classic WoW Forever — changements',
        url: 'https://classicwowforever.com/class-changes/',
      },
    ],
  },
  {
    slug: 'paladin',
    nom: 'Paladin',
    icone: 'classicon_paladin',
    roles: 'Tank, soin, DPS mêlée',
    resume:
      'Monte en Retribution avec une arme à deux mains lente et Seal of Command ; montures de classe à 40 et 60 par quête.',
    leveling: {
      spe: 'Retribution (12/8/31)',
      talents:
        'Benediction, Conviction, Sanctified Judgement, Seal of Command (20), Two-Handed Weapon Specialization, Champion of the Light, Unsealed Wrath (40). Alternative tank : Protection 0/32/19.',
    },
    a60: [
      { role: 'DPS', spe: 'Retribution (12/8/31)', detail: 'Classé A en raid' },
      {
        role: 'Tank',
        spe: 'Protection (0/32/19)',
        detail: 'Classé B ; Holy Shield à 30 % de blocage',
      },
      {
        role: 'Soin',
        spe: 'Holy (31/8/12)',
        detail: "Classé C : le soigneur le plus faible en raid pour l'instant",
      },
    ],
    stats: {
      leveling: 'Repère Classic, à confirmer : Force, puis critique, Intelligence pour la mana.',
      a60: 'Repère Classic, à confirmer : Force et critique en Retribution ; puissance de soins et Intelligence en Holy.',
    },
    equipement: 'Plaque. Arme à deux mains lente pour Seal of Command.',
    forever: [
      'Holy Strike au niveau 6 pour toutes les spés',
      'Consecration et Blessing of Kings chez le maître au niveau 20',
      "Judgement ne consomme plus le sceau ; bénédictions d'une heure",
      "Seal of Fury (provocation) et Templar's Bulwark (bouclier égal à la vie max)",
      'Lay on Hands : 20 min de recharge ; Divine Shield divise tes dégâts par deux',
      "Quêtes : Redemption (12), arme Verigan's Fist (20), monture Summon Warhorse (40, The Tome of Nobility, Duthorian Rall), Summon Charger (60, Lord Grayson Shadowbreaker)",
    ],
    conseils: [
      'Seal of Command sur une arme lente',
      'Hammer of Justice puis Judgement : Judgement fait double dégâts sur une cible étourdie',
      'Garde Lay on Hands et Divine Shield pour les urgences',
      'Alterne Judgement et Holy Strike pour ne pas manquer de mana',
    ],
    sources: [
      { nom: 'Timesaver — paladin', url: 'https://timesaver.gg/guides/wow-forever/paladin' },
      {
        nom: 'Timesaver — leveling paladin',
        url: 'https://timesaver.gg/guides/wow-forever/paladin/leveling',
      },
      {
        nom: 'Timesaver — classement raid',
        url: 'https://timesaver.gg/guides/wow-forever/tier-list/raid',
      },
    ],
  },
  {
    slug: 'chasseur',
    nom: 'Chasseur',
    icone: 'classicon_hunter',
    roles: 'DPS à distance',
    resume:
      'Monte en Beast Mastery avec un félin rapide ; au 60, Survival (désormais au corps à corps) est le mieux classé en raid.',
    leveling: {
      spe: 'Beast Mastery (32/14/5)',
      talents:
        'Unleashed Fury, Ferocity, Summon Hawk, Bestial Wrath (30), Frenzy. Alternatives : Marksmanship 15/36/0, Survival 0/17/34.',
    },
    a60: [
      {
        role: 'DPS',
        spe: 'Survival (0/17/34)',
        detail: 'Classé S en raid ; passe au corps à corps (Strider Kick, Expose Prey)',
      },
      { role: 'DPS', spe: 'Marksmanship (15/36/0)', detail: 'Classé A' },
      { role: 'DPS', spe: 'Beast Mastery (32/14/5)', detail: 'Classé A' },
    ],
    stats: {
      leveling: "Repère Classic, à confirmer : Agilité, puissance d'attaque à distance.",
      a60: 'Repère Classic, à confirmer : toucher, Agilité, critique.',
    },
    equipement: "Arc ou fusil avant tout : c'est lui qui fait tes dégâts à distance.",
    forever: [
      'Summon Hawk (Beast Mastery) : un faucon pendant 18 s, deux au plus',
      'Aimed Shot de base au 20 ; le tir automatique continue pendant les autres sorts',
      'Chaque famille de familier a une capacité propre (19 familles) ; Lone Wolf : +15 % sans familier',
      "Décembre : Arcane Shot, Hunter's Mark et Trueshot Aura un peu affaiblis",
      'Premier familier au 10 : quête Taming the Beast, trois bêtes à apprivoiser',
    ],
    conseils: [
      'Prends un félin rapide : Moonstalker Runt au départ côté Alliance, Broken Tooth (rare, niveau 37)',
      'Feign Death pour annuler un pull raté',
      'Multi-Shot dès deux monstres',
      'Nourris ton familier : malheureux, il fait 25 % de dégâts en moins',
    ],
    sources: [
      { nom: 'Timesaver — chasseur', url: 'https://timesaver.gg/guides/wow-forever/hunter' },
      { nom: 'Timesaver — familiers', url: 'https://timesaver.gg/guides/wow-forever/hunter/pets' },
      {
        nom: 'Timesaver — classement raid',
        url: 'https://timesaver.gg/guides/wow-forever/tier-list/raid',
      },
      {
        nom: 'Classic WoW Forever — changements',
        url: 'https://classicwowforever.com/class-changes/',
      },
    ],
  },
  {
    slug: 'voleur',
    nom: 'Voleur',
    icone: 'classicon_rogue',
    roles: 'DPS mêlée',
    resume:
      'Monte en Combat (Blade Flurry, Adrenaline Rush) ; au 60, les trois spés sont jouables en raid, Subtlety en tête.',
    leveling: {
      spe: 'Combat (16/35/0)',
      talents:
        'Coup de Grace, Aggression, Blade Flurry, Hack and Slash 5/5, Flash of Steel, Adrenaline Rush. Alternatives : Assassination 31/16/4, Subtlety 9/21/21.',
    },
    a60: [
      {
        role: 'DPS',
        spe: 'Subtlety (9/21/21)',
        detail: 'Classé S en raid sur une cible ; dagues (Ghostly Strike, Hemorrhage)',
      },
      { role: 'DPS', spe: 'Assassination (31/16/4)', detail: "Classé A ; Mutilate en fin d'arbre" },
      { role: 'DPS', spe: 'Combat (16/35/0)', detail: 'Classé A' },
    ],
    stats: {
      leveling: "Repère Classic, à confirmer : Agilité, puissance d'attaque.",
      a60: 'Repère Classic, à confirmer : toucher, Agilité, critique.',
    },
    equipement:
      "Épées ou haches (désormais utilisables) en Combat, dagues en Subtlety ; Hack and Slash remplace les anciennes spécialisations d'arme.",
    forever: [
      "L'énergie se régénère en continu ; les points de combo restent sur une cible quand tu changes",
      "Shank au 24 pour toutes les spés (coup de main gauche qui rend de l'énergie)",
      'Feint réduit fortement la menace ; Sap ne te fait pas sortir du camouflage',
      "Fin d'arbre : Mutilate (Assassination), Death Mark (Subtlety)",
      'Décembre : les trois spés renforcées',
    ],
    conseils: [
      'Garde Slice and Dice actif',
      "Shank dès qu'il revient, sans attendre d'être plein d'énergie",
      'Blade Flurry pour toucher un deuxième monstre',
      "Evasion ou Vanish pour sortir d'un mauvais pull",
    ],
    sources: [
      { nom: 'Timesaver — voleur', url: 'https://timesaver.gg/guides/wow-forever/rogue' },
      {
        nom: 'Timesaver — classement raid',
        url: 'https://timesaver.gg/guides/wow-forever/tier-list/raid',
      },
      {
        nom: 'Classic WoW Forever — changements',
        url: 'https://classicwowforever.com/class-changes/',
      },
    ],
  },
  {
    slug: 'mage',
    nom: 'Mage',
    icone: 'classicon_mage',
    roles: 'DPS à distance',
    resume:
      'Monte en Givre en ouvrant au Frostbolt et en gardant ta baguette à jour ; au 60, Feu ou Arcane en raid. Conjure ta nourriture et ton eau avant de partir.',
    leveling: {
      spe: 'Givre (18/0/33)',
      talents:
        'Improved Frostbolt 5/5, Ice Shards 5/5, Frostbite 3/3, Ice Lance, Fingers of Frost 2/2, Ice Barrier. Alternatives : Feu 18/31/2 (Accelerant, Incineration, Pyroblast, Ignite) ou Arcane 35/5/11.',
    },
    a60: [
      {
        role: 'DPS',
        spe: 'Feu (18/31/2)',
        detail: 'Classé A en raid : Incineration, Ignite, Critical Mass, Combustion',
      },
      {
        role: 'DPS',
        spe: 'Arcane (35/5/11)',
        detail: 'Classé A : Arcane Blast, Arcane Power, Missile Barrage',
      },
      { role: 'DPS', spe: 'Givre (18/0/33)', detail: 'Classé C en raid, surtout pour le PvP' },
    ],
    stats: {
      leveling:
        'Repère Classic, à confirmer : puissance des sorts, Intelligence, Esprit pour boire moins.',
      a60: 'Repère Classic, à confirmer : toucher des sorts, puissance des sorts, critique.',
    },
    equipement:
      'Baguette tôt (Lesser Magic Wand au 5, Greater au 13 en Enchantement) ; quête de robe au 26, baguette de quête au 30, Celestial Orb au 35.',
    forever: [
      'Frostfire Bolt au niveau 40 pour toutes les spés',
      'Ice Lance : +300 % sur une cible gelée ; Fingers of Frost',
      "Arcane Blast : +12 % d'Intelligence par lancer, cumulable 4 fois",
      'Téléportations : deux capitales au 20, la troisième au 30, portails au 40',
    ],
    conseils: [
      'Ouvre au Frostbolt pour ralentir le monstre',
      'Evocation dès que ta mana est basse',
      'Conjure nourriture et eau avant chaque séance',
      "Zones d'effet : Flamestrike au 16, Blizzard au 20",
    ],
    sources: [
      { nom: 'Timesaver — mage', url: 'https://timesaver.gg/guides/wow-forever/mage' },
      {
        nom: 'Timesaver — leveling mage',
        url: 'https://timesaver.gg/guides/wow-forever/mage/leveling',
      },
      {
        nom: 'Timesaver — classement raid',
        url: 'https://timesaver.gg/guides/wow-forever/tier-list/raid',
      },
    ],
  },
  {
    slug: 'demoniste',
    nom: 'Démoniste',
    icone: 'classicon_warlock',
    roles: 'DPS à distance',
    resume:
      'Monte en Affliction avec le Voidwalker puis Drain Life ; au 60, Affliction ou Démonologie en raid. Monture de classe au 40 chez le maître.',
    leveling: {
      spe: 'Affliction (39/12/0)',
      talents:
        'Improved Corruption 5/5, Suppression 5/5, Unholy Power 5/5, Improved Drains 3/3, Pandemic 3/3, Siphon Life (40). Alternatives : Démonologie 15/36/0, Destruction 10/7/34.',
    },
    a60: [
      {
        role: 'DPS',
        spe: 'Affliction (39/12/0)',
        detail: 'Classé A en raid : Wrack, Siphon Life, Pandemic, Shadow Mastery',
      },
      {
        role: 'DPS',
        spe: 'Démonologie (15/36/0)',
        detail: 'Classé A : Soul Link, Demonic Pact, Master Demonologist',
      },
      { role: 'DPS', spe: 'Destruction (10/7/34)', detail: 'Classé B : Ruin, Incinerate' },
    ],
    stats: {
      leveling: 'Repère Classic, à confirmer : puissance des sorts, Endurance (Life Tap), Esprit.',
      a60: 'Repère Classic, à confirmer : toucher des sorts, puissance des sorts, critique.',
    },
    equipement:
      "Baguette jusqu'au 30 (à fabriquer en Enchantement), puis Drain Life ; Create Spellstone au 36 pour l'arme.",
    forever: [
      'Les sorts sur la durée peuvent faire des critiques',
      'Les malédictions de dégâts deviennent des « Banes » cumulables avec les autres malédictions',
      "Life Tap dépend de l'Esprit ; les démons profitent de tes statistiques",
      "Démons : Imp (1), Voidwalker (10), Sayaad, l'ancienne Succube (20), Felhunter par quête (30), Infernal (50)",
      'Monture Felsteed au 40 chez le maître de classe',
    ],
    conseils: [
      'Sorts sur la durée et Fear sur un monstre, le démon sur le deuxième',
      'Life Tap quand ta vie est haute',
      "Drain Soul rang 1 pour achever un monstre et gagner une pierre d'âme",
      "Voidwalker pour tenir les pulls doubles jusqu'au niveau 20",
    ],
    sources: [
      { nom: 'Timesaver — démoniste', url: 'https://timesaver.gg/guides/wow-forever/warlock' },
      {
        nom: 'Timesaver — leveling démoniste',
        url: 'https://timesaver.gg/guides/wow-forever/warlock/leveling',
      },
      {
        nom: 'Timesaver — classement raid',
        url: 'https://timesaver.gg/guides/wow-forever/tier-list/raid',
      },
      {
        nom: 'Classic WoW Forever — changements',
        url: 'https://classicwowforever.com/class-changes/',
      },
    ],
  },
  {
    slug: 'druide',
    nom: 'Druide',
    icone: 'classicon_druid',
    roles: 'Tank, soin, DPS',
    resume:
      'Monte en Feral (ours au 10, félin au 20) ; au 60, Feral en tank ou en DPS et Restauration en soin sont tous bien classés.',
    leveling: {
      spe: 'Feral (7/34/10)',
      talents:
        'Furor 5/5, Feral Swiftness 2/2, Feral Instinct 3/3, Predatory Strikes 3/3, Leader of the Pack (30), Rend and Tear 5/5, Shifting Power (40).',
    },
    a60: [
      { role: 'Tank / DPS', spe: 'Feral (7/34/10)', detail: 'Classé A en tank comme en DPS' },
      {
        role: 'Soin',
        spe: 'Restauration (11/0/40)',
        detail: 'Classé A : Wild Growth, Bloom, Living Spirit',
      },
      {
        role: 'DPS',
        spe: 'Équilibre (31/0/13)',
        detail: 'Classé C en raid ; Moonkin Form, Eclipse (refondu le 25 novembre)',
      },
    ],
    stats: {
      leveling:
        'Repère Classic, à confirmer : Force et Agilité en Feral ; puissance des sorts avant le niveau 20.',
      a60: 'Repère Classic, à confirmer : Endurance et armure en ours, Agilité en félin, puissance de soins en Restauration.',
    },
    equipement: "Cuir ; équipement de sorts jusqu'au félin (20), puis Force et Agilité.",
    forever: [
      'Formes : ours au 10 (quête), aquatique au 16, félin au 20 (quête Great Cat Spirit), voyage au 30, ours redoutable au 40',
      "Shifting Power : passer en forme à court de mana rend 40 d'énergie",
      'Feral Charge fait bondir en forme de félin ; Improved Mark of the Wild de base',
      'Revive au 12, Rebirth au 20, Innervate au 40',
    ],
    conseils: [
      "Forme d'ours dès le 10 pour tanker les donjons",
      "Entre 10 et 19 le Feral est lent : patience jusqu'au félin",
      "Entangling Roots ou Nature's Grasp sur le monstre en trop",
    ],
    sources: [
      { nom: 'Timesaver — druide', url: 'https://timesaver.gg/guides/wow-forever/druid' },
      {
        nom: 'Timesaver — leveling druide',
        url: 'https://timesaver.gg/guides/wow-forever/druid/leveling',
      },
      {
        nom: 'Timesaver — classement raid',
        url: 'https://timesaver.gg/guides/wow-forever/tier-list/raid',
      },
      {
        nom: 'Classic WoW Forever — changements',
        url: 'https://classicwowforever.com/class-changes/',
      },
    ],
  },
  {
    slug: 'chaman',
    nom: 'Chaman',
    icone: 'classicon_shaman',
    roles: 'Soin, DPS',
    resume:
      "Nouveau pour l'Alliance dans Forever, en Nain seulement. Monte en Amélioration ; au 60, la Restauration est le meilleur soigneur de raid du moment.",
    leveling: {
      spe: 'Amélioration (18/25/8)',
      talents:
        'Thundering Strikes 5/5, Mental Dexterity 3/3, Elemental Weapons 3/3, Stormstrike (25), Improved Stormstrike 2/2.',
    },
    a60: [
      {
        role: 'Soin',
        spe: 'Restauration (0/10/41)',
        detail: 'Classé S, en tête des soigneurs : Riptide, Healing Way, Restorative Totems',
      },
      {
        role: 'DPS',
        spe: 'Amélioration (18/25/8)',
        detail: 'Classé A ; peut tanker ou soigner les premiers donjons',
      },
      {
        role: 'DPS',
        spe: 'Élémentaire (33/7/11)',
        detail: 'Classé C : Call of Thunder, Lightning Overload',
      },
    ],
    stats: {
      leveling:
        "Repère Classic, à confirmer : Force et Agilité en Amélioration ; Intelligence (Mental Dexterity convertit l'Intelligence en puissance d'attaque).",
      a60: 'Repère Classic, à confirmer : puissance de soins et MP5 en Restauration.',
    },
    equipement:
      'Haches et masses à deux mains ; cuir (Totemic Leather Hood au 20 en Travail du cuir).',
    forever: [
      'Windfury Weapon et Windfury Totem fusionnés ; Maelstrom Weapon rend Lightning Bolt moins cher après la mêlée',
      "Riptide remplace l'ancien Mana Tide ; Water Shield",
      'Call of Thunder remplace Lava Burst ; Lightning Bolt et Chain Lightning coûtent moitié moins de mana',
      'Totems par quêtes : Terre au 4 (Teo Hammerstorm, Anvilmar), Feu au 10 (Kharanos ou Forgefer), Eau au 20 et Air au 30 (Eldrun Stormbreaker, Forgefer)',
    ],
    conseils: [
      'Ne rate aucune des quatre quêtes de totem',
      'Stormstrike au 25, Windfury Weapon au 30',
      "En Restauration, Riptide sur le tank dès qu'il revient",
    ],
    sources: [
      { nom: 'Timesaver — chaman', url: 'https://timesaver.gg/guides/wow-forever/shaman' },
      {
        nom: 'Timesaver — leveling chaman',
        url: 'https://timesaver.gg/guides/wow-forever/shaman/leveling',
      },
      {
        nom: 'Timesaver — classement raid',
        url: 'https://timesaver.gg/guides/wow-forever/tier-list/raid',
      },
      {
        nom: 'Classic WoW Forever — changements',
        url: 'https://classicwowforever.com/class-changes/',
      },
    ],
  },
];
