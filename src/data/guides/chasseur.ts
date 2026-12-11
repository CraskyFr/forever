import type { GuideClasse } from './types';

const t = (name: string, max: number, icon: string) => ({ name, max, icon });

export const guide: GuideClasse = {
  slug: 'chasseur',
  nom: 'Chasseur',
  icone: 'classicon_hunter',
  roles: 'DPS distance',
  resume:
    "Monte en Beast Mastery : ton familier tank et fait l'essentiel des dégâts, Summon Hawk ajoute deux attaquants. Au 60, passe Marksmanship pour le raid (Trueshot Aura pour le groupe) ou Survival si tu aimes alterner tir et mêlée.",
  maj: '11 décembre 2026',

  plan: [
    {
      niveaux: '1-9',
      spe: 'Aucune',
      objectif:
        'Auto Shot et Serpent Sting, puis Raptor Strike quand le mob arrive. Concussive Shot dès le 8 pour le ralentir.',
    },
    {
      niveaux: '10',
      spe: 'Beast Mastery',
      objectif:
        "Quête Taming the Beast : premier familier. C'est le plus gros gain de puissance du leveling.",
    },
    {
      niveaux: '10-40',
      spe: 'Beast Mastery',
      objectif:
        'Deadly Aspects, Unleashed Fury, Summon Hawk au 25, Intimidation au 30, Bestial Wrath au 40.',
    },
    {
      niveaux: '40-60',
      spe: 'Beast Mastery + Marksmanship',
      objectif: 'Lethal Attacks, Careful Aim, Rapid Killing : build 32/14/5 au 60.',
    },
    {
      niveaux: '60',
      spe: 'Marksmanship (raid)',
      objectif:
        'Respec 7/39/5 pour Trueshot Aura et Sniper Shot ; 8 % de toucher par le stuff, aucun talent de toucher.',
    },
  ],
  conseilsRace:
    "Night Elf pour les dégâts : Elune's Light (+10 % de critique pendant 15 s) est le meilleur racial de l'Alliance, et le bonus profite aussi au familier. Human en alternative pour le PvP et le leveling : Will to Survive retire tous les étourdissements, Ruthless donne +1 % de critique. Dwarf (Artisan's Precision : +1 % de toucher, Big Game Hunter : +5 % de dégâts contre les bêtes) et High Order Skyborne (Wind Blessed : +2 % de hâte) restent valables. D'après timesaver, l'écart entre races est faible : prends celle qui te plaît.",

  arbres: [
    {
      id: 'betes',
      name: 'Beast Mastery',
      tiers: [
        [
          t('Deadly Aspects', 5, 'spell_nature_ravenform'),
          t('Endurance Training', 5, 'spell_nature_reincarnation'),
        ],
        [
          t('Focused Fire', 2, 'inv_weapon_crossbow_10'),
          t('Improved Aspect of the Monkey', 3, 'ability_hunter_aspectofthemonkey'),
          t('Improved Revive Pet', 2, 'ability_hunter_beastsoothe'),
        ],
        [
          t('Pathfinding', 2, 'ability_mount_jungletiger'),
          t('Bestial Swiftness', 1, 'ability_druid_dash'),
          t('Unleashed Fury', 5, 'ability_bullrush'),
        ],
        [
          t('Improved Mend Pet', 2, 'ability_hunter_mendpet'),
          t('Ferocity', 5, 'inv_misc_monsterclaw_04'),
          t('Summon Hawk', 1, 'ability_hunter_animalhandler'),
        ],
        [
          t('Spirit Bond', 2, 'ability_druid_demoralizingroar'),
          t('Intimidation', 1, 'ability_devour'),
          t('Bestial Discipline', 2, 'spell_nature_abolishmagic'),
        ],
        [t('Frenzy', 5, 'inv_misc_monsterclaw_03')],
        [t('Bestial Wrath', 1, 'ability_druid_ferociousbite')],
      ],
    },
    {
      id: 'precision',
      name: 'Marksmanship',
      tiers: [
        [
          t('Hawk Eye', 3, 'ability_townwatch'),
          t('Improved Concussive Shot', 5, 'spell_frost_stun'),
          t('Lethal Attacks', 5, 'ability_searingarrow'),
        ],
        [
          t('Improved Stings', 3, 'ability_hunter_quickshot'),
          t('Efficiency', 5, 'spell_frost_wizardmark'),
          t('Careful Aim', 5, 'ability_hunter_zenarchery'),
        ],
        [
          t('Rapid Killing', 2, 'ability_hunter_rapidkilling'),
          t('Improved Arcane Shot', 5, 'ability_impalingbolt'),
          t('Lone Wolf', 1, 'ability_mount_whitedirewolf'),
        ],
        [t('Trueshot Aura', 1, 'ability_trueshot'), t('Mortal Shots', 5, 'ability_piercedamage')],
        [
          t('Rapid Recuperation', 2, 'ability_hunter_rapidregeneration'),
          t('Barrage', 3, 'ability_upgrademoonglaive'),
          t('Scatter Shot', 1, 'ability_golemstormbolt'),
        ],
        [t('Ranged Weapon Specialization', 5, 'inv_weapon_rifle_06')],
        [t('Sniper Shot', 1, 'hunter_pvp_snipershot')],
      ],
    },
    {
      id: 'survie',
      name: 'Survival',
      tiers: [
        [
          t('Improved Tracking', 5, 'inv_misc_head_dragon_black'),
          t('Deflection', 5, 'ability_parry'),
        ],
        [
          t('Entrapment', 5, 'spell_nature_stranglevines'),
          t('Savage Strikes', 2, 'ability_racial_bloodrage'),
          t('Survivalist', 5, 'spell_shadow_twilight'),
          t('Improved Wing Clip', 3, 'ability_rogue_trip'),
        ],
        [
          t('Clever Traps', 2, 'spell_nature_timestop'),
          t('Surefooted', 3, 'ability_kick'),
          t('Deterrence', 1, 'ability_whirlwind'),
        ],
        [
          t('Survival Tactics', 2, 'ability_ensnare'),
          t("Predator's Edge", 5, 'ability_dualwield'),
          t('Counterattack', 1, 'ability_warrior_challange'),
        ],
        [
          t('Resourcefulness', 2, 'ability_hunter_resourcefulness'),
          t('Expose Prey', 2, 'ability_hunter_swiftstrike'),
          t("Survivalist's Discipline", 2, 'ability_hunter_mastertactitian'),
          t('Strider Kick', 1, 'ability_hunter_pet_tallstrider'),
        ],
        [t('Lightning Reflexes', 5, 'spell_nature_invisibilty')],
        [t('Lacerating Strikes', 1, 'ability_gouge')],
      ],
    },
  ],

  builds: [
    {
      titre: 'Niveaux 10-60 : Beast Mastery (32/14/5)',
      intro:
        "Le build de leveling principal de timesaver. Le familier tank, Summon Hawk ajoute des dégâts, Bestial Wrath au 40. L'ordre 10-40 est celui donné par la source ; pour 41-60, elle ne donne que les rangs finaux.",
      source: {
        nom: 'timesaver.gg, Hunter leveling',
        url: 'https://timesaver.gg/guides/wow-forever/hunter/leveling',
      },
      etapes: [
        { levels: '10-14', picks: [{ talent: 'Deadly Aspects', points: 5 }] },
        { levels: '15-16', picks: [{ talent: 'Improved Revive Pet', points: 2 }] },
        { levels: '17-18', picks: [{ talent: 'Focused Fire', points: 2 }] },
        { levels: '19', picks: [{ talent: 'Endurance Training', points: 1 }] },
        { levels: '20', picks: [{ talent: 'Bestial Swiftness', points: 1 }] },
        { levels: '21-22', picks: [{ talent: 'Pathfinding', points: 2 }] },
        { levels: '23-24', picks: [{ talent: 'Unleashed Fury', points: 2 }] },
        { levels: '25', picks: [{ talent: 'Summon Hawk', points: 1 }] },
        { levels: '26-28', picks: [{ talent: 'Unleashed Fury', points: 3 }] },
        { levels: '29', picks: [{ talent: 'Ferocity', points: 1 }] },
        { levels: '30', picks: [{ talent: 'Intimidation', points: 1 }] },
        { levels: '31-32', picks: [{ talent: 'Bestial Discipline', points: 2 }] },
        { levels: '33-36', picks: [{ talent: 'Ferocity', points: 4 }] },
        { levels: '37-39', picks: [{ talent: 'Frenzy', points: 3 }] },
        { levels: '40', picks: [{ talent: 'Bestial Wrath', points: 1 }] },
        {
          levels: '41-60',
          note: "ordre non donné par la source : Marksmanship d'abord (le plus de dégâts), puis Frenzy et Improved Tracking",
          picks: [
            { talent: 'Lethal Attacks', points: 5 },
            { talent: 'Careful Aim', points: 5 },
            { talent: 'Improved Stings', points: 2 },
            { talent: 'Rapid Killing', points: 2 },
            { talent: 'Frenzy', points: 1 },
            { talent: 'Improved Tracking', points: 5 },
          ],
        },
      ],
    },
    {
      titre: 'Niveaux 10-59 : Beast Mastery variante (33/17/0)',
      intro:
        "La variante de timesaver, avec l'ordre complet point par point : Frenzy au max et Trueshot Aura au 56, sans Survival.",
      source: {
        nom: 'timesaver.gg, Hunter leveling',
        url: 'https://timesaver.gg/guides/wow-forever/hunter/leveling',
      },
      etapes: [
        { levels: '10-14', picks: [{ talent: 'Deadly Aspects', points: 5 }] },
        { levels: '15-16', picks: [{ talent: 'Improved Revive Pet', points: 2 }] },
        { levels: '17-18', picks: [{ talent: 'Focused Fire', points: 2 }] },
        { levels: '19', picks: [{ talent: 'Endurance Training', points: 1 }] },
        { levels: '20', picks: [{ talent: 'Bestial Swiftness', points: 1 }] },
        { levels: '21-22', picks: [{ talent: 'Pathfinding', points: 2 }] },
        { levels: '23-24', picks: [{ talent: 'Unleashed Fury', points: 2 }] },
        { levels: '25', picks: [{ talent: 'Summon Hawk', points: 1 }] },
        { levels: '26-28', picks: [{ talent: 'Unleashed Fury', points: 3 }] },
        { levels: '29', picks: [{ talent: 'Ferocity', points: 1 }] },
        { levels: '30', picks: [{ talent: 'Intimidation', points: 1 }] },
        { levels: '31-32', picks: [{ talent: 'Bestial Discipline', points: 2 }] },
        { levels: '33-36', picks: [{ talent: 'Ferocity', points: 4 }] },
        { levels: '37-39', picks: [{ talent: 'Frenzy', points: 3 }] },
        { levels: '40', picks: [{ talent: 'Bestial Wrath', points: 1 }] },
        { levels: '41-43', picks: [{ talent: 'Hawk Eye', points: 3 }] },
        { levels: '44-45', picks: [{ talent: 'Lethal Attacks', points: 2 }] },
        { levels: '46-50', picks: [{ talent: 'Careful Aim', points: 5 }] },
        { levels: '51-52', picks: [{ talent: 'Rapid Killing', points: 2 }] },
        { levels: '53-55', picks: [{ talent: 'Efficiency', points: 3 }] },
        { levels: '56', picks: [{ talent: 'Trueshot Aura', points: 1 }] },
        { levels: '57-58', picks: [{ talent: 'Frenzy', points: 2 }] },
        { levels: '59', picks: [{ talent: 'Lethal Attacks', points: 1 }] },
      ],
    },
    {
      titre: 'Niveau 60 : Marksmanship raid et donjons (7/39/5)',
      intro:
        "Le choix de timesaver pour le raid : Trueshot Aura pour le groupe, Sniper Shot, Mortal Shots. Garde le familier sorti : Focused Fire bat Lone Wolf pour l'instant.",
      source: {
        nom: 'timesaver.gg, Marksmanship',
        url: 'https://timesaver.gg/guides/wow-forever/hunter/marksmanship',
      },
      etapes: [
        {
          levels: '60',
          note: 'respec complet, rangée par rangée',
          picks: [
            { talent: 'Lethal Attacks', points: 5 },
            { talent: 'Improved Stings', points: 3 },
            { talent: 'Efficiency', points: 5 },
            { talent: 'Careful Aim', points: 5 },
            { talent: 'Rapid Killing', points: 2 },
            { talent: 'Improved Arcane Shot', points: 5 },
            { talent: 'Trueshot Aura', points: 1 },
            { talent: 'Mortal Shots', points: 5 },
            { talent: 'Rapid Recuperation', points: 2 },
            { talent: 'Ranged Weapon Specialization', points: 5 },
            { talent: 'Sniper Shot', points: 1 },
            { talent: 'Deadly Aspects', points: 5 },
            { talent: 'Focused Fire', points: 2 },
            { talent: 'Improved Tracking', points: 5 },
          ],
        },
      ],
    },
    {
      titre: 'Niveau 60 : Survival raid (0/20/31)',
      intro:
        'Classé S en DPS par timesaver. Tu tires à distance et places Mongoose Bite au corps à corps avec une arme à deux mains. Gourmand en mana.',
      source: {
        nom: 'timesaver.gg, Survival',
        url: 'https://timesaver.gg/guides/wow-forever/hunter/survival',
      },
      etapes: [
        {
          levels: '60',
          note: 'respec complet, rangée par rangée',
          picks: [
            { talent: 'Improved Tracking', points: 5 },
            { talent: 'Savage Strikes', points: 2 },
            { talent: 'Survivalist', points: 3 },
            { talent: 'Clever Traps', points: 2 },
            { talent: 'Surefooted', points: 3 },
            { talent: "Predator's Edge", points: 5 },
            { talent: 'Resourcefulness', points: 2 },
            { talent: 'Expose Prey', points: 2 },
            { talent: "Survivalist's Discipline", points: 1 },
            { talent: 'Lightning Reflexes', points: 5 },
            { talent: 'Lacerating Strikes', points: 1 },
            { talent: 'Lethal Attacks', points: 5 },
            { talent: 'Improved Stings', points: 3 },
            { talent: 'Careful Aim', points: 5 },
            { talent: 'Improved Arcane Shot', points: 2 },
            { talent: 'Trueshot Aura', points: 1 },
            { talent: 'Mortal Shots', points: 4 },
          ],
        },
      ],
    },
    {
      titre: 'Niveau 60 : Beast Mastery raid et donjons (31/20/0)',
      intro:
        'Le build 60 de la page Beast Mastery : Bestial Wrath et Frenzy au max, plus Trueshot Aura et Mortal Shots en Marksmanship.',
      source: {
        nom: 'timesaver.gg, Beast Mastery',
        url: 'https://timesaver.gg/guides/wow-forever/hunter/beast-mastery',
      },
      etapes: [
        {
          levels: '60',
          note: 'respec complet, rangée par rangée',
          picks: [
            { talent: 'Deadly Aspects', points: 5 },
            { talent: 'Endurance Training', points: 3 },
            { talent: 'Focused Fire', points: 2 },
            { talent: 'Bestial Swiftness', points: 1 },
            { talent: 'Unleashed Fury', points: 5 },
            { talent: 'Ferocity', points: 5 },
            { talent: 'Summon Hawk', points: 1 },
            { talent: 'Intimidation', points: 1 },
            { talent: 'Bestial Discipline', points: 2 },
            { talent: 'Frenzy', points: 5 },
            { talent: 'Bestial Wrath', points: 1 },
            { talent: 'Lethal Attacks', points: 5 },
            { talent: 'Improved Stings', points: 3 },
            { talent: 'Careful Aim', points: 5 },
            { talent: 'Rapid Killing', points: 2 },
            { talent: 'Trueshot Aura', points: 1 },
            { talent: 'Mortal Shots', points: 4 },
          ],
        },
      ],
    },
  ],

  paliers: [
    {
      niveaux: '1-9',
      sorts:
        "Track Beasts (1), Serpent Sting et Aspect of the Monkey (4), Hunter's Mark et Arcane Shot (6), Concussive Shot et Raptor Strike (8)",
      utiliser:
        'Auto Shot + Serpent Sting, recule pendant que le mob approche, finis avec Raptor Strike. Concussive Shot pour tirer plus longtemps.',
      achats:
        'Hornwood Recurve Bow chez le vendeur (niveau 3). Flèches chez les vendeurs General Goods. Un carquois prend une place de sac.',
    },
    {
      niveaux: '10-19',
      sorts:
        'Taming the Beast (Tame Beast, Feed Pet, Beast Training), Aspect of the Hawk (10) ; Mend Pet, Wing Clip (12) ; Eyes of the Beast, Scare Beast (14) ; Mongoose Bite, Immolation Trap (16) ; Multi-Shot (18)',
      utiliser:
        'Familier en premier, un mob à la fois ; envoie-le sur le suivant pendant que tu loots. Multi-Shot à partir de deux mobs.',
      achats:
        "Hickory Shortbow chez le vendeur (11). Nourriture du familier (Beast Lore indique ce qu'il mange). Flèches de meilleur rang au fil des niveaux.",
    },
    {
      niveaux: '20-29',
      sorts:
        'Disengage, Freezing Trap, Aspect of the Cheetah, Aimed Shot (20) ; Scorpid Sting, Beast Lore, Rapid Fire (22-26) ; Frost Trap (28)',
      utiliser:
        'Aimed Shot pendant que le familier court, puis à chaque recharge (partagée avec Multi-Shot). Aspect of the Cheetah pour voyager avant la monture.',
      achats:
        "Raptor's End (quête Ormer's Revenge, Wetlands, 22). Munitions et nourriture en stock avant chaque sortie.",
    },
    {
      niveaux: '30-39',
      sorts:
        'Feign Death, Aspect of the Beast (30) ; Flare, Viper Sting, Explosive Trap (32-36) ; Trueshot Aura si talent',
      utiliser:
        'Feign Death pour annuler un mauvais pull. Explosive Trap à chaque recharge en AoE dès le 34.',
      achats:
        "Master Hunter's Bow (Big Game Hunter, Stranglethorn Vale) : quête difficile, prévue pour le 43.",
    },
    {
      niveaux: '40-60',
      sorts:
        'Volley, Aspect of the Pack (40) ; Aspect of the Wild, Sniper Shot (46-48) ; derniers rangs au 60',
      utiliser:
        'Volley sur les gros packs (recharge de 30 s depuis le hotfix du 4 décembre). Bestial Wrath et Rapid Fire pour les élites.',
      achats:
        "Monture (repère Classic, à confirmer : 40). Arme à distance de donjon : Baelog's Shortbow, Arch of the Covenant, Megashot Rifle.",
    },
  ],
  quetes: [
    {
      niveau: '10',
      quete: 'Taming the Beast',
      detail:
        "Chez le maître des chasseurs de ta zone de départ. Apprivoise trois bêtes avec le Taming Rod ; la dernière remise t'apprend Tame Beast, Feed Pet et Beast Training.",
    },
    {
      niveau: '14',
      quete: 'Cozy Sleeping Bag',
      detail: "Quête qui donne un bonus d'expérience cumulable (d'après timesaver).",
    },
    {
      niveau: '22',
      quete: "Ormer's Revenge (Wetlands)",
      detail: "Récompense : Raptor's End, l'arc de l'Alliance de ce palier.",
    },
    {
      niveau: '28 (prévue 43)',
      quete: 'Big Game Hunter (Stranglethorn Vale)',
      detail: "Récompense : Master Hunter's Bow. Difficile : attends plutôt d'avoir le niveau.",
    },
  ],

  rotations: [
    {
      titre: 'Solo (Beast Mastery)',
      etapes: [
        "Hunter's Mark et envoie le familier en même temps.",
        'Serpent Sting quand le familier a frappé.',
        'Aimed Shot pendant que le familier court, puis à chaque recharge.',
        'Summon Hawk si moins de deux faucons, assez de mana et un mob qui dure.',
        'Arcane Shot à la place si deux faucons sont sortis, mana basse ou mob mort en 12 s environ.',
        'Auto Shot en continu ; Intimidation pour un étourdissement ou plus de menace du familier.',
        'Bestial Wrath et Rapid Fire pour les élites et les gros pulls.',
      ],
      note: 'Arrête de lancer des sorts sous 30 % de vie du mob : Auto Shot et le familier finissent, ta mana remonte.',
    },
    {
      titre: 'AoE (leveling)',
      etapes: [
        'Familier en premier pour la menace.',
        'Multi-Shot à partir de deux mobs (recharge partagée avec Aimed Shot).',
        'Explosive Trap à chaque recharge dès le 34.',
        'Volley sur les gros packs dès le 40 (recharge 30 s).',
      ],
      note: 'Le familier tient mal la menace sur plusieurs mobs : tue-les un par un quand tu peux.',
    },
    {
      titre: 'Groupe et raid (Marksmanship)',
      etapes: [
        "Hunter's Mark sur la cible.",
        'Serpent Sting gardé en place (Rapid Recuperation rend de la mana).',
        'Arcane Shot dès que prêt.',
        'Aimed Shot à chaque recharge, puis Sniper Shot.',
        'Auto Shot entre les deux ; Rapid Fire sur les boss.',
      ],
      note: "Tu prends facilement la menace : laisse le tank et le familier taper d'abord, Feign Death si un mob se tourne vers toi.",
    },
    {
      titre: 'Survival (tir et mêlée)',
      etapes: [
        "Hunter's Mark, puis familier.",
        'Serpent Sting et Arcane Shot.',
        'Immolation Trap à tes pieds si le mob ne meurt pas vite.',
        'Mongoose Bite dès que possible.',
        'Raptor Strike à chaque recharge.',
        'Recule et tire.',
      ],
      note: 'En mêlée, les critiques arrachent la menace au familier. Garde Wing Clip, Frost Trap et Feign Death prêts.',
    },
  ],
  stats: [
    {
      contexte: 'Marksmanship et Beast Mastery',
      ordre:
        "Dégâts de l'arme à distance > Toucher (8 %) > Agilité > Critique > Intelligence > Esprit (leveling) > Endurance",
    },
    {
      contexte: 'Survival',
      ordre:
        "Dégâts de l'arme > Agilité > Critique > Intelligence > Force > Esprit > Endurance ; 8 % de toucher dont 3 % par Surefooted",
    },
    {
      contexte: 'Résumé timesaver',
      ordre:
        "Toucher jusqu'à 8 %, puis Critique, Hâte, Agilité, Intelligence (la page Beast Mastery se contredit sur cet ordre)",
    },
  ],

  stuff: [
    {
      tranche: '10-19',
      pieces: [
        {
          emplacement: 'Arme à distance',
          objet:
            'Militia Bow (quête Rare Books, Elwynn Forest), puis Calibrated Blunderbuss (Old Ironforge Incursion, The Hall of Thanes)',
        },
        {
          emplacement: 'Arme',
          objet:
            'Balanced Fighting Stick (WANTED: Hogger), puis Piercing Axe (Red Silk Bandanas, The Deadmines)',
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
            'Driving Gloves (Operation Recombobulation, Dun Morogh), puis Flamefist Grips (The Hall of Thanes)',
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
            'Venomstrike (Wailing Caverns, Lord Serpentis), puis Fallenroot Longbow (Blackfathom Deeps)',
        },
        { emplacement: 'Arme', objet: 'Impaling Harpoon (The Deadmines, Captain Greenskin)' },
        { emplacement: 'Torse', objet: 'Tunic of Westfall (The Defias Brotherhood)' },
        {
          emplacement: 'Jambes',
          objet: 'Leggings of the Fang (Wailing Caverns), puis Worgpelt Leggings (Shadowfang Keep)',
        },
        { emplacement: 'Mains', objet: 'Gloves of the Fang (Wailing Caverns)' },
        { emplacement: 'Pieds', objet: 'Footpads of the Fang (Wailing Caverns)' },
        { emplacement: 'Épaules', objet: "Serpent's Shoulders (Wailing Caverns)" },
        {
          emplacement: 'Bijou',
          objet: "Lookie's Spyglass (The Deadmines), puis Roogug's Severed Head (Razorfen Kraul)",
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
          objet: 'Armor Piercer (Razorfen Kraul), puis Felbough Arm (City of Dalaran)',
        },
        { emplacement: 'Tête', objet: "Humbert's Helm (Dun Garok Rifleman, Hillsbrad Foothills)" },
        { emplacement: 'Torse', objet: 'Garb of Florid Feathers (Excavation Site: Wetlands)' },
        { emplacement: 'Jambes', objet: 'Triprunner Dungarees (The Grand Betrayal, Gnomeregan)' },
        {
          emplacement: 'Mains',
          objet: 'Defias Jailbreakers (The Stockade), puis Tiger Hunter Gloves (Tiger Mastery)',
        },
        { emplacement: 'Dos', objet: "Explorer's League Dustcover (Prehistoric Prism)" },
        {
          emplacement: 'Anneau',
          objet: 'Seal of Wrynn (An Audience with the King, Stormwind City)',
        },
      ],
    },
    {
      tranche: '40-49',
      pieces: [
        {
          emplacement: 'Arme à distance',
          objet: "Baelog's Shortbow (Uldaman), puis Arch of the Covenant (Zul'Farrak)",
        },
        { emplacement: 'Arme', objet: "Eyegouger (Zul'Farrak, Sergeant Bly)" },
        { emplacement: 'Tête', objet: "Raging Berserker's Helm (Scarlet Monastery, Herod)" },
        {
          emplacement: 'Torse',
          objet: "Intrepid Explorer's Chainmail (Ironforge), puis Dawnrider's Chestpiece (Feralas)",
        },
        {
          emplacement: 'Jambes',
          objet:
            'Undertow Legguards (Stranglethorn Vale), puis Infernal Trickster Leggings (Maraudon)',
        },
        { emplacement: 'Mains', objet: 'Scarlet Gauntlets (Scarlet Monastery)' },
        { emplacement: 'Poignets', objet: 'Duracin Bracers (Power Stones, Uldaman)' },
        { emplacement: 'Dos', objet: 'Darktide Cape (Keep An Eye Out, Stranglethorn Vale)' },
      ],
    },
    {
      tranche: '50-59',
      pieces: [
        {
          emplacement: 'Arme à distance',
          objet: 'Megashot Rifle (Maraudon), puis Blackcrow (Blackrock Spire)',
        },
        { emplacement: 'Arme', objet: 'Flameslash Crescent (Blackmaw Hold)' },
        { emplacement: 'Tête', objet: "Helm of Exile (Jammal'an the Prophet)" },
        {
          emplacement: 'Torse',
          objet:
            'Cutthroat Chestguard (Alcaz Prison), puis Savage Gladiator Chain (Blackrock Depths)',
        },
        { emplacement: 'Mains', objet: 'Gauntlets of Elements (Blackrock Spire)' },
        { emplacement: 'Pieds', objet: 'Fleetfoot Greaves (Blackrock Depths)' },
        {
          emplacement: 'Anneau',
          objet: 'Blackstone Ring (Maraudon), Ring of Demonic Guile (Dire Maul)',
        },
        {
          emplacement: 'Bijou',
          objet:
            'Cleansed Vilebranch Medallion (Saving Sharpbeak), Devilsaur Tooth (The Green Drake)',
        },
      ],
    },
  ],
  bis60: [
    { emplacement: 'Tête', objet: 'Mask of the Unforgiven (Stratholme)' },
    { emplacement: 'Cou', objet: 'Pendant of Celerity (Blackrock Spire, Lord Valthalak)' },
    {
      emplacement: 'Épaules',
      objet: 'Truestrike Shoulders (Blackrock Spire, Pyroguard Emberseer)',
    },
    { emplacement: 'Dos', objet: 'Shifting Cloak (Leatherworking)' },
    { emplacement: 'Torse', objet: 'Dawn Armor (Leatherworking)' },
    { emplacement: 'Poignets', objet: 'Slashclaw Bracers (Blackrock Spire, Halycon)' },
    { emplacement: 'Mains', objet: "Voone's Vice Grips (quête Maxwell's Mission)" },
    { emplacement: 'Taille', objet: 'Warpwood Binding (Dire Maul, Tendris Warpwood)' },
    { emplacement: 'Jambes', objet: "Wildstalker's Legguards (Leatherworking)" },
    { emplacement: 'Pieds', objet: 'Windreaver Greaves (Scholomance, Kirtonos the Herald)' },
    { emplacement: 'Anneau 1', objet: 'Ring of Demonic Guile (Dire Maul, Alzzin the Wildshaper)' },
    { emplacement: 'Anneau 2', objet: "Venomvessel Ring (The Shaper's Terrace, Venomridge)" },
    { emplacement: 'Bijou 1', objet: "Smolderweb's Eye (Blackrock Spire, Mother Smolderweb)" },
    { emplacement: 'Bijou 2', objet: 'Frozen Heart of the Mountain (Enchanting)' },
    { emplacement: 'Arme', objet: "Beastslayer's Trident (quête Mapping the Way Forward)" },
    { emplacement: 'Arme à distance', objet: 'Core Marksman Rifle (Engineering)' },
  ],

  raid: [
    "Marksmanship est le choix de timesaver pour le raid : Trueshot Aura donne +15 de puissance d'attaque à distance au groupe et au raid à 45 m.",
    "Aucun build n'a de talent de toucher : vise 8 % par le stuff (Survival : 3 % viennent de Surefooted).",
    'Garde Serpent Sting sur la cible en Marksmanship : Rapid Recuperation te rend de la mana. Sniper Shot coûte cher, garde Efficiency 5/5.',
    'Mortal Shots profite sur tous les boss ; Improved Tracking seulement contre le type de créature suivi.',
    "Consommables : Flask of Distilled Wisdom, Elixir of the Mongoose, Major Mana Potion. En Survival : Flask of Natural Precision et Elemental Sharpening Stone sur l'arme.",
    "Premières épiques au 60 repérées (sources non confirmées) : Gloomrunner's Ring, Omenfur Pelt, Spaulders of the King's Hunt, Wildkeeper's Cord. Crystalstring Hornbow ne bat pas encore Core Marksman Rifle.",
    'Feign Death si tu prends la menace ; remets le familier en Defensive après.',
    'Les trois spés ont été affaiblies par les hotfixes des 4 et 7 décembre ; celui du 8 décembre a changé Summon Hawk, les attaques du familier et Mend Pet. Revérifie les valeurs.',
  ],

  macros: [
    {
      titre: 'Pull : Auto Shot + familier',
      code: '#showtooltip Auto Shot\n/petattack\n/cast !Auto Shot',
      note: 'Le familier part pendant que ta première flèche vole.',
    },
    {
      titre: 'Arcane Shot sans couper Auto Shot',
      code: '#showtooltip Arcane Shot\n/cast !Auto Shot\n/cast Arcane Shot',
      note: 'Même principe pour Serpent Sting et Multi-Shot.',
    },
    {
      titre: 'Tous les cooldowns',
      code: '#showtooltip Rapid Fire\n/cast Bestial Wrath\n/cast Rapid Fire\n/use 13\n/use 14',
      note: 'Retire la ligne Bestial Wrath hors Beast Mastery.',
    },
    {
      titre: 'Soigner, ressusciter ou appeler le familier',
      code: '#showtooltip\n/cast [mod:alt] Revive Pet; [nopet] Call Pet; [@pet,dead] Revive Pet; Mend Pet',
      note: 'Alt force Revive Pet.',
    },
    {
      titre: 'Intimidation sur la bonne cible',
      code: '#showtooltip Intimidation\n/petattack\n/cast Intimidation',
    },
    {
      titre: 'Feign Death propre',
      code: '#showtooltip Feign Death\n/stopattack\n/petpassive\n/petfollow\n/cast Feign Death',
      note: 'Remets le familier en Defensive ensuite.',
    },
    {
      titre: 'Raptor Strike',
      code: '#showtooltip Raptor Strike\n/startattack\n/petattack\n/cast Raptor Strike',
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
        'Pour placer tes sorts sans retarder Auto Shot (repère Classic, à confirmer sur Forever).',
    },
    {
      addon: 'Details!',
      pourquoi:
        'Mesurer tes dégâts et ta menace en donjon et en raid (repère Classic, à confirmer sur Forever).',
    },
  ],
  metiers:
    "En leveling : Skinning + Leatherworking. Tu tues beaucoup de bêtes, les peaux servent à ton armure, tes carquois et sacs de munitions ; Camp Chair (Skinning) et Camp Tent (Leatherworking, 5 % d'expérience reposée). Alternative pour l'or : Skinning + Mining. Au 60 : Leatherworking (Shifting Cloak, Dawn Armor, Wildstalker's Legguards) + Engineering (Core Marksman Rifle, la meilleure arme à distance pré-raid des trois spés, plus lunettes et munitions ; le meilleur métier PvP).",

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
      nom: 'timesaver.gg, Beast Mastery',
      url: 'https://timesaver.gg/guides/wow-forever/hunter/beast-mastery',
    },
    {
      nom: 'timesaver.gg, Marksmanship',
      url: 'https://timesaver.gg/guides/wow-forever/hunter/marksmanship',
    },
    {
      nom: 'timesaver.gg, Survival',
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
      nom: 'timesaver.gg, leveling gear Beast Mastery',
      url: 'https://timesaver.gg/tools/wow-forever/leveling-gear/hunter/beast-mastery',
    },
    {
      nom: 'timesaver.gg, leveling gear Marksmanship',
      url: 'https://timesaver.gg/tools/wow-forever/leveling-gear/hunter/marksmanship',
    },
    {
      nom: 'timesaver.gg, leveling gear Survival',
      url: 'https://timesaver.gg/tools/wow-forever/leveling-gear/hunter/survival',
    },
  ],
};
