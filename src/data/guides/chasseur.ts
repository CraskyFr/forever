import type { GuideClasse } from './types';

const t = (name: string, max: number, icon: string) => ({ name, max, icon });

export const guide: GuideClasse = {
  slug: 'chasseur',
  nom: 'Chasseur',
  icone: 'classicon_hunter',
  roles: 'DPS distance',
  resume:
    "Monte en Maîtrise des bêtes : ton familier tank et fait l'essentiel des dégâts, Summon Hawk ajoute deux attaquants. Au 60, passe Précision pour le raid (Aura de précision pour le groupe) ou Survie si tu aimes alterner tir et mêlée.",
  maj: '11 décembre 2026',

  plan: [
    {
      niveaux: '1-9',
      spe: 'Aucune',
      objectif:
        'Tir automatique et Morsure de serpent, puis Attaque du raptor quand le mob arrive. Trait de choc dès le 8 pour le ralentir.',
    },
    {
      niveaux: '10',
      spe: 'Maîtrise des bêtes',
      objectif:
        "Quête Taming the Beast : premier familier. C'est le plus gros gain de puissance du leveling.",
    },
    {
      niveaux: '10-40',
      spe: 'Maîtrise des bêtes',
      objectif:
        'Deadly Aspects, Fureur libérée, Summon Hawk au 25, Intimidation au 30, Courroux bestial au 40.',
    },
    {
      niveaux: '40-60',
      spe: 'Maîtrise des bêtes + Précision',
      objectif: 'Lethal Attacks, Visée minutieuse, Tueur rapide : build 32/14/5 au 60.',
    },
    {
      niveaux: '60',
      spe: 'Précision (raid)',
      objectif:
        'Respec 7/39/5 pour Aura de précision et Tir de précision ; 8 % de toucher par le stuff, aucun talent de toucher.',
    },
  ],
  conseilsRace:
    "Night Elf pour les dégâts : Elune's Light (+10 % de critique pendant 15 s) est le meilleur racial de l'Alliance, et le bonus profite aussi au familier. Human en alternative pour le PvP et le leveling : Volonté de survie retire tous les étourdissements, Ruthless donne +1 % de critique. Dwarf (Artisan's Precision : +1 % de toucher, Chasseur de gros gibiers : +5 % de dégâts contre les bêtes) et High Order Skyborne (Wind Blessed : +2 % de hâte) restent valables. D'après timesaver, l'écart entre races est faible : prends celle qui te plaît.",

  arbres: [
    {
      id: 'betes',
      name: 'Maîtrise des bêtes',
      tiers: [
        [
          t('Deadly Aspects', 5, 'spell_nature_ravenform'),
          t("Entraînement à l'Endurance", 5, 'spell_nature_reincarnation'),
        ],
        [
          t('Feu focalisé', 2, 'inv_weapon_crossbow_10'),
          t('Aspect du singe amélioré', 3, 'ability_hunter_aspectofthemonkey'),
          t('Ressusciter le familier amélioré', 2, 'ability_hunter_beastsoothe'),
        ],
        [
          t('Science des chemins', 2, 'ability_mount_jungletiger'),
          t('Rapidité bestiale', 1, 'ability_druid_dash'),
          t('Fureur libérée', 5, 'ability_bullrush'),
        ],
        [
          t('Guérison du familier améliorée', 2, 'ability_hunter_mendpet'),
          t('Férocité', 5, 'inv_misc_monsterclaw_04'),
          t('Summon Hawk', 1, 'ability_hunter_animalhandler'),
        ],
        [
          t('Engagement spirituel', 2, 'ability_druid_demoralizingroar'),
          t('Intimidation', 1, 'ability_devour'),
          t('Discipline bestiale', 2, 'spell_nature_abolishmagic'),
        ],
        [t('Frénésie', 5, 'inv_misc_monsterclaw_03')],
        [t('Courroux bestial', 1, 'ability_druid_ferociousbite')],
      ],
    },
    {
      id: 'precision',
      name: 'Précision',
      tiers: [
        [
          t('Oeil de faucon', 3, 'ability_townwatch'),
          t('Trait de choc amélioré', 5, 'spell_frost_stun'),
          t('Lethal Attacks', 5, 'ability_searingarrow'),
        ],
        [
          t('Improved Stings', 3, 'ability_hunter_quickshot'),
          t('Efficacité', 5, 'spell_frost_wizardmark'),
          t('Visée minutieuse', 5, 'ability_hunter_zenarchery'),
        ],
        [
          t('Tueur rapide', 2, 'ability_hunter_rapidkilling'),
          t('Tir des arcanes amélioré', 5, 'ability_impalingbolt'),
          t('Loup solitaire', 1, 'ability_mount_whitedirewolf'),
        ],
        [
          t('Aura de précision', 1, 'ability_trueshot'),
          t('Coups mortels', 5, 'ability_piercedamage'),
        ],
        [
          t('Recouvrement rapide', 2, 'ability_hunter_rapidregeneration'),
          t('Barrage', 3, 'ability_upgrademoonglaive'),
          t('Flèche de dispersion', 1, 'ability_golemstormbolt'),
        ],
        [t('Spécialisation Armes à distance', 5, 'inv_weapon_rifle_06')],
        [t('Tir de précision', 1, 'hunter_pvp_snipershot')],
      ],
    },
    {
      id: 'survie',
      name: 'Survie',
      tiers: [
        [
          t('Improved Tracking', 5, 'inv_misc_head_dragon_black'),
          t('Déviation', 5, 'ability_parry'),
        ],
        [
          t('Piège', 5, 'spell_nature_stranglevines'),
          t('Frappes sauvages', 2, 'ability_racial_bloodrage'),
          t('Survivant', 5, 'spell_shadow_twilight'),
          t("Coupure d'ailes améliorée", 3, 'ability_rogue_trip'),
        ],
        [
          t('Pièges astucieux', 2, 'spell_nature_timestop'),
          t('Pied sûr', 3, 'ability_kick'),
          t('Dissuasion', 1, 'ability_whirlwind'),
        ],
        [
          t('Tactique de survie', 2, 'ability_ensnare'),
          t("Predator's Edge", 5, 'ability_dualwield'),
          t('Contre-attaque', 1, 'ability_warrior_challange'),
        ],
        [
          t('Ingéniosité', 2, 'ability_hunter_resourcefulness'),
          t('Expose Prey', 2, 'ability_hunter_swiftstrike'),
          t("Survivalist's Discipline", 2, 'ability_hunter_mastertactitian'),
          t('Strider Kick', 1, 'ability_hunter_pet_tallstrider'),
        ],
        [t('Réflexes éclairs', 5, 'spell_nature_invisibilty')],
        [t('Lacerating Strikes', 1, 'ability_gouge')],
      ],
    },
  ],

  builds: [
    {
      titre: 'Niveaux 10-60 : Maîtrise des bêtes (32/14/5)',
      intro:
        "Le build de leveling principal de timesaver. Le familier tank, Summon Hawk ajoute des dégâts, Courroux bestial au 40. L'ordre 10-40 est celui donné par la source ; pour 41-60, elle ne donne que les rangs finaux.",
      source: {
        nom: 'timesaver.gg, Hunter leveling',
        url: 'https://timesaver.gg/guides/wow-forever/hunter/leveling',
      },
      etapes: [
        { levels: '10-14', picks: [{ talent: 'Deadly Aspects', points: 5 }] },
        { levels: '15-16', picks: [{ talent: 'Ressusciter le familier amélioré', points: 2 }] },
        { levels: '17-18', picks: [{ talent: 'Feu focalisé', points: 2 }] },
        { levels: '19', picks: [{ talent: "Entraînement à l'Endurance", points: 1 }] },
        { levels: '20', picks: [{ talent: 'Rapidité bestiale', points: 1 }] },
        { levels: '21-22', picks: [{ talent: 'Science des chemins', points: 2 }] },
        { levels: '23-24', picks: [{ talent: 'Fureur libérée', points: 2 }] },
        { levels: '25', picks: [{ talent: 'Summon Hawk', points: 1 }] },
        { levels: '26-28', picks: [{ talent: 'Fureur libérée', points: 3 }] },
        { levels: '29', picks: [{ talent: 'Férocité', points: 1 }] },
        { levels: '30', picks: [{ talent: 'Intimidation', points: 1 }] },
        { levels: '31-32', picks: [{ talent: 'Discipline bestiale', points: 2 }] },
        { levels: '33-36', picks: [{ talent: 'Férocité', points: 4 }] },
        { levels: '37-39', picks: [{ talent: 'Frénésie', points: 3 }] },
        { levels: '40', picks: [{ talent: 'Courroux bestial', points: 1 }] },
        {
          levels: '41-60',
          note: "ordre non donné par la source : Précision d'abord (le plus de dégâts), puis Frénésie et Improved Tracking",
          picks: [
            { talent: 'Lethal Attacks', points: 5 },
            { talent: 'Visée minutieuse', points: 5 },
            { talent: 'Improved Stings', points: 2 },
            { talent: 'Tueur rapide', points: 2 },
            { talent: 'Frénésie', points: 1 },
            { talent: 'Improved Tracking', points: 5 },
          ],
        },
      ],
    },
    {
      titre: 'Niveaux 10-59 : Maîtrise des bêtes variante (33/17/0)',
      intro:
        "La variante de timesaver, avec l'ordre complet point par point : Frénésie au max et Aura de précision au 56, sans Survie.",
      source: {
        nom: 'timesaver.gg, Hunter leveling',
        url: 'https://timesaver.gg/guides/wow-forever/hunter/leveling',
      },
      etapes: [
        { levels: '10-14', picks: [{ talent: 'Deadly Aspects', points: 5 }] },
        { levels: '15-16', picks: [{ talent: 'Ressusciter le familier amélioré', points: 2 }] },
        { levels: '17-18', picks: [{ talent: 'Feu focalisé', points: 2 }] },
        { levels: '19', picks: [{ talent: "Entraînement à l'Endurance", points: 1 }] },
        { levels: '20', picks: [{ talent: 'Rapidité bestiale', points: 1 }] },
        { levels: '21-22', picks: [{ talent: 'Science des chemins', points: 2 }] },
        { levels: '23-24', picks: [{ talent: 'Fureur libérée', points: 2 }] },
        { levels: '25', picks: [{ talent: 'Summon Hawk', points: 1 }] },
        { levels: '26-28', picks: [{ talent: 'Fureur libérée', points: 3 }] },
        { levels: '29', picks: [{ talent: 'Férocité', points: 1 }] },
        { levels: '30', picks: [{ talent: 'Intimidation', points: 1 }] },
        { levels: '31-32', picks: [{ talent: 'Discipline bestiale', points: 2 }] },
        { levels: '33-36', picks: [{ talent: 'Férocité', points: 4 }] },
        { levels: '37-39', picks: [{ talent: 'Frénésie', points: 3 }] },
        { levels: '40', picks: [{ talent: 'Courroux bestial', points: 1 }] },
        { levels: '41-43', picks: [{ talent: 'Oeil de faucon', points: 3 }] },
        { levels: '44-45', picks: [{ talent: 'Lethal Attacks', points: 2 }] },
        { levels: '46-50', picks: [{ talent: 'Visée minutieuse', points: 5 }] },
        { levels: '51-52', picks: [{ talent: 'Tueur rapide', points: 2 }] },
        { levels: '53-55', picks: [{ talent: 'Efficacité', points: 3 }] },
        { levels: '56', picks: [{ talent: 'Aura de précision', points: 1 }] },
        { levels: '57-58', picks: [{ talent: 'Frénésie', points: 2 }] },
        { levels: '59', picks: [{ talent: 'Lethal Attacks', points: 1 }] },
      ],
    },
    {
      titre: 'Niveau 60 : Précision raid et donjons (7/39/5)',
      intro:
        "Le choix de timesaver pour le raid : Aura de précision pour le groupe, Tir de précision, Coups mortels. Garde le familier sorti : Feu focalisé bat Loup solitaire pour l'instant.",
      source: {
        nom: 'timesaver.gg, Précision',
        url: 'https://timesaver.gg/guides/wow-forever/hunter/marksmanship',
      },
      etapes: [
        {
          levels: '60',
          note: 'respec complet, rangée par rangée',
          picks: [
            { talent: 'Lethal Attacks', points: 5 },
            { talent: 'Improved Stings', points: 3 },
            { talent: 'Efficacité', points: 5 },
            { talent: 'Visée minutieuse', points: 5 },
            { talent: 'Tueur rapide', points: 2 },
            { talent: 'Tir des arcanes amélioré', points: 5 },
            { talent: 'Aura de précision', points: 1 },
            { talent: 'Coups mortels', points: 5 },
            { talent: 'Recouvrement rapide', points: 2 },
            { talent: 'Spécialisation Armes à distance', points: 5 },
            { talent: 'Tir de précision', points: 1 },
            { talent: 'Deadly Aspects', points: 5 },
            { talent: 'Feu focalisé', points: 2 },
            { talent: 'Improved Tracking', points: 5 },
          ],
        },
      ],
    },
    {
      titre: 'Niveau 60 : Survie raid (0/20/31)',
      intro:
        'Classé S en DPS par timesaver. Tu tires à distance et places Morsure de la mangouste au corps à corps avec une arme à deux mains. Gourmand en mana.',
      source: {
        nom: 'timesaver.gg, Survie',
        url: 'https://timesaver.gg/guides/wow-forever/hunter/survival',
      },
      etapes: [
        {
          levels: '60',
          note: 'respec complet, rangée par rangée',
          picks: [
            { talent: 'Improved Tracking', points: 5 },
            { talent: 'Frappes sauvages', points: 2 },
            { talent: 'Survivant', points: 3 },
            { talent: 'Pièges astucieux', points: 2 },
            { talent: 'Pied sûr', points: 3 },
            { talent: "Predator's Edge", points: 5 },
            { talent: 'Ingéniosité', points: 2 },
            { talent: 'Expose Prey', points: 2 },
            { talent: "Survivalist's Discipline", points: 1 },
            { talent: 'Réflexes éclairs', points: 5 },
            { talent: 'Lacerating Strikes', points: 1 },
            { talent: 'Lethal Attacks', points: 5 },
            { talent: 'Improved Stings', points: 3 },
            { talent: 'Visée minutieuse', points: 5 },
            { talent: 'Tir des arcanes amélioré', points: 2 },
            { talent: 'Aura de précision', points: 1 },
            { talent: 'Coups mortels', points: 4 },
          ],
        },
      ],
    },
    {
      titre: 'Niveau 60 : Maîtrise des bêtes raid et donjons (31/20/0)',
      intro:
        'Le build 60 de la page Maîtrise des bêtes : Courroux bestial et Frénésie au max, plus Aura de précision et Coups mortels en Précision.',
      source: {
        nom: 'timesaver.gg, Maîtrise des bêtes',
        url: 'https://timesaver.gg/guides/wow-forever/hunter/beast-mastery',
      },
      etapes: [
        {
          levels: '60',
          note: 'respec complet, rangée par rangée',
          picks: [
            { talent: 'Deadly Aspects', points: 5 },
            { talent: "Entraînement à l'Endurance", points: 3 },
            { talent: 'Feu focalisé', points: 2 },
            { talent: 'Rapidité bestiale', points: 1 },
            { talent: 'Fureur libérée', points: 5 },
            { talent: 'Férocité', points: 5 },
            { talent: 'Summon Hawk', points: 1 },
            { talent: 'Intimidation', points: 1 },
            { talent: 'Discipline bestiale', points: 2 },
            { talent: 'Frénésie', points: 5 },
            { talent: 'Courroux bestial', points: 1 },
            { talent: 'Lethal Attacks', points: 5 },
            { talent: 'Improved Stings', points: 3 },
            { talent: 'Visée minutieuse', points: 5 },
            { talent: 'Tueur rapide', points: 2 },
            { talent: 'Aura de précision', points: 1 },
            { talent: 'Coups mortels', points: 4 },
          ],
        },
      ],
    },
  ],

  paliers: [
    {
      niveaux: '1-9',
      sorts:
        'Pistage des bêtes (1), Morsure de serpent et Aspect of the Monkey (4), Marque du chasseur et Tir des arcanes (6), Trait de choc et Attaque du raptor (8)',
      utiliser:
        'Tir automatique + Morsure de serpent, recule pendant que le mob approche, finis avec Attaque du raptor. Trait de choc pour tirer plus longtemps.',
      achats:
        'Arc courbe en bois de corne chez le vendeur (niveau 3). Flèches chez les vendeurs General Goods. Un carquois prend une place de sac.',
    },
    {
      niveaux: '10-19',
      sorts:
        "Taming the Beast (Apprivoiser une bête, Nourrir le familier, Dressage des bêtes), Aspect of the Hawk (10) ; Guérison du familier, Coupure d'ailes (12) ; Eyes of the Beast, Effrayer une bête (14) ; Morsure de la mangouste, Piège d'Immolation (16) ; Flèches multiples (18)",
      utiliser:
        'Familier en premier, un mob à la fois ; envoie-le sur le suivant pendant que tu loots. Flèches multiples à partir de deux mobs.',
      achats:
        "Arc en noyer chez le vendeur (11). Nourriture du familier (Connaissance des bêtes indique ce qu'il mange). Flèches de meilleur rang au fil des niveaux.",
    },
    {
      niveaux: '20-29',
      sorts:
        'Désengagement, Piège givrant, Aspect of the Cheetah, Visée (20) ; Piqûre de scorpide, Connaissance des bêtes, Tir rapide (22-26) ; Piège de givre (28)',
      utiliser:
        'Visée pendant que le familier court, puis à chaque recharge (partagée avec Flèches multiples). Aspect of the Cheetah pour voyager avant la monture.',
      achats:
        "Carnassier (quête Ormer's Revenge, Les Paluns, 22). Munitions et nourriture en stock avant chaque sortie.",
    },
    {
      niveaux: '30-39',
      sorts:
        'Feindre la mort, Aspect of the Beast (30) ; Flamboiement, Morsure de vipère, Piège explosif (32-36) ; Aura de précision si talent',
      utiliser:
        'Feindre la mort pour annuler un mauvais pull. Piège explosif à chaque recharge en AoE dès le 34.',
      achats:
        'Arc de maître-chasseur (Chasseur de gros gibiers, Vallée de Strangleronce) : quête difficile, prévue pour le 43.',
    },
    {
      niveaux: '40-60',
      sorts:
        'Salve, Aspect of the Pack (40) ; Aspect of the Wild, Tir de précision (46-48) ; derniers rangs au 60',
      utiliser:
        'Salve sur les gros packs (recharge de 30 s depuis le hotfix du 4 décembre). Courroux bestial et Tir rapide pour les élites.',
      achats:
        'Monture (repère Classic, à confirmer : 40). Arme à distance de donjon : Arc court de Baelog, Arch of the Covenant, Carabine Mégatir.',
    },
  ],
  quetes: [
    {
      niveau: '10',
      quete: 'Taming the Beast',
      detail:
        "Chez le maître des chasseurs de ta zone de départ. Apprivoise trois bêtes avec le Bâtonnet de domptage ; la dernière remise t'apprend Apprivoiser une bête, Nourrir le familier et Dressage des bêtes.",
    },
    {
      niveau: '14',
      quete: 'Sac de couchage douillet',
      detail: "Quête qui donne un bonus d'expérience cumulable (d'après timesaver).",
    },
    {
      niveau: '22',
      quete: "Ormer's Revenge (Les Paluns)",
      detail: "Récompense : Carnassier, l'arc de l'Alliance de ce palier.",
    },
    {
      niveau: '28 (prévue 43)',
      quete: 'Chasseur de gros gibiers (Vallée de Strangleronce)',
      detail: "Récompense : Arc de maître-chasseur. Difficile : attends plutôt d'avoir le niveau.",
    },
  ],

  rotations: [
    {
      titre: 'Solo (Maîtrise des bêtes)',
      etapes: [
        'Marque du chasseur et envoie le familier en même temps.',
        'Morsure de serpent quand le familier a frappé.',
        'Visée pendant que le familier court, puis à chaque recharge.',
        'Summon Hawk si moins de deux faucons, assez de mana et un mob qui dure.',
        'Tir des arcanes à la place si deux faucons sont sortis, mana basse ou mob mort en 12 s environ.',
        'Tir automatique en continu ; Intimidation pour un étourdissement ou plus de menace du familier.',
        'Courroux bestial et Tir rapide pour les élites et les gros pulls.',
      ],
      note: 'Arrête de lancer des sorts sous 30 % de vie du mob : Tir automatique et le familier finissent, ta mana remonte.',
    },
    {
      titre: 'AoE (leveling)',
      etapes: [
        'Familier en premier pour la menace.',
        'Flèches multiples à partir de deux mobs (recharge partagée avec Visée).',
        'Piège explosif à chaque recharge dès le 34.',
        'Salve sur les gros packs dès le 40 (recharge 30 s).',
      ],
      note: 'Le familier tient mal la menace sur plusieurs mobs : tue-les un par un quand tu peux.',
    },
    {
      titre: 'Groupe et raid (Précision)',
      etapes: [
        'Marque du chasseur sur la cible.',
        'Morsure de serpent gardé en place (Recouvrement rapide rend de la mana).',
        'Tir des arcanes dès que prêt.',
        'Visée à chaque recharge, puis Tir de précision.',
        'Tir automatique entre les deux ; Tir rapide sur les boss.',
      ],
      note: "Tu prends facilement la menace : laisse le tank et le familier taper d'abord, Feindre la mort si un mob se tourne vers toi.",
    },
    {
      titre: 'Survie (tir et mêlée)',
      etapes: [
        'Marque du chasseur, puis familier.',
        'Morsure de serpent et Tir des arcanes.',
        "Piège d'Immolation à tes pieds si le mob ne meurt pas vite.",
        'Morsure de la mangouste dès que possible.',
        'Attaque du raptor à chaque recharge.',
        'Recule et tire.',
      ],
      note: "En mêlée, les critiques arrachent la menace au familier. Garde Coupure d'ailes, Piège de givre et Feindre la mort prêts.",
    },
  ],
  stats: [
    {
      contexte: 'Précision et Maîtrise des bêtes',
      ordre:
        "Dégâts de l'arme à distance > Toucher (8 %) > Agilité > Critique > Intelligence > Esprit (leveling) > Endurance",
    },
    {
      contexte: 'Survie',
      ordre:
        "Dégâts de l'arme > Agilité > Critique > Intelligence > Force > Esprit > Endurance ; 8 % de toucher dont 3 % par Pied sûr",
    },
    {
      contexte: 'Résumé timesaver',
      ordre:
        "Toucher jusqu'à 8 %, puis Critique, Hâte, Agilité, Intelligence (la page Maîtrise des bêtes se contredit sur cet ordre)",
    },
  ],

  stuff: [
    {
      tranche: '10-19',
      pieces: [
        {
          emplacement: 'Arme à distance',
          objet:
            "Militia Bow (quête Rare Books, Forêt d'Elwynn), puis Calibrated Blunderbuss (Old Ironforge Incursion, The Hall of Thanes)",
        },
        {
          emplacement: 'Arme',
          objet:
            'Bâton de combat équilibré (WANTED: Hogger), puis Hache de perforation (Red Silk Bandanas, Les Mortemines)',
        },
        { emplacement: 'Torse', objet: "Martyr's Armor (Avenged Tenfold, Zephras Isle)" },
        {
          emplacement: 'Jambes',
          objet:
            "Tracker's Pants (Unfortunate News, Zephras Isle), puis Direhammer Leggings (The Hall of Thanes)",
        },
        {
          emplacement: 'Mains',
          objet:
            'Gants de pilotage (Operation Recombobulation, Dun Morogh), puis Flamefist Grips (The Hall of Thanes)',
        },
        { emplacement: 'Taille', objet: 'Belt of Blades (Confront Lorthuna, Zephras Isle)' },
        { emplacement: 'Pieds', objet: 'Empyrean Treads (Confront Lorthuna, Zephras Isle)' },
        {
          emplacement: 'Dos',
          objet:
            "Forest Oracle's Cloak (quête Teldrassil), puis Spiritwraith Drape (The Hall of Thanes)",
        },
      ],
    },
    {
      tranche: '20-29',
      pieces: [
        {
          emplacement: 'Arme à distance',
          objet:
            'Venimeux (Cavernes des Lamentations, Lord Serpentis), puis Fallenroot Longbow (Profondeurs de Brassenoire)',
        },
        { emplacement: 'Arme', objet: 'Harpon de perforation (Les Mortemines, Captain Greenskin)' },
        { emplacement: 'Torse', objet: "Tunique de la marche de l'Ouest (The Defias Brotherhood)" },
        {
          emplacement: 'Jambes',
          objet:
            "Leggings of the Fang (Cavernes des Lamentations), puis Worgpelt Leggings (Donjon d'Ombrecroc)",
        },
        { emplacement: 'Mains', objet: 'Gloves of the Fang (Cavernes des Lamentations)' },
        { emplacement: 'Pieds', objet: 'Footpads of the Fang (Cavernes des Lamentations)' },
        { emplacement: 'Épaules', objet: 'Epaulières ophidiennes (Cavernes des Lamentations)' },
        {
          emplacement: 'Bijou',
          objet:
            "Lookie's Spyglass (Les Mortemines), puis Roogug's Severed Head (Kraal de Tranchebauge)",
        },
      ],
    },
    {
      tranche: '30-39',
      pieces: [
        {
          emplacement: 'Arme à distance',
          objet:
            'Golemsight Long Gun (Excavation Site: Wetlands), puis Frosty Blunderbuss (The Drowned City)',
        },
        {
          emplacement: 'Arme',
          objet: 'Perce-fer (Kraal de Tranchebauge), puis Felbough Arm (City of Dalaran)',
        },
        {
          emplacement: 'Tête',
          objet: "Casque d'Humbert (Dun Garok Rifleman, Contreforts d'Hillsbrad)",
        },
        { emplacement: 'Torse', objet: 'Garb of Florid Feathers (Excavation Site: Wetlands)' },
        { emplacement: 'Jambes', objet: 'Chausses du coureur (The Grand Betrayal, Gnomeregan)' },
        {
          emplacement: 'Mains',
          objet:
            'Defias Jailbreakers (La Prison), puis Gants de chasseur de tigres (Tiger Mastery)',
        },
        { emplacement: 'Dos', objet: "Explorer's League Dustcover (Prehistoric Prism)" },
        {
          emplacement: 'Anneau',
          objet: 'Sceau de Wrynn (An Audience with the King, Cité de Stormwind)',
        },
      ],
    },
    {
      tranche: '40-49',
      pieces: [
        {
          emplacement: 'Arme à distance',
          objet: "Arc court de Baelog (Uldaman), puis Arch of the Covenant (Zul'Farrak)",
        },
        { emplacement: 'Arme', objet: "Arrache-yeux (Zul'Farrak, Sergeant Bly)" },
        { emplacement: 'Tête', objet: 'Heaume du berserker enragé (Monastère écarlate, Herod)' },
        {
          emplacement: 'Torse',
          objet:
            "Intrepid Explorer's Chainmail (Ironforge), puis Plastron du cavalier de l'aube (Feralas)",
        },
        {
          emplacement: 'Jambes',
          objet:
            'Undertow Legguards (Vallée de Strangleronce), puis Jambières des Entourloupeurs infernaux (Maraudon)',
        },
        { emplacement: 'Mains', objet: 'Gantelets écarlates (Monastère écarlate)' },
        { emplacement: 'Poignets', objet: 'Brassards de Duracin (Power Stones, Uldaman)' },
        {
          emplacement: 'Dos',
          objet: 'Cape de sombreflux (Keep An Eye Out, Vallée de Strangleronce)',
        },
      ],
    },
    {
      tranche: '50-59',
      pieces: [
        {
          emplacement: 'Arme à distance',
          objet: 'Carabine Mégatir (Maraudon), puis Corbeau noir (Pic Blackrock)',
        },
        { emplacement: 'Arme', objet: 'Flameslash Crescent (Blackmaw Hold)' },
        { emplacement: 'Tête', objet: "Heaume d'exil (Jammal'an the Prophet)" },
        {
          emplacement: 'Torse',
          objet:
            "Cutthroat Chestguard (Alcaz Prison), puis Cotte d'anneaux de gladiateur sauvage (Profondeurs de Blackrock)",
        },
        { emplacement: 'Mains', objet: 'Gantelets des éléments (Pic Blackrock)' },
        { emplacement: 'Pieds', objet: 'Bottes de sagacité (Profondeurs de Blackrock)' },
        {
          emplacement: 'Anneau',
          objet: 'Anneau de noirepierre (Maraudon), Anneau de fourberie démoniaque (Hache-tripes)',
        },
        {
          emplacement: 'Bijou',
          objet:
            'Cleansed Vilebranch Medallion (Saving Sharpbeak), Dent de diablosaure (The Green Drake)',
        },
      ],
    },
  ],
  bis60: [
    { emplacement: 'Tête', objet: 'Mask of the Unforgiven (Stratholme)' },
    { emplacement: 'Cou', objet: 'Pendentif de célérité (Pic Blackrock, Lord Valthalak)' },
    {
      emplacement: 'Épaules',
      objet: 'Epaulières de précision (Pic Blackrock, Pyroguard Emberseer)',
    },
    { emplacement: 'Dos', objet: 'Cape changeante (Travail du cuir)' },
    { emplacement: 'Torse', objet: 'Dawn Armor (Travail du cuir)' },
    { emplacement: 'Poignets', objet: 'Brassards griffes-tranchantes (Pic Blackrock, Halycon)' },
    { emplacement: 'Mains', objet: "Poignes de fer de Voone (quête Maxwell's Mission)" },
    { emplacement: 'Taille', objet: 'Cordon de Crochebois (Hache-tripes, Tendris Warpwood)' },
    { emplacement: 'Jambes', objet: "Wildstalker's Legguards (Travail du cuir)" },
    { emplacement: 'Pieds', objet: 'Bottes du Déchirevent (Scholomance, Kirtonos the Herald)' },
    {
      emplacement: 'Anneau 1',
      objet: 'Anneau de fourberie démoniaque (Hache-tripes, Alzzin the Wildshaper)',
    },
    { emplacement: 'Anneau 2', objet: "Venomvessel Ring (The Shaper's Terrace, Venomridge)" },
    { emplacement: 'Bijou 1', objet: 'Oeil de Couveuse (Pic Blackrock, Mother Smolderweb)' },
    { emplacement: 'Bijou 2', objet: 'Frozen Heart of the Mountain (Enchantement)' },
    { emplacement: 'Arme', objet: "Beastslayer's Trident (quête Mapping the Way Forward)" },
    { emplacement: 'Arme à distance', objet: "Carabine de tireur d'élite endurci (Ingénieur)" },
  ],

  raid: [
    "Précision est le choix de timesaver pour le raid : Aura de précision donne +15 de puissance d'attaque à distance au groupe et au raid à 45 m.",
    "Aucun build n'a de talent de toucher : vise 8 % par le stuff (Survie : 3 % viennent de Pied sûr).",
    'Garde Morsure de serpent sur la cible en Précision : Recouvrement rapide te rend de la mana. Tir de précision coûte cher, garde Efficacité 5/5.',
    'Coups mortels profite sur tous les boss ; Improved Tracking seulement contre le type de créature suivi.',
    "Consommables : Flacon de sagesse distillée, Elixir of the Mongoose, Potion de mana majeure. En Survie : Flask of Natural Precision et Pierre à aiguiser élémentaire sur l'arme.",
    "Premières épiques au 60 repérées (sources non confirmées) : Gloomrunner's Ring, Omenfur Pelt, Spaulders of the King's Hunt, Wildkeeper's Cord. Crystalstring Hornbow ne bat pas encore Carabine de tireur d'élite endurci.",
    'Feindre la mort si tu prends la menace ; remets le familier en Defensive après.',
    'Les trois spés ont été affaiblies par les hotfixes des 4 et 7 décembre ; celui du 8 décembre a changé Summon Hawk, les attaques du familier et Guérison du familier. Revérifie les valeurs.',
  ],

  macros: [
    {
      titre: 'Pull : Tir automatique + familier',
      code: '#showtooltip Tir automatique\n/petattack\n/cast !Tir automatique',
      note: 'Le familier part pendant que ta première flèche vole.',
    },
    {
      titre: 'Tir des arcanes sans couper Tir automatique',
      code: '#showtooltip Tir des arcanes\n/cast !Tir automatique\n/cast Tir des arcanes',
      note: 'Même principe pour Morsure de serpent et Flèches multiples.',
    },
    {
      titre: 'Tous les cooldowns',
      code: '#showtooltip Tir rapide\n/cast Courroux bestial\n/cast Tir rapide\n/use 13\n/use 14',
      note: 'Retire la ligne Courroux bestial hors Maîtrise des bêtes.',
    },
    {
      titre: 'Soigner, ressusciter ou appeler le familier',
      code: '#showtooltip\n/cast [mod:alt] Ressusciter le familier; [nopet] Appel du familier; [@pet,dead] Ressusciter le familier; Guérison du familier',
      note: 'Alt force Ressusciter le familier.',
    },
    {
      titre: 'Intimidation sur la bonne cible',
      code: '#showtooltip Intimidation\n/petattack\n/cast Intimidation',
    },
    {
      titre: 'Feindre la mort propre',
      code: '#showtooltip Feindre la mort\n/stopattack\n/petpassive\n/petfollow\n/cast Feindre la mort',
      note: 'Remets le familier en Defensive ensuite.',
    },
    {
      titre: 'Attaque du raptor',
      code: '#showtooltip Attaque du raptor\n/startattack\n/petattack\n/cast Attaque du raptor',
    },
    {
      titre: 'Hawk ou Monkey',
      code: '#showtooltip\n/cast [mod:shift] Aspect of the Monkey; Aspect of the Hawk',
    },
    {
      titre: 'Cheetah ou Pack',
      code: '#showtooltip\n/cast [mod:shift] Aspect of the Pack; Aspect of the Cheetah',
    },
  ],
  addons: [
    {
      addon: 'Questie',
      pourquoi:
        'Quêtes sur la carte pendant le leveling (repère Classic, à confirmer sur Forever).',
    },
    {
      addon: 'Un timer de tir (swing timer)',
      pourquoi:
        'Pour placer tes sorts sans retarder Tir automatique (repère Classic, à confirmer sur Forever).',
    },
    {
      addon: 'Details!',
      pourquoi:
        'Mesurer tes dégâts et ta menace en donjon et en raid (repère Classic, à confirmer sur Forever).',
    },
  ],
  metiers:
    "En leveling : Dépeçage + Travail du cuir. Tu tues beaucoup de bêtes, les peaux servent à ton armure, tes carquois et sacs de munitions ; Camp Chair (Dépeçage) et Camp Tent (Travail du cuir, 5 % d'expérience reposée). Alternative pour l'or : Dépeçage + Minage. Au 60 : Travail du cuir (Cape changeante, Dawn Armor, Wildstalker's Legguards) + Ingénieur (Carabine de tireur d'élite endurci, la meilleure arme à distance pré-raid des trois spés, plus lunettes et munitions ; le meilleur métier PvP).",

  sources: [
    {
      nom: 'wowclassicforever.info, talents du chasseur',
      url: 'https://wowclassicforever.info/talent/hunter/',
    },
    {
      nom: 'classicwowforever.com, talents du chasseur',
      url: 'https://classicwowforever.com/talents/hunter/',
    },
    { nom: 'timesaver.gg, Hunter guide', url: 'https://timesaver.gg/guides/wow-forever/hunter' },
    {
      nom: 'timesaver.gg, Hunter leveling',
      url: 'https://timesaver.gg/guides/wow-forever/hunter/leveling',
    },
    {
      nom: 'timesaver.gg, Maîtrise des bêtes',
      url: 'https://timesaver.gg/guides/wow-forever/hunter/beast-mastery',
    },
    {
      nom: 'timesaver.gg, Précision',
      url: 'https://timesaver.gg/guides/wow-forever/hunter/marksmanship',
    },
    {
      nom: 'timesaver.gg, Survie',
      url: 'https://timesaver.gg/guides/wow-forever/hunter/survival',
    },
    {
      nom: 'timesaver.gg, Hunter pets',
      url: 'https://timesaver.gg/guides/wow-forever/hunter/pets',
    },
    {
      nom: 'timesaver.gg, Hunter races',
      url: 'https://timesaver.gg/guides/wow-forever/hunter/races',
    },
    {
      nom: 'timesaver.gg, Hunter macros',
      url: 'https://timesaver.gg/guides/wow-forever/hunter/macros',
    },
    {
      nom: 'timesaver.gg, Hunter professions',
      url: 'https://timesaver.gg/guides/wow-forever/hunter/professions',
    },
    {
      nom: 'timesaver.gg, leveling gear Maîtrise des bêtes',
      url: 'https://timesaver.gg/tools/wow-forever/leveling-gear/hunter/beast-mastery',
    },
    {
      nom: 'timesaver.gg, leveling gear Précision',
      url: 'https://timesaver.gg/tools/wow-forever/leveling-gear/hunter/marksmanship',
    },
    {
      nom: 'timesaver.gg, leveling gear Survie',
      url: 'https://timesaver.gg/tools/wow-forever/leveling-gear/hunter/survival',
    },
  ],
};
