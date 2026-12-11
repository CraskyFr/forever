// Guide du druide (Alliance) sur WoW Forever, patch 1.60.1.
// Arbres : wowclassicforever.info/talent/druid/ (build 1.60.1.71139 + hotfixes jusqu'au 25 novembre),
// recoupés avec classicwowforever.com/talents/druid/ (encore sur le build 1.60.1.71037, d'avant la refonte
// Balance du 25 novembre). Builds, rotations, stats, stuff, macros et métiers : timesaver.gg (patch 1.60.1,
// vérifié après les hotfixes du 8 décembre). L'ordre dans une rangée est celui du calculateur, pas forcément la colonne du jeu.
import type { GuideClasse } from './types';

const t = (name: string, max: number, icon: string) => ({ name, max, icon });

export const guide: GuideClasse = {
  slug: 'druide',
  nom: 'Druide',
  icone: 'classicon_druid',
  roles: 'Tank, DPS mêlée, DPS distance, Soigneur',
  resume:
    'Monte en Feral (7/34/10) : tu te soignes entre les combats, tu cours vite en Cat Form et tu peux tanker en Bear Form. Au 60, respécialise-toi : Feral 9/32/10 en raid (ou sa variante tank), Restoration 18/0/33 pour soigner, Balance 35/0/16 en Moonkin Form.',
  maj: '11 décembre 2026',

  plan: [
    {
      niveaux: '1-9',
      spe: 'Pas de talents',
      objectif:
        'Joue lanceur de sorts : Wrath, Moonfire, Rejuvenation entre deux combats. Entangling Roots sur un monstre en trop.',
    },
    {
      niveaux: '10-19',
      spe: 'Feral (Furor, Feral Swiftness, Feral Instinct)',
      objectif:
        'Quête de Bear Form au 10, Aquatic Form au 16. Le passage lent : tiens bon jusqu’au félin.',
    },
    {
      niveaux: '20-40',
      spe: 'Feral jusqu’à Shifting Power (31 points)',
      objectif:
        'Quête The Great Cat Spirit au 20, puis Cat Form tout le temps. Travel Form au 30, Dire Bear Form au 40.',
    },
    {
      niveaux: '40',
      spe: 'Double spé',
      objectif:
        'La double spé s’ouvre au 40 (50 po d’après Wowhead, relayé par wowclassicforever.info). Spé 2 Restoration pour les donjons : « quête en Feral, soigne en Restoration ».',
    },
    {
      niveaux: '41-60',
      spe: 'Heart of the Wild, Naturalist, Genesis',
      objectif:
        'Fin du build 7/34/10 hors Feral : Heart of the Wild, Naturalist, puis Genesis et Nature’s Majesty.',
    },
    {
      niveaux: '60',
      spe: 'Respé selon le rôle',
      objectif:
        'Feral 9/32/10 (DPS ou variante tank), Restoration 18/0/33 ou Balance 35/0/16 pour les raids du 9 décembre.',
    },
  ],

  conseilsRace:
    "Côté Alliance, deux races : Night Elf et High Order Skyborne. Night Elf est le choix de timesaver.gg pour toutes les spés : Elune's Light donne +10 % de critique aux sorts et attaques pendant 15 s, le meilleur racial pour un Feral. Shadowmeld te sort du combat et Quickness ajoute 1 % d'esquive et 2 % de vitesse. High Order Skyborne est juste derrière pour les lanceurs : Wind Blessed donne 2 % de hâte en permanence et Read Leyline +50 % de régénération de vie et de mana pendant 15 s (doublé près d'une ligne tellurique). L'écart reste faible face aux talents et au stuff. Tes formes Bear, Cat et Moonkin changent d'apparence selon la race : choisis celle qui te plaît.",

  arbres: [
    {
      id: 'equilibre',
      name: 'Balance',
      tiers: [
        [
          t('Genesis', 5, 'spell_arcane_arcane03'),
          t('Starlight Wrath', 5, 'spell_nature_abolishmagic'),
        ],
        [
          t("Nature's Reach", 2, 'spell_nature_naturetouchgrow'),
          t('Moonglow', 3, 'spell_nature_sentinal'),
          t("Nature's Majesty", 2, 'inv_staff_01'),
          t('Moon and Stars', 2, 'spell_nature_starfall'),
        ],
        [
          t('Improved Entangling Roots', 3, 'spell_nature_stranglevines'),
          t("Nature's Splendor", 1, 'spell_nature_natureresistancetotem'),
        ],
        [
          t('Insect Swarm', 1, 'spell_nature_insectswarm'),
          t('Vengeance', 5, 'spell_nature_purge'),
          t('Improved Starfire', 2, 'spell_arcane_starfire'),
        ],
        [
          t('Overgrowth', 2, 'inv_misc_herb_15'),
          t("Nature's Grace", 1, 'spell_nature_naturesblessing'),
          t('Eclipse', 3, 'ability_druid_eclipse'),
        ],
        [t('Dreamstate', 5, 'ability_druid_dreamstate')],
        [t('Moonkin Form', 1, 'spell_nature_forceofnature')],
      ],
    },
    {
      id: 'farouche',
      name: 'Feral Combat',
      tiers: [
        [
          t('Ferocity', 5, 'ability_hunter_pet_hyena'),
          t('Furor', 5, 'spell_holy_blessingofstamina'),
        ],
        [
          t('Feral Swiftness', 2, 'spell_nature_spiritwolf'),
          t('Feral Instinct', 3, 'ability_ambush'),
          t('Brutal Impact', 2, 'ability_druid_bash'),
          t('Thick Hide', 3, 'inv_misc_pelt_bear_03'),
        ],
        [
          t('Feral Charge', 1, 'ability_hunter_pet_bear'),
          t('Shredding Attacks', 3, 'spell_shadow_vampiricaura'),
          t('Savage Fury', 2, 'ability_druid_ravage'),
          t('Sharpened Claws', 2, 'inv_misc_monsterclaw_04'),
        ],
        [
          t('Predatory Strikes', 3, 'ability_hunter_pet_cat'),
          t('Lacerate', 1, 'ability_druid_lacerate'),
          t('Predatory Discipline', 1, 'spell_druid_savagery'),
          t('Blood Frenzy', 2, 'ability_ghoulfrenzy'),
        ],
        [
          t('Leader of the Pack', 1, 'spell_nature_unyeildingstamina'),
          t('Natural Instinct', 2, 'ability_druid_predatoryinstincts'),
        ],
        [
          t('Rend and Tear', 5, 'ability_druid_primalagression'),
          t('Natural Reaction', 5, 'ability_bullrush'),
        ],
        [
          t('Primal Bite', 1, 'ability_racial_cannibalize'),
          t('Shifting Power', 1, 'spell_druid_displacement'),
        ],
      ],
    },
    {
      id: 'restauration',
      name: 'Restoration',
      tiers: [
        [
          t("Nature's Focus", 5, 'spell_nature_healingwavegreater'),
          t('Heart of the Wild', 5, 'spell_holy_blessingofagility'),
        ],
        [
          t('Naturalist', 5, 'spell_nature_healingtouch'),
          t('Reflection', 3, 'spell_frost_windwalkon'),
          t('Natural Shapeshifter', 3, 'spell_nature_wispsplode'),
        ],
        [
          t('Subtlety', 3, 'ability_eyeoftheowl'),
          t('Gift of Nature', 5, 'spell_nature_protectionformnature'),
          t('Bloom', 1, 'inv_misc_herb_felblossom'),
        ],
        [
          t('Tranquil Spirit', 5, 'spell_holy_elunesgrace'),
          t('Improved Rejuvenation', 3, 'spell_nature_rejuvenation'),
          t('Swiftmend', 1, 'inv_relics_idolofrejuvenation'),
        ],
        [
          t("Nature's Swiftness", 1, 'spell_nature_ravenform'),
          t('Living Spirit', 3, 'spell_nature_giftofthewaterspirit'),
          t('Improved Tranquility', 2, 'spell_nature_tranquility'),
        ],
        [t('Improved Regrowth', 5, 'spell_nature_resistnature')],
        [t('Wild Growth', 1, 'ability_druid_flourish')],
      ],
    },
  ],

  builds: [
    {
      titre: 'Niveaux 10-60 : Feral leveling (7/34/10)',
      intro:
        "Le build de leveling de timesaver.gg : Furor et Feral Swiftness d'abord, puis tout le Feral jusqu'à Shifting Power au 40, enfin Heart of the Wild, Naturalist, Genesis et Nature's Majesty hors Feral.",
      source: {
        nom: 'timesaver.gg — Druid leveling',
        url: 'https://timesaver.gg/guides/wow-forever/druid/leveling',
      },
      etapes: [
        {
          levels: '10-14',
          picks: [{ talent: 'Furor', points: 5 }],
          note: 'Rage en entrant en ours, Énergie gardée en félin',
        },
        {
          levels: '15-16',
          picks: [{ talent: 'Feral Swiftness', points: 2 }],
          note: 'Cat Form 30 % plus rapide',
        },
        { levels: '17-19', picks: [{ talent: 'Feral Instinct', points: 3 }] },
        { levels: '20', picks: [{ talent: 'Feral Charge', points: 1 }] },
        { levels: '21-22', picks: [{ talent: 'Sharpened Claws', points: 2 }] },
        { levels: '23-24', picks: [{ talent: 'Shredding Attacks', points: 2 }] },
        { levels: '25', picks: [{ talent: 'Predatory Discipline', points: 1 }] },
        { levels: '26-28', picks: [{ talent: 'Predatory Strikes', points: 3 }] },
        { levels: '29', picks: [{ talent: 'Blood Frenzy', points: 1 }] },
        { levels: '30', picks: [{ talent: 'Leader of the Pack', points: 1 }] },
        { levels: '31-32', picks: [{ talent: 'Natural Instinct', points: 2 }] },
        { levels: '33', picks: [{ talent: 'Blood Frenzy', points: 1 }] },
        { levels: '34', picks: [{ talent: 'Shredding Attacks', points: 1 }] },
        { levels: '35-39', picks: [{ talent: 'Rend and Tear', points: 5 }] },
        {
          levels: '40',
          picks: [{ talent: 'Shifting Power', points: 1 }],
          note: '40 Énergie d’un coup',
        },
        { levels: '41-45', picks: [{ talent: 'Heart of the Wild', points: 5 }] },
        { levels: '46-50', picks: [{ talent: 'Naturalist', points: 5 }] },
        { levels: '51-55', picks: [{ talent: 'Genesis', points: 5 }] },
        { levels: '56-57', picks: [{ talent: "Nature's Majesty", points: 2 }] },
        { levels: '58-59', picks: [{ talent: 'Savage Fury', points: 2 }] },
        { levels: '60', picks: [{ talent: 'Ferocity', points: 1 }] },
      ],
    },
    {
      titre: 'Niveau 60 : Feral DPS raid et donjons (9/32/10)',
      intro:
        "Respé au 60 : Ferocity passe à 5/5 et Nature's Reach à 2/2, payés par Feral Instinct, 2 points de Furor et 1 de Rend and Tear. Compte le toucher sur le stuff tant que l'effet de Nature's Reach sur les attaques félines n'est pas confirmé.",
      source: {
        nom: 'timesaver.gg — Feral Druid',
        url: 'https://timesaver.gg/guides/wow-forever/druid/feral',
      },
      etapes: [
        {
          levels: '60',
          note: 'respé complète, rangée par rangée',
          picks: [
            { talent: 'Ferocity', points: 5 },
            { talent: 'Furor', points: 3 },
            { talent: 'Feral Swiftness', points: 2 },
            { talent: 'Shredding Attacks', points: 3 },
            { talent: 'Savage Fury', points: 2 },
            { talent: 'Feral Charge', points: 1 },
            { talent: 'Sharpened Claws', points: 2 },
            { talent: 'Predatory Strikes', points: 3 },
            { talent: 'Predatory Discipline', points: 1 },
            { talent: 'Blood Frenzy', points: 2 },
            { talent: 'Leader of the Pack', points: 1 },
            { talent: 'Natural Instinct', points: 2 },
            { talent: 'Rend and Tear', points: 4 },
            { talent: 'Shifting Power', points: 1 },
            { talent: 'Genesis', points: 5 },
            { talent: "Nature's Majesty", points: 2 },
            { talent: "Nature's Reach", points: 2 },
            { talent: 'Heart of the Wild', points: 5 },
            { talent: 'Naturalist', points: 5 },
          ],
        },
      ],
    },
    {
      titre: 'Niveau 60 : Feral tank, variante hybride (9/32/10)',
      intro:
        "La variante tank du build raid : Furor, Shredding Attacks et Blood Frenzy laissent la place à Thick Hide, Feral Instinct, Lacerate et Primal Bite. Quand tu tankes, l'Endurance passe en premier.",
      source: {
        nom: 'timesaver.gg — Feral Druid (calculateur, variante tank)',
        url: 'https://timesaver.gg/tools/wow-forever/talent-calculator/druid?b=050022-50230302123110124011-055',
      },
      etapes: [
        {
          levels: '60',
          note: 'respé complète, rangée par rangée',
          picks: [
            { talent: 'Ferocity', points: 5 },
            { talent: 'Feral Swiftness', points: 2 },
            { talent: 'Feral Instinct', points: 3 },
            { talent: 'Thick Hide', points: 3 },
            { talent: 'Savage Fury', points: 2 },
            { talent: 'Feral Charge', points: 1 },
            { talent: 'Sharpened Claws', points: 2 },
            { talent: 'Predatory Strikes', points: 3 },
            { talent: 'Lacerate', points: 1 },
            { talent: 'Predatory Discipline', points: 1 },
            { talent: 'Leader of the Pack', points: 1 },
            { talent: 'Natural Instinct', points: 2 },
            { talent: 'Rend and Tear', points: 4 },
            { talent: 'Primal Bite', points: 1 },
            { talent: 'Shifting Power', points: 1 },
            { talent: 'Genesis', points: 5 },
            { talent: "Nature's Majesty", points: 2 },
            { talent: "Nature's Reach", points: 2 },
            { talent: 'Heart of the Wild', points: 5 },
            { talent: 'Naturalist', points: 5 },
          ],
        },
      ],
    },
    {
      titre: 'Niveau 60 : Restoration raid et donjons (18/0/33)',
      intro:
        "Le build de soin de timesaver.gg au 60 : tout Restoration jusqu'à Wild Growth, plus Starlight Wrath, Nature's Reach et Insect Swarm, payés par Tranquil Spirit, Improved Tranquility et 1 point de Moonglow.",
      source: {
        nom: 'timesaver.gg — Restoration Druid',
        url: 'https://timesaver.gg/guides/wow-forever/druid/restoration',
      },
      etapes: [
        {
          levels: '60',
          note: 'respé de la spé 2, rangée par rangée',
          picks: [
            { talent: 'Starlight Wrath', points: 5 },
            { talent: 'Genesis', points: 5 },
            { talent: 'Moonglow', points: 2 },
            { talent: "Nature's Majesty", points: 2 },
            { talent: "Nature's Reach", points: 2 },
            { talent: "Nature's Splendor", points: 1 },
            { talent: 'Insect Swarm', points: 1 },
            { talent: 'Heart of the Wild', points: 5 },
            { talent: 'Naturalist', points: 5 },
            { talent: 'Reflection', points: 3 },
            { talent: 'Gift of Nature', points: 5 },
            { talent: 'Bloom', points: 1 },
            { talent: 'Improved Rejuvenation', points: 3 },
            { talent: 'Swiftmend', points: 1 },
            { talent: "Nature's Swiftness", points: 1 },
            { talent: 'Living Spirit', points: 3 },
            { talent: 'Improved Regrowth', points: 5 },
            { talent: 'Wild Growth', points: 1 },
          ],
        },
      ],
    },
    {
      titre: 'Niveau 60 : Balance raid (35/0/16)',
      intro:
        "Le cœur Balance de 44 points (31/0/13) plus les 7 derniers points : Dreamstate 4/5 (un Innervate sur un soigneur te rend 80 % de l'effet) et Subtlety 3/3 (30 % de menace en moins sur tes sorts).",
      source: {
        nom: 'timesaver.gg — Balance Druid',
        url: 'https://timesaver.gg/guides/wow-forever/druid/balance',
      },
      etapes: [
        {
          levels: '60',
          note: 'respé complète, rangée par rangée',
          picks: [
            { talent: 'Starlight Wrath', points: 5 },
            { talent: 'Genesis', points: 5 },
            { talent: 'Moonglow', points: 3 },
            { talent: 'Moon and Stars', points: 2 },
            { talent: "Nature's Majesty", points: 2 },
            { talent: "Nature's Reach", points: 2 },
            { talent: "Nature's Splendor", points: 1 },
            { talent: 'Insect Swarm', points: 1 },
            { talent: 'Vengeance', points: 5 },
            { talent: "Nature's Grace", points: 1 },
            { talent: 'Eclipse', points: 3 },
            { talent: 'Dreamstate', points: 4 },
            { talent: 'Moonkin Form', points: 1 },
            { talent: "Nature's Focus", points: 5 },
            { talent: 'Naturalist', points: 5 },
            { talent: 'Reflection', points: 3 },
            { talent: 'Subtlety', points: 3 },
          ],
        },
      ],
    },
  ],

  paliers: [
    {
      niveaux: '1-9',
      sorts:
        'Wrath, Healing Touch, Mark of the Wild (1) ; Moonfire, Rejuvenation (4) ; Thorns (6) ; Entangling Roots (8)',
      utiliser:
        'Wrath pour ouvrir, Moonfire, finis au corps à corps avec Thorns pour garder ton mana. Rejuvenation entre deux combats.',
      achats:
        'Prends tous les nouveaux rangs au maître. Du stuff « puissance des sorts » avant le 20 : il monte tes sorts et Thorns.',
    },
    {
      niveaux: '10-19',
      sorts:
        "Bear Form (quête), Growl, Maul, Demoralizing Roar, Nature's Grasp, Teleport: Moonglade (10) ; Regrowth, Enrage, Revive (12) ; Bash (14) ; Swipe, Aquatic Form (16) ; Faerie Fire, Hibernate, Maul rang 2 (18)",
      utiliser:
        "Bear Form dès qu'un combat tourne mal. Nature's Grasp ou Entangling Roots sur un monstre en trop. Revive : rez hors combat.",
      achats:
        'Cure Poison vient d’une quête au 14 (Dendrite Starblaze, Moonglade). Coût des rangs : repère Classic, à confirmer.',
    },
    {
      niveaux: '20-29',
      sorts:
        'Cat Form (quête), Claw, Prowl, Rip, Shred, Starfire, Omen of Clarity, Rebirth (20) ; Rake, Ferocious Bite, Remove Curse (24) ; Dash, Abolish Poison (26) ; Rip et Claw rang 2, Challenging Roar, Cower (28)',
      utiliser:
        'Cat Form tout le temps : Rake, Claw, Rip, Ferocious Bite. Omen of Clarity est désormais un sort du maître. Rebirth : rez en combat.',
      achats:
        'Gros palier au 20 et au 24 : passe au maître. Une arme à meilleur DPS compte vraiment en Cat Form.',
    },
    {
      niveaux: '30-39',
      sorts:
        'Travel Form, Tranquility, Insect Swarm rang 2 (30) ; Ravage, Poised, Track Humanoids (32) ; Pounce, Frenzied Regeneration (36)',
      utiliser:
        'Travel Form (instantanée, utilisable en combat) pour voyager. Ouvre de Prowl avec Ravage (de dos) ou Pounce (étourdissement).',
      achats: 'Travel Form s’apprend au maître, sans quête.',
    },
    {
      niveaux: '40-49',
      sorts:
        'Dire Bear Form, Hurricane, Innervate, Feline Grace, Prowl rang 2 (40) ; Barkskin (44)',
      utiliser:
        'Dire Bear Form pour tanker. Innervate sur toi ou sur le soigneur. Hurricane (sans temps de recharge dans Forever) en Balance.',
      achats:
        'Double spé au 40 : 50 po d’après Wowhead (relayé par wowclassicforever.info), chez un maître de classe en capitale.',
    },
    {
      niveaux: '50-60',
      sorts:
        'Gift of the Wild ; nouveaux rangs de Wild Growth et Primal Bite au 50 si tu as les talents ; derniers rangs jusqu’au 60',
      utiliser: 'Même rotation, rangs plus forts. Au 60, respé selon ton rôle de raid.',
      achats: 'Wild Growth a de nouveaux rangs au maître au 50 et au 60.',
    },
  ],

  quetes: [
    {
      niveau: '10',
      quete: 'Heeding the Call → Great Bear Spirit → Body and Heart (Bear Form)',
      detail:
        "Chez ton maître (Night Elf : Darnassus), puis Teleport: Moonglade et le Great Bear Spirit au nord-est. Night Elf : tue l'esprit dans une grotte à l'est d'Auberdine (vers 42, 45). Skyborne : Strength and Mercy chez Urs'endris (Zephras Isle), une seule victime dans une grotte voisine, sans passer par Moonglade.",
    },
    { niveau: '14', quete: 'Cure Poison', detail: 'Chez Dendrite Starblaze, à Moonglade.' },
    {
      niveau: '16',
      quete: 'A Lesson to Learn → Trial of the Sea Lion (Aquatic Form)',
      detail:
        'Départ chez ton maître à Darnassus. Bauble au fond du lac de Moonglade, à rapporter au Shrine of Remulos. Moitiés de pendentif (Alliance) : nord de Darkshore (49, 11) et au large de la côte ouest de Westfall (18, 33).',
    },
    {
      niveau: '20',
      quete: 'The Great Cat Spirit (Cat Form)',
      detail:
        "Teleport: Moonglade, quête au sud de la zone (44, 73). Trois reliques dans le Stormrage Barrow Den, à l'est. Les monstres ont bien plus de vie que la normale : prends le buff de camouflage à l'entrée et évite les combats.",
    },
    { niveau: '30', quete: 'Travel Form', detail: 'Au maître, sans quête.' },
    { niveau: '40', quete: 'Dire Bear Form', detail: 'Au maître, sans quête.' },
  ],

  rotations: [
    {
      titre: 'Solo 1-19 : lanceur de sorts puis ours',
      etapes: [
        'Ouvre avec Wrath, puis Moonfire.',
        'Finis les monstres bas en vie au corps à corps et avec Thorns pour garder ton mana.',
        'Un monstre en trop : Entangling Roots ou Nature’s Grasp, finis le premier.',
        'Dès le 10, Bear Form si le combat tourne mal.',
        'Rejuvenation et Regrowth entre deux combats, pas de pause pour manger.',
      ],
      note: 'Les niveaux 10 à 19 sont lents : tout change au 20 avec Cat Form.',
    },
    {
      titre: 'Cat Form, cible unique (leveling et 60)',
      etapes: [
        'Ouvre de Prowl : Ravage dès le 32, ou Pounce s’il te faut l’étourdissement.',
        'Rake si la cible vit encore 6 s ou plus.',
        'Rip à 5 points de combo si la cible vit encore 6 s ou plus.',
        'Shred de dos (surtout avec Clearcasting), Claw de face (le plus souvent en leveling).',
        'Ferocious Bite à 3 points de combo ou plus quand la cible va mourir.',
        'Shifting Power dès qu’il ne gâche pas d’Énergie.',
      ],
      note: 'Rend and Tear augmente tes dégâts sur une cible qui saigne : les saignements d’abord.',
    },
    {
      titre: 'Cat Form, plusieurs cibles',
      etapes: [
        'Shifting Power si tu es sous 50 Énergie.',
        'Rake sur un maximum de cibles, sans le relancer avant qu’il tombe.',
        'Rip à 5 points de combo sur la cible qui vivra le plus longtemps.',
        'Shred ou Claw quand toutes les cibles ont Rake.',
        'Gros pack : passe en Bear Form et Swipe.',
      ],
    },
    {
      titre: 'Groupe : tank en Bear Form',
      etapes: [
        'Attire avec Faerie Fire.',
        'Cible unique (build leveling ou raid) : Maul est ton bouton de menace.',
        'Variante tank au 60 : garde Lacerate à 5 charges, Primal Bite en plus de Maul.',
        'Swipe sur les packs (Feral Instinct +30 %).',
      ],
      note: 'Multiplicateurs de menace en direct (timesaver.gg) : Lacerate (saignement) 2,3, Primal Bite 2,1, Maul 1,2. En groupe, passe en ours à tout moment si le tank meurt.',
    },
    {
      titre: 'Groupe : soin du tank (Restoration)',
      etapes: [
        'Thorns et Rejuvenation sur le tank avant l’attaque, Rejuvenation en permanence.',
        'Regrowth pour les pics que Rejuvenation ne suit pas.',
        'Swiftmend quand les dégâts deviennent mortels.',
        'Nature’s Swiftness et Healing Touch rang max si Swiftmend est indisponible.',
        'Healing Touch de bas rang pour économiser le mana.',
      ],
    },
    {
      titre: 'Groupe : soin de groupe (Restoration)',
      etapes: [
        'Rejuvenation sur le groupe avant les dégâts.',
        'Wild Growth dès que trois membres du groupe ou plus sont touchés.',
        'Regrowth et Swiftmend sur les plus gros pics.',
        'Dégâts mortels : Nature’s Swiftness et Healing Touch sur le plus bas.',
      ],
      note: 'Tranquility est faible et peu pratique dans Forever : dernier recours seulement.',
    },
    {
      titre: 'Groupe : DPS Balance (Moonkin Form)',
      etapes: [
        'Moonkin Form avant l’attaque.',
        'Insect Swarm puis Moonfire, à relancer quand ils tombent.',
        'Un Wrath puis deux Starfire : Wrath charge Eclipse, les deux Starfire le dépensent.',
        'À court de mana : enchaîne Wrath (50 % moins cher avec Starlight Wrath), laisse tomber Moonfire.',
        'Jusqu’à 4 ennemis : Insect Swarm et Moonfire sur chacun ; 5 ou plus : Hurricane (dès le 40).',
      ],
      note: 'Moonkin Form bloque les sorts de soin : sors-en pour soigner.',
    },
  ],

  stats: [
    {
      contexte: 'Feral DPS au 60',
      ordre:
        'Critique > Toucher jusqu’à 8 % > Réduction d’esquive et de parade jusqu’à 6,5 % > Hâte > DPS de l’arme > Agilité et Force > Puissance d’attaque > Intelligence > Endurance',
    },
    {
      contexte: 'Feral en leveling',
      ordre:
        'DPS de l’arme > Agilité > Force > Puissance d’attaque (en Cat Form, les dégâts suivent ton arme)',
    },
    {
      contexte: 'Tank Bear Form',
      ordre:
        'Endurance en premier quand tu tankes (timesaver.gg) ; le reste : repère Classic, à confirmer',
    },
    {
      contexte: 'Restoration au 60',
      ordre:
        'Puissance des soins > Critique (les HoT peuvent critiquer) > Hâte des sorts > Esprit > Intelligence > Mp5 > Endurance',
    },
    { contexte: 'Restoration en leveling', ordre: 'Esprit et puissance des soins d’abord' },
    {
      contexte: 'Balance au 60 (provisoire)',
      ordre:
        'Toucher jusqu’à 17 % (dont 4 % par Nature’s Reach) > Puissance des sorts > Pénétration des sorts > Critique > Hâte > Intelligence > Esprit > Endurance',
    },
    {
      contexte: 'Balance en leveling',
      ordre: 'Esprit et puissance des sorts d’abord : le mana limite tes dégâts',
    },
  ],

  stuff: [
    {
      tranche: 'Feral 10-14',
      pieces: [
        { emplacement: 'Dos', objet: "Forest Oracle's Cloak (quête : Teldrassil (Teldrassil))" },
        { emplacement: 'Torse', objet: "Martyr's Armor (quête : Avenged Tenfold (Zephras Isle))" },
        {
          emplacement: 'Poignets',
          objet: "Defender's Bracers (quête : Tower Defense (Zephras Isle))",
        },
        {
          emplacement: 'Mains',
          objet: 'Driving Gloves (quête : Operation Recombobulation (Dun Morogh))',
        },
        {
          emplacement: 'Taille',
          objet: 'Belt of Blades (quête : Confront Lorthuna (Zephras Isle))',
        },
        {
          emplacement: 'Jambes',
          objet: "Tracker's Pants (quête : Unfortunate News (Zephras Isle))",
        },
        {
          emplacement: 'Pieds',
          objet: 'Empyrean Treads (quête : Confront Lorthuna (Zephras Isle))',
        },
        {
          emplacement: 'Main droite',
          objet: 'Honed Greathammer (quête : Return to Valanaar (Zephras Isle))',
        },
      ],
    },
    {
      tranche: 'Feral 15-19',
      pieces: [
        { emplacement: 'Dos', objet: 'Spiritwraith Drape (The Hall of Thanes, Faldrim Anvilmar)' },
        { emplacement: 'Torse', objet: "Martyr's Armor (quête : Avenged Tenfold (Zephras Isle))" },
        {
          emplacement: 'Poignets',
          objet: "Defender's Bracers (quête : Tower Defense (Zephras Isle))",
        },
        { emplacement: 'Mains', objet: 'Flamefist Grips (The Hall of Thanes, Magmatus)' },
        {
          emplacement: 'Taille',
          objet: 'Belt of Blades (quête : Confront Lorthuna (Zephras Isle))',
        },
        {
          emplacement: 'Jambes',
          objet: "Frontier Britches (quête : In Defense of the King's Lands (Loch Modan))",
        },
        {
          emplacement: 'Pieds',
          objet: 'Freedom Walkers (quête : Free the Hollows (Zephras Isle))',
        },
        {
          emplacement: 'Main droite',
          objet: 'Ironforge Greathammer (quête : Old Ironforge Incursion (The Hall of Thanes))',
        },
      ],
    },
    {
      tranche: 'Feral 20-24',
      pieces: [
        { emplacement: 'Tête', objet: "Brawler's Leather Hood (artisanat : Leatherworking)" },
        { emplacement: 'Cou', objet: "Erudite's Amulet (quête : Friend of the Library)" },
        { emplacement: 'Épaules', objet: "Serpent's Shoulders (Wailing Caverns, Lady Anacondra)" },
        { emplacement: 'Dos', objet: 'Glowing Lizardscale Cloak (Wailing Caverns, Skum)' },
        {
          emplacement: 'Torse',
          objet: 'Tunic of Westfall (quête : The Defias Brotherhood (The Deadmines))',
        },
        {
          emplacement: 'Poignets',
          objet: "Bravo's Armbands (quête : Underground Assault (The Deadmines))",
        },
        { emplacement: 'Mains', objet: 'Gloves of the Fang (Wailing Caverns, Druid of the Fang)' },
        {
          emplacement: 'Taille',
          objet: 'Blackened Defias Belt (The Deadmines, Captain Greenskin)',
        },
        { emplacement: 'Jambes', objet: 'Leggings of the Fang (Wailing Caverns, Lord Cobrahn)' },
        { emplacement: 'Pieds', objet: 'Footpads of the Fang (Wailing Caverns, Lord Serpentis)' },
        { emplacement: 'Doigt', objet: 'First Mate Band (The Deadmines, Mr. Smite)' },
        { emplacement: 'Doigt', objet: 'Lavishly Jeweled Ring (The Deadmines, Gilnid)' },
        { emplacement: 'Main droite', objet: "Smite's Mighty Hammer (The Deadmines, Mr. Smite)" },
      ],
    },
    {
      tranche: 'Feral 25-29',
      pieces: [
        { emplacement: 'Tête', objet: 'Geomancer Headdress (Razorfen Kraul, Roogug)' },
        {
          emplacement: 'Cou',
          objet: 'Replica Crescent Necklace (quête : Gleaming Crescent Necklace (Ashenvale))',
        },
        { emplacement: 'Épaules', objet: "Serpent's Shoulders (Wailing Caverns, Lady Anacondra)" },
        { emplacement: 'Dos', objet: 'Glowing Lizardscale Cloak (Wailing Caverns, Skum)' },
        {
          emplacement: 'Torse',
          objet: 'Tunic of Westfall (quête : The Defias Brotherhood (The Deadmines))',
        },
        {
          emplacement: 'Poignets',
          objet: 'Demonhide Bracers (quête : Morganth (Redridge Mountains))',
        },
        { emplacement: 'Mains', objet: 'Gloves of the Fang (Wailing Caverns, Druid of the Fang)' },
        {
          emplacement: 'Taille',
          objet: 'Blackened Defias Belt (The Deadmines, Captain Greenskin)',
        },
        { emplacement: 'Jambes', objet: 'Worgpelt Leggings (Shadowfang Keep, Wolf Master Nandos)' },
        { emplacement: 'Pieds', objet: 'Footpads of the Fang (Wailing Caverns, Lord Serpentis)' },
        {
          emplacement: 'Doigt',
          objet: "Silverlaine's Family Seal (Shadowfang Keep, Baron Silverlaine)",
        },
        { emplacement: 'Doigt', objet: 'First Mate Band (The Deadmines, Mr. Smite)' },
        {
          emplacement: 'Main droite',
          objet: 'Headbasher (quête : The Fury Runs Deep (The Stockade))',
        },
      ],
    },
    {
      tranche: 'Feral 30-34',
      pieces: [
        {
          emplacement: 'Tête',
          objet: "Humbert's Helm (butin : Dun Garok Rifleman (Hillsbrad Foothills))",
        },
        {
          emplacement: 'Cou',
          objet: 'Thermaplugg Medal of Honor (Gnomeregan, Crowd Pummeler 9-60)',
        },
        {
          emplacement: 'Épaules',
          objet: 'Unstable Crystalline Shoulderpads (City of Dalaran, Unstable Sentinel)',
        },
        { emplacement: 'Dos', objet: 'Glowing Lizardscale Cloak (Wailing Caverns, Skum)' },
        {
          emplacement: 'Torse',
          objet: 'Tunic of Westfall (quête : The Defias Brotherhood (The Deadmines))',
        },
        {
          emplacement: 'Poignets',
          objet: 'Demonhide Bracers (quête : Morganth (Redridge Mountains))',
        },
        { emplacement: 'Mains', objet: 'Gloves of the Fang (Wailing Caverns, Druid of the Fang)' },
        { emplacement: 'Taille', objet: 'Slitherwrap Girdle (City of Dalaran, Mana Devourer)' },
        { emplacement: 'Jambes', objet: 'Worgpelt Leggings (Shadowfang Keep, Wolf Master Nandos)' },
        { emplacement: 'Pieds', objet: 'Footpads of the Fang (Wailing Caverns, Lord Serpentis)' },
        {
          emplacement: 'Doigt',
          objet: 'Seal of Wrynn (quête : An Audience with the King (Stormwind City))',
        },
        {
          emplacement: 'Doigt',
          objet: 'Monkey Ring (quête : Willix the Importer (Razorfen Kraul))',
        },
        {
          emplacement: 'Main droite',
          objet: 'Manual Crowd Pummeler (Gnomeregan, Crowd Pummeler 9-60)',
        },
      ],
    },
    {
      tranche: 'Feral 35-39',
      pieces: [
        {
          emplacement: 'Tête',
          objet: "Humbert's Helm (butin : Dun Garok Rifleman (Hillsbrad Foothills))",
        },
        {
          emplacement: 'Cou',
          objet: "Archmagister's Faceted Pendant (City of Dalaran, Shade of the Archmage)",
        },
        {
          emplacement: 'Épaules',
          objet: 'Unstable Crystalline Shoulderpads (City of Dalaran, Unstable Sentinel)',
        },
        {
          emplacement: 'Dos',
          objet: 'Waterlogged Burial Shroud (The Drowned City, Primeval Elemental)',
        },
        {
          emplacement: 'Torse',
          objet: 'Tunic of Westfall (quête : The Defias Brotherhood (The Deadmines))',
        },
        { emplacement: 'Poignets', objet: "Oathbound Bracers (The Drowned City, Zul'Alai)" },
        {
          emplacement: 'Mains',
          objet: 'Tiger Hunter Gloves (quête : Tiger Mastery (Stranglethorn Vale))',
        },
        { emplacement: 'Taille', objet: 'Slitherwrap Girdle (City of Dalaran, Mana Devourer)' },
        {
          emplacement: 'Jambes',
          objet: 'Triprunner Dungarees (quête : The Grand Betrayal (Gnomeregan))',
        },
        { emplacement: 'Pieds', objet: 'Footpads of the Fang (Wailing Caverns, Lord Serpentis)' },
        { emplacement: 'Doigt', objet: 'Ring of Ruin (quête : The Legend of Stalvan (Duskwood))' },
        {
          emplacement: 'Doigt',
          objet: 'Swamp Ring (quête : Jarl Needs a Blade (Dustwallow Marsh))',
        },
        { emplacement: 'Main droite', objet: "Harpoon of Command (The Drowned City, Var'Taka)" },
      ],
    },
    {
      tranche: 'Feral 40-44',
      pieces: [
        {
          emplacement: 'Tête',
          objet: "War Handler's Gaze (Krol'dok Stronghold, War Handler Ashka)",
        },
        {
          emplacement: 'Cou',
          objet: 'Zealous Shadowshard Pendant (quête : Shadowshard Fragments (Maraudon))',
        },
        {
          emplacement: 'Épaules',
          objet: 'Rune-Etched Epaulets (quête : The Web of Magic (Alterac Mountains))',
        },
        {
          emplacement: 'Dos',
          objet: 'Waterlogged Burial Shroud (The Drowned City, Primeval Elemental)',
        },
        {
          emplacement: 'Torse',
          objet: 'Old Leather Jacket (quête : Ground to Keep (Arathi Highlands))',
        },
        { emplacement: 'Poignets', objet: "Oathbound Bracers (The Drowned City, Zul'Alai)" },
        {
          emplacement: 'Mains',
          objet: "Outrider's Gloves (Krol'dok Stronghold, Twilight Outrider)",
        },
        { emplacement: 'Taille', objet: 'Slitherwrap Girdle (City of Dalaran, Mana Devourer)' },
        {
          emplacement: 'Jambes',
          objet: 'Triprunner Dungarees (quête : The Grand Betrayal (Gnomeregan))',
        },
        { emplacement: 'Pieds', objet: 'Excelsior Boots (quête : Excelsior (Stranglethorn Vale))' },
        { emplacement: 'Doigt', objet: 'Ring of Ruin (quête : The Legend of Stalvan (Duskwood))' },
        {
          emplacement: 'Doigt',
          objet: 'Swamp Ring (quête : Jarl Needs a Blade (Dustwallow Marsh))',
        },
        {
          emplacement: 'Main droite',
          objet: "Mograine's Might (Scarlet Monastery, Scarlet Commander Mograine)",
        },
      ],
    },
    {
      tranche: 'Feral 45-49',
      pieces: [
        {
          emplacement: 'Tête',
          objet: "War Handler's Gaze (Krol'dok Stronghold, War Handler Ashka)",
        },
        {
          emplacement: 'Cou',
          objet: "Amulet of Vengeance (quête : Forlorn Necklace (Shen'dralas))",
        },
        {
          emplacement: 'Épaules',
          objet: 'Failed Flying Experiment (quête : Rescue OOX-22/FE! (Feralas))',
        },
        {
          emplacement: 'Dos',
          objet: 'Waterlogged Burial Shroud (The Drowned City, Primeval Elemental)',
        },
        {
          emplacement: 'Torse',
          objet: 'Old Leather Jacket (quête : Ground to Keep (Arathi Highlands))',
        },
        { emplacement: 'Poignets', objet: "Oathbound Bracers (The Drowned City, Zul'Alai)" },
        {
          emplacement: 'Mains',
          objet: "Outrider's Gloves (Krol'dok Stronghold, Twilight Outrider)",
        },
        {
          emplacement: 'Taille',
          objet: 'Sagebrush Girdle (quête : Vyletongue Corruption (Maraudon))',
        },
        {
          emplacement: 'Jambes',
          objet: 'Triprunner Dungarees (quête : The Grand Betrayal (Gnomeregan))',
        },
        { emplacement: 'Pieds', objet: 'Excelsior Boots (quête : Excelsior (Stranglethorn Vale))' },
        {
          emplacement: 'Doigt',
          objet: "Masons Fraternity Ring (quête : Divino-matic Rod (Zul'Farrak))",
        },
        { emplacement: 'Doigt', objet: 'Ring of Ruin (quête : The Legend of Stalvan (Duskwood))' },
        { emplacement: 'Bijou', objet: "Emblem of Slamming (Krol'dok Stronghold, Overlord Mugg)" },
        { emplacement: 'Main droite', objet: "Eyegouger (Zul'Farrak, Sergeant Bly)" },
      ],
    },
    {
      tranche: 'Feral 50-54',
      pieces: [
        { emplacement: 'Tête', objet: 'Lordrec Helmet (quête : Rise, Obsidion! (Searing Gorge))' },
        { emplacement: 'Cou', objet: 'Sentimental Locket (Alcaz Prison, Katerina the Cleaner)' },
        {
          emplacement: 'Épaules',
          objet: "Defias Enforcer's Shoulderpads (Alcaz Prison, The Questioner)",
        },
        {
          emplacement: 'Dos',
          objet: 'Blackveil Cape (Blackrock Depths, High Interrogator Gerstahn)',
        },
        { emplacement: 'Torse', objet: 'Grizzled Pelt (quête : A Better Ingredient)' },
        { emplacement: 'Poignets', objet: "Oathbound Bracers (The Drowned City, Zul'Alai)" },
        {
          emplacement: 'Mains',
          objet: "Outrider's Gloves (Krol'dok Stronghold, Twilight Outrider)",
        },
        { emplacement: 'Taille', objet: 'Vinehedge Cinch (quête : Wandering Shay (Feralas))' },
        { emplacement: 'Jambes', objet: "Defias Enforcer's Legguards (Alcaz Prison, Blazeroar)" },
        { emplacement: 'Pieds', objet: 'Albino Crocscale Boots (Maraudon, Rotgrip)' },
        { emplacement: 'Doigt', objet: 'Blackstone Ring (Maraudon, Princess Theradras)' },
        {
          emplacement: 'Doigt',
          objet: "Masons Fraternity Ring (quête : Divino-matic Rod (Zul'Farrak))",
        },
        {
          emplacement: 'Bijou',
          objet: 'Cleansed Vilebranch Medallion (quête : Saving Sharpbeak (The Hinterlands))',
        },
        { emplacement: 'Bijou', objet: "Emblem of Slamming (Krol'dok Stronghold, Overlord Mugg)" },
        { emplacement: 'Main droite', objet: 'Alcaz Willcrusher (Alcaz Prison, Overseer Wrex)' },
      ],
    },
    {
      tranche: 'Feral 55-59',
      pieces: [
        { emplacement: 'Tête', objet: 'Mask of the Unforgiven (Stratholme, The Unforgiven)' },
        { emplacement: 'Cou', objet: 'Sentimental Locket (Alcaz Prison, Katerina the Cleaner)' },
        {
          emplacement: 'Épaules',
          objet: "Dark Warder's Pauldrons (Blackrock Depths, Warder Stilgiss)",
        },
        {
          emplacement: 'Dos',
          objet: 'Blackveil Cape (Blackrock Depths, High Interrogator Gerstahn)',
        },
        { emplacement: 'Torse', objet: 'Grizzled Pelt (quête : A Better Ingredient)' },
        {
          emplacement: 'Poignets',
          objet: "Warpwood Bracers (quête : Lethtendris's Web (Dire Maul))",
        },
        { emplacement: 'Mains', objet: 'Panic Hands (quête : Deadliest Catch (Azshara))' },
        { emplacement: 'Taille', objet: 'Girdle of Beastial Fury (Blackrock Depths, Eviscerator)' },
        { emplacement: 'Jambes', objet: "Defias Enforcer's Legguards (Alcaz Prison, Blazeroar)" },
        { emplacement: 'Pieds', objet: "Shadefiend Boots (Blackrock Depths, Anub'shiah)" },
        { emplacement: 'Doigt', objet: 'Blackstone Ring (Maraudon, Princess Theradras)' },
        { emplacement: 'Doigt', objet: 'Band of Vigor (Dire Maul, Lethtendris)' },
        {
          emplacement: 'Bijou',
          objet: 'Cleansed Vilebranch Medallion (quête : Saving Sharpbeak (The Hinterlands))',
        },
        {
          emplacement: 'Bijou',
          objet: 'Lucky Shovelnose Tuft (Blackmaw Hold, Bonesnout the Unbroken)',
        },
        { emplacement: 'Main droite', objet: 'Peacemaker (Stratholme, Magistrate Barthilas)' },
      ],
    },
    {
      tranche: 'Restoration 30-39',
      pieces: [
        { emplacement: 'Tête', objet: 'Geomancer Headdress (Razorfen Kraul, Roogug)' },
        {
          emplacement: 'Cou',
          objet: 'Giantstone Medallion (quête : Gleaning Our Future (Wetlands))',
        },
        { emplacement: 'Épaules', objet: 'Executioner Mantle (The Stockade, Targorr the Dread)' },
        { emplacement: 'Dos', objet: "Glowing Thresher Cape (Blackfathom Deeps, Old Serra'kis)" },
        { emplacement: 'Torse', objet: 'Armor of the Fang (Wailing Caverns, Lord Pythas)' },
        {
          emplacement: 'Poignets',
          objet: "Technician's Bracers (quête : A Fine Mess (Gnomeregan))",
        },
        { emplacement: 'Mains', objet: 'Naga Battle Gloves (Blackfathom Deeps, Lady Sarevess)' },
        { emplacement: 'Taille', objet: "Moss Cinch (Blackfathom Deeps, Aku'mai)" },
        {
          emplacement: 'Jambes',
          objet: 'Dark Ritual Leggings (quête : Blackfathom Villainy (Blackfathom Deeps))',
        },
        {
          emplacement: 'Pieds',
          objet: 'Gnomebot Operating Boots (Gnomeregan, Crowd Pummeler 9-60)',
        },
        { emplacement: 'Doigt', objet: "Runemender's Seal (City of Dalaran, Arcane Anomaly)" },
        {
          emplacement: 'Doigt',
          objet: 'Electrocutioner Lagnut (Gnomeregan, Electrocutioner 6000)',
        },
        { emplacement: 'Bijou', objet: "Roogug's Severed Head (Razorfen Kraul, Roogug)" },
        {
          emplacement: 'Bijou',
          objet: 'Worgenbane Talisman (Shadowfang Keep, Commander Springvale)',
        },
        {
          emplacement: 'Main droite',
          objet: 'Death Speaker Scepter (Razorfen Kraul, Death Speaker Jargba)',
        },
        {
          emplacement: 'Main gauche',
          objet: 'Eye of Paleth (quête : Cleansing the Eye (Wetlands))',
        },
      ],
    },
    {
      tranche: 'Restoration 40-49',
      pieces: [
        { emplacement: 'Tête', objet: 'Geomancer Headdress (Razorfen Kraul, Roogug)' },
        {
          emplacement: 'Cou',
          objet: 'Glowing Eye of Mordresh (Razorfen Downs, Mordresh Fire Eye)',
        },
        { emplacement: 'Épaules', objet: 'Executioner Mantle (The Stockade, Targorr the Dread)' },
        { emplacement: 'Dos', objet: "Priestess Cloak (The Drowned City, Var'Taka)" },
        { emplacement: 'Torse', objet: 'Armor of the Fang (Wailing Caverns, Lord Pythas)' },
        {
          emplacement: 'Poignets',
          objet: 'Coyote Hide Wraps (quête : Fit for a Princess (Riverglades))',
        },
        { emplacement: 'Mains', objet: 'Naga Battle Gloves (Blackfathom Deeps, Lady Sarevess)' },
        { emplacement: 'Taille', objet: "Moss Cinch (Blackfathom Deeps, Aku'mai)" },
        {
          emplacement: 'Jambes',
          objet: 'Dark Ritual Leggings (quête : Blackfathom Villainy (Blackfathom Deeps))',
        },
        {
          emplacement: 'Pieds',
          objet: 'Renewing Footpads (quête : Heart of Disruption (City of Dalaran))',
        },
        { emplacement: 'Doigt', objet: "Band of Bossman (Krol'dok Stronghold, Bossman Toof)" },
        { emplacement: 'Doigt', objet: 'Band of Crimson Light (Scarlet Monastery, Herod)' },
        { emplacement: 'Bijou', objet: "Roogug's Severed Head (Razorfen Kraul, Roogug)" },
        {
          emplacement: 'Bijou',
          objet: 'Worgenbane Talisman (Shadowfang Keep, Commander Springvale)',
        },
        {
          emplacement: 'Main droite',
          objet: 'Hand of Righteousness (Scarlet Monastery, High Inquisitor Whitemane)',
        },
        {
          emplacement: 'Main gauche',
          objet: 'Orb of Lorica (quête : In the Name of the Light (Scarlet Monastery))',
        },
      ],
    },
    {
      tranche: 'Restoration 50-54',
      pieces: [
        {
          emplacement: 'Tête',
          objet: "Engineer's Guild Headpiece (quête : Divino-matic Rod (Zul'Farrak))",
        },
        {
          emplacement: 'Cou',
          objet: 'Glowing Eye of Mordresh (Razorfen Downs, Mordresh Fire Eye)',
        },
        {
          emplacement: 'Épaules',
          objet: 'Rugwood Mantle (quête : The Dunemaul Compound (Tanaris))',
        },
        { emplacement: 'Dos', objet: 'Spritecaster Cape (Blackrock Depths, Houndmaster Grebmar)' },
        { emplacement: 'Torse', objet: "Forest's Embrace (quête : A Better Ingredient)" },
        {
          emplacement: 'Poignets',
          objet: 'Coyote Hide Wraps (quête : Fit for a Princess (Riverglades))',
        },
        { emplacement: 'Mains', objet: "Ogreseer Fists (Blackrock Depths, Ok'thor the Breaker)" },
        { emplacement: 'Taille', objet: 'Elunar Belt (quête : Murloc Thieves (Azshara))' },
        { emplacement: 'Jambes', objet: "Jinxed Hoodoo Kilt (Zul'Farrak, Shadowpriest Sezz'ziz)" },
        {
          emplacement: 'Pieds',
          objet: 'Renewing Footpads (quête : Heart of Disruption (City of Dalaran))',
        },
        { emplacement: 'Doigt', objet: "Band of Bossman (Krol'dok Stronghold, Bossman Toof)" },
        { emplacement: 'Doigt', objet: 'Band of Crimson Light (Scarlet Monastery, Herod)' },
        {
          emplacement: 'Bijou',
          objet: 'Cleansed Vilebranch Icon (quête : Saving Sharpbeak (The Hinterlands))',
        },
        { emplacement: 'Bijou', objet: "Zarla's Snack Pouch (Alcaz Prison, Blazeroar)" },
        { emplacement: 'Main droite', objet: 'Charstone Dirk (Maraudon, Princess Theradras)' },
        {
          emplacement: 'Main gauche',
          objet: 'Orb of Lorica (quête : In the Name of the Light (Scarlet Monastery))',
        },
      ],
    },
    {
      tranche: 'Restoration 55-59',
      pieces: [
        {
          emplacement: 'Tête',
          objet: "Engineer's Guild Headpiece (quête : Divino-matic Rod (Zul'Farrak))",
        },
        {
          emplacement: 'Cou',
          objet: "Dragon's Eye (The Temple of Atal'Hakkar, Shade of Eranikus)",
        },
        { emplacement: 'Épaules', objet: 'Splinthide Shoulders (Blackrock Depths, Eviscerator)' },
        { emplacement: 'Dos', objet: 'Spritecaster Cape (Blackrock Depths, Houndmaster Grebmar)' },
        { emplacement: 'Torse', objet: "Forest's Embrace (quête : A Better Ingredient)" },
        {
          emplacement: 'Poignets',
          objet: 'Sacred Bangle (quête : Blackmaw Counter-Offensive (Azshara))',
        },
        { emplacement: 'Mains', objet: 'Gloves of Restoration (Dire Maul, Alzzin the Wildshaper)' },
        { emplacement: 'Taille', objet: 'Elunar Belt (quête : Murloc Thieves (Azshara))' },
        { emplacement: 'Jambes', objet: "Jinxed Hoodoo Kilt (Zul'Farrak, Shadowpriest Sezz'ziz)" },
        { emplacement: 'Pieds', objet: 'Waterspout Boots (Dire Maul, Hydrospawn)' },
        { emplacement: 'Doigt', objet: "Band of Bossman (Krol'dok Stronghold, Bossman Toof)" },
        { emplacement: 'Doigt', objet: 'Bloodclot Band (Blackrock Depths, Gorosh the Dervish)' },
        { emplacement: 'Bijou', objet: 'Second Wind (Blackrock Depths, Golem Lord Argelmach)' },
        {
          emplacement: 'Bijou',
          objet: 'Cleansed Vilebranch Icon (quête : Saving Sharpbeak (The Hinterlands))',
        },
        {
          emplacement: 'Main droite',
          objet: "Lorespinner (quête : Lethtendris's Web (Dire Maul))",
        },
        {
          emplacement: 'Main gauche',
          objet: 'Highborne Memory Crystal (quête : Your Final Reward (Azshara))',
        },
      ],
    },
    {
      tranche: 'Balance 30-39',
      pieces: [
        { emplacement: 'Tête', objet: 'Geomancer Headdress (Razorfen Kraul, Roogug)' },
        {
          emplacement: 'Cou',
          objet: "Master Sergeant's Insignia (vendeur : Officer Areyn (Stormwind City))",
        },
        {
          emplacement: 'Épaules',
          objet: "Raptorclaw Shoulders (quête : Ormer's Revenge (Wetlands))",
        },
        { emplacement: 'Dos', objet: 'Thornweaver Drape (Razorfen Kraul, Roogug)' },
        {
          emplacement: 'Torse',
          objet: 'Garb of Florid Feathers (Excavation Site, Wetlands: Shadetooth)',
        },
        {
          emplacement: 'Poignets',
          objet: "Technician's Bracers (quête : A Fine Mess (Gnomeregan))",
        },
        {
          emplacement: 'Mains',
          objet: 'Windfelt Gloves (quête : The Absent Minded Prospector (Darkshore))',
        },
        { emplacement: 'Taille', objet: "Moss Cinch (Blackfathom Deeps, Aku'mai)" },
        {
          emplacement: 'Jambes',
          objet: 'Dark Ritual Leggings (quête : Blackfathom Villainy (Blackfathom Deeps))',
        },
        {
          emplacement: 'Pieds',
          objet: "Disjointed Shoes (quête : WANTED: Incinerator Gar'im (Redridge Mountains))",
        },
        {
          emplacement: 'Doigt',
          objet: 'Ring of Power Regulation (Excavation Site, Wetlands: Relic Guardian)',
        },
        {
          emplacement: 'Doigt',
          objet: 'Snake Hoop (quête : Willix the Importer (Razorfen Kraul))',
        },
        {
          emplacement: 'Bijou',
          objet: 'Worgenbane Talisman (Shadowfang Keep, Commander Springvale)',
        },
        { emplacement: 'Bijou', objet: "Roogug's Severed Head (Razorfen Kraul, Roogug)" },
        {
          emplacement: 'Main droite',
          objet: 'Swinetusk Shank (Razorfen Kraul, Agathelos the Raging)',
        },
        {
          emplacement: 'Main gauche',
          objet: "Raptor's Gaze (Excavation Site, Wetlands: Shadetooth)",
        },
      ],
    },
    {
      tranche: 'Balance 40-49',
      pieces: [
        {
          emplacement: 'Tête',
          objet: 'Wild Headdress (quête : WANTED: Marez Cowl (Arathi Highlands))',
        },
        {
          emplacement: 'Cou',
          objet: 'Triune Amulet (Scarlet Monastery, High Inquisitor Whitemane)',
        },
        {
          emplacement: 'Épaules',
          objet: "Raptorclaw Shoulders (quête : Ormer's Revenge (Wetlands))",
        },
        {
          emplacement: 'Dos',
          objet: 'Brilliant Cloak (quête : Strahnbrad Mystery (Alterac Mountains))',
        },
        { emplacement: 'Torse', objet: 'Garb of Fallen Felbark (City of Dalaran, Fel Ancient)' },
        {
          emplacement: 'Poignets',
          objet: 'Coyote Hide Wraps (quête : Fit for a Princess (Riverglades))',
        },
        { emplacement: 'Mains', objet: "Prospector Gloves (quête : Agmond's Fate (Uldaman))" },
        { emplacement: 'Taille', objet: "Moss Cinch (Blackfathom Deeps, Aku'mai)" },
        {
          emplacement: 'Jambes',
          objet: 'Dark Ritual Leggings (quête : Blackfathom Villainy (Blackfathom Deeps))',
        },
        {
          emplacement: 'Pieds',
          objet: 'Renewing Footpads (quête : Heart of Disruption (City of Dalaran))',
        },
        {
          emplacement: 'Doigt',
          objet: "Philanthropist's Ring (quête : Greater Friend of the Library)",
        },
        { emplacement: 'Doigt', objet: 'Purified Ring (quête : Bring the Light (Razorfen Downs))' },
        {
          emplacement: 'Bijou',
          objet: 'Worgenbane Talisman (Shadowfang Keep, Commander Springvale)',
        },
        { emplacement: 'Bijou', objet: "Roogug's Severed Head (Razorfen Kraul, Roogug)" },
        {
          emplacement: 'Main droite',
          objet: "Shadowlight Athame (Krol'dok Stronghold, Twilight Commander Zarmok)",
        },
        {
          emplacement: 'Main gauche',
          objet: 'Orb of the Forgotten Seer (Scarlet Monastery, Bloodmage Thalnos)',
        },
      ],
    },
    {
      tranche: 'Balance 50-54',
      pieces: [
        { emplacement: 'Tête', objet: "Soothsayer's Headdress (Maraudon, Celebras the Cursed)" },
        {
          emplacement: 'Cou',
          objet: "Talvash's Enhancing Necklace (quête : Restoring the Necklace (Uldaman))",
        },
        {
          emplacement: 'Épaules',
          objet: 'Rugwood Mantle (quête : The Dunemaul Compound (Tanaris))',
        },
        { emplacement: 'Dos', objet: 'Spritecaster Cape (Blackrock Depths, Houndmaster Grebmar)' },
        {
          emplacement: 'Torse',
          objet: 'Flamestrider Robes (Blackrock Depths, Pyromancer Loregrain)',
        },
        { emplacement: 'Poignets', objet: "Oathbound Bracers (The Drowned City, Zul'Alai)" },
        { emplacement: 'Mains', objet: "Ogreseer Fists (Blackrock Depths, Ok'thor the Breaker)" },
        { emplacement: 'Taille', objet: 'Elunar Belt (quête : Murloc Thieves (Azshara))' },
        { emplacement: 'Jambes', objet: 'Brusslehide Leggings (Maraudon, Razorlash)' },
        {
          emplacement: 'Pieds',
          objet: 'Renewing Footpads (quête : Heart of Disruption (City of Dalaran))',
        },
        { emplacement: 'Doigt', objet: "Cyclopean Band (Blackrock Depths, Ok'thor the Breaker)" },
        { emplacement: 'Doigt', objet: "Brainlash (Zul'Farrak, Sergeant Bly)" },
        {
          emplacement: 'Bijou',
          objet: 'Cleansed Vilebranch Icon (quête : Saving Sharpbeak (The Hinterlands))',
        },
        { emplacement: 'Bijou', objet: "Zarla's Snack Pouch (Alcaz Prison, Blazeroar)" },
        {
          emplacement: 'Main droite',
          objet: 'Blade of Eternal Darkness (Maraudon, Princess Theradras)',
        },
        {
          emplacement: 'Main gauche',
          objet: "Gryphon Rider's Crop (quête : Saving Sharpbeak (The Hinterlands))",
        },
      ],
    },
    {
      tranche: 'Balance 55-59',
      pieces: [
        { emplacement: 'Tête', objet: "Soothsayer's Headdress (Maraudon, Celebras the Cursed)" },
        {
          emplacement: 'Cou',
          objet: "Talvash's Enhancing Necklace (quête : Restoring the Necklace (Uldaman))",
        },
        { emplacement: 'Épaules', objet: 'Splinthide Shoulders (Blackrock Depths, Eviscerator)' },
        { emplacement: 'Dos', objet: 'Spritecaster Cape (Blackrock Depths, Houndmaster Grebmar)' },
        {
          emplacement: 'Torse',
          objet: 'Flamestrider Robes (Blackrock Depths, Pyromancer Loregrain)',
        },
        {
          emplacement: 'Poignets',
          objet: 'Sacred Bangle (quête : Blackmaw Counter-Offensive (Azshara))',
        },
        { emplacement: 'Mains', objet: 'Withering Grips (Blackmaw Hold, Withermaw)' },
        { emplacement: 'Taille', objet: 'Elunar Belt (quête : Murloc Thieves (Azshara))' },
        { emplacement: 'Jambes', objet: 'Luminary Kilt (Blackrock Depths, Golem Lord Argelmach)' },
        { emplacement: 'Pieds', objet: 'Waterspout Boots (Dire Maul, Hydrospawn)' },
        { emplacement: 'Doigt', objet: 'Ring of Demonic Guile (Dire Maul, Alzzin the Wildshaper)' },
        { emplacement: 'Doigt', objet: "Cyclopean Band (Blackrock Depths, Ok'thor the Breaker)" },
        {
          emplacement: 'Bijou',
          objet: 'Cleansed Vilebranch Icon (quête : Saving Sharpbeak (The Hinterlands))',
        },
        { emplacement: 'Bijou', objet: "Zarla's Snack Pouch (Alcaz Prison, Blazeroar)" },
        { emplacement: 'Main droite', objet: 'Energetic Rod (Dire Maul, Alzzin the Wildshaper)' },
        { emplacement: 'Main gauche', objet: 'Obsidian Bauble (Dire Maul, Pusillin)' },
      ],
    },
  ],
  bis60: [
    { emplacement: 'Tête (Feral)', objet: "Outlaw's Collar (artisanat : Leatherworking)" },
    {
      emplacement: 'Cou (Feral)',
      objet: 'Amulet of the Darkmoon (quête : 1200 Tickets - Amulet of the Darkmoon)',
    },
    {
      emplacement: 'Épaules (Feral)',
      objet: 'Truestrike Shoulders (Blackrock Spire, Pyroguard Emberseer)',
    },
    { emplacement: 'Dos (Feral)', objet: 'Cape of the Black Baron (Stratholme, Baron Rivendare)' },
    { emplacement: 'Torse (Feral)', objet: 'Dawn Armor (artisanat : Leatherworking)' },
    {
      emplacement: 'Poignets (Feral)',
      objet: 'Bracers of the Eclipse (Dire Maul, Prince Tortheldrin)',
    },
    { emplacement: 'Mains (Feral)', objet: 'Timbermaw Brawlers (artisanat : Leatherworking)' },
    { emplacement: 'Taille (Feral)', objet: 'Might of the Timbermaw (artisanat : Leatherworking)' },
    { emplacement: 'Jambes (Feral)', objet: 'Warbear Woolies (artisanat : Leatherworking)' },
    { emplacement: 'Pieds (Feral)', objet: 'Grovekeeper Sandals (artisanat : Leatherworking)' },
    { emplacement: 'Doigt (Feral)', objet: 'Blackstone Ring (Maraudon, Princess Theradras)' },
    {
      emplacement: 'Doigt (Feral)',
      objet: "Magni's Will (quête : The Princess's Surprise (Blackrock Depths))",
    },
    {
      emplacement: 'Bijou (Feral)',
      objet: 'Cleansed Vilebranch Medallion (quête : Saving Sharpbeak (The Hinterlands))',
    },
    {
      emplacement: 'Bijou (Feral)',
      objet: "Eye of the Beast (quête : General Drakkisath's Demise (Blackrock Spire))",
    },
    { emplacement: 'Main droite (Feral)', objet: 'Blackfury (artisanat : Blacksmithing)' },
    { emplacement: 'Tête (Restoration)', objet: 'Living Crown (artisanat : Leatherworking)' },
    {
      emplacement: 'Cou (Restoration)',
      objet: 'Animated Chain Necklace (Stratholme, Ramstein the Gorger)',
    },
    {
      emplacement: 'Épaules (Restoration)',
      objet: 'Grovekeeper Pauldrons (artisanat : Leatherworking)',
    },
    { emplacement: 'Dos (Restoration)', objet: 'Hide of the Wild (artisanat : Leatherworking)' },
    { emplacement: 'Torse (Restoration)', objet: "Forest's Embrace (quête : A Better Ingredient)" },
    {
      emplacement: 'Poignets (Restoration)',
      objet: 'Bracers of Prosperity (Dire Maul, King Gordok)',
    },
    {
      emplacement: 'Mains (Restoration)',
      objet: "Mender's Leather Gauntlets (artisanat : Leatherworking)",
    },
    {
      emplacement: 'Taille (Restoration)',
      objet: 'Elderwild Waistcord (artisanat : Leatherworking)',
    },
    { emplacement: 'Jambes (Restoration)', objet: 'Elderwild Pants (artisanat : Leatherworking)' },
    { emplacement: 'Pieds (Restoration)', objet: 'Grovekeeper Boots (artisanat : Leatherworking)' },
    {
      emplacement: 'Doigt (Restoration)',
      objet: "Fordring's Seal (quête : In Dreams (Western Plaguelands))",
    },
    {
      emplacement: 'Doigt (Restoration)',
      objet: "Ring of Nature's Cycles (quête : Work Well Done (Mount Hyjal))",
    },
    {
      emplacement: 'Bijou (Restoration)',
      objet: "Royal Seal of Eldre'Thalas (quête : The Emerald Dream... (Dire Maul))",
    },
    {
      emplacement: 'Bijou (Restoration)',
      objet: 'Second Wind (Blackrock Depths, Golem Lord Argelmach)',
    },
    {
      emplacement: 'Main droite (Restoration)',
      objet: 'Masterwork Crimson Hammer (Stratholme, Crimson Hammersmith)',
    },
    {
      emplacement: 'Main gauche (Restoration)',
      objet: "Penelope's Rose (quête : Kirtonos the Herald (Scholomance))",
    },
    { emplacement: 'Tête (Balance)', objet: 'Mask of the Unforgiven (Stratholme, The Unforgiven)' },
    {
      emplacement: 'Cou (Balance)',
      objet: 'Orb of the Darkmoon (quête : 1200 Tickets - Orb of the Darkmoon)',
    },
    {
      emplacement: 'Épaules (Balance)',
      objet: 'Ironfeather Shoulders (artisanat : Leatherworking)',
    },
    { emplacement: 'Dos (Balance)', objet: 'Cloak of Earth and Sky (artisanat : Tailoring)' },
    {
      emplacement: 'Torse (Balance)',
      objet: 'Chestplate of Tranquility (Dire Maul, Prince Tortheldrin)',
    },
    {
      emplacement: 'Poignets (Balance)',
      objet: "Skycaller's Leather Bracers (artisanat : Leatherworking)",
    },
    { emplacement: 'Mains (Balance)', objet: 'Grovekeeper Grips (artisanat : Leatherworking)' },
    { emplacement: 'Taille (Balance)', objet: 'Girdle of Insight (artisanat : Leatherworking)' },
    { emplacement: 'Jambes (Balance)', objet: 'Ironfeather Leggings (artisanat : Leatherworking)' },
    { emplacement: 'Pieds (Balance)', objet: 'Grovekeeper Stompers (artisanat : Leatherworking)' },
    {
      emplacement: 'Doigt (Balance)',
      objet: 'Rune Band of Wizardry (Blackrock Spire, Lord Valthalak)',
    },
    {
      emplacement: 'Doigt (Balance)',
      objet: "Don Mauricio's Band of Domination (Scholomance, Darkmaster Gandling)",
    },
    {
      emplacement: 'Bijou (Balance)',
      objet: 'Cleansed Vilebranch Icon (quête : Saving Sharpbeak (The Hinterlands))',
    },
    {
      emplacement: 'Bijou (Balance)',
      objet: "Smolderweb's Eye (Blackrock Spire, Mother Smolderweb)",
    },
    {
      emplacement: 'Main droite (Balance)',
      objet: "Mastersmith's Hammer (Blackrock Spire, Goraluk Anvilcrack)",
    },
    {
      emplacement: 'Main gauche (Balance)',
      objet: 'Tome of the Lost (Blackrock Spire, General Drakkisath)',
    },
  ],

  raid: [
    'Un raid veut un druide Balance ou Feral : Moonkin Form et Leader of the Pack donnent chacun +3 % de critique au groupe à 45 m.',
    'Restoration est le choix de timesaver.gg en raid : HoT efficaces, gros soins mono-cible, Wild Growth pour le groupe.',
    'Pose tes HoT avant les dégâts : Rejuvenation sur le tank en permanence, sur le groupe avant une attaque de zone.',
    'Innervate sur un soigneur à court de mana. En Balance, Dreamstate 4/5 te rend 80 % de l’effet.',
    'Rebirth relève un mort en combat : annonce-le au raid.',
    'Remove Curse (qui retire aussi les Banes) et Abolish Poison : tu es un dissipateur de malédictions et de poisons.',
    'Balance : vise 17 % de toucher contre les boss (13 % sur le stuff). Un Wrath raté ne charge pas Eclipse.',
    'Balance : Subtlety réduit de 30 % la menace de Hurricane, qui risque sinon d’arracher les monstres au tank.',
    'Feral DPS : toucher jusqu’à 8 %, réduction d’esquive et de parade jusqu’à 6,5 %. Reste dans le dos pour Shred.',
    'Feral tank : variante hybride (Lacerate à 5 charges, Primal Bite), Endurance en premier.',
    'Consommables Restoration : Flask of Distilled Wisdom, Greater Cleric’s Elixir, Major Mana Potion.',
    'Consommables Balance : Flask of Supreme Power, Greater Arcane Elixir, Major Mana Potion.',
    'Nouvelles épiques 60 (Barrow Deeps, Hyjal Summit) : timesaver.gg les classe par stats, mais leur boss n’est pas encore confirmé. À confirmer en jeu.',
  ],

  macros: [
    {
      titre: 'Prowl',
      code: '#showtooltip Prowl\n/cast [noform:3] Cat Form; !Prowl',
      note: '1er appui : Cat Form ; 2e : Prowl. Le « ! » évite de sortir du camouflage en spammant.',
    },
    {
      titre: 'Ouverture Pounce ou Ravage',
      code: '#showtooltip\n/cast [stealth,mod:shift] Ravage; [stealth] Pounce; Shred',
      note: 'En camouflage : Pounce, ou Ravage avec Maj. Hors camouflage : Shred (remplace par Claw si tu combats de face).',
    },
    {
      titre: 'Shifting Power',
      code: '#showtooltip Shifting Power\n/cast [noform:3] Cat Form; Shifting Power',
      note: '40 Énergie d’un coup ; appuie quand ça ne déborde pas.',
    },
    {
      titre: 'Cat ou Bear sur un bouton',
      code: '#showtooltip\n/cast [form:3] Dire Bear Form; Cat Form',
      note: 'Avant le 40, écris Bear Form. Numéros de forme : Bear 1, Aquatic 2, Cat 3, Travel 4, Moonkin 5 (décalés si tu n’as pas Aquatic Form).',
    },
    {
      titre: 'Lacerate et Maul (tank)',
      code: '#showtooltip Lacerate\n/startattack\n/cast [mod:shift] Maul\n/cast Lacerate',
      note: 'Maj pour mettre aussi Maul en file. Avec Primal Bite, remplace Lacerate.',
    },
    {
      titre: 'Healing Touch instantané',
      code: "#showtooltip Healing Touch\n/cancelform\n/cast Nature's Swiftness\n/cast [@mouseover,help,nodead][] Healing Touch",
      note: 'Sort de forme, Nature’s Swiftness, Healing Touch sur la survolée ou ta cible.',
    },
    {
      titre: 'Rejuvenation ou Regrowth',
      code: '#showtooltip\n/cancelform\n/cast [mod:shift,@mouseover,help,nodead][mod:shift] Regrowth; [@mouseover,help,nodead][] Rejuvenation',
      note: 'Rejuvenation simple, Regrowth avec Maj, sur la survolée.',
    },
    {
      titre: 'Innervate sur focus',
      code: '#showtooltip Innervate\n/cancelform [noform:5]\n/cast [@focus,help,nodead][@mouseover,help,nodead][@player] Innervate',
      note: 'Adaptée de la macro timesaver.gg (survol puis toi) : ajoute le focus en premier. Mets ton soigneur en focus (/focus).',
    },
    {
      titre: 'Rebirth',
      code: '#showtooltip Rebirth\n/cancelform\n/cast [@mouseover,help,dead][] Rebirth',
      note: 'Rez en combat sur le mort survolé, sinon ta cible.',
    },
    {
      titre: 'Moonkin Form et Starfire',
      code: '#showtooltip Starfire\n/cast [noform:5] Moonkin Form; Starfire',
      note: 'Remplace Starfire par Wrath, Moonfire ou Insect Swarm au besoin.',
    },
    {
      titre: 'Entangling Roots sur focus',
      code: '#showtooltip Entangling Roots\n/cancelform [noform:5]\n/cast [@focus,harm,nodead] Entangling Roots; Entangling Roots',
      note: 'Racine ton focus, ou ta cible sans focus. Un Moonkin reste en forme.',
    },
    {
      titre: 'Bash sur focus',
      code: '#showtooltip Bash\n/cast [noform:1] Dire Bear Form; [@focus,harm,nodead] Bash; Bash',
      note: 'Hors ours, le 1er appui te transforme.',
    },
  ],

  addons: [
    {
      addon: 'Questie (+ QuestieDB)',
      pourquoi: 'Objectifs de quête sur la carte ; version Forever officielle.',
    },
    {
      addon: 'Deadly Boss Mods ou BigWigs',
      pourquoi:
        'Alertes de boss pour Barrow Deeps, Hyjal Summit et Onyxia ; versions Forever officielles.',
    },
    { addon: 'Details!', pourquoi: 'Compteur de dégâts et de soins ; version Forever officielle.' },
    {
      addon: 'Grid2',
      pourquoi:
        'Cadres de groupe et de raid pour suivre tes HoT en Restoration ; version Forever officielle.',
    },
    { addon: 'Clique', pourquoi: 'Soin au clic sur les cadres ; statut Forever à revérifier.' },
    {
      addon: 'ThreatClassic2',
      pourquoi: 'Menace pour le tank ours ou le Moonkin ; statut Forever à revérifier.',
    },
    {
      addon: 'ForeverAuras ou Musca Auras',
      pourquoi:
        'Suivi de Rake, Rip, Clearcasting et Eclipse ; WeakAuras n’a pas de version Forever officielle.',
    },
    {
      addon: 'Auctionator',
      pourquoi:
        'Prix de l’hôtel des ventes pour le cuir et les pièces BoE ; version Forever officielle.',
    },
  ],

  metiers:
    "Leatherworking est le meilleur choix pour toutes les spés : il fabrique 6 emplacements Feral, 6 Balance et 7 Restoration des listes pré-raid de timesaver.gg, dont les pièces Grovekeeper réservées au druide. Deux pièces sont liées quand ramassées : Skycaller's Leather Bracers (Balance) et Mender's Leather Gauntlets (Restoration), à fabriquer toi-même. En leveling : Skinning + Leatherworking (Camp Tent pour l'expérience reposée, Camp Chair pour la critique). Au 60 en raid : Leatherworking + Alchemy (flacons et élixirs). Herbalism pour l'or ou pour fournir ton Alchemy (Incense Candle : Intelligence au camp ; Mana Well en Alchemy). Engineering seulement pour le JcJ.",

  sources: [
    {
      nom: 'wowclassicforever.info — Druid Talent Calculator',
      url: 'https://wowclassicforever.info/talent/druid/',
    },
    {
      nom: 'wowclassicforever.info — WoW Forever Druid',
      url: 'https://wowclassicforever.info/classes/druid/',
    },
    {
      nom: 'wowclassicforever.info — WoW Forever Addons',
      url: 'https://wowclassicforever.info/addons/',
    },
    {
      nom: 'classicwowforever.com — Druid talents',
      url: 'https://classicwowforever.com/talents/druid/',
    },
    {
      nom: 'timesaver.gg — WoW Forever Druid Guide',
      url: 'https://timesaver.gg/guides/wow-forever/druid',
    },
    {
      nom: 'timesaver.gg — Druid leveling',
      url: 'https://timesaver.gg/guides/wow-forever/druid/leveling',
    },
    {
      nom: 'timesaver.gg — Feral Druid',
      url: 'https://timesaver.gg/guides/wow-forever/druid/feral',
    },
    {
      nom: 'timesaver.gg — Restoration Druid',
      url: 'https://timesaver.gg/guides/wow-forever/druid/restoration',
    },
    {
      nom: 'timesaver.gg — Balance Druid',
      url: 'https://timesaver.gg/guides/wow-forever/druid/balance',
    },
    {
      nom: 'timesaver.gg — Druid forms',
      url: 'https://timesaver.gg/guides/wow-forever/druid/forms',
    },
    {
      nom: 'timesaver.gg — Druid races',
      url: 'https://timesaver.gg/guides/wow-forever/druid/races',
    },
    {
      nom: 'timesaver.gg — Druid macros',
      url: 'https://timesaver.gg/guides/wow-forever/druid/macros',
    },
    {
      nom: 'timesaver.gg — Druid professions',
      url: 'https://timesaver.gg/guides/wow-forever/druid/professions',
    },
    {
      nom: 'timesaver.gg — Feral leveling gear',
      url: 'https://timesaver.gg/tools/wow-forever/leveling-gear/druid/feral',
    },
    {
      nom: 'timesaver.gg — Restoration leveling gear',
      url: 'https://timesaver.gg/tools/wow-forever/leveling-gear/druid/restoration',
    },
    {
      nom: 'timesaver.gg — Balance leveling gear',
      url: 'https://timesaver.gg/tools/wow-forever/leveling-gear/druid/balance',
    },
  ],
};
