import type { GuideClasse } from './types';

// Guide du guerrier (Alliance) pour WoW Forever, patch 1.60.1, données du 11 décembre 2026.
// Arbres : wowclassicforever.info (paliers, rangs, icônes) recoupé avec classicwowforever.com (ordre dans la rangée).
// Builds, rotations, stats, stuff : timesaver.gg (guides guerrier mis à jour du 4 au 10 décembre 2026).
const t = (name: string, max: number, icon: string) => ({ name, max, icon });
const pas = (levels: string, talent: string, points: number, note?: string) => ({
  levels,
  picks: [{ talent, points }],
  note,
});

const timesaver = (page: string) => ({
  nom: `timesaver.gg : ${page}`,
  url: `https://timesaver.gg/guides/wow-forever/warrior${page === 'guide guerrier' ? '' : '/' + page}`,
});

export const guide: GuideClasse = {
  slug: 'guerrier',
  nom: 'Guerrier',
  icone: 'classicon_warrior',
  roles: 'Tank, DPS mêlée',
  resume:
    'Monte en Protection (10/10/31) : les blocages, esquives et parades te donnent de la Rage et tu encaisses bien mieux en solo. Au 60, respécialise-toi en Fury (17/34/0) pour le DPS de raid ou garde la Protection (4/15/32) pour tanker.',
  maj: '11 décembre 2026',

  plan: [
    {
      niveaux: '1-10',
      spe: 'Pas de talents',
      objectif:
        'Battle Stance, Charge et Rend. Au 10 : quête de classe pour Defensive Stance, Sunder Armor et Taunt.',
    },
    {
      niveaux: '10-25',
      spe: 'Protection',
      objectif:
        'Shield Specialization, Improved Revenge, Master of Defense. Vanguard au 25 : Charge sans quitter Defensive Stance.',
    },
    {
      niveaux: '25-40',
      spe: 'Protection',
      objectif:
        'Concussion Blow au 30, Bastion au 35, Shield Slam au 40. Quête de Berserker Stance au 30.',
    },
    {
      niveaux: '40-60',
      spe: 'Protection (ou Fury en groupe)',
      objectif:
        'Fin du 10/10/31. Passe en Fury seulement avec deux bonnes armes et, idéalement, un soigneur.',
    },
    {
      niveaux: '60',
      spe: 'Fury ou Protection',
      objectif:
        'Respec : Fury 17/34/0 pour le DPS de raid, Protection 4/15/32 pour tanker. Pré-raid BiS, puis Onyxia, Barrow Deeps et Hyjal Summit.',
    },
  ],
  conseilsRace:
    "Toutes les races peuvent être guerrier. Côté Alliance, Night Elf est le premier choix de timesaver : Elune's Light donne 10 % de crit pendant 15 s, Quickness 1 % d'esquive et 2 % de vitesse. High Order Skyborne est juste derrière avec Wind Blessed, 2 % de hâte permanente. Human (Ruthless, 1 % de crit, et Will to Survive contre les étourdissements) et Dwarf (Artisan's Precision, 1 % de toucher, et Stoneform) se valent. Pour tanker, Dwarf est une très bonne option (toucher et Stoneform). Gnome est le choix PvP (Escape Artist, 5 % de Rage max). L'écart reste petit face au stuff et aux talents : prends la race qui te plaît, on ne peut pas la changer.",

  arbres: [
    {
      id: 'armes',
      name: 'Armes',
      tiers: [
        [
          t('Improved Heroic Strike', 3, 'ability_rogue_ambush'),
          t('Deflection', 5, 'ability_parry'),
          t('Improved Rend', 3, 'ability_gouge'),
        ],
        [
          t('Improved Charge', 2, 'ability_warrior_charge'),
          t('Improved Tactical Mastery', 3, 'spell_nature_enchantarmor'),
          t('Improved Overpower', 2, 'inv_sword_05'),
        ],
        [
          t('Anger Management', 1, 'spell_holy_blessingofstamina'),
          t('Deep Wounds', 3, 'ability_backstab'),
        ],
        [
          t('Spearing Strike', 1, 'inv_spear_01'),
          t('Two-Handed Weapon Specialization', 3, 'inv_axe_09'),
          t('Impale', 2, 'ability_searingarrow'),
        ],
        [
          t('Bloodthrill', 2, 'inv_sword_01'),
          t('Sweeping Strikes', 1, 'ability_rogue_slicedice'),
          t('Weaponmaster', 5, 'garrison_weaponupgrade'),
        ],
        [
          t('Improved Slam', 2, 'ability_warrior_decisivestrike'),
          t('Improved Hamstring', 3, 'ability_shockwave'),
        ],
        [t('Mortal Strike', 1, 'ability_warrior_savageblow')],
      ],
    },
    {
      id: 'fureur',
      name: 'Fureur',
      tiers: [
        [t('Booming Voice', 5, 'spell_nature_purge'), t('Cruelty', 5, 'ability_rogue_eviscerate')],
        [
          t('Lingering Rage', 5, 'ability_warrior_secondwind'),
          t('Unbridled Wrath', 5, 'spell_nature_stoneclawtotem'),
        ],
        [
          t('Furious Precision', 3, 'ability_warrior_incite'),
          t('Piercing Howl', 1, 'spell_shadow_deathscream'),
          t('Blood Craze', 3, 'spell_shadow_summonimp'),
          t('Enrage', 5, 'spell_shadow_unholyfrenzy'),
        ],
        [
          t('Dual Wield Specialization', 5, 'ability_dualwield'),
          t('Reckless Swings', 1, 'ability_warrior_bloodfrenzy'),
          t('Improved Execute', 2, 'inv_sword_48'),
        ],
        [
          t('Improved Berserker Rage', 2, 'spell_nature_ancestralguardian'),
          t('Death Wish', 1, 'spell_shadow_deathpact'),
          t('Gore Drinker', 2, 'racial_troll_berserk'),
          t('Improved Intercept', 2, 'ability_rogue_sprint'),
        ],
        [t('Improved Whirlwind', 2, 'ability_whirlwind'), t('Flurry', 3, 'ability_ghoulfrenzy')],
        [t('Bloodthirst', 1, 'spell_nature_bloodlust')],
      ],
    },
    {
      id: 'protection',
      name: 'Protection',
      tiers: [
        [
          t('Improved Bloodrage', 2, 'ability_racial_bloodrage'),
          t('Shield Specialization', 5, 'inv_shield_06'),
          t('Iron Will', 5, 'spell_magic_magearmor'),
        ],
        [
          t('Anticipation', 5, 'spell_nature_mirrorimage'),
          t('Improved Revenge', 3, 'ability_warrior_revenge'),
          t('Improved Thunder Clap', 3, 'ability_thunderclap'),
        ],
        [
          t('Last Stand', 1, 'spell_holy_ashestoashes'),
          t('Master of Defense', 2, 'ability_warrior_shieldguard'),
          t('Improved Disarm', 3, 'ability_warrior_disarm'),
          t('Defiance', 3, 'ability_warrior_innerrage'),
        ],
        [
          t('Improved Sunder Armor', 3, 'ability_warrior_sunder'),
          t('Vanguard', 1, 'ability_warrior_shieldcharge'),
          t('Improved Shield Bash', 2, 'ability_warrior_shieldbash'),
        ],
        [
          t('Improved Shield Wall', 2, 'ability_warrior_shieldwall'),
          t('Concussion Blow', 1, 'ability_thunderbolt'),
          t('Focused Rage', 3, 'ability_warrior_focusedrage'),
        ],
        [t('Bastion', 5, 'inv_shield_04')],
        [t('Shield Slam', 1, 'inv_shield_05')],
      ],
    },
  ],

  builds: [
    {
      titre: 'Niveaux 10-60 : Protection (10/10/31)',
      intro:
        'Le build de leveling conseillé, même si tu vises Fury ou Arms plus tard. Tu prends la Rage sur les coups reçus, tu gères plusieurs monstres et tu manges moins. Contrepartie : tu tues plus lentement.',
      source: timesaver('leveling'),
      etapes: [
        pas('10-14', 'Shield Specialization', 5, '5 % de blocage et 5 Rage par blocage'),
        pas('15-17', 'Improved Revenge', 3),
        pas('18-19', 'Improved Thunder Clap', 2),
        pas('20-21', 'Master of Defense', 2, '5 Rage par esquive ou parade avec un bouclier'),
        pas('22', 'Improved Thunder Clap', 1),
        pas('23', 'Last Stand', 1),
        pas('24', 'Improved Bloodrage', 1),
        pas('25', 'Vanguard', 1, 'Charge en Defensive Stance'),
        pas('26', 'Improved Bloodrage', 1),
        pas('27-29', 'Anticipation', 3),
        pas('30', 'Concussion Blow', 1),
        pas('31-33', 'Focused Rage', 3),
        pas('34', 'Anticipation', 1),
        pas('35-39', 'Bastion', 5, '+10 % de dégâts avec un bouclier'),
        pas('40', 'Shield Slam', 1),
        pas('41-43', 'Improved Rend', 3),
        pas('44-48', 'Deflection', 5),
        pas('49-53', 'Cruelty', 5),
        pas('54-55', 'Improved Charge', 2),
        pas('56-60', 'Unbridled Wrath', 5),
      ],
    },
    {
      titre: 'Niveaux 10-60 : Fury (11/40/0)',
      intro:
        "Pour monter en groupe, avec un soigneur. Gore Drinker et Victory Rush donnent du soin, mais la spé est faible avant 20 (pas de double arme), puis jusqu'à Whirlwind au 36.",
      source: timesaver('leveling'),
      etapes: [
        pas('10-14', 'Cruelty', 5),
        pas('15-19', 'Unbridled Wrath', 5),
        pas('20-21', 'Enrage', 2),
        pas('22-24', 'Blood Craze', 3),
        pas('25', 'Reckless Swings', 1),
        pas('26-29', 'Dual Wield Specialization', 4),
        pas('30', 'Death Wish', 1),
        pas('31-32', 'Gore Drinker', 2),
        pas('33', 'Dual Wield Specialization', 1),
        pas('34', 'Enrage', 1),
        pas('35-37', 'Flurry', 3),
        pas('38-39', 'Improved Whirlwind', 2),
        pas('40', 'Bloodthirst', 1),
        pas('41-42', 'Enrage', 2),
        pas('43-45', 'Furious Precision', 3),
        pas('46-50', 'Deflection', 5),
        pas('51-52', 'Improved Execute', 2),
        pas('53-54', 'Improved Berserker Rage', 2),
        pas('55-56', 'Improved Overpower', 2),
        pas('57-59', 'Improved Tactical Mastery', 3),
        pas('60', 'Anger Management', 1),
      ],
    },
    {
      titre: 'Niveaux 10-60 : Arms (34/15/2)',
      intro:
        "L'autre option de groupe, à l'arme à deux mains : Rend, Overpower puis Mortal Strike au 40. Moins solide que la Protection en solo.",
      source: timesaver('leveling'),
      etapes: [
        pas('10-12', 'Improved Rend', 3),
        pas('13-14', 'Deflection', 2),
        pas('15-16', 'Improved Overpower', 2),
        pas('17-19', 'Improved Tactical Mastery', 3),
        pas('20', 'Anger Management', 1),
        pas('21-23', 'Deep Wounds', 3),
        pas('24', 'Improved Charge', 1),
        pas('25-27', 'Two-Handed Weapon Specialization', 3),
        pas('28', 'Spearing Strike', 1),
        pas('29', 'Improved Charge', 1),
        pas('30', 'Sweeping Strikes', 1),
        pas('31-32', 'Bloodthrill', 2),
        pas('33-34', 'Weaponmaster', 2),
        pas('35-36', 'Improved Slam', 2),
        pas('37-39', 'Weaponmaster', 3),
        pas('40', 'Mortal Strike', 1),
        pas('41-45', 'Cruelty', 5),
        pas('46-50', 'Lingering Rage', 5),
        pas('51-55', 'Enrage', 5),
        pas('56-58', 'Deflection', 3),
        pas('59-60', 'Improved Bloodrage', 2),
      ],
    },
    {
      titre: 'Niveau 60 raid : Fury (17/34/0)',
      intro:
        'Le meilleur DPS guerrier en raid (tier A chez timesaver). Deux armes à une main. On retire Gore Drinker, Blood Craze et Deflection pour Deep Wounds, Impale et Improved Heroic Strike. Variante donjons : Improved Berserker Rage passe en Enrage 5/5 et 1 point de Lingering Rage.',
      source: timesaver('fury'),
      etapes: [
        {
          levels: '60',
          note: 'respec complet, rangée par rangée : 17 Armes, 34 Fureur',
          picks: [
            { talent: 'Improved Heroic Strike', points: 3 },
            { talent: 'Improved Rend', points: 3 },
            { talent: 'Improved Tactical Mastery', points: 3 },
            { talent: 'Improved Overpower', points: 2 },
            { talent: 'Anger Management', points: 1 },
            { talent: 'Deep Wounds', points: 3 },
            { talent: 'Impale', points: 2 },
            { talent: 'Cruelty', points: 5 },
            { talent: 'Unbridled Wrath', points: 5 },
            { talent: 'Furious Precision', points: 3 },
            { talent: 'Enrage', points: 4 },
            { talent: 'Dual Wield Specialization', points: 5 },
            { talent: 'Reckless Swings', points: 1 },
            { talent: 'Improved Execute', points: 2 },
            { talent: 'Improved Berserker Rage', points: 2 },
            { talent: 'Death Wish', points: 1 },
            { talent: 'Improved Whirlwind', points: 2 },
            { talent: 'Flurry', points: 3 },
            { talent: 'Bloodthirst', points: 1 },
          ],
        },
      ],
    },
    {
      titre: 'Niveau 60 raid : Protection (4/15/32)',
      intro:
        "Le tank de raid (tier A, premier choix de timesaver). Ajoute Defiance (20 % de menace), Enrage et Improved Shield Wall (Shield Wall toutes les 4 min). Variante donjons : 3 points d'Anticipation passent dans Improved Thunder Clap pour les packs.",
      source: timesaver('protection'),
      etapes: [
        {
          levels: '60',
          note: 'respec complet, rangée par rangée : 4 Armes, 15 Fureur, 32 Protection',
          picks: [
            { talent: 'Deflection', points: 4 },
            { talent: 'Cruelty', points: 5 },
            { talent: 'Unbridled Wrath', points: 5 },
            { talent: 'Enrage', points: 5 },
            { talent: 'Shield Specialization', points: 5 },
            { talent: 'Anticipation', points: 5 },
            { talent: 'Improved Revenge', points: 3 },
            { talent: 'Last Stand', points: 1 },
            { talent: 'Master of Defense', points: 2 },
            { talent: 'Defiance', points: 3 },
            { talent: 'Vanguard', points: 1 },
            { talent: 'Improved Shield Wall', points: 2 },
            { talent: 'Concussion Blow', points: 1 },
            { talent: 'Focused Rage', points: 3 },
            { talent: 'Bastion', points: 5 },
            { talent: 'Shield Slam', points: 1 },
          ],
        },
      ],
    },
    {
      titre: 'Niveau 60 raid et donjons : Arms (32/17/2)',
      intro:
        "Arme à deux mains et Mortal Strike. Tier C en raid : environ 6 à 10 % derrière Fury selon timesaver, mais l'effet de Mortal Strike reste utile. Meilleure en PvP qu'en PvE.",
      source: timesaver('arms'),
      etapes: [
        {
          levels: '60',
          note: 'respec complet, rangée par rangée : 32 Armes, 17 Fureur, 2 Protection',
          picks: [
            { talent: 'Improved Heroic Strike', points: 3 },
            { talent: 'Improved Rend', points: 3 },
            { talent: 'Improved Tactical Mastery', points: 3 },
            { talent: 'Improved Overpower', points: 2 },
            { talent: 'Anger Management', points: 1 },
            { talent: 'Deep Wounds', points: 3 },
            { talent: 'Spearing Strike', points: 1 },
            { talent: 'Two-Handed Weapon Specialization', points: 3 },
            { talent: 'Impale', points: 2 },
            { talent: 'Bloodthrill', points: 2 },
            { talent: 'Sweeping Strikes', points: 1 },
            { talent: 'Weaponmaster', points: 5 },
            { talent: 'Improved Slam', points: 2 },
            { talent: 'Mortal Strike', points: 1 },
            { talent: 'Cruelty', points: 5 },
            { talent: 'Lingering Rage', points: 5 },
            { talent: 'Enrage', points: 5 },
            { talent: 'Improved Execute', points: 2 },
            { talent: 'Improved Bloodrage', points: 2 },
          ],
        },
      ],
    },
  ],

  paliers: [
    {
      niveaux: '1-10',
      sorts:
        'Battle Shout (1), Charge et Rend (4), Thunder Clap (6), Heroic Strike et Hamstring (8), Bloodrage (10)',
      utiliser:
        'Charge pour ouvrir, Rend si le monstre vit assez longtemps, Heroic Strike seulement avec de la Rage en trop.',
      achats:
        'Prends tous les rangs de Rend et Battle Shout. Au 10 : quête de Defensive Stance (Sunder Armor et Taunt).',
    },
    {
      niveaux: '12-20',
      sorts:
        'Shield Bash et Overpower (12), Demoralizing Shout, Revenge et Tactical Mastery (14), Mocking Blow et Shield Block (16), Disarm (18), Cleave, Retaliation, Victory Rush et Slam (20)',
      utiliser:
        'Shield Block puis Revenge en Protection. Victory Rush après chaque mort : 10 % de vie, sans Rage. Double arme possible dès le 20.',
      achats:
        'Protection : tous les rangs de Heroic Strike, Thunder Clap, Sunder Armor, Revenge, Demoralizing Shout, Cleave. Tu peux sauter Disarm et Slam.',
    },
    {
      niveaux: '22-30',
      sorts:
        'Intimidating Shout (22), Execute (24), Challenging Shout (26), Shield Wall (28), Berserker Rage (30), Berserker Stance et Intercept (quête du 30)',
      utiliser:
        'Execute sous 20 % de vie. Intimidating Shout pour placer un bandage. Shield Wall en dernier recours (15 min de recharge).',
      achats:
        'Protection : saute Intimidating Shout. Fury : saute les rangs 2+ de Mocking Blow et Cleave, et Slam. Arms : saute Hamstring, Demoralizing Shout et Mocking Blow.',
    },
    {
      niveaux: '32-40',
      sorts:
        'Whirlwind (36), Pummel (38), nouveaux rangs de Shield Bash, Hamstring, Revenge, Sunder Armor, Execute, Heroic Strike, Rend, Cleave',
      utiliser:
        'Shield Slam (talent, 40) dès qu’il est prêt en Protection. Bloodthirst (talent, 40) en Fury, Mortal Strike (talent, 40) en Arms.',
      achats: 'Protection : saute Whirlwind et Pummel. Fury et Arms : tous les rangs d’Overpower.',
    },
    {
      niveaux: '42-50',
      sorts:
        'Rangs de Battle Shout, Intercept, Demoralizing Shout, Overpower, Revenge, Charge, Sunder Armor, Slam, Mocking Blow, Thunder Clap, Execute ; Mortal Strike, Bloodthirst, Shield Slam rang 2 (48) ; Recklessness (50)',
      utiliser:
        'Recklessness (Berserker Stance) pour un gros pic de dégâts, sur une très longue recharge.',
      achats: 'Mêmes règles : Rend et Battle Shout toujours, le reste selon ta spé.',
    },
    {
      niveaux: '52-60',
      sorts:
        'Derniers rangs : Battle Shout et Intercept (52), Revenge, Slam, Hamstring (54), Heroic Strike, Execute (56), Pummel, Thunder Clap, Sunder Armor (58), Rend, Overpower, Cleave, Mortal Strike, Bloodthirst, Shield Slam (60)',
      utiliser: 'Au 60 : respec selon ton rôle de raid (voir les builds).',
      achats:
        'Garde de l’or pour le respec et le pré-raid (Lionheart Helm, Persuader, consommables).',
    },
  ],

  quetes: [
    {
      niveau: '10',
      quete: 'Quête de Defensive Stance',
      detail:
        'Dans ta zone de départ : Goldshire (Human), Dolanaar (Night Elf), Kharanos (Dwarf, Gnome). Donne Defensive Stance, Sunder Armor et Taunt ; une suite donne une arme à une main.',
    },
    {
      niveau: '30',
      quete: 'The Islander (Berserker Stance)',
      detail:
        "N'importe quel maître guerrier d'une capitale, sauf Darnassus, t'envoie sur Fray Island près de Ratchet. Donne Berserker Stance et Intercept.",
    },
    {
      niveau: '30+',
      quete: 'Whirlwind Axe',
      detail:
        "Suite de la quête de Berserker Stance, passe par Alterac Mountains. Dure au 30, mais beaucoup de composants sont à l'hôtel des ventes.",
    },
  ],

  rotations: [
    {
      titre: 'Solo en Protection (leveling)',
      etapes: [
        'Charge, puis Battle Shout et Demoralizing Shout.',
        'Shield Block : il est hors du temps de recharge global.',
        'Revenge dès qu’il s’allume.',
        'Shield Slam à chaque recharge à partir du 40.',
        'Thunder Clap pour garder le ralentissement d’attaque sur la cible.',
        'Rend si le monstre vit assez longtemps, Sunder Armor avec la Rage en trop.',
        'Heroic Strike seulement au-dessus de 30 Rage.',
        'Victory Rush après la mort.',
      ],
      note: 'Plusieurs monstres : Thunder Clap d’abord (4 cibles, -20 % de vitesse d’attaque), Shield Block, Revenge, Shield Slam sur celui qui tape le plus fort, Cleave au-dessus de 30 Rage. Contre les lanceurs de sorts : Shield Bash, puis Concussion Blow s’il fuit.',
    },
    {
      titre: 'Solo en Fury (leveling)',
      etapes: [
        'Charge, Battle Shout toujours actif.',
        'Reckless Swings si tu es au-dessus de 30 % de vie.',
        'Bloodthirst à chaque recharge.',
        'Victory Rush dès qu’il est disponible.',
        'Overpower quand la cible esquive.',
        'Si Gore Drinker n’est pas actif : Bloodrage ou Berserker Rage.',
        'Demoralizing Shout, puis Whirlwind.',
        'Execute pour finir quand tu as moins de 20 Rage.',
      ],
      note: 'Reste surtout en Battle Stance pendant le leveling. Plusieurs monstres : même ouverture, Cleave seulement au-dessus de 60 Rage.',
    },
    {
      titre: 'Tank au 60 : une cible',
      etapes: [
        'Shield Block.',
        'Revenge.',
        'Shield Slam.',
        'Garde 5 Sunder Armor sur la cible.',
        'Garde Thunder Clap, Battle Shout et Demoralizing Shout.',
        'Rend si ta menace est déjà haute.',
        'Sunder Armor avec la Rage et les temps de recharge libres.',
        'Heroic Strike au-dessus de 30 Rage.',
      ],
      note: 'Sous 20 %, Execute frappe fort mais demande de quitter Defensive Stance : ne change pas de posture avec beaucoup de Rage ou sous de gros dégâts.',
    },
    {
      titre: 'Tank au 60 : packs',
      etapes: [
        'Thunder Clap.',
        'Shield Block, puis Revenge.',
        'Shield Slam.',
        '5 Sunder Armor sur la cible prioritaire.',
        'Battle Shout et Demoralizing Shout.',
        'Cleave au-dessus de 30 Rage.',
      ],
      note: 'Retaliation (Battle Stance) est un gros bouton de dégâts quand plusieurs ennemis te frappent.',
    },
    {
      titre: 'Tank : ouverture de raid',
      etapes: [
        'Charge.',
        'Alterne Shield Block et Heroic Strike (au-dessus de 30 Rage) trois fois pendant les premiers coups.',
        'Bloodrage, puis Battle Shout si c’est ton rôle.',
        'Optionnel : Battle Stance pour Retaliation, puis retour en Defensive Stance.',
        'Shield Slam, Revenge, puis trois Sunder Armor.',
        'Revenge, puis deux Sunder Armor pour arriver à 5.',
        'Thunder Clap, Revenge et Demoralizing Shout.',
      ],
      note: 'Saute un affaiblissement si quelqu’un d’autre le pose déjà.',
    },
    {
      titre: 'Fury au 60 : une cible',
      etapes: [
        'Battle Shout toujours actif ; Sunder Armor si ton groupe compte sur toi.',
        'Execute sous 20 %.',
        'Whirlwind.',
        'Bloodthirst.',
        'Overpower sous 40 Rage.',
        'Heroic Strike au-dessus de 65 Rage.',
        'Hamstring au-dessus de 85 Rage.',
      ],
      note: 'Posture de base : Berserker Stance. Death Wish pendant l’Execute ou une phase de cleave, avec Recklessness pour les phases de burn.',
    },
    {
      titre: 'Fury au 60 : plusieurs cibles',
      etapes: [
        'Battle Shout ; Sunder Armor sur la cible principale si besoin.',
        'Whirlwind.',
        'Execute sur une cible prioritaire sous 20 %.',
        'Bloodthirst.',
        'Overpower sous 30 Rage.',
        'Cleave au-dessus de 60 Rage.',
      ],
      note: 'Depuis les correctifs du 16 novembre, Heroic Strike et Cleave ne consomment plus les charges de Flurry.',
    },
    {
      titre: 'Arms au 60',
      etapes: [
        'Rend actif.',
        'Mortal Strike.',
        'Overpower quand il s’allume.',
        'Spearing Strike avant Slam sur les Giants et Dragonkin, sinon juste après.',
        'Execute sous 20 %.',
        'Heroic Strike au-dessus de 40 Rage, pas pendant l’Execute.',
      ],
      note: 'Packs : accumule la Rage, Rend sur la cible principale, Sweeping Strikes, Mortal Strike, Overpower, Cleave au-dessus de 45 Rage, Whirlwind.',
    },
  ],
  stats: [
    {
      contexte: 'Leveling (toutes spés)',
      ordre:
        'Arme > Force > Endurance > Armure > Agilité (Protection) ; Fury : armes > Force > Toucher > Crit > Endurance',
    },
    {
      contexte: 'Fury au 60',
      ordre:
        'Weapon Skill à 305 > Toucher 9 % > Crit > Force > Agilité > Endurance (estimation de timesaver)',
    },
    {
      contexte: 'Tank au 60 (équilibré)',
      ordre:
        'Expertise 6,5 % > Endurance > Toucher 8 % > Expertise 14 % > Crit > Armure > Agilité > Valeur de blocage > PA et Force > Défense 440',
    },
    {
      contexte: 'Tank au 60 (défensif)',
      ordre: 'Endurance > Défense 440 > Armure > Agilité, si ton soigneur a du mal',
    },
    {
      contexte: 'Arms au 60',
      ordre:
        'Toucher 8 % > Expertise 6,5 % > Crit > Force > Agilité > Hâte > Toucher au-delà de 8 %',
    },
  ],

  stuff: [
    {
      tranche: 'Niveau 10 (Protection, Alliance)',
      pieces: [
        { emplacement: 'Dos', objet: "Forest Oracle's Cloak (quête Teldrassil)" },
        {
          emplacement: 'Torse',
          objet: "Peacekeeper's Mail (quête Unfortunate News, Zephras Isle)",
        },
        {
          emplacement: 'Poignets',
          objet: "Defender's Bracers (quête Tower Defense, Zephras Isle)",
        },
        {
          emplacement: 'Mains',
          objet: "Breaker's Gauntlets (quête Breaking the Breaker, Zephras Isle)",
        },
        { emplacement: 'Taille', objet: 'Belt of Blades (quête Confront Lorthuna, Zephras Isle)' },
        {
          emplacement: 'Jambes',
          objet: "Peacekeeper's Legguards (quête Tower Defense, Zephras Isle)",
        },
        { emplacement: 'Pieds', objet: 'Empyrean Treads (quête Confront Lorthuna, Zephras Isle)' },
        { emplacement: 'Main droite', objet: "Haggard's Axe (quête Dead-tooth Jack)" },
        { emplacement: 'Bouclier', objet: 'Stormforged Protector (quête The Skybreaker Bulwark)' },
        { emplacement: 'Distance', objet: 'Militia Bow (quête Rare Books, Elwynn Forest)' },
      ],
    },
    {
      tranche: 'Niveau 20 (Protection, Alliance)',
      pieces: [
        { emplacement: 'Tête', objet: "Guard's Silvered Chain Helm (forge)" },
        { emplacement: 'Cou', objet: "Erudite's Amulet (quête Friend of the Library)" },
        {
          emplacement: 'Épaules',
          objet: "Durable Chain Shoulders (quête WANTED: Chok'sul, Loch Modan)",
        },
        { emplacement: 'Dos', objet: 'Cape of the Brotherhood (Deadmines, Edwin VanCleef)' },
        {
          emplacement: 'Torse',
          objet: 'Tunic of Westfall (quête The Defias Brotherhood, Deadmines)',
        },
        { emplacement: 'Poignets', objet: 'Bandsaw Wristbands (Deadmines, Sneed)' },
        { emplacement: 'Mains', objet: 'Gloves of the Fang (Wailing Caverns)' },
        { emplacement: 'Taille', objet: "Cobrahn's Grasp (Wailing Caverns, Lord Cobrahn)" },
        { emplacement: 'Jambes', objet: 'Leggings of the Fang (Wailing Caverns, Lord Cobrahn)' },
        { emplacement: 'Pieds', objet: 'Footpads of the Fang (Wailing Caverns, Lord Serpentis)' },
        { emplacement: 'Doigt', objet: 'First Mate Band (Deadmines, Mr. Smite)' },
        {
          emplacement: 'Main droite',
          objet: "Butcher's Cleaver (Shadowfang Keep, Razorclaw the Butcher)",
        },
        { emplacement: 'Bouclier', objet: "Kresh's Back (Wailing Caverns, Kresh)" },
        { emplacement: 'Distance', objet: "Dull Sawblade (Deadmines, Sneed's Shredder)" },
      ],
    },
    {
      tranche: 'Niveau 30 (Protection, Alliance)',
      pieces: [
        { emplacement: 'Tête', objet: "Fire Hardened Coif (quête Grimand's Armor)" },
        {
          emplacement: 'Cou',
          objet: 'Thermaplugg Medal of Honor (Gnomeregan, Crowd Pummeler 9-60)',
        },
        {
          emplacement: 'Épaules',
          objet: 'Reliquary Mantle (Excavation Site: Wetlands, Relic Guardian)',
        },
        { emplacement: 'Dos', objet: "Fenrus' Hide (Shadowfang Keep, Fenrus the Devourer)" },
        { emplacement: 'Torse', objet: "Fire Hardened Hauberk (quête Furen's Armor)" },
        {
          emplacement: 'Poignets',
          objet: "Cultist's Armguards (quête Blackfathom Villainy, Blackfathom Deeps)",
        },
        { emplacement: 'Mains', objet: "Construct's Grips (City of Dalaran, Fragmented Sentry)" },
        { emplacement: 'Taille', objet: 'Slitherwrap Girdle (City of Dalaran, Mana Devourer)' },
        {
          emplacement: 'Jambes',
          objet: 'Supple Bellyskin Leggings (Excavation Site: Wetlands, Saltspine)',
        },
        {
          emplacement: 'Pieds',
          objet: 'Raptorclaw Greaves (Excavation Site: Wetlands, Shadetooth)',
        },
        {
          emplacement: 'Doigts',
          objet:
            'Rune-Etched Ring (quête Gleaning Our Future, Wetlands) ; Seal of Wrynn (quête An Audience with the King, Stormwind)',
        },
        {
          emplacement: 'Main droite',
          objet: 'Pronged Reaver (Razorfen Kraul, Charlga Razorflank)',
        },
        {
          emplacement: 'Main gauche',
          objet: 'Heart of Agamaggan (Razorfen Kraul, Charlga Razorflank)',
        },
        {
          emplacement: 'Distance',
          objet: 'Golemsight Long Gun (Excavation Site: Wetlands, Relic Guardian)',
        },
      ],
    },
    {
      tranche: 'Niveau 40 (Protection, Alliance)',
      pieces: [
        { emplacement: 'Tête', objet: 'Horned Viking Helmet (Uldaman, Eric "The Swift")' },
        { emplacement: 'Cou', objet: 'Abomination Chain (Razorfen Downs, Glutton)' },
        { emplacement: 'Épaules', objet: 'Ornate Mithril Shoulders (forge)' },
        {
          emplacement: 'Dos',
          objet: 'Waterlogged Burial Shroud (The Drowned City, Primeval Elemental)',
        },
        { emplacement: 'Torse', objet: "Carapace of Tuten'kash (Razorfen Downs, Tuten'kash)" },
        { emplacement: 'Mains', objet: 'Truesilver Gauntlets (forge)' },
        { emplacement: 'Jambes', objet: 'Ornate Mithril Pants (forge)' },
        {
          emplacement: 'Pieds',
          objet: "Worgbinder's Treads (Krol'dok Stronghold, War Handler Ashka)",
        },
        {
          emplacement: 'Doigts',
          objet:
            "Zarmok's Plated Signet (Krol'dok Stronghold) ; Field Researcher's Loop (quête Greater Friend of the Library)",
        },
        {
          emplacement: 'Main droite',
          objet: "Slavecrusher Scepter (Krol'dok Stronghold, Slavecrusher Grox)",
        },
        {
          emplacement: 'Bouclier',
          objet: 'Aegis of the Scarlet Commander (Scarlet Monastery, Scarlet Commander Mograine)',
        },
        { emplacement: 'Distance', objet: "Baelog's Shortbow (Uldaman, Baelog)" },
      ],
    },
    {
      tranche: 'Niveau 50 (Protection, Alliance)',
      pieces: [
        { emplacement: 'Tête', objet: 'Fury Visor (quête Voodoo Feathers)' },
        { emplacement: 'Cou', objet: 'Sentimental Locket (Alcaz Prison, Katerina the Cleaner)' },
        { emplacement: 'Épaules', objet: 'Razorsteel Shoulders (quête Voodoo Feathers)' },
        {
          emplacement: 'Dos',
          objet: "Cloak of the Tidemistress (Alcaz Prison, Tidemistress Ca'zass)",
        },
        { emplacement: 'Torse', objet: "Carapace of Tuten'kash (Razorfen Downs)" },
        {
          emplacement: 'Poignets',
          objet: "Sergeant Major's Plate Wristguards (vendeur Officer Areyn, Stormwind)",
        },
        {
          emplacement: 'Mains',
          objet: 'Slagplate Gauntlets (quête Curse These Fat Fingers, Searing Gorge)',
        },
        {
          emplacement: 'Taille',
          objet: 'Girdle of Extracted Answers (Alcaz Prison, The Questioner)',
        },
        {
          emplacement: 'Jambes',
          objet: 'Elemental Rockridge Leggings (Maraudon, Princess Theradras)',
        },
        { emplacement: 'Pieds', objet: 'Steelsmith Greaves (quête Return to Tymor, Ironforge)' },
        {
          emplacement: 'Doigts',
          objet: "Blackstone Ring (Maraudon) ; Wrex's Pinky Ring (Alcaz Prison, Overseer Wrex)",
        },
        {
          emplacement: 'Bijoux',
          objet:
            "Cleansed Vilebranch Medallion (quête Saving Sharpbeak, Hinterlands) ; Smotts' Compass (quête Facing Negolash, Stranglethorn Vale)",
        },
        {
          emplacement: 'Main droite',
          objet: "Katerina's Shanker (Alcaz Prison, Katerina the Cleaner)",
        },
        { emplacement: 'Bouclier', objet: 'Stoneshell Guard (Blackrock Depths, Lord Roccor)' },
        {
          emplacement: 'Distance',
          objet: "Truthseeker's Bow (quête Greater Friend of the Library)",
        },
      ],
    },
    {
      tranche: 'Armes Fury et Arms par niveau (Alliance)',
      pieces: [
        {
          emplacement: 'Niveau 10',
          objet:
            "Fury : Haggard's Axe + Umbral Dagger (quête Grey Iron Weapons). Arms : Empyrean Greatsword (quête Confront Lorthuna)",
        },
        {
          emplacement: 'Niveau 20',
          objet:
            "Fury : Cruel Barb (Deadmines, VanCleef) + Butcher's Cleaver (Shadowfang Keep). Arms : Smite's Mighty Hammer (Deadmines, Mr. Smite)",
        },
        {
          emplacement: 'Niveau 30',
          objet:
            'Fury : Pronged Reaver (Razorfen Kraul) + Bloody Brass Knuckles (Scarlet Monastery). Arms : Corpsemaker (Razorfen Kraul, Overlord Ramtusk)',
        },
        {
          emplacement: 'Niveau 40',
          objet:
            "Fury : Slavecrusher Scepter + Vanquisher's Sword (quête Bring the Light, Razorfen Downs). Arms : Bloodied Gutslicer (Krol'dok Stronghold)",
        },
        {
          emplacement: 'Niveau 50',
          objet:
            "Fury : Eater of the Dead (Temple of Atal'Hakkar) + Katerina's Shanker (Alcaz Prison). Arms : Alcaz Willcrusher (Alcaz Prison, Overseer Wrex)",
        },
      ],
    },
  ],
  bis60: [
    { emplacement: 'Tête', objet: 'Lionheart Helm (forge)' },
    {
      emplacement: 'Cou',
      objet:
        "Beads of Ogre Might (quête Falrin's Vendetta, Dire Maul) ; tank : Horn of Ve'han (quête Work Well Done, Mount Hyjal)",
    },
    {
      emplacement: 'Épaules',
      objet:
        'Truestrike Shoulders (Blackrock Spire, Pyroguard Emberseer) ; tank : Lightforge Spaulders (Blackrock Spire, The Beast)',
    },
    {
      emplacement: 'Dos',
      objet:
        'Cape of the Black Baron (Stratholme, Baron Rivendare) ; tank : Shifting Cloak (travail du cuir)',
    },
    {
      emplacement: 'Torse',
      objet:
        'Dawn Armor (travail du cuir) ; tank : Breastplate of the Chromatic Flight (quête, Western Plaguelands)',
    },
    {
      emplacement: 'Poignets',
      objet:
        'Battleborn Armbraces (Blackrock Spire, Warchief Rend Blackhand) ; tank : Spike Crested Bracers (Blackmaw Hold, Bonesnout the Unbroken)',
    },
    {
      emplacement: 'Mains',
      objet: "Voone's Vice Grips (quête Maxwell's Mission, Blackrock Spire)",
    },
    { emplacement: 'Taille', objet: 'Brigam Girdle (Blackrock Spire, General Drakkisath)' },
    { emplacement: 'Jambes', objet: 'Titanic Leggings (forge)' },
    { emplacement: 'Pieds', objet: 'Greaves of Glory (forge)' },
    { emplacement: 'Doigt 1', objet: 'Blackstone Ring (Maraudon, Princess Theradras)' },
    { emplacement: 'Doigt 2', objet: "Venomvessel Ring (The Shaper's Terrace, Venomridge)" },
    { emplacement: 'Bijou 1', objet: "Smolderweb's Eye (Blackrock Spire, Mother Smolderweb)" },
    {
      emplacement: 'Bijou 2',
      objet: 'Cleansed Vilebranch Medallion (quête Saving Sharpbeak, Hinterlands)',
    },
    { emplacement: 'Armes Fury', objet: 'Persuader + Ironwood Blade (forge)' },
    { emplacement: 'Arme Arms', objet: "Forest Defender's Axe (forge)" },
    { emplacement: 'Armes tank', objet: 'Greenhammer + Evergreen Shield (forge)' },
    { emplacement: 'Distance', objet: "Satyr's Bow (Dire Maul, Zevrim Thornhoof)" },
    {
      emplacement: 'Consommables',
      objet:
        'DPS : Flask of the Titans, Elixir of the Mongoose, Dense Sharpening Stone. Tank : Flask of Natural Precision, Elixir of the Phalanx, Dense Sharpening Stone',
    },
  ],

  raid: [
    'Fury est le meilleur DPS guerrier en raid (tier A chez timesaver) : meilleur cleave de mêlée avec Whirlwind, forte phase Execute et Sunder Armor. Arms est tier C, environ 6 à 10 % derrière.',
    'Protection Warrior est le premier choix de tank de timesaver pour Barrow Deeps (10) et Hyjal Summit (20), à côté du Feral Druid.',
    'Seul guerrier du groupe ? Battle Shout, 5 Sunder Armor, Thunder Clap et Demoralizing Shout passent avant tes propres dégâts. Sunder Armor est le plus gros bouton de DPS de raid que tu puisses presser.',
    'Tank : Shield Wall réduit les dégâts de 60 % pendant 12 s ; recharge de 15 min, 4 min avec Improved Shield Wall. Garde-le pour quand tu mourrais sans. Last Stand donne 30 % de vie max pendant 20 s.',
    'Tank : Mocking Blow (Battle Stance) et Challenging Shout sont tes secours si Taunt rate.',
    'Fury : vise 9 % de toucher et Weapon Skill 305. Tes techniques ratent un boss 8 % du temps, tes attaques auto en double arme bien plus.',
    'Fury : Death Wish (+20 % de dégâts physiques, 3 min de recharge) pendant l’Execute ou une phase de cleave ; avec Recklessness sur les phases de burn.',
    "Onyxia's Lair : chaque membre du raid doit avoir le Drakefire Amulet dans ses sacs. Monte ta résistance au feu avant d'entrer.",
    'Les buffs mondiaux tombent quand tu entres dans un raid (correctif du 23 novembre) : ne compte pas dessus.',
  ],

  macros: [
    {
      titre: 'Charge ou Intercept',
      code: '#showtooltip\n/cast [stance:1] Charge; [stance:3] Intercept; Battle Stance',
      note: 'Avec Vanguard, remplace [stance:1] par [stance:1/2] pour charger en Defensive Stance.',
    },
    {
      titre: 'Overpower avec changement de posture',
      code: '#showtooltip Overpower\n/cast [nostance:1] Battle Stance; Overpower',
      note: 'Premier appui : Battle Stance. Deuxième appui : Overpower.',
    },
    {
      titre: 'Une seule touche d’interruption',
      code: '#showtooltip\n/cast [stance:3] Pummel; Shield Bash',
    },
    {
      titre: 'Heroic Strike ou Cleave',
      code: '#showtooltip\n/startattack\n/cast [mod:shift] Cleave; Heroic Strike',
      note: 'Appui simple : Heroic Strike. Avec Maj : Cleave. Seulement avec de la Rage en trop.',
    },
    {
      titre: 'Bloodthirst + Heroic Strike',
      code: '#showtooltip Bloodthirst\n/startattack\n/cast [mod:shift] Heroic Strike\n/cast Bloodthirst',
      note: 'Arms : remplace Bloodthirst par Mortal Strike. Tank : par Shield Slam.',
    },
    {
      titre: 'Burst (Death Wish, Recklessness, bijoux)',
      code: '#showtooltip Recklessness\n/cast Death Wish\n/cast [stance:3] Recklessness; Berserker Stance\n/use 13\n/use 14',
      note: 'Appuie jusqu’à ce que tout soit parti. Pas Fury : supprime la ligne Death Wish.',
    },
    {
      titre: 'Taunt',
      code: '#showtooltip Taunt\n/cast [nostance:2] Defensive Stance; Taunt',
    },
    {
      titre: 'Shield Block + Revenge',
      code: '#showtooltip Revenge\n/cast Shield Block\n/cast Revenge',
      note: 'Shield Block est hors du temps de recharge global : une touche pour les deux.',
    },
    {
      titre: 'Shield Wall ou Last Stand',
      code: '#showtooltip\n/cast [mod:shift] Last Stand; [nostance:2] Defensive Stance; Shield Wall',
    },
    {
      titre: 'Pummel sur le focus',
      code: '#showtooltip Pummel\n/cast [nostance:3] Berserker Stance; [@focus,harm,nodead] Pummel; Pummel',
      note: 'Interrompt ton focus, ou ta cible si tu n’as pas de focus.',
    },
  ],
  addons: [
    {
      addon: 'Questie',
      pourquoi:
        'Objectifs et rendus de quêtes sur la carte. Version Forever officielle (avec QuestieDB).',
    },
    {
      addon: 'Deadly Boss Mods ou BigWigs',
      pourquoi: 'Timers et alertes de boss pour les raids. Versions Forever officielles.',
    },
    {
      addon: 'Details!',
      pourquoi: 'Compteur de dégâts et de soins, journaux de mort. Version Forever officielle.',
    },
    {
      addon: 'ThreatClassic2',
      pourquoi: 'Compteur de menace pour tanker. Compatibilité Forever à revérifier.',
    },
    {
      addon: 'Bartender4',
      pourquoi:
        'Barres d’action, pratique pour les barres par posture. Version Forever officielle.',
    },
    {
      addon: 'Auctionator',
      pourquoi:
        'Hôtel des ventes, utile pour acheter le pré-raid lié quand équipé. Version Forever officielle.',
    },
    {
      addon: 'RestedXP',
      pourquoi:
        'Guide de leveling (payant). Couverture Forever annoncée, encore en cours d’extension.',
    },
    {
      addon: 'WeakAuras',
      pourquoi: 'Pas de version Forever officielle ; seulement des projets communautaires séparés.',
    },
  ],
  metiers:
    "Minage + Forge (Blacksmithing) est le choix de timesaver pour presque tous les guerriers, du 1 au 60 : pierres à aiguiser et pierres de lest en leveling, puis Lionheart Helm, Titanic Leggings, Greaves of Glory et la meilleure arme de chaque spé (Persuader, Ironwood Blade, Greenhammer, Evergreen Shield, Forest Defender's Axe). Seul un mineur 300 fond le Heavy Thorium Bar des nouvelles pièces Glory. Pour le raid, Forge + Alchimie (Flask of the Titans, Mighty Rage Potion, transmutations Arcanite et Legionite). Pour l'or en leveling : Minage + Dépeçage (Camp Chair : 2 % de crit). Ingénierie pour le PvP. Achète Dawn Armor et Shifting Cloak (cuir, liés quand équipés) au lieu de lâcher la Forge. Prends aussi Secourisme, Cuisine (+5 % d'expérience avec Well Fed) et Pêche.",

  sources: [
    {
      nom: 'wowclassicforever.info : talents du guerrier',
      url: 'https://wowclassicforever.info/talent/warrior/',
    },
    {
      nom: 'classicwowforever.com : calculateur du guerrier',
      url: 'https://classicwowforever.com/talents/warrior/',
    },
    { nom: 'wowclassicforever.info : addons', url: 'https://wowclassicforever.info/addons/' },
    timesaver('guide guerrier'),
    timesaver('leveling'),
    timesaver('fury'),
    {
      nom: 'timesaver.gg : rotation Fury',
      url: 'https://timesaver.gg/guides/wow-forever/warrior/fury/rotation',
    },
    timesaver('protection'),
    {
      nom: 'timesaver.gg : rotation Protection',
      url: 'https://timesaver.gg/guides/wow-forever/warrior/protection/rotation',
    },
    timesaver('arms'),
    timesaver('races'),
    timesaver('professions'),
    timesaver('macros'),
    {
      nom: 'timesaver.gg : stuff de leveling Protection',
      url: 'https://timesaver.gg/tools/wow-forever/leveling-gear/warrior/protection',
    },
    {
      nom: 'timesaver.gg : stuff de leveling Fury',
      url: 'https://timesaver.gg/tools/wow-forever/leveling-gear/warrior/fury',
    },
    {
      nom: 'timesaver.gg : stuff de leveling Arms',
      url: 'https://timesaver.gg/tools/wow-forever/leveling-gear/warrior/arms',
    },
    {
      nom: 'timesaver.gg : tier list raid',
      url: 'https://timesaver.gg/guides/wow-forever/tier-list/raid',
    },
  ],
};
