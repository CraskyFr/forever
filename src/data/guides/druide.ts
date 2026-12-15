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
    "Monte en Farouche (7/34/10) : tu te soignes entre les combats, tu cours vite en Forme de félin et tu peux tanker en Forme d'ours. Au 60, respécialise-toi : Farouche 9/32/10 en raid (ou sa variante tank), Restauration 18/0/33 pour soigner, Équilibre 35/0/16 en Forme de sélénien.",
  maj: '11 décembre 2026',

  plan: [
    {
      niveaux: '1-9',
      spe: 'Pas de talents',
      objectif:
        'Joue lanceur de sorts : Colère, Eclat lunaire, Récupération entre deux combats. Sarments sur un monstre en trop.',
    },
    {
      niveaux: '10-19',
      spe: 'Farouche (Fureur, Feral Swiftness, Instinct farouche)',
      objectif:
        "Quête de Forme d'ours au 10, Forme aquatique au 16. Le passage lent : tiens bon jusqu’au félin.",
    },
    {
      niveaux: '20-40',
      spe: 'Farouche jusqu’à Shifting Power (31 points)',
      objectif:
        "Quête The Great Cat Spirit au 20, puis Forme de félin tout le temps. Forme de voyage au 30, Forme d'ours redoutable au 40.",
    },
    {
      niveaux: '40',
      spe: 'Double spé',
      objectif:
        'La double spé s’ouvre au 40 (50 po d’après Wowhead, relayé par wowclassicforever.info). Spé 2 Restauration pour les donjons : « quête en Farouche, soigne en Restauration ».',
    },
    {
      niveaux: '41-60',
      spe: 'Heart of the Wild, Naturaliste, Genèse',
      objectif:
        'Fin du build 7/34/10 hors Farouche : Heart of the Wild, Naturaliste, puis Genèse et Nature’s Majesty.',
    },
    {
      niveaux: '60',
      spe: 'Respé selon le rôle',
      objectif:
        'Farouche 9/32/10 (DPS ou variante tank), Restauration 18/0/33 ou Équilibre 35/0/16 pour les raids du 9 décembre.',
    },
  ],

  conseilsRace:
    "Côté Alliance, deux races : Night Elf et High Order Skyborne. Night Elf est le choix de timesaver.gg pour toutes les spés : Elune's Light donne +10 % de critique aux sorts et attaques pendant 15 s, le meilleur racial pour un Farouche. Camouflage dans l'ombre te sort du combat et Quickness ajoute 1 % d'esquive et 2 % de vitesse. High Order Skyborne est juste derrière pour les lanceurs : Wind Blessed donne 2 % de hâte en permanence et Read Leyline +50 % de régénération de vie et de mana pendant 15 s (doublé près d'une ligne tellurique). L'écart reste faible face aux talents et au stuff. Tes formes Bear, Cat et Moonkin changent d'apparence selon la race : choisis celle qui te plaît.",

  arbres: [
    {
      id: 'equilibre',
      name: 'Équilibre',
      tiers: [
        [
          t('Genèse', 5, 'spell_arcane_arcane03'),
          t('Starlight Wrath', 5, 'spell_nature_abolishmagic'),
        ],
        [
          t('Allonge de la Nature', 2, 'spell_nature_naturetouchgrow'),
          t('Lueur de la lune', 3, 'spell_nature_sentinal'),
          t("Nature's Majesty", 2, 'inv_staff_01'),
          t('Moon and Stars', 2, 'spell_nature_starfall'),
        ],
        [
          t('Sarments améliorés', 3, 'spell_nature_stranglevines'),
          t('Splendeur de la nature', 1, 'spell_nature_natureresistancetotem'),
        ],
        [
          t("Essaim d'insectes", 1, 'spell_nature_insectswarm'),
          t('Vengeance', 5, 'spell_nature_purge'),
          t('Feu stellaire amélioré', 2, 'spell_arcane_starfire'),
        ],
        [
          t('Surcroissance', 2, 'inv_misc_herb_15'),
          t('Grâce de la nature', 1, 'spell_nature_naturesblessing'),
          t('Éclipse', 3, 'ability_druid_eclipse'),
        ],
        [t('État de rêve', 5, 'ability_druid_dreamstate')],
        [t('Forme de sélénien', 1, 'spell_nature_forceofnature')],
      ],
    },
    {
      id: 'farouche',
      name: 'Combat farouche',
      tiers: [
        [
          t('Férocité', 5, 'ability_hunter_pet_hyena'),
          t('Fureur', 5, 'spell_holy_blessingofstamina'),
        ],
        [
          t('Feral Swiftness', 2, 'spell_nature_spiritwolf'),
          t('Instinct farouche', 3, 'ability_ambush'),
          t('Impact brutal', 2, 'ability_druid_bash'),
          t('Peau épaisse', 3, 'inv_misc_pelt_bear_03'),
        ],
        [
          t('Charge farouche', 1, 'ability_hunter_pet_bear'),
          t('Shredding Attacks', 3, 'spell_shadow_vampiricaura'),
          t('Furie sauvage', 2, 'ability_druid_ravage'),
          t('Griffes aiguisées', 2, 'inv_misc_monsterclaw_04'),
        ],
        [
          t('Frappes de prédateur', 3, 'ability_hunter_pet_cat'),
          t('Lacérer', 1, 'ability_druid_lacerate'),
          t('Predatory Discipline', 1, 'spell_druid_savagery'),
          t('Frénésie sanglante', 2, 'ability_ghoulfrenzy'),
        ],
        [
          t('Chef de la meute', 1, 'spell_nature_unyeildingstamina'),
          t('Natural Instinct', 2, 'ability_druid_predatoryinstincts'),
        ],
        [
          t('Rend and Tear', 5, 'ability_druid_primalagression'),
          t('Réaction naturelle', 5, 'ability_bullrush'),
        ],
        [
          t('Primal Bite', 1, 'ability_racial_cannibalize'),
          t('Shifting Power', 1, 'spell_druid_displacement'),
        ],
      ],
    },
    {
      id: 'restauration',
      name: 'Restauration',
      tiers: [
        [
          t('Focalisation de la nature', 5, 'spell_nature_healingwavegreater'),
          t('Cœur de fauve', 5, 'spell_holy_blessingofagility'),
        ],
        [
          t('Naturaliste', 5, 'spell_nature_healingtouch'),
          t('Renvoi', 3, 'spell_frost_windwalkon'),
          t('Changeforme naturel', 3, 'spell_nature_wispsplode'),
        ],
        [
          t('Discrétion', 3, 'ability_eyeoftheowl'),
          t('Don de la Nature', 5, 'spell_nature_protectionformnature'),
          t('Floraison', 1, 'inv_misc_herb_felblossom'),
        ],
        [
          t("Tranquillité de l'esprit", 5, 'spell_holy_elunesgrace'),
          t('Récupération améliorée', 3, 'spell_nature_rejuvenation'),
          t('Prompte guérison', 1, 'inv_relics_idolofrejuvenation'),
        ],
        [
          t('Rapidité de la nature', 1, 'spell_nature_ravenform'),
          t('Living Spirit', 3, 'spell_nature_giftofthewaterspirit'),
          t('Tranquillité améliorée', 2, 'spell_nature_tranquility'),
        ],
        [t('Rétablissement amélioré', 5, 'spell_nature_resistnature')],
        [t('Croissance sauvage', 1, 'ability_druid_flourish')],
      ],
    },
  ],

  builds: [
    {
      titre: 'Niveaux 10-60 : Farouche leveling (7/34/10)',
      intro:
        "Le build de leveling de timesaver.gg : Fureur et Feral Swiftness d'abord, puis tout le Farouche jusqu'à Shifting Power au 40, enfin Heart of the Wild, Naturaliste, Genèse et Nature's Majesty hors Farouche.",
      source: {
        nom: 'timesaver.gg — Druid leveling',
        url: 'https://timesaver.gg/guides/wow-forever/druid/leveling',
      },
      etapes: [
        {
          levels: '10-14',
          picks: [{ talent: 'Fureur', points: 5 }],
          note: 'Rage en entrant en ours, Énergie gardée en félin',
        },
        {
          levels: '15-16',
          picks: [{ talent: 'Feral Swiftness', points: 2 }],
          note: 'Forme de félin 30 % plus rapide',
        },
        { levels: '17-19', picks: [{ talent: 'Instinct farouche', points: 3 }] },
        { levels: '20', picks: [{ talent: 'Charge farouche', points: 1 }] },
        { levels: '21-22', picks: [{ talent: 'Griffes aiguisées', points: 2 }] },
        { levels: '23-24', picks: [{ talent: 'Shredding Attacks', points: 2 }] },
        { levels: '25', picks: [{ talent: 'Predatory Discipline', points: 1 }] },
        { levels: '26-28', picks: [{ talent: 'Frappes de prédateur', points: 3 }] },
        { levels: '29', picks: [{ talent: 'Frénésie sanglante', points: 1 }] },
        { levels: '30', picks: [{ talent: 'Chef de la meute', points: 1 }] },
        { levels: '31-32', picks: [{ talent: 'Natural Instinct', points: 2 }] },
        { levels: '33', picks: [{ talent: 'Frénésie sanglante', points: 1 }] },
        { levels: '34', picks: [{ talent: 'Shredding Attacks', points: 1 }] },
        { levels: '35-39', picks: [{ talent: 'Rend and Tear', points: 5 }] },
        {
          levels: '40',
          picks: [{ talent: 'Shifting Power', points: 1 }],
          note: '40 Énergie d’un coup',
        },
        { levels: '41-45', picks: [{ talent: 'Cœur de fauve', points: 5 }] },
        { levels: '46-50', picks: [{ talent: 'Naturaliste', points: 5 }] },
        { levels: '51-55', picks: [{ talent: 'Genèse', points: 5 }] },
        { levels: '56-57', picks: [{ talent: "Nature's Majesty", points: 2 }] },
        { levels: '58-59', picks: [{ talent: 'Furie sauvage', points: 2 }] },
        { levels: '60', picks: [{ talent: 'Férocité', points: 1 }] },
      ],
    },
    {
      titre: 'Niveau 60 : Feral DPS raid et donjons (9/32/10)',
      intro:
        "Respé au 60 : Férocité passe à 5/5 et Allonge de la Nature à 2/2, payés par Instinct farouche, 2 points de Fureur et 1 de Rend and Tear. Compte le toucher sur le stuff tant que l'effet de Allonge de la Nature sur les attaques félines n'est pas confirmé.",
      source: {
        nom: 'timesaver.gg — Farouche Druid',
        url: 'https://timesaver.gg/guides/wow-forever/druid/feral',
      },
      etapes: [
        {
          levels: '60',
          note: 'respé complète, rangée par rangée',
          picks: [
            { talent: 'Férocité', points: 5 },
            { talent: 'Fureur', points: 3 },
            { talent: 'Feral Swiftness', points: 2 },
            { talent: 'Shredding Attacks', points: 3 },
            { talent: 'Furie sauvage', points: 2 },
            { talent: 'Charge farouche', points: 1 },
            { talent: 'Griffes aiguisées', points: 2 },
            { talent: 'Frappes de prédateur', points: 3 },
            { talent: 'Predatory Discipline', points: 1 },
            { talent: 'Frénésie sanglante', points: 2 },
            { talent: 'Chef de la meute', points: 1 },
            { talent: 'Natural Instinct', points: 2 },
            { talent: 'Rend and Tear', points: 4 },
            { talent: 'Shifting Power', points: 1 },
            { talent: 'Genèse', points: 5 },
            { talent: "Nature's Majesty", points: 2 },
            { talent: 'Allonge de la Nature', points: 2 },
            { talent: 'Cœur de fauve', points: 5 },
            { talent: 'Naturaliste', points: 5 },
          ],
        },
      ],
    },
    {
      titre: 'Niveau 60 : Farouche tank, variante hybride (9/32/10)',
      intro:
        "La variante tank du build raid : Fureur, Shredding Attacks et Frénésie sanglante laissent la place à Peau épaisse, Instinct farouche, Lacérer et Primal Bite. Quand tu tankes, l'Endurance passe en premier.",
      source: {
        nom: 'timesaver.gg — Farouche Druid (calculateur, variante tank)',
        url: 'https://timesaver.gg/tools/wow-forever/talent-calculator/druid?b=050022-50230302123110124011-055',
      },
      etapes: [
        {
          levels: '60',
          note: 'respé complète, rangée par rangée',
          picks: [
            { talent: 'Férocité', points: 5 },
            { talent: 'Feral Swiftness', points: 2 },
            { talent: 'Instinct farouche', points: 3 },
            { talent: 'Peau épaisse', points: 3 },
            { talent: 'Furie sauvage', points: 2 },
            { talent: 'Charge farouche', points: 1 },
            { talent: 'Griffes aiguisées', points: 2 },
            { talent: 'Frappes de prédateur', points: 3 },
            { talent: 'Lacérer', points: 1 },
            { talent: 'Predatory Discipline', points: 1 },
            { talent: 'Chef de la meute', points: 1 },
            { talent: 'Natural Instinct', points: 2 },
            { talent: 'Rend and Tear', points: 4 },
            { talent: 'Primal Bite', points: 1 },
            { talent: 'Shifting Power', points: 1 },
            { talent: 'Genèse', points: 5 },
            { talent: "Nature's Majesty", points: 2 },
            { talent: 'Allonge de la Nature', points: 2 },
            { talent: 'Cœur de fauve', points: 5 },
            { talent: 'Naturaliste', points: 5 },
          ],
        },
      ],
    },
    {
      titre: 'Niveau 60 : Restauration raid et donjons (18/0/33)',
      intro:
        "Le build de soin de timesaver.gg au 60 : tout Restauration jusqu'à Croissance sauvage, plus Starlight Wrath, Allonge de la Nature et Essaim d'insectes, payés par Tranquillité de l'esprit, Tranquillité améliorée et 1 point de Lueur de la lune.",
      source: {
        nom: 'timesaver.gg — Restauration Druid',
        url: 'https://timesaver.gg/guides/wow-forever/druid/restoration',
      },
      etapes: [
        {
          levels: '60',
          note: 'respé de la spé 2, rangée par rangée',
          picks: [
            { talent: 'Starlight Wrath', points: 5 },
            { talent: 'Genèse', points: 5 },
            { talent: 'Lueur de la lune', points: 2 },
            { talent: "Nature's Majesty", points: 2 },
            { talent: 'Allonge de la Nature', points: 2 },
            { talent: 'Splendeur de la nature', points: 1 },
            { talent: "Essaim d'insectes", points: 1 },
            { talent: 'Cœur de fauve', points: 5 },
            { talent: 'Naturaliste', points: 5 },
            { talent: 'Renvoi', points: 3 },
            { talent: 'Don de la Nature', points: 5 },
            { talent: 'Floraison', points: 1 },
            { talent: 'Récupération améliorée', points: 3 },
            { talent: 'Prompte guérison', points: 1 },
            { talent: 'Rapidité de la nature', points: 1 },
            { talent: 'Living Spirit', points: 3 },
            { talent: 'Rétablissement amélioré', points: 5 },
            { talent: 'Croissance sauvage', points: 1 },
          ],
        },
      ],
    },
    {
      titre: 'Niveau 60 : Équilibre raid (35/0/16)',
      intro:
        "Le cœur Équilibre de 44 points (31/0/13) plus les 7 derniers points : État de rêve 4/5 (un Innervation sur un soigneur te rend 80 % de l'effet) et Discrétion 3/3 (30 % de menace en moins sur tes sorts).",
      source: {
        nom: 'timesaver.gg — Équilibre Druid',
        url: 'https://timesaver.gg/guides/wow-forever/druid/balance',
      },
      etapes: [
        {
          levels: '60',
          note: 'respé complète, rangée par rangée',
          picks: [
            { talent: 'Starlight Wrath', points: 5 },
            { talent: 'Genèse', points: 5 },
            { talent: 'Lueur de la lune', points: 3 },
            { talent: 'Moon and Stars', points: 2 },
            { talent: "Nature's Majesty", points: 2 },
            { talent: 'Allonge de la Nature', points: 2 },
            { talent: 'Splendeur de la nature', points: 1 },
            { talent: "Essaim d'insectes", points: 1 },
            { talent: 'Vengeance', points: 5 },
            { talent: 'Grâce de la nature', points: 1 },
            { talent: 'Éclipse', points: 3 },
            { talent: 'État de rêve', points: 4 },
            { talent: 'Forme de sélénien', points: 1 },
            { talent: 'Focalisation de la nature', points: 5 },
            { talent: 'Naturaliste', points: 5 },
            { talent: 'Renvoi', points: 3 },
            { talent: 'Discrétion', points: 3 },
          ],
        },
      ],
    },
  ],

  paliers: [
    {
      niveaux: '1-9',
      sorts:
        'Colère, Toucher guérisseur, Mark of the Wild (1) ; Eclat lunaire, Récupération (4) ; Epines (6) ; Sarments (8)',
      utiliser:
        'Colère pour ouvrir, Eclat lunaire, finis au corps à corps avec Epines pour garder ton mana. Récupération entre deux combats.',
      achats:
        'Prends tous les nouveaux rangs au maître. Du stuff « puissance des sorts » avant le 20 : il monte tes sorts et Epines.',
    },
    {
      niveaux: '10-19',
      sorts:
        "Forme d'ours (quête), Grondement, Mutiler, Rugissement démoralisant, Emprise de la nature, Téléportation : Reflet-de-Lune (10) ; Rétablissement, Enrager, Revive (12) ; Sonner (14) ; Balayage, Forme aquatique (16) ; Lucioles, Hibernation, Mutiler rang 2 (18)",
      utiliser:
        "Forme d'ours dès qu'un combat tourne mal. Emprise de la nature ou Sarments sur un monstre en trop. Revive : rez hors combat.",
      achats:
        'Guérison du poison vient d’une quête au 14 (Dendrite Starblaze, Reflet-de-Lune). Coût des rangs : repère Classic, à confirmer.',
    },
    {
      niveaux: '20-29',
      sorts:
        'Forme de félin (quête), Griffe, Rôder, Rip, Lambeau, Feu stellaire, Augure de clarté, Renaissance (20) ; Griffure, Morsure féroce, Délivrance de la malédiction (24) ; Célérité, Abolir le poison (26) ; Rip et Griffe rang 2, Rugissement provocateur, Dérobade (28)',
      utiliser:
        'Forme de félin tout le temps : Griffure, Griffe, Rip, Morsure féroce. Augure de clarté est désormais un sort du maître. Renaissance : rez en combat.',
      achats:
        'Gros palier au 20 et au 24 : passe au maître. Une arme à meilleur DPS compte vraiment en Forme de félin.',
    },
    {
      niveaux: '30-39',
      sorts:
        "Forme de voyage, Tranquillité, Essaim d'insectes rang 2 (30) ; Ravage, Poised, Pistage des humanoïdes (32) ; Traquenard, Régénération frénétique (36)",
      utiliser:
        'Forme de voyage (instantanée, utilisable en combat) pour voyager. Ouvre de Rôder avec Ravage (de dos) ou Traquenard (étourdissement).',
      achats: 'Forme de voyage s’apprend au maître, sans quête.',
    },
    {
      niveaux: '40-49',
      sorts:
        "Forme d'ours redoutable, Ouragan, Innervation, Grâce féline, Rôder rang 2 (40) ; Ecorce (44)",
      utiliser:
        "Forme d'ours redoutable pour tanker. Innervation sur toi ou sur le soigneur. Ouragan (sans temps de recharge dans Forever) en Équilibre.",
      achats:
        'Double spé au 40 : 50 po d’après Wowhead (relayé par wowclassicforever.info), chez un maître de classe en capitale.',
    },
    {
      niveaux: '50-60',
      sorts:
        'Gift of the Wild ; nouveaux rangs de Croissance sauvage et Primal Bite au 50 si tu as les talents ; derniers rangs jusqu’au 60',
      utiliser: 'Même rotation, rangs plus forts. Au 60, respé selon ton rôle de raid.',
      achats: 'Croissance sauvage a de nouveaux rangs au maître au 50 et au 60.',
    },
  ],

  quetes: [
    {
      niveau: '10',
      quete: "Heeding the Call → Great Bear Spirit → Body and Heart (Forme d'ours)",
      detail:
        "Chez ton maître (Night Elf : Darnassus), puis Téléportation : Reflet-de-Lune et le Great Bear Spirit au nord-est. Night Elf : tue l'esprit dans une grotte à l'est d'Auberdine (vers 42, 45). Skyborne : Strength and Mercy chez Urs'endris (Zephras Isle), une seule victime dans une grotte voisine, sans passer par Reflet-de-Lune.",
    },
    {
      niveau: '14',
      quete: 'Guérison du poison',
      detail: 'Chez Dendrite Starblaze, à Reflet-de-Lune.',
    },
    {
      niveau: '16',
      quete: 'A Lesson to Learn → Trial of the Sea Lion (Forme aquatique)',
      detail:
        "Départ chez ton maître à Darnassus. Bauble au fond du lac de Reflet-de-Lune, à rapporter au Sanctuaire de Remulos. Moitiés de pendentif (Alliance) : nord de Sombrivage (49, 11) et au large de la côte ouest de Marche de l'Ouest (18, 33).",
    },
    {
      niveau: '20',
      quete: 'The Great Cat Spirit (Forme de félin)',
      detail:
        "Téléportation : Reflet-de-Lune, quête au sud de la zone (44, 73). Trois reliques dans le Stormrage Barrow Den, à l'est. Les monstres ont bien plus de vie que la normale : prends le buff de camouflage à l'entrée et évite les combats.",
    },
    { niveau: '30', quete: 'Forme de voyage', detail: 'Au maître, sans quête.' },
    { niveau: '40', quete: "Forme d'ours redoutable", detail: 'Au maître, sans quête.' },
  ],

  rotations: [
    {
      titre: 'Solo 1-19 : lanceur de sorts puis ours',
      etapes: [
        'Ouvre avec Colère, puis Eclat lunaire.',
        'Finis les monstres bas en vie au corps à corps et avec Epines pour garder ton mana.',
        'Un monstre en trop : Sarments ou Emprise de la nature, finis le premier.',
        "Dès le 10, Forme d'ours si le combat tourne mal.",
        'Récupération et Rétablissement entre deux combats, pas de pause pour manger.',
      ],
      note: 'Les niveaux 10 à 19 sont lents : tout change au 20 avec Forme de félin.',
    },
    {
      titre: 'Forme de félin, cible unique (leveling et 60)',
      etapes: [
        'Ouvre de Rôder : Ravage dès le 32, ou Traquenard s’il te faut l’étourdissement.',
        'Griffure si la cible vit encore 6 s ou plus.',
        'Rip à 5 points de combo si la cible vit encore 6 s ou plus.',
        'Lambeau de dos (surtout avec Idées claires), Griffe de face (le plus souvent en leveling).',
        'Morsure féroce à 3 points de combo ou plus quand la cible va mourir.',
        'Shifting Power dès qu’il ne gâche pas d’Énergie.',
      ],
      note: 'Rend and Tear augmente tes dégâts sur une cible qui saigne : les saignements d’abord.',
    },
    {
      titre: 'Forme de félin, plusieurs cibles',
      etapes: [
        'Shifting Power si tu es sous 50 Énergie.',
        'Griffure sur un maximum de cibles, sans le relancer avant qu’il tombe.',
        'Rip à 5 points de combo sur la cible qui vivra le plus longtemps.',
        'Lambeau ou Griffe quand toutes les cibles ont Griffure.',
        "Gros pack : passe en Forme d'ours et Balayage.",
      ],
    },
    {
      titre: "Groupe : tank en Forme d'ours",
      etapes: [
        'Attire avec Lucioles.',
        'Cible unique (build leveling ou raid) : Mutiler est ton bouton de menace.',
        'Variante tank au 60 : garde Lacérer à 5 charges, Primal Bite en plus de Mutiler.',
        'Balayage sur les packs (Instinct farouche +30 %).',
      ],
      note: 'Multiplicateurs de menace en direct (timesaver.gg) : Lacérer (saignement) 2,3, Primal Bite 2,1, Mutiler 1,2. En groupe, passe en ours à tout moment si le tank meurt.',
    },
    {
      titre: 'Groupe : soin du tank (Restauration)',
      etapes: [
        'Epines et Récupération sur le tank avant l’attaque, Récupération en permanence.',
        'Rétablissement pour les pics que Récupération ne suit pas.',
        'Prompte guérison quand les dégâts deviennent mortels.',
        'Rapidité de la nature et Toucher guérisseur rang max si Prompte guérison est indisponible.',
        'Toucher guérisseur de bas rang pour économiser le mana.',
      ],
    },
    {
      titre: 'Groupe : soin de groupe (Restauration)',
      etapes: [
        'Récupération sur le groupe avant les dégâts.',
        'Croissance sauvage dès que trois membres du groupe ou plus sont touchés.',
        'Rétablissement et Prompte guérison sur les plus gros pics.',
        'Dégâts mortels : Rapidité de la nature et Toucher guérisseur sur le plus bas.',
      ],
      note: 'Tranquillité est faible et peu pratique dans Forever : dernier recours seulement.',
    },
    {
      titre: 'Groupe : DPS Balance (Forme de sélénien)',
      etapes: [
        'Forme de sélénien avant l’attaque.',
        "Essaim d'insectes puis Eclat lunaire, à relancer quand ils tombent.",
        'Un Colère puis deux Feu stellaire : Colère charge Éclipse, les deux Feu stellaire le dépensent.',
        'À court de mana : enchaîne Colère (50 % moins cher avec Starlight Wrath), laisse tomber Eclat lunaire.',
        "Jusqu’à 4 ennemis : Essaim d'insectes et Eclat lunaire sur chacun ; 5 ou plus : Ouragan (dès le 40).",
      ],
      note: 'Forme de sélénien bloque les sorts de soin : sors-en pour soigner.',
    },
  ],

  stats: [
    {
      contexte: 'Feral DPS au 60',
      ordre:
        'Critique > Toucher jusqu’à 8 % > Réduction d’esquive et de parade jusqu’à 6,5 % > Hâte > DPS de l’arme > Agilité et Force > Puissance d’attaque > Intelligence > Endurance',
    },
    {
      contexte: 'Farouche en leveling',
      ordre:
        'DPS de l’arme > Agilité > Force > Puissance d’attaque (en Forme de félin, les dégâts suivent ton arme)',
    },
    {
      contexte: "Tank Forme d'ours",
      ordre:
        'Endurance en premier quand tu tankes (timesaver.gg) ; le reste : repère Classic, à confirmer',
    },
    {
      contexte: 'Restauration au 60',
      ordre:
        'Puissance des soins > Critique (les HoT peuvent critiquer) > Hâte des sorts > Esprit > Intelligence > Mp5 > Endurance',
    },
    { contexte: 'Restauration en leveling', ordre: 'Esprit et puissance des soins d’abord' },
    {
      contexte: 'Équilibre au 60 (provisoire)',
      ordre:
        'Toucher jusqu’à 17 % (dont 4 % par Allonge de la Nature) > Puissance des sorts > Pénétration des sorts > Critique > Hâte > Intelligence > Esprit > Endurance',
    },
    {
      contexte: 'Équilibre en leveling',
      ordre: 'Esprit et puissance des sorts d’abord : le mana limite tes dégâts',
    },
  ],

  stuff: [
    {
      tranche: 'Farouche 10-14',
      pieces: [
        { emplacement: 'Dos', objet: "Forest Oracle's Cloak (quête : Teldrassil (Teldrassil))" },
        { emplacement: 'Torse', objet: "Martyr's Armor (quête : Avenged Tenfold (Zephras Isle))" },
        {
          emplacement: 'Poignets',
          objet: "Defender's Bracers (quête : Tower Defense (Zephras Isle))",
        },
        {
          emplacement: 'Mains',
          objet: 'Gants de pilotage (quête : Operation Recombobulation (Dun Morogh))',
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
      tranche: 'Farouche 15-19',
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
          objet: "Culotte des frontaliers (quête : In Defense of the King's Lands (Loch Modan))",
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
      tranche: 'Farouche 20-24',
      pieces: [
        { emplacement: 'Tête', objet: "Brawler's Leather Hood (artisanat : Travail du cuir)" },
        { emplacement: 'Cou', objet: "Erudite's Amulet (quête : Friend of the Library)" },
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
          objet:
            "Tunique de la marche de l'Ouest (quête : The Defias Brotherhood (Les Mortemines))",
        },
        {
          emplacement: 'Poignets',
          objet: "Bravo's Armbands (quête : Underground Assault (Les Mortemines))",
        },
        {
          emplacement: 'Mains',
          objet: 'Gloves of the Fang (Cavernes des Lamentations, Druid of the Fang)',
        },
        {
          emplacement: 'Taille',
          objet: 'Ceinture défias noircie (Les Mortemines, Captain Greenskin)',
        },
        {
          emplacement: 'Jambes',
          objet: 'Leggings of the Fang (Cavernes des Lamentations, Lord Cobrahn)',
        },
        {
          emplacement: 'Pieds',
          objet: 'Footpads of the Fang (Cavernes des Lamentations, Lord Serpentis)',
        },
        { emplacement: 'Doigt', objet: 'First Mate Band (Les Mortemines, Mr. Châtiment)' },
        { emplacement: 'Doigt', objet: 'Anneau somptueux (Les Mortemines, Gilnid)' },
        {
          emplacement: 'Main droite',
          objet: 'Puissant marteau de Smite (Les Mortemines, Mr. Châtiment)',
        },
      ],
    },
    {
      tranche: 'Farouche 25-29',
      pieces: [
        { emplacement: 'Tête', objet: 'Geomancer Headdress (Kraal de Tranchebauge, Roogug)' },
        {
          emplacement: 'Cou',
          objet: 'Replica Crescent Necklace (quête : Gleaming Crescent Necklace (Ashenvale))',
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
          objet:
            "Tunique de la marche de l'Ouest (quête : The Defias Brotherhood (Les Mortemines))",
        },
        {
          emplacement: 'Poignets',
          objet: 'Demonhide Bracers (quête : Morganth (Les Carmines))',
        },
        {
          emplacement: 'Mains',
          objet: 'Gloves of the Fang (Cavernes des Lamentations, Druid of the Fang)',
        },
        {
          emplacement: 'Taille',
          objet: 'Ceinture défias noircie (Les Mortemines, Captain Greenskin)',
        },
        {
          emplacement: 'Jambes',
          objet: "Worgpelt Leggings (Donjon d'Ombrecroc, Wolf Master Nandos)",
        },
        {
          emplacement: 'Pieds',
          objet: 'Footpads of the Fang (Cavernes des Lamentations, Lord Serpentis)',
        },
        {
          emplacement: 'Doigt',
          objet: "Sceau de la famille d'Argelaine (Donjon d'Ombrecroc, Baron Silverlaine)",
        },
        { emplacement: 'Doigt', objet: 'First Mate Band (Les Mortemines, Mr. Châtiment)' },
        {
          emplacement: 'Main droite',
          objet: 'Brise-crâne (quête : The Fury Runs Deep (La Prison))',
        },
      ],
    },
    {
      tranche: 'Farouche 30-34',
      pieces: [
        {
          emplacement: 'Tête',
          objet: "Casque d'Humbert (butin : Dun Garok Rifleman (Contreforts d'Hillsbrad))",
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
          objet: 'Cape en écailles de lézard luminescentes (Cavernes des Lamentations, Skum)',
        },
        {
          emplacement: 'Torse',
          objet:
            "Tunique de la marche de l'Ouest (quête : The Defias Brotherhood (Les Mortemines))",
        },
        {
          emplacement: 'Poignets',
          objet: 'Demonhide Bracers (quête : Morganth (Les Carmines))',
        },
        {
          emplacement: 'Mains',
          objet: 'Gloves of the Fang (Cavernes des Lamentations, Druid of the Fang)',
        },
        { emplacement: 'Taille', objet: 'Slitherwrap Girdle (City of Dalaran, Mana Devourer)' },
        {
          emplacement: 'Jambes',
          objet: "Worgpelt Leggings (Donjon d'Ombrecroc, Wolf Master Nandos)",
        },
        {
          emplacement: 'Pieds',
          objet: 'Footpads of the Fang (Cavernes des Lamentations, Lord Serpentis)',
        },
        {
          emplacement: 'Doigt',
          objet: 'Sceau de Wrynn (quête : An Audience with the King (Cité de Stormwind))',
        },
        {
          emplacement: 'Doigt',
          objet: 'Anneau du singe (quête : Willix the Importer (Kraal de Tranchebauge))',
        },
        {
          emplacement: 'Main droite',
          objet: 'Roueur manuel (Gnomeregan, Crowd Pummeler 9-60)',
        },
      ],
    },
    {
      tranche: 'Farouche 35-39',
      pieces: [
        {
          emplacement: 'Tête',
          objet: "Casque d'Humbert (butin : Dun Garok Rifleman (Contreforts d'Hillsbrad))",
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
          objet:
            "Tunique de la marche de l'Ouest (quête : The Defias Brotherhood (Les Mortemines))",
        },
        { emplacement: 'Poignets', objet: "Oathbound Bracers (The Drowned City, Zul'Alai)" },
        {
          emplacement: 'Mains',
          objet: 'Gants de chasseur de tigres (quête : Tiger Mastery (Vallée de Strangleronce))',
        },
        { emplacement: 'Taille', objet: 'Slitherwrap Girdle (City of Dalaran, Mana Devourer)' },
        {
          emplacement: 'Jambes',
          objet: 'Chausses du coureur (quête : The Grand Betrayal (Gnomeregan))',
        },
        {
          emplacement: 'Pieds',
          objet: 'Footpads of the Fang (Cavernes des Lamentations, Lord Serpentis)',
        },
        {
          emplacement: 'Doigt',
          objet: 'Ring of Ruin (quête : The Legend of Stalvan (Bois de la Pénombre))',
        },
        {
          emplacement: 'Doigt',
          objet: "Anneau lacustre (quête : Jarl Needs a Blade (Marécage d'Âprefange))",
        },
        { emplacement: 'Main droite', objet: "Harpoon of Command (The Drowned City, Var'Taka)" },
      ],
    },
    {
      tranche: 'Farouche 40-44',
      pieces: [
        {
          emplacement: 'Tête',
          objet: "War Handler's Gaze (Krol'dok Stronghold, War Handler Ashka)",
        },
        {
          emplacement: 'Cou',
          objet: 'Pendentif Ombréclat zélé (quête : Shadowshard Fragments (Maraudon))',
        },
        {
          emplacement: 'Épaules',
          objet: "Rune-Etched Epaulets (quête : The Web of Magic (Montagnes d'Alterac))",
        },
        {
          emplacement: 'Dos',
          objet: 'Waterlogged Burial Shroud (The Drowned City, Primeval Elemental)',
        },
        {
          emplacement: 'Torse',
          objet: "Old Leather Jacket (quête : Ground to Keep (Hautes-terres d'Arathi))",
        },
        { emplacement: 'Poignets', objet: "Oathbound Bracers (The Drowned City, Zul'Alai)" },
        {
          emplacement: 'Mains',
          objet: "Outrider's Gloves (Krol'dok Stronghold, Twilight Outrider)",
        },
        { emplacement: 'Taille', objet: 'Slitherwrap Girdle (City of Dalaran, Mana Devourer)' },
        {
          emplacement: 'Jambes',
          objet: 'Chausses du coureur (quête : The Grand Betrayal (Gnomeregan))',
        },
        {
          emplacement: 'Pieds',
          objet: "Bottes d'Excelsior (quête : Excelsior (Vallée de Strangleronce))",
        },
        {
          emplacement: 'Doigt',
          objet: 'Ring of Ruin (quête : The Legend of Stalvan (Bois de la Pénombre))',
        },
        {
          emplacement: 'Doigt',
          objet: "Anneau lacustre (quête : Jarl Needs a Blade (Marécage d'Âprefange))",
        },
        {
          emplacement: 'Main droite',
          objet: 'Puissance de Mograine (Monastère écarlate, Scarlet Commander Mograine)',
        },
      ],
    },
    {
      tranche: 'Farouche 45-49',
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
          objet: 'Expérience de vol ratée (quête : Rescue OOX-22/FE! (Feralas))',
        },
        {
          emplacement: 'Dos',
          objet: 'Waterlogged Burial Shroud (The Drowned City, Primeval Elemental)',
        },
        {
          emplacement: 'Torse',
          objet: "Old Leather Jacket (quête : Ground to Keep (Hautes-terres d'Arathi))",
        },
        { emplacement: 'Poignets', objet: "Oathbound Bracers (The Drowned City, Zul'Alai)" },
        {
          emplacement: 'Mains',
          objet: "Outrider's Gloves (Krol'dok Stronghold, Twilight Outrider)",
        },
        {
          emplacement: 'Taille',
          objet: "Ceinturon d'armoise (quête : Vyletongue Corruption (Maraudon))",
        },
        {
          emplacement: 'Jambes',
          objet: 'Chausses du coureur (quête : The Grand Betrayal (Gnomeregan))',
        },
        {
          emplacement: 'Pieds',
          objet: "Bottes d'Excelsior (quête : Excelsior (Vallée de Strangleronce))",
        },
        {
          emplacement: 'Doigt',
          objet: "Anneau de la fraternité des maçons (quête : Bâtonnet divino-matic (Zul'Farrak))",
        },
        {
          emplacement: 'Doigt',
          objet: 'Ring of Ruin (quête : The Legend of Stalvan (Bois de la Pénombre))',
        },
        { emplacement: 'Bijou', objet: "Emblem of Slamming (Krol'dok Stronghold, Overlord Mugg)" },
        { emplacement: 'Main droite', objet: "Arrache-yeux (Zul'Farrak, Sergeant Bly)" },
      ],
    },
    {
      tranche: 'Farouche 50-54',
      pieces: [
        {
          emplacement: 'Tête',
          objet: 'Casque de Lordrec (quête : Rise, Obsidion! (Gorge des Vents brûlants))',
        },
        { emplacement: 'Cou', objet: 'Sentimental Locket (Alcaz Prison, Katerina the Cleaner)' },
        {
          emplacement: 'Épaules',
          objet: "Defias Enforcer's Shoulderpads (Alcaz Prison, The Questioner)",
        },
        {
          emplacement: 'Dos',
          objet: 'Cape du voile noir (Profondeurs de Blackrock, High Interrogator Gerstahn)',
        },
        { emplacement: 'Torse', objet: 'Fourrure grisonnante (quête : A Better Ingredient)' },
        { emplacement: 'Poignets', objet: "Oathbound Bracers (The Drowned City, Zul'Alai)" },
        {
          emplacement: 'Mains',
          objet: "Outrider's Gloves (Krol'dok Stronghold, Twilight Outrider)",
        },
        {
          emplacement: 'Taille',
          objet: 'Cordelière de la charmille (quête : Wandering Shay (Feralas))',
        },
        { emplacement: 'Jambes', objet: "Defias Enforcer's Legguards (Alcaz Prison, Blazeroar)" },
        {
          emplacement: 'Pieds',
          objet: 'Bottes en écailles de crocilisque albinos (Maraudon, Rotgrip)',
        },
        { emplacement: 'Doigt', objet: 'Anneau de noirepierre (Maraudon, Princess Theradras)' },
        {
          emplacement: 'Doigt',
          objet: "Anneau de la fraternité des maçons (quête : Bâtonnet divino-matic (Zul'Farrak))",
        },
        {
          emplacement: 'Bijou',
          objet: 'Cleansed Vilebranch Medallion (quête : Saving Sharpbeak (Les Hinterlands))',
        },
        { emplacement: 'Bijou', objet: "Emblem of Slamming (Krol'dok Stronghold, Overlord Mugg)" },
        { emplacement: 'Main droite', objet: 'Alcaz Willcrusher (Alcaz Prison, Overseer Wrex)' },
      ],
    },
    {
      tranche: 'Farouche 55-59',
      pieces: [
        { emplacement: 'Tête', objet: 'Mask of the Unforgiven (Stratholme, The Unforgiven)' },
        { emplacement: 'Cou', objet: 'Sentimental Locket (Alcaz Prison, Katerina the Cleaner)' },
        {
          emplacement: 'Épaules',
          objet: 'Espauliers du Sombre gardien (Profondeurs de Blackrock, Warder Stilgiss)',
        },
        {
          emplacement: 'Dos',
          objet: 'Cape du voile noir (Profondeurs de Blackrock, High Interrogator Gerstahn)',
        },
        { emplacement: 'Torse', objet: 'Fourrure grisonnante (quête : A Better Ingredient)' },
        {
          emplacement: 'Poignets',
          objet: 'Warpwood Bracers (quête : Filet de Lethtendris (Hache-tripes))',
        },
        { emplacement: 'Mains', objet: 'Panic Hands (quête : Deadliest Catch (Azshara))' },
        {
          emplacement: 'Taille',
          objet: 'Ceinturon de furie bestiale (Profondeurs de Blackrock, Eviscerator)',
        },
        { emplacement: 'Jambes', objet: "Defias Enforcer's Legguards (Alcaz Prison, Blazeroar)" },
        {
          emplacement: 'Pieds',
          objet: "Bottes ténébreuses (Profondeurs de Blackrock, Anub'shiah)",
        },
        { emplacement: 'Doigt', objet: 'Anneau de noirepierre (Maraudon, Princess Theradras)' },
        { emplacement: 'Doigt', objet: 'Anneau de Vigueur (Hache-tripes, Lethtendris)' },
        {
          emplacement: 'Bijou',
          objet: 'Cleansed Vilebranch Medallion (quête : Saving Sharpbeak (Les Hinterlands))',
        },
        {
          emplacement: 'Bijou',
          objet: 'Lucky Shovelnose Tuft (Blackmaw Hold, Bonesnout the Unbroken)',
        },
        { emplacement: 'Main droite', objet: 'Conciliateur (Stratholme, Magistrate Barthilas)' },
      ],
    },
    {
      tranche: 'Restauration 30-39',
      pieces: [
        { emplacement: 'Tête', objet: 'Geomancer Headdress (Kraal de Tranchebauge, Roogug)' },
        {
          emplacement: 'Cou',
          objet: 'Giantstone Medallion (quête : Gleaning Our Future (Les Paluns))',
        },
        { emplacement: 'Épaules', objet: 'Executioner Mantle (La Prison, Targorr the Dread)' },
        {
          emplacement: 'Dos',
          objet: "Cape luminescente du batteur (Profondeurs de Brassenoire, Old Serra'kis)",
        },
        {
          emplacement: 'Torse',
          objet: 'Armor of the Fang (Cavernes des Lamentations, Lord Pythas)',
        },
        {
          emplacement: 'Poignets',
          objet: "Technician's Bracers (quête : A Fine Mess (Gnomeregan))",
        },
        {
          emplacement: 'Mains',
          objet: 'Gants de bataille nagas (Profondeurs de Brassenoire, Lady Sarevess)',
        },
        {
          emplacement: 'Taille',
          objet: "Cordelière de mousse (Profondeurs de Brassenoire, Aku'mai)",
        },
        {
          emplacement: 'Jambes',
          objet: 'Dark Ritual Leggings (quête : Blackfathom Villainy (Profondeurs de Brassenoire))',
        },
        {
          emplacement: 'Pieds',
          objet: "Bottes d'opération gnomebot (Gnomeregan, Crowd Pummeler 9-60)",
        },
        { emplacement: 'Doigt', objet: "Runemender's Seal (City of Dalaran, Arcane Anomaly)" },
        {
          emplacement: 'Doigt',
          objet: "Boulon de l'électrocuteur (Gnomeregan, Electrocutioner 6000)",
        },
        { emplacement: 'Bijou', objet: "Roogug's Severed Head (Kraal de Tranchebauge, Roogug)" },
        {
          emplacement: 'Bijou',
          objet: "Worgenbane Talisman (Donjon d'Ombrecroc, Commander Springvale)",
        },
        {
          emplacement: 'Main droite',
          objet: 'Sceptre de nécrorateur (Kraal de Tranchebauge, Death Speaker Jargba)',
        },
        {
          emplacement: 'Main gauche',
          objet: 'Oeil de Paleth (quête : Cleansing the Eye (Les Paluns))',
        },
      ],
    },
    {
      tranche: 'Restauration 40-49',
      pieces: [
        { emplacement: 'Tête', objet: 'Geomancer Headdress (Kraal de Tranchebauge, Roogug)' },
        {
          emplacement: 'Cou',
          objet: 'Oeil luminescent de Mordresh (Souilles de Tranchebauge, Mordresh Fire Eye)',
        },
        { emplacement: 'Épaules', objet: 'Executioner Mantle (La Prison, Targorr the Dread)' },
        { emplacement: 'Dos', objet: "Priestess Cloak (The Drowned City, Var'Taka)" },
        {
          emplacement: 'Torse',
          objet: 'Armor of the Fang (Cavernes des Lamentations, Lord Pythas)',
        },
        {
          emplacement: 'Poignets',
          objet: 'Coyote Hide Wraps (quête : Fit for a Princess (Riverglades))',
        },
        {
          emplacement: 'Mains',
          objet: 'Gants de bataille nagas (Profondeurs de Brassenoire, Lady Sarevess)',
        },
        {
          emplacement: 'Taille',
          objet: "Cordelière de mousse (Profondeurs de Brassenoire, Aku'mai)",
        },
        {
          emplacement: 'Jambes',
          objet: 'Dark Ritual Leggings (quête : Blackfathom Villainy (Profondeurs de Brassenoire))',
        },
        {
          emplacement: 'Pieds',
          objet: 'Renewing Footpads (quête : Heart of Disruption (City of Dalaran))',
        },
        { emplacement: 'Doigt', objet: "Band of Bossman (Krol'dok Stronghold, Bossman Toof)" },
        { emplacement: 'Doigt', objet: 'Band of Crimson Light (Monastère écarlate, Herod)' },
        { emplacement: 'Bijou', objet: "Roogug's Severed Head (Kraal de Tranchebauge, Roogug)" },
        {
          emplacement: 'Bijou',
          objet: "Worgenbane Talisman (Donjon d'Ombrecroc, Commander Springvale)",
        },
        {
          emplacement: 'Main droite',
          objet: 'Main de la droiture (Monastère écarlate, High Inquisitor Whitemane)',
        },
        {
          emplacement: 'Main gauche',
          objet: 'Orbe de Lorica (quête : In the Name of the Light (Monastère écarlate))',
        },
      ],
    },
    {
      tranche: 'Restauration 50-54',
      pieces: [
        {
          emplacement: 'Tête',
          objet:
            "Couvre-chef de la guilde des ingénieurs (quête : Bâtonnet divino-matic (Zul'Farrak))",
        },
        {
          emplacement: 'Cou',
          objet: 'Oeil luminescent de Mordresh (Souilles de Tranchebauge, Mordresh Fire Eye)',
        },
        {
          emplacement: 'Épaules',
          objet: "Mantelet en bois d'acacia (quête : The Dunemaul Compound (Tanaris))",
        },
        {
          emplacement: 'Dos',
          objet: "Cape de l'esprit follet (Profondeurs de Blackrock, Houndmaster Grebmar)",
        },
        { emplacement: 'Torse', objet: 'Etreinte de la forêt (quête : A Better Ingredient)' },
        {
          emplacement: 'Poignets',
          objet: 'Coyote Hide Wraps (quête : Fit for a Princess (Riverglades))',
        },
        {
          emplacement: 'Mains',
          objet: "Poings de l'ogre prophète (Profondeurs de Blackrock, Ok'thor the Breaker)",
        },
        { emplacement: 'Taille', objet: 'Elunar Belt (quête : Murloc Thieves (Azshara))' },
        { emplacement: 'Jambes', objet: "Kilt porte-guigne (Zul'Farrak, Shadowpriest Sezz'ziz)" },
        {
          emplacement: 'Pieds',
          objet: 'Renewing Footpads (quête : Heart of Disruption (City of Dalaran))',
        },
        { emplacement: 'Doigt', objet: "Band of Bossman (Krol'dok Stronghold, Bossman Toof)" },
        { emplacement: 'Doigt', objet: 'Band of Crimson Light (Monastère écarlate, Herod)' },
        {
          emplacement: 'Bijou',
          objet: 'Cleansed Vilebranch Icon (quête : Saving Sharpbeak (Les Hinterlands))',
        },
        { emplacement: 'Bijou', objet: "Zarla's Snack Pouch (Alcaz Prison, Blazeroar)" },
        {
          emplacement: 'Main droite',
          objet: 'Miséricorde de calcinite (Maraudon, Princess Theradras)',
        },
        {
          emplacement: 'Main gauche',
          objet: 'Orbe de Lorica (quête : In the Name of the Light (Monastère écarlate))',
        },
      ],
    },
    {
      tranche: 'Restauration 55-59',
      pieces: [
        {
          emplacement: 'Tête',
          objet:
            "Couvre-chef de la guilde des ingénieurs (quête : Bâtonnet divino-matic (Zul'Farrak))",
        },
        {
          emplacement: 'Cou',
          objet: "Oeil de dragon (Le temple d'Atal'Hakkar, Shade of Eranikus)",
        },
        {
          emplacement: 'Épaules',
          objet: 'Epaulières de peau éclissée (Profondeurs de Blackrock, Eviscerator)',
        },
        {
          emplacement: 'Dos',
          objet: "Cape de l'esprit follet (Profondeurs de Blackrock, Houndmaster Grebmar)",
        },
        { emplacement: 'Torse', objet: 'Etreinte de la forêt (quête : A Better Ingredient)' },
        {
          emplacement: 'Poignets',
          objet: 'Sacred Bangle (quête : Blackmaw Counter-Offensive (Azshara))',
        },
        {
          emplacement: 'Mains',
          objet: 'Gants de restauration (Hache-tripes, Alzzin the Wildshaper)',
        },
        { emplacement: 'Taille', objet: 'Elunar Belt (quête : Murloc Thieves (Azshara))' },
        { emplacement: 'Jambes', objet: "Kilt porte-guigne (Zul'Farrak, Shadowpriest Sezz'ziz)" },
        { emplacement: 'Pieds', objet: 'Bottes de la gouttière (Hache-tripes, Hydrospawn)' },
        { emplacement: 'Doigt', objet: "Band of Bossman (Krol'dok Stronghold, Bossman Toof)" },
        {
          emplacement: 'Doigt',
          objet: 'Anneau souillé de sang (Profondeurs de Blackrock, Gorosh the Dervish)',
        },
        {
          emplacement: 'Bijou',
          objet: 'Second souffle (Profondeurs de Blackrock, Golem Lord Argelmach)',
        },
        {
          emplacement: 'Bijou',
          objet: 'Cleansed Vilebranch Icon (quête : Saving Sharpbeak (Les Hinterlands))',
        },
        {
          emplacement: 'Main droite',
          objet: 'Tisse-savoir (quête : Filet de Lethtendris (Hache-tripes))',
        },
        {
          emplacement: 'Main gauche',
          objet: 'Highborne Memory Crystal (quête : Your Final Reward (Azshara))',
        },
      ],
    },
    {
      tranche: 'Équilibre 30-39',
      pieces: [
        { emplacement: 'Tête', objet: 'Geomancer Headdress (Kraal de Tranchebauge, Roogug)' },
        {
          emplacement: 'Cou',
          objet: 'Insigne de sergent-chef (vendeur : Officer Areyn (Cité de Stormwind))',
        },
        {
          emplacement: 'Épaules',
          objet: "Raptorclaw Shoulders (quête : Ormer's Revenge (Les Paluns))",
        },
        { emplacement: 'Dos', objet: 'Thornweaver Drape (Kraal de Tranchebauge, Roogug)' },
        {
          emplacement: 'Torse',
          objet: 'Garb of Florid Feathers (Excavation Site, Les Paluns: Shadetooth)',
        },
        {
          emplacement: 'Poignets',
          objet: "Technician's Bracers (quête : A Fine Mess (Gnomeregan))",
        },
        {
          emplacement: 'Mains',
          objet: 'Gants du vent mordant (quête : The Absent Minded Prospector (Sombrivage))',
        },
        {
          emplacement: 'Taille',
          objet: "Cordelière de mousse (Profondeurs de Brassenoire, Aku'mai)",
        },
        {
          emplacement: 'Jambes',
          objet: 'Dark Ritual Leggings (quête : Blackfathom Villainy (Profondeurs de Brassenoire))',
        },
        {
          emplacement: 'Pieds',
          objet: "Disjointed Shoes (quête : WANTED: Incinerator Gar'im (Les Carmines))",
        },
        {
          emplacement: 'Doigt',
          objet: 'Ring of Power Regulation (Excavation Site, Les Paluns: Relic Guardian)',
        },
        {
          emplacement: 'Doigt',
          objet: 'Arceau du serpent (quête : Willix the Importer (Kraal de Tranchebauge))',
        },
        {
          emplacement: 'Bijou',
          objet: "Worgenbane Talisman (Donjon d'Ombrecroc, Commander Springvale)",
        },
        { emplacement: 'Bijou', objet: "Roogug's Severed Head (Kraal de Tranchebauge, Roogug)" },
        {
          emplacement: 'Main droite',
          objet: 'Croc de swinetusk (Kraal de Tranchebauge, Agathelos the Raging)',
        },
        {
          emplacement: 'Main gauche',
          objet: "Raptor's Gaze (Excavation Site, Les Paluns: Shadetooth)",
        },
      ],
    },
    {
      tranche: 'Équilibre 40-49',
      pieces: [
        {
          emplacement: 'Tête',
          objet: "Wild Headdress (quête : WANTED: Marez Cowl (Hautes-terres d'Arathi))",
        },
        {
          emplacement: 'Cou',
          objet: 'Amulette de Triune (Monastère écarlate, High Inquisitor Whitemane)',
        },
        {
          emplacement: 'Épaules',
          objet: "Raptorclaw Shoulders (quête : Ormer's Revenge (Les Paluns))",
        },
        {
          emplacement: 'Dos',
          objet: "Brilliant Cloak (quête : Strahnbrad Mystery (Montagnes d'Alterac))",
        },
        { emplacement: 'Torse', objet: 'Garb of Fallen Felbark (City of Dalaran, Fel Ancient)' },
        {
          emplacement: 'Poignets',
          objet: 'Coyote Hide Wraps (quête : Fit for a Princess (Riverglades))',
        },
        { emplacement: 'Mains', objet: "Gants de prospecteur (quête : Agmond's Fate (Uldaman))" },
        {
          emplacement: 'Taille',
          objet: "Cordelière de mousse (Profondeurs de Brassenoire, Aku'mai)",
        },
        {
          emplacement: 'Jambes',
          objet: 'Dark Ritual Leggings (quête : Blackfathom Villainy (Profondeurs de Brassenoire))',
        },
        {
          emplacement: 'Pieds',
          objet: 'Renewing Footpads (quête : Heart of Disruption (City of Dalaran))',
        },
        {
          emplacement: 'Doigt',
          objet: "Philanthropist's Ring (quête : Greater Friend of the Library)",
        },
        {
          emplacement: 'Doigt',
          objet: 'Purified Ring (quête : Bring the Light (Souilles de Tranchebauge))',
        },
        {
          emplacement: 'Bijou',
          objet: "Worgenbane Talisman (Donjon d'Ombrecroc, Commander Springvale)",
        },
        { emplacement: 'Bijou', objet: "Roogug's Severed Head (Kraal de Tranchebauge, Roogug)" },
        {
          emplacement: 'Main droite',
          objet: "Shadowlight Athame (Krol'dok Stronghold, Twilight Commander Zarmok)",
        },
        {
          emplacement: 'Main gauche',
          objet: 'Orb of the Forgotten Seer (Monastère écarlate, Bloodmage Thalnos)',
        },
      ],
    },
    {
      tranche: 'Équilibre 50-54',
      pieces: [
        { emplacement: 'Tête', objet: 'Coiffure de devin (Maraudon, Celebras the Cursed)' },
        {
          emplacement: 'Cou',
          objet: "Collier d'amélioration de Talvash (quête : Restoring the Necklace (Uldaman))",
        },
        {
          emplacement: 'Épaules',
          objet: "Mantelet en bois d'acacia (quête : The Dunemaul Compound (Tanaris))",
        },
        {
          emplacement: 'Dos',
          objet: "Cape de l'esprit follet (Profondeurs de Blackrock, Houndmaster Grebmar)",
        },
        {
          emplacement: 'Torse',
          objet: 'Robe de marcheur des flammes (Profondeurs de Blackrock, Pyromancer Loregrain)',
        },
        { emplacement: 'Poignets', objet: "Oathbound Bracers (The Drowned City, Zul'Alai)" },
        {
          emplacement: 'Mains',
          objet: "Poings de l'ogre prophète (Profondeurs de Blackrock, Ok'thor the Breaker)",
        },
        { emplacement: 'Taille', objet: 'Elunar Belt (quête : Murloc Thieves (Azshara))' },
        { emplacement: 'Jambes', objet: 'Jambières de Brusslehide (Maraudon, Razorlash)' },
        {
          emplacement: 'Pieds',
          objet: 'Renewing Footpads (quête : Heart of Disruption (City of Dalaran))',
        },
        {
          emplacement: 'Doigt',
          objet: "Anneau des Cyclopes (Profondeurs de Blackrock, Ok'thor the Breaker)",
        },
        { emplacement: 'Doigt', objet: "Brainlash (Zul'Farrak, Sergeant Bly)" },
        {
          emplacement: 'Bijou',
          objet: 'Cleansed Vilebranch Icon (quête : Saving Sharpbeak (Les Hinterlands))',
        },
        { emplacement: 'Bijou', objet: "Zarla's Snack Pouch (Alcaz Prison, Blazeroar)" },
        {
          emplacement: 'Main droite',
          objet: 'Lame des ténèbres éternelles (Maraudon, Princess Theradras)',
        },
        {
          emplacement: 'Main gauche',
          objet: "Gryphon Rider's Crop (quête : Saving Sharpbeak (Les Hinterlands))",
        },
      ],
    },
    {
      tranche: 'Équilibre 55-59',
      pieces: [
        { emplacement: 'Tête', objet: 'Coiffure de devin (Maraudon, Celebras the Cursed)' },
        {
          emplacement: 'Cou',
          objet: "Collier d'amélioration de Talvash (quête : Restoring the Necklace (Uldaman))",
        },
        {
          emplacement: 'Épaules',
          objet: 'Epaulières de peau éclissée (Profondeurs de Blackrock, Eviscerator)',
        },
        {
          emplacement: 'Dos',
          objet: "Cape de l'esprit follet (Profondeurs de Blackrock, Houndmaster Grebmar)",
        },
        {
          emplacement: 'Torse',
          objet: 'Robe de marcheur des flammes (Profondeurs de Blackrock, Pyromancer Loregrain)',
        },
        {
          emplacement: 'Poignets',
          objet: 'Sacred Bangle (quête : Blackmaw Counter-Offensive (Azshara))',
        },
        { emplacement: 'Mains', objet: 'Withering Grips (Blackmaw Hold, Withermaw)' },
        { emplacement: 'Taille', objet: 'Elunar Belt (quête : Murloc Thieves (Azshara))' },
        {
          emplacement: 'Jambes',
          objet: "Kilt d'illumination (Profondeurs de Blackrock, Golem Lord Argelmach)",
        },
        { emplacement: 'Pieds', objet: 'Bottes de la gouttière (Hache-tripes, Hydrospawn)' },
        {
          emplacement: 'Doigt',
          objet: 'Anneau de fourberie démoniaque (Hache-tripes, Alzzin the Wildshaper)',
        },
        {
          emplacement: 'Doigt',
          objet: "Anneau des Cyclopes (Profondeurs de Blackrock, Ok'thor the Breaker)",
        },
        {
          emplacement: 'Bijou',
          objet: 'Cleansed Vilebranch Icon (quête : Saving Sharpbeak (Les Hinterlands))',
        },
        { emplacement: 'Bijou', objet: "Zarla's Snack Pouch (Alcaz Prison, Blazeroar)" },
        {
          emplacement: 'Main droite',
          objet: 'Bâtonnet énergétique (Hache-tripes, Alzzin the Wildshaper)',
        },
        { emplacement: 'Main gauche', objet: 'Colifichet en obsidienne (Hache-tripes, Pusillin)' },
      ],
    },
  ],
  bis60: [
    { emplacement: 'Tête (Farouche)', objet: "Outlaw's Collar (artisanat : Travail du cuir)" },
    {
      emplacement: 'Cou (Farouche)',
      objet: 'Amulet of the Darkmoon (quête : 1200 Tickets - Amulet of the Darkmoon)',
    },
    {
      emplacement: 'Épaules (Farouche)',
      objet: 'Epaulières de précision (Pic Blackrock, Pyroguard Emberseer)',
    },
    {
      emplacement: 'Dos (Farouche)',
      objet: 'Cape of the Black Baron (Stratholme, Baron Rivendare)',
    },
    { emplacement: 'Torse (Farouche)', objet: 'Dawn Armor (artisanat : Travail du cuir)' },
    {
      emplacement: 'Poignets (Farouche)',
      objet: 'Bracers of the Éclipse (Hache-tripes, Prince Tortheldrin)',
    },
    {
      emplacement: 'Mains (Farouche)',
      objet: 'Batailleurs grumegueules (artisanat : Travail du cuir)',
    },
    {
      emplacement: 'Taille (Farouche)',
      objet: 'Might of the Timbermaw (artisanat : Travail du cuir)',
    },
    {
      emplacement: 'Jambes (Farouche)',
      objet: "Jambières de l'ours de guerre (artisanat : Travail du cuir)",
    },
    { emplacement: 'Pieds (Farouche)', objet: 'Grovekeeper Sandals (artisanat : Travail du cuir)' },
    {
      emplacement: 'Doigt (Farouche)',
      objet: 'Anneau de noirepierre (Maraudon, Princess Theradras)',
    },
    {
      emplacement: 'Doigt (Farouche)',
      objet: "Volonté de Magni (quête : The Princess's Surprise (Profondeurs de Blackrock))",
    },
    {
      emplacement: 'Bijou (Farouche)',
      objet: 'Cleansed Vilebranch Medallion (quête : Saving Sharpbeak (Les Hinterlands))',
    },
    {
      emplacement: 'Bijou (Farouche)',
      objet: "Eye of the Beast (quête : General Drakkisath's Demise (Pic Blackrock))",
    },
    { emplacement: 'Main droite (Farouche)', objet: 'Fureur noire (artisanat : Forge)' },
    { emplacement: 'Tête (Restauration)', objet: 'Living Crown (artisanat : Travail du cuir)' },
    {
      emplacement: 'Cou (Restauration)',
      objet: 'Chaîne de cou animée (Stratholme, Ramstein the Gorger)',
    },
    {
      emplacement: 'Épaules (Restauration)',
      objet: 'Grovekeeper Pauldrons (artisanat : Travail du cuir)',
    },
    { emplacement: 'Dos (Restauration)', objet: 'Hide of the Wild (artisanat : Travail du cuir)' },
    {
      emplacement: 'Torse (Restauration)',
      objet: 'Etreinte de la forêt (quête : A Better Ingredient)',
    },
    {
      emplacement: 'Poignets (Restauration)',
      objet: 'Brassards de prospérité (Hache-tripes, King Gordok)',
    },
    {
      emplacement: 'Mains (Restauration)',
      objet: "Mender's Leather Gauntlets (artisanat : Travail du cuir)",
    },
    {
      emplacement: 'Taille (Restauration)',
      objet: 'Elderwild Waistcord (artisanat : Travail du cuir)',
    },
    {
      emplacement: 'Jambes (Restauration)',
      objet: 'Elderwild Pants (artisanat : Travail du cuir)',
    },
    {
      emplacement: 'Pieds (Restauration)',
      objet: 'Grovekeeper Boots (artisanat : Travail du cuir)',
    },
    {
      emplacement: 'Doigt (Restauration)',
      objet: "Sceau de Fordring (quête : In Dreams (Maleterres de l'ouest))",
    },
    {
      emplacement: 'Doigt (Restauration)',
      objet: "Ring of Nature's Cycles (quête : Work Well Done (Mount Hyjal))",
    },
    {
      emplacement: 'Bijou (Restauration)',
      objet: "Sceau royal d'Eldre'Thalas (quête : Le Rêve d'Emeraude... (Hache-tripes))",
    },
    {
      emplacement: 'Bijou (Restauration)',
      objet: 'Second souffle (Profondeurs de Blackrock, Golem Lord Argelmach)',
    },
    {
      emplacement: 'Main droite (Restauration)',
      objet: 'Masterwork Crimson Hammer (Stratholme, Crimson Hammersmith)',
    },
    {
      emplacement: 'Main gauche (Restauration)',
      objet: 'Rose de Pénélope (quête : Kirtonos the Herald (Scholomance))',
    },
    {
      emplacement: 'Tête (Équilibre)',
      objet: 'Mask of the Unforgiven (Stratholme, The Unforgiven)',
    },
    {
      emplacement: 'Cou (Équilibre)',
      objet: 'Orb of the Darkmoon (quête : 1200 Tickets - Orb of the Darkmoon)',
    },
    {
      emplacement: 'Épaules (Équilibre)',
      objet: 'Epaulières en plumacier (artisanat : Travail du cuir)',
    },
    { emplacement: 'Dos (Équilibre)', objet: 'Cloak of Earth and Sky (artisanat : Couture)' },
    {
      emplacement: 'Torse (Équilibre)',
      objet: 'Pansière de tranquillité (Hache-tripes, Prince Tortheldrin)',
    },
    {
      emplacement: 'Poignets (Équilibre)',
      objet: "Skycaller's Leather Bracers (artisanat : Travail du cuir)",
    },
    { emplacement: 'Mains (Équilibre)', objet: 'Grovekeeper Grips (artisanat : Travail du cuir)' },
    {
      emplacement: 'Taille (Équilibre)',
      objet: 'Ceinturon de clairvoyance (artisanat : Travail du cuir)',
    },
    {
      emplacement: 'Jambes (Équilibre)',
      objet: 'Ironfeather Leggings (artisanat : Travail du cuir)',
    },
    {
      emplacement: 'Pieds (Équilibre)',
      objet: 'Grovekeeper Stompers (artisanat : Travail du cuir)',
    },
    {
      emplacement: 'Doigt (Équilibre)',
      objet: 'Anneau runique de sorcellerie (Pic Blackrock, Lord Valthalak)',
    },
    {
      emplacement: 'Doigt (Équilibre)',
      objet: 'Anneau de domination de Don Mauricio (Scholomance, Darkmaster Gandling)',
    },
    {
      emplacement: 'Bijou (Équilibre)',
      objet: 'Cleansed Vilebranch Icon (quête : Saving Sharpbeak (Les Hinterlands))',
    },
    {
      emplacement: 'Bijou (Équilibre)',
      objet: 'Oeil de Couveuse (Pic Blackrock, Mother Smolderweb)',
    },
    {
      emplacement: 'Main droite (Équilibre)',
      objet: 'Marteau du maître-forgeron (Pic Blackrock, Goraluk Anvilcrack)',
    },
    {
      emplacement: 'Main gauche (Équilibre)',
      objet: 'Tome of the Lost (Pic Blackrock, General Drakkisath)',
    },
  ],

  raid: [
    'Un raid veut un druide Équilibre ou Farouche : Forme de sélénien et Leader of the Pack donnent chacun +3 % de critique au groupe à 45 m.',
    'Restauration est le choix de timesaver.gg en raid : HoT efficaces, gros soins mono-cible, Croissance sauvage pour le groupe.',
    'Pose tes HoT avant les dégâts : Récupération sur le tank en permanence, sur le groupe avant une attaque de zone.',
    'Innervation sur un soigneur à court de mana. En Équilibre, État de rêve 4/5 te rend 80 % de l’effet.',
    'Renaissance relève un mort en combat : annonce-le au raid.',
    'Délivrance de la malédiction (qui retire aussi les Banes) et Abolir le poison : tu es un dissipateur de malédictions et de poisons.',
    'Équilibre : vise 17 % de toucher contre les boss (13 % sur le stuff). Un Colère raté ne charge pas Éclipse.',
    'Équilibre : Discrétion réduit de 30 % la menace de Ouragan, qui risque sinon d’arracher les monstres au tank.',
    'Feral DPS : toucher jusqu’à 8 %, réduction d’esquive et de parade jusqu’à 6,5 %. Reste dans le dos pour Lambeau.',
    'Farouche tank : variante hybride (Lacérer à 5 charges, Primal Bite), Endurance en premier.',
    'Consommables Restauration : Flacon de sagesse distillée, Greater Cleric’s Elixir, Potion de mana majeure.',
    'Consommables Équilibre : Flacon de pouvoir suprême, Elixir des arcanes supérieur, Potion de mana majeure.',
    'Nouvelles épiques 60 (Barrow Deeps, Hyjal Summit) : timesaver.gg les classe par stats, mais leur boss n’est pas encore confirmé. À confirmer en jeu.',
  ],

  macros: [
    {
      titre: 'Rôder',
      code: '#showtooltip Rôder\n/cast [noform:3] Forme de félin; !Rôder',
      note: '1er appui : Forme de félin ; 2e : Rôder. Le « ! » évite de sortir du camouflage en spammant.',
    },
    {
      titre: 'Ouverture Traquenard ou Ravage',
      code: '#showtooltip\n/cast [stealth,mod:shift] Ravage; [stealth] Traquenard; Lambeau',
      note: 'En camouflage : Traquenard, ou Ravage avec Maj. Hors camouflage : Lambeau (remplace par Griffe si tu combats de face).',
    },
    {
      titre: 'Shifting Power',
      code: '#showtooltip Shifting Power\n/cast [noform:3] Forme de félin; Shifting Power',
      note: '40 Énergie d’un coup ; appuie quand ça ne déborde pas.',
    },
    {
      titre: 'Cat ou Bear sur un bouton',
      code: "#showtooltip\n/cast [form:3] Forme d'ours redoutable; Forme de félin",
      note: "Avant le 40, écris Forme d'ours. Numéros de forme : Bear 1, Aquatic 2, Cat 3, Travel 4, Moonkin 5 (décalés si tu n’as pas Forme aquatique).",
    },
    {
      titre: 'Lacérer et Mutiler (tank)',
      code: '#showtooltip Lacérer\n/startattack\n/cast [mod:shift] Mutiler\n/cast Lacérer',
      note: 'Maj pour mettre aussi Mutiler en file. Avec Primal Bite, remplace Lacérer.',
    },
    {
      titre: 'Toucher guérisseur instantané',
      code: '#showtooltip Toucher guérisseur\n/cancelform\n/cast Rapidité de la nature\n/cast [@mouseover,help,nodead][] Toucher guérisseur',
      note: 'Sort de forme, Rapidité de la nature, Toucher guérisseur sur la survolée ou ta cible.',
    },
    {
      titre: 'Récupération ou Rétablissement',
      code: '#showtooltip\n/cancelform\n/cast [mod:shift,@mouseover,help,nodead][mod:shift] Rétablissement; [@mouseover,help,nodead][] Récupération',
      note: 'Récupération simple, Rétablissement avec Maj, sur la survolée.',
    },
    {
      titre: 'Innervation sur focus',
      code: '#showtooltip Innervation\n/cancelform [noform:5]\n/cast [@focus,help,nodead][@mouseover,help,nodead][@player] Innervation',
      note: 'Adaptée de la macro timesaver.gg (survol puis toi) : ajoute le focus en premier. Mets ton soigneur en focus (/focus).',
    },
    {
      titre: 'Renaissance',
      code: '#showtooltip Renaissance\n/cancelform\n/cast [@mouseover,help,dead][] Renaissance',
      note: 'Rez en combat sur le mort survolé, sinon ta cible.',
    },
    {
      titre: 'Forme de sélénien et Feu stellaire',
      code: '#showtooltip Feu stellaire\n/cast [noform:5] Forme de sélénien; Feu stellaire',
      note: "Remplace Feu stellaire par Colère, Eclat lunaire ou Essaim d'insectes au besoin.",
    },
    {
      titre: 'Sarments sur focus',
      code: '#showtooltip Sarments\n/cancelform [noform:5]\n/cast [@focus,harm,nodead] Sarments; Sarments',
      note: 'Racine ton focus, ou ta cible sans focus. Un Moonkin reste en forme.',
    },
    {
      titre: 'Sonner sur focus',
      code: "#showtooltip Sonner\n/cast [noform:1] Forme d'ours redoutable; [@focus,harm,nodead] Sonner; Sonner",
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
        'Cadres de groupe et de raid pour suivre tes HoT en Restauration ; version Forever officielle.',
    },
    { addon: 'Clique', pourquoi: 'Soin au clic sur les cadres ; statut Forever à revérifier.' },
    {
      addon: 'ThreatClassic2',
      pourquoi: 'Menace pour le tank ours ou le Moonkin ; statut Forever à revérifier.',
    },
    {
      addon: 'ForeverAuras ou Musca Auras',
      pourquoi:
        'Suivi de Griffure, Rip, Idées claires et Éclipse ; WeakAuras n’a pas de version Forever officielle.',
    },
    {
      addon: 'Auctionator',
      pourquoi:
        'Prix de l’hôtel des ventes pour le cuir et les pièces BoE ; version Forever officielle.',
    },
  ],

  metiers:
    "Travail du cuir est le meilleur choix pour toutes les spés : il fabrique 6 emplacements Farouche, 6 Équilibre et 7 Restauration des listes pré-raid de timesaver.gg, dont les pièces Grovekeeper réservées au druide. Deux pièces sont liées quand ramassées : Skycaller's Leather Bracers (Équilibre) et Mender's Leather Gauntlets (Restauration), à fabriquer toi-même. En leveling : Dépeçage + Travail du cuir (Camp Tent pour l'expérience reposée, Camp Chair pour la critique). Au 60 en raid : Travail du cuir + Alchimie (flacons et élixirs). Herboristerie pour l'or ou pour fournir ton Alchimie (Incense Candle : Intelligence au camp ; Mana Well en Alchimie). Ingénieur seulement pour le JcJ.",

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
      nom: 'timesaver.gg — Farouche Druid',
      url: 'https://timesaver.gg/guides/wow-forever/druid/feral',
    },
    {
      nom: 'timesaver.gg — Restauration Druid',
      url: 'https://timesaver.gg/guides/wow-forever/druid/restoration',
    },
    {
      nom: 'timesaver.gg — Équilibre Druid',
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
      nom: 'timesaver.gg — Farouche leveling gear',
      url: 'https://timesaver.gg/tools/wow-forever/leveling-gear/druid/feral',
    },
    {
      nom: 'timesaver.gg — Restauration leveling gear',
      url: 'https://timesaver.gg/tools/wow-forever/leveling-gear/druid/restoration',
    },
    {
      nom: 'timesaver.gg — Équilibre leveling gear',
      url: 'https://timesaver.gg/tools/wow-forever/leveling-gear/druid/balance',
    },
  ],
};
