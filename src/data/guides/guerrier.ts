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
    'Monte en Protection (10/10/31) : les blocages, esquives et parades te donnent de la Rage et tu encaisses bien mieux en solo. Au 60, respécialise-toi en Fureur (17/34/0) pour le DPS de raid ou garde la Protection (4/15/32) pour tanker.',
  maj: '11 décembre 2026',

  plan: [
    {
      niveaux: '1-10',
      spe: 'Pas de talents',
      objectif:
        'Posture de combat, Charge et Pourfendre. Au 10 : quête de classe pour Posture défensive, Fracasser armure et Provocation.',
    },
    {
      niveaux: '10-25',
      spe: 'Protection',
      objectif:
        'Spécialisation Bouclier, Vengeance améliorée, Master of Defense. Vanguard au 25 : Charge sans quitter Posture défensive.',
    },
    {
      niveaux: '25-40',
      spe: 'Protection',
      objectif:
        'Bourrasque au 30, Bastion au 35, Heurt de bouclier au 40. Quête de Posture berserker au 30.',
    },
    {
      niveaux: '40-60',
      spe: 'Protection (ou Fureur en groupe)',
      objectif:
        'Fin du 10/10/31. Passe en Fureur seulement avec deux bonnes armes et, idéalement, un soigneur.',
    },
    {
      niveaux: '60',
      spe: 'Fureur ou Protection',
      objectif:
        'Respec : Fureur 17/34/0 pour le DPS de raid, Protection 4/15/32 pour tanker. Pré-raid BiS, puis Onyxia, Barrow Deeps et Hyjal Summit.',
    },
  ],
  conseilsRace:
    "Toutes les races peuvent être guerrier. Côté Alliance, Night Elf est le premier choix de timesaver : Elune's Light donne 10 % de crit pendant 15 s, Quickness 1 % d'esquive et 2 % de vitesse. High Order Skyborne est juste derrière avec Wind Blessed, 2 % de hâte permanente. Human (Ruthless, 1 % de crit, et Volonté de survie contre les étourdissements) et Dwarf (Artisan's Precision, 1 % de toucher, et Forme de pierre) se valent. Pour tanker, Dwarf est une très bonne option (toucher et Forme de pierre). Gnome est le choix PvP (Maître de l'évasion, 5 % de Rage max). L'écart reste petit face au stuff et aux talents : prends la race qui te plaît, on ne peut pas la changer.",

  arbres: [
    {
      id: 'armes',
      name: 'Armes',
      tiers: [
        [
          t('Frappe héroïque améliorée', 3, 'ability_rogue_ambush'),
          t('Déviation', 5, 'ability_parry'),
          t('Pourfendre amélioré', 3, 'ability_gouge'),
        ],
        [
          t('Charge améliorée', 2, 'ability_warrior_charge'),
          t('Improved Tactical Mastery', 3, 'spell_nature_enchantarmor'),
          t('Fulgurance améliorée', 2, 'inv_sword_05'),
        ],
        [
          t('Maîtrise de la Rage', 1, 'spell_holy_blessingofstamina'),
          t('Blessures profondes', 3, 'ability_backstab'),
        ],
        [
          t('Spearing Strike', 1, 'inv_spear_01'),
          t('Spécialisation Arme 2M', 3, 'inv_axe_09'),
          t('Empaler', 2, 'ability_searingarrow'),
        ],
        [
          t('Bloodthrill', 2, 'inv_sword_01'),
          t('Attaques circulaires', 1, 'ability_rogue_slicedice'),
          t("Maître d'armes", 5, 'garrison_weaponupgrade'),
        ],
        [
          t('Heurtoir amélioré', 2, 'ability_warrior_decisivestrike'),
          t('Brise-genou amélioré', 3, 'ability_shockwave'),
        ],
        [t('Frappe mortelle', 1, 'ability_warrior_savageblow')],
      ],
    },
    {
      id: 'fureur',
      name: 'Fureur',
      tiers: [
        [
          t('Voix tonitruante', 5, 'spell_nature_purge'),
          t('Cruauté', 5, 'ability_rogue_eviscerate'),
        ],
        [
          t('Lingering Rage', 5, 'ability_warrior_secondwind'),
          t('Colère déchaînée', 5, 'spell_nature_stoneclawtotem'),
        ],
        [
          t('Furious Precision', 3, 'ability_warrior_incite'),
          t('Hurlement perçant', 1, 'spell_shadow_deathscream'),
          t('Folie sanguinaire', 3, 'spell_shadow_summonimp'),
          t('Enrager', 5, 'spell_shadow_unholyfrenzy'),
        ],
        [
          t('Spécialisation Ambidextrie', 5, 'ability_dualwield'),
          t('Reckless Swings', 1, 'ability_warrior_bloodfrenzy'),
          t('Exécution améliorée', 2, 'inv_sword_48'),
        ],
        [
          t('Rage berserker améliorée', 2, 'spell_nature_ancestralguardian'),
          t('Souhait mortel', 1, 'spell_shadow_deathpact'),
          t('Gore Drinker', 2, 'racial_troll_berserk'),
          t('Interception améliorée', 2, 'ability_rogue_sprint'),
        ],
        [t('Tourbillon amélioré', 2, 'ability_whirlwind'), t('Rafale', 3, 'ability_ghoulfrenzy')],
        [t('Sanguinaire', 1, 'spell_nature_bloodlust')],
      ],
    },
    {
      id: 'protection',
      name: 'Protection',
      tiers: [
        [
          t('Rage sanguinaire améliorée', 2, 'ability_racial_bloodrage'),
          t('Spécialisation Bouclier', 5, 'inv_shield_06'),
          t('Volonté de fer', 3, 'spell_magic_magearmor'),
        ],
        [
          t('Anticipation', 5, 'spell_nature_mirrorimage'),
          t('Vengeance améliorée', 3, 'ability_warrior_revenge'),
          t('Coup de tonnerre amélioré', 3, 'ability_thunderclap'),
        ],
        [
          t('Dernier rempart', 1, 'spell_holy_ashestoashes'),
          t('Master of Defense', 2, 'ability_warrior_shieldguard'),
          t('Désarmement amélioré', 3, 'ability_warrior_disarm'),
          t('Défi', 3, 'ability_warrior_innerrage'),
        ],
        [
          t('Fracasser armure amélioré', 3, 'ability_warrior_sunder'),
          t('Vanguard', 1, 'ability_warrior_shieldcharge'),
          t('Coup de bouclier amélioré', 2, 'ability_warrior_shieldbash'),
        ],
        [
          t('Mur protecteur amélioré', 2, 'ability_warrior_shieldwall'),
          t('Bourrasque', 1, 'ability_thunderbolt'),
          t('Rage focalisée', 3, 'ability_warrior_focusedrage'),
        ],
        [t('Bastion', 5, 'inv_shield_04')],
        [t('Heurt de bouclier', 1, 'inv_shield_05')],
      ],
    },
  ],

  builds: [
    {
      titre: 'Niveaux 10-60 : Protection (10/10/31)',
      intro:
        'Le build de leveling conseillé, même si tu vises Fureur ou Armes plus tard. Tu prends la Rage sur les coups reçus, tu gères plusieurs monstres et tu manges moins. Contrepartie : tu tues plus lentement.',
      source: timesaver('leveling'),
      etapes: [
        pas('10-14', 'Spécialisation Bouclier', 5, '5 % de blocage et 5 Rage par blocage'),
        pas('15-17', 'Vengeance améliorée', 3),
        pas('18-19', 'Coup de tonnerre amélioré', 2),
        pas('20-21', 'Master of Defense', 2, '5 Rage par esquive ou parade avec un bouclier'),
        pas('22', 'Coup de tonnerre amélioré', 1),
        pas('23', 'Dernier rempart', 1),
        pas('24', 'Rage sanguinaire améliorée', 1),
        pas('25', 'Vanguard', 1, 'Charge en Posture défensive'),
        pas('26', 'Rage sanguinaire améliorée', 1),
        pas('27-29', 'Anticipation', 3),
        pas('30', 'Bourrasque', 1),
        pas('31-33', 'Rage focalisée', 3),
        pas('34', 'Anticipation', 1),
        pas('35-39', 'Bastion', 5, '+10 % de dégâts avec un bouclier'),
        pas('40', 'Heurt de bouclier', 1),
        pas('41-43', 'Pourfendre amélioré', 3),
        pas('44-48', 'Déviation', 5),
        pas('49-53', 'Cruauté', 5),
        pas('54-55', 'Charge améliorée', 2),
        pas('56-60', 'Colère déchaînée', 5),
      ],
    },
    {
      titre: 'Niveaux 10-60 : Fureur (11/40/0)',
      intro:
        "Pour monter en groupe, avec un soigneur. Gore Drinker et Ivresse de la victoire donnent du soin, mais la spé est faible avant 20 (pas de double arme), puis jusqu'à Tourbillon au 36.",
      source: timesaver('leveling'),
      etapes: [
        pas('10-14', 'Cruauté', 5),
        pas('15-19', 'Colère déchaînée', 5),
        pas('20-21', 'Enrager', 2),
        pas('22-24', 'Folie sanguinaire', 3),
        pas('25', 'Reckless Swings', 1),
        pas('26-29', 'Spécialisation Ambidextrie', 4),
        pas('30', 'Souhait mortel', 1),
        pas('31-32', 'Gore Drinker', 2),
        pas('33', 'Spécialisation Ambidextrie', 1),
        pas('34', 'Enrager', 1),
        pas('35-37', 'Rafale', 3),
        pas('38-39', 'Tourbillon amélioré', 2),
        pas('40', 'Sanguinaire', 1),
        pas('41-42', 'Enrager', 2),
        pas('43-45', 'Furious Precision', 3),
        pas('46-50', 'Déviation', 5),
        pas('51-52', 'Exécution améliorée', 2),
        pas('53-54', 'Rage berserker améliorée', 2),
        pas('55-56', 'Fulgurance améliorée', 2),
        pas('57-59', 'Improved Tactical Mastery', 3),
        pas('60', 'Maîtrise de la Rage', 1),
      ],
    },
    {
      titre: 'Niveaux 10-60 : Armes (34/15/2)',
      intro:
        "L'autre option de groupe, à l'arme à deux mains : Pourfendre, Fulgurance puis Frappe mortelle au 40. Moins solide que la Protection en solo.",
      source: timesaver('leveling'),
      etapes: [
        pas('10-12', 'Pourfendre amélioré', 3),
        pas('13-14', 'Déviation', 2),
        pas('15-16', 'Fulgurance améliorée', 2),
        pas('17-19', 'Improved Tactical Mastery', 3),
        pas('20', 'Maîtrise de la Rage', 1),
        pas('21-23', 'Blessures profondes', 3),
        pas('24', 'Charge améliorée', 1),
        pas('25-27', 'Spécialisation Arme 2M', 3),
        pas('28', 'Spearing Strike', 1),
        pas('29', 'Charge améliorée', 1),
        pas('30', 'Attaques circulaires', 1),
        pas('31-32', 'Bloodthrill', 2),
        pas('33-34', "Maître d'armes", 2),
        pas('35-36', 'Heurtoir amélioré', 2),
        pas('37-39', "Maître d'armes", 3),
        pas('40', 'Frappe mortelle', 1),
        pas('41-45', 'Cruauté', 5),
        pas('46-50', 'Lingering Rage', 5),
        pas('51-55', 'Enrager', 5),
        pas('56-58', 'Déviation', 3),
        pas('59-60', 'Rage sanguinaire améliorée', 2),
      ],
    },
    {
      titre: 'Niveau 60 raid : Fureur (17/34/0)',
      intro:
        'Le meilleur DPS guerrier en raid (tier A chez timesaver). Deux armes à une main. On retire Gore Drinker, Folie sanguinaire et Déviation pour Blessures profondes, Empaler et Frappe héroïque améliorée. Variante donjons : Rage berserker améliorée passe en Enrager 5/5 et 1 point de Lingering Rage.',
      source: timesaver('fury'),
      etapes: [
        {
          levels: '60',
          note: 'respec complet, rangée par rangée : 17 Armes, 34 Fureur',
          picks: [
            { talent: 'Frappe héroïque améliorée', points: 3 },
            { talent: 'Pourfendre amélioré', points: 3 },
            { talent: 'Improved Tactical Mastery', points: 3 },
            { talent: 'Fulgurance améliorée', points: 2 },
            { talent: 'Maîtrise de la Rage', points: 1 },
            { talent: 'Blessures profondes', points: 3 },
            { talent: 'Empaler', points: 2 },
            { talent: 'Cruauté', points: 5 },
            { talent: 'Colère déchaînée', points: 5 },
            { talent: 'Furious Precision', points: 3 },
            { talent: 'Enrager', points: 4 },
            { talent: 'Spécialisation Ambidextrie', points: 5 },
            { talent: 'Reckless Swings', points: 1 },
            { talent: 'Exécution améliorée', points: 2 },
            { talent: 'Rage berserker améliorée', points: 2 },
            { talent: 'Souhait mortel', points: 1 },
            { talent: 'Tourbillon amélioré', points: 2 },
            { talent: 'Rafale', points: 3 },
            { talent: 'Sanguinaire', points: 1 },
          ],
        },
      ],
    },
    {
      titre: 'Niveau 60 raid : Protection (4/15/32)',
      intro:
        "Le tank de raid (tier A, premier choix de timesaver). Ajoute Défi (20 % de menace), Enrager et Mur protecteur amélioré (Mur protecteur toutes les 4 min). Variante donjons : 3 points d'Anticipation passent dans Coup de tonnerre amélioré pour les packs.",
      source: timesaver('protection'),
      etapes: [
        {
          levels: '60',
          note: 'respec complet, rangée par rangée : 4 Armes, 15 Fureur, 32 Protection',
          picks: [
            { talent: 'Déviation', points: 4 },
            { talent: 'Cruauté', points: 5 },
            { talent: 'Colère déchaînée', points: 5 },
            { talent: 'Enrager', points: 5 },
            { talent: 'Spécialisation Bouclier', points: 5 },
            { talent: 'Anticipation', points: 5 },
            { talent: 'Vengeance améliorée', points: 3 },
            { talent: 'Dernier rempart', points: 1 },
            { talent: 'Master of Defense', points: 2 },
            { talent: 'Défi', points: 3 },
            { talent: 'Vanguard', points: 1 },
            { talent: 'Mur protecteur amélioré', points: 2 },
            { talent: 'Bourrasque', points: 1 },
            { talent: 'Rage focalisée', points: 3 },
            { talent: 'Bastion', points: 5 },
            { talent: 'Heurt de bouclier', points: 1 },
          ],
        },
      ],
    },
    {
      titre: 'Niveau 60 raid et donjons : Armes (32/17/2)',
      intro:
        "Arme à deux mains et Frappe mortelle. Tier C en raid : environ 6 à 10 % derrière Fureur selon timesaver, mais l'effet de Frappe mortelle reste utile. Meilleure en PvP qu'en PvE.",
      source: timesaver('arms'),
      etapes: [
        {
          levels: '60',
          note: 'respec complet, rangée par rangée : 32 Armes, 17 Fureur, 2 Protection',
          picks: [
            { talent: 'Frappe héroïque améliorée', points: 3 },
            { talent: 'Pourfendre amélioré', points: 3 },
            { talent: 'Improved Tactical Mastery', points: 3 },
            { talent: 'Fulgurance améliorée', points: 2 },
            { talent: 'Maîtrise de la Rage', points: 1 },
            { talent: 'Blessures profondes', points: 3 },
            { talent: 'Spearing Strike', points: 1 },
            { talent: 'Spécialisation Arme 2M', points: 3 },
            { talent: 'Empaler', points: 2 },
            { talent: 'Bloodthrill', points: 2 },
            { talent: 'Attaques circulaires', points: 1 },
            { talent: "Maître d'armes", points: 5 },
            { talent: 'Heurtoir amélioré', points: 2 },
            { talent: 'Frappe mortelle', points: 1 },
            { talent: 'Cruauté', points: 5 },
            { talent: 'Lingering Rage', points: 5 },
            { talent: 'Enrager', points: 5 },
            { talent: 'Exécution améliorée', points: 2 },
            { talent: 'Rage sanguinaire améliorée', points: 2 },
          ],
        },
      ],
    },
  ],

  paliers: [
    {
      niveaux: '1-10',
      sorts:
        'Cri de guerre (1), Charge et Pourfendre (4), Coup de tonnerre (6), Frappe héroïque et Brise-genou (8), Rage sanguinaire (10)',
      utiliser:
        'Charge pour ouvrir, Pourfendre si le monstre vit assez longtemps, Frappe héroïque seulement avec de la Rage en trop.',
      achats:
        'Prends tous les rangs de Pourfendre et Cri de guerre. Au 10 : quête de Posture défensive (Fracasser armure et Provocation).',
    },
    {
      niveaux: '12-20',
      sorts:
        'Coup de bouclier et Fulgurance (12), Cri démoralisant, Vengeance et Maîtrise tactique (14), Coup railleur et Maîtrise du blocage (16), Désarmement (18), Enchaînement, Représailles, Ivresse de la victoire et Heurtoir (20)',
      utiliser:
        'Maîtrise du blocage puis Vengeance en Protection. Ivresse de la victoire après chaque mort : 10 % de vie, sans Rage. Double arme possible dès le 20.',
      achats:
        'Protection : tous les rangs de Frappe héroïque, Coup de tonnerre, Fracasser armure, Vengeance, Cri démoralisant, Enchaînement. Tu peux sauter Désarmement et Heurtoir.',
    },
    {
      niveaux: '22-30',
      sorts:
        "Cri d'intimidation (22), Exécution (24), Cri de défi (26), Mur protecteur (28), Rage berserker (30), Posture berserker et Interception (quête du 30)",
      utiliser:
        "Exécution sous 20 % de vie. Cri d'intimidation pour placer un bandage. Mur protecteur en dernier recours (15 min de recharge).",
      achats:
        "Protection : saute Cri d'intimidation. Fureur : saute les rangs 2+ de Coup railleur et Enchaînement, et Heurtoir. Armes : saute Brise-genou, Cri démoralisant et Coup railleur.",
    },
    {
      niveaux: '32-40',
      sorts:
        'Tourbillon (36), Volée de coups (38), nouveaux rangs de Coup de bouclier, Brise-genou, Vengeance, Fracasser armure, Exécution, Frappe héroïque, Pourfendre, Enchaînement',
      utiliser:
        'Heurt de bouclier (talent, 40) dès qu’il est prêt en Protection. Sanguinaire (talent, 40) en Fureur, Frappe mortelle (talent, 40) en Armes.',
      achats:
        'Protection : saute Tourbillon et Volée de coups. Fureur et Armes : tous les rangs d’Overpower.',
    },
    {
      niveaux: '42-50',
      sorts:
        'Rangs de Cri de guerre, Interception, Cri démoralisant, Fulgurance, Vengeance, Charge, Fracasser armure, Heurtoir, Coup railleur, Coup de tonnerre, Exécution ; Frappe mortelle, Sanguinaire, Heurt de bouclier rang 2 (48) ; Témérité (50)',
      utiliser:
        'Témérité (Posture berserker) pour un gros pic de dégâts, sur une très longue recharge.',
      achats: 'Mêmes règles : Pourfendre et Cri de guerre toujours, le reste selon ta spé.',
    },
    {
      niveaux: '52-60',
      sorts:
        'Derniers rangs : Cri de guerre et Interception (52), Vengeance, Heurtoir, Brise-genou (54), Frappe héroïque, Exécution (56), Volée de coups, Coup de tonnerre, Fracasser armure (58), Pourfendre, Fulgurance, Enchaînement, Frappe mortelle, Sanguinaire, Heurt de bouclier (60)',
      utiliser: 'Au 60 : respec selon ton rôle de raid (voir les builds).',
      achats:
        'Garde de l’or pour le respec et le pré-raid (Heaume Cœur-de-lion, Persuader, consommables).',
    },
  ],

  quetes: [
    {
      niveau: '10',
      quete: 'Quête de Posture défensive',
      detail:
        'Dans ta zone de départ : Goldshire (Human), Dolanaar (Night Elf), Kharanos (Dwarf, Gnome). Donne Posture défensive, Fracasser armure et Provocation ; une suite donne une arme à une main.',
    },
    {
      niveau: '30',
      quete: 'The Islander (Posture berserker)',
      detail:
        "N'importe quel maître guerrier d'une capitale, sauf Darnassus, t'envoie sur Ile de la Dispute près de Ratchet. Donne Posture berserker et Interception.",
    },
    {
      niveau: '30+',
      quete: 'Hache de tourbillon',
      detail:
        "Suite de la quête de Posture berserker, passe par Montagnes d'Alterac. Dure au 30, mais beaucoup de composants sont à l'hôtel des ventes.",
    },
  ],

  rotations: [
    {
      titre: 'Solo en Protection (leveling)',
      etapes: [
        'Charge, puis Cri de guerre et Cri démoralisant.',
        'Maîtrise du blocage : il est hors du temps de recharge global.',
        'Vengeance dès qu’il s’allume.',
        'Heurt de bouclier à chaque recharge à partir du 40.',
        'Coup de tonnerre pour garder le ralentissement d’attaque sur la cible.',
        'Pourfendre si le monstre vit assez longtemps, Fracasser armure avec la Rage en trop.',
        'Frappe héroïque seulement au-dessus de 30 Rage.',
        'Ivresse de la victoire après la mort.',
      ],
      note: 'Plusieurs monstres : Coup de tonnerre d’abord (4 cibles, -20 % de vitesse d’attaque), Maîtrise du blocage, Vengeance, Heurt de bouclier sur celui qui tape le plus fort, Enchaînement au-dessus de 30 Rage. Contre les lanceurs de sorts : Coup de bouclier, puis Bourrasque s’il fuit.',
    },
    {
      titre: 'Solo en Fureur (leveling)',
      etapes: [
        'Charge, Cri de guerre toujours actif.',
        'Reckless Swings si tu es au-dessus de 30 % de vie.',
        'Sanguinaire à chaque recharge.',
        'Ivresse de la victoire dès qu’il est disponible.',
        'Fulgurance quand la cible esquive.',
        'Si Gore Drinker n’est pas actif : Rage sanguinaire ou Rage berserker.',
        'Cri démoralisant, puis Tourbillon.',
        'Exécution pour finir quand tu as moins de 20 Rage.',
      ],
      note: 'Reste surtout en Posture de combat pendant le leveling. Plusieurs monstres : même ouverture, Enchaînement seulement au-dessus de 60 Rage.',
    },
    {
      titre: 'Tank au 60 : une cible',
      etapes: [
        'Maîtrise du blocage.',
        'Vengeance.',
        'Heurt de bouclier.',
        'Garde 5 Fracasser armure sur la cible.',
        'Garde Coup de tonnerre, Cri de guerre et Cri démoralisant.',
        'Pourfendre si ta menace est déjà haute.',
        'Fracasser armure avec la Rage et les temps de recharge libres.',
        'Frappe héroïque au-dessus de 30 Rage.',
      ],
      note: 'Sous 20 %, Exécution frappe fort mais demande de quitter Posture défensive : ne change pas de posture avec beaucoup de Rage ou sous de gros dégâts.',
    },
    {
      titre: 'Tank au 60 : packs',
      etapes: [
        'Coup de tonnerre.',
        'Maîtrise du blocage, puis Vengeance.',
        'Heurt de bouclier.',
        '5 Fracasser armure sur la cible prioritaire.',
        'Cri de guerre et Cri démoralisant.',
        'Enchaînement au-dessus de 30 Rage.',
      ],
      note: 'Représailles (Posture de combat) est un gros bouton de dégâts quand plusieurs ennemis te frappent.',
    },
    {
      titre: 'Tank : ouverture de raid',
      etapes: [
        'Charge.',
        'Alterne Shield Block et Frappe héroïque (au-dessus de 30 Rage) trois fois pendant les premiers coups.',
        'Rage sanguinaire, puis Cri de guerre si c’est ton rôle.',
        'Optionnel : Posture de combat pour Représailles, puis retour en Posture défensive.',
        'Heurt de bouclier, Vengeance, puis trois Fracasser armure.',
        'Vengeance, puis deux Fracasser armure pour arriver à 5.',
        'Coup de tonnerre, Vengeance et Cri démoralisant.',
      ],
      note: 'Saute un affaiblissement si quelqu’un d’autre le pose déjà.',
    },
    {
      titre: 'Fureur au 60 : une cible',
      etapes: [
        'Cri de guerre toujours actif ; Fracasser armure si ton groupe compte sur toi.',
        'Exécution sous 20 %.',
        'Tourbillon.',
        'Sanguinaire.',
        'Fulgurance sous 40 Rage.',
        'Frappe héroïque au-dessus de 65 Rage.',
        'Brise-genou au-dessus de 85 Rage.',
      ],
      note: 'Posture de base : Posture berserker. Souhait mortel pendant l’Execute ou une phase de cleave, avec Témérité pour les phases de burn.',
    },
    {
      titre: 'Fureur au 60 : plusieurs cibles',
      etapes: [
        'Cri de guerre ; Fracasser armure sur la cible principale si besoin.',
        'Tourbillon.',
        'Exécution sur une cible prioritaire sous 20 %.',
        'Sanguinaire.',
        'Fulgurance sous 30 Rage.',
        'Enchaînement au-dessus de 60 Rage.',
      ],
      note: 'Depuis les correctifs du 16 novembre, Frappe héroïque et Enchaînement ne consomment plus les charges de Rafale.',
    },
    {
      titre: 'Armes au 60',
      etapes: [
        'Pourfendre actif.',
        'Frappe mortelle.',
        'Fulgurance quand il s’allume.',
        'Spearing Strike avant Heurtoir sur les Giants et Dragonkin, sinon juste après.',
        'Exécution sous 20 %.',
        'Frappe héroïque au-dessus de 40 Rage, pas pendant l’Execute.',
      ],
      note: 'Packs : accumule la Rage, Pourfendre sur la cible principale, Attaques circulaires, Frappe mortelle, Fulgurance, Enchaînement au-dessus de 45 Rage, Tourbillon.',
    },
  ],
  stats: [
    {
      contexte: 'Leveling (toutes spés)',
      ordre:
        'Arme > Force > Endurance > Armure > Agilité (Protection) ; Fureur : armes > Force > Toucher > Crit > Endurance',
    },
    {
      contexte: 'Fureur au 60',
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
      contexte: 'Armes au 60',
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
        { emplacement: 'Main droite', objet: 'Hache de Haggard (quête Dead-tooth Jack)' },
        { emplacement: 'Bouclier', objet: 'Stormforged Protector (quête The Skybreaker Bulwark)' },
        { emplacement: 'Distance', objet: "Militia Bow (quête Rare Books, Forêt d'Elwynn)" },
      ],
    },
    {
      tranche: 'Niveau 20 (Protection, Alliance)',
      pieces: [
        { emplacement: 'Tête', objet: "Guard's Silvered Chain Helm (forge)" },
        { emplacement: 'Cou', objet: "Erudite's Amulet (quête Friend of the Library)" },
        {
          emplacement: 'Épaules',
          objet: "Epaulières en mailles solides (quête WANTED: Chok'sul, Loch Modan)",
        },
        { emplacement: 'Dos', objet: 'Cape of the Brotherhood (Mortemines, Edwin VanCleef)' },
        {
          emplacement: 'Torse',
          objet: "Tunique de la marche de l'Ouest (quête The Defias Brotherhood, Mortemines)",
        },
        { emplacement: 'Poignets', objet: 'Bandsaw Wristbands (Mortemines, Sneed)' },
        { emplacement: 'Mains', objet: 'Gloves of the Fang (Cavernes des Lamentations)' },
        {
          emplacement: 'Taille',
          objet: 'Torsade de Cobrahn (Cavernes des Lamentations, Lord Cobrahn)',
        },
        {
          emplacement: 'Jambes',
          objet: 'Leggings of the Fang (Cavernes des Lamentations, Lord Cobrahn)',
        },
        {
          emplacement: 'Pieds',
          objet: 'Footpads of the Fang (Cavernes des Lamentations, Lord Serpentis)',
        },
        { emplacement: 'Doigt', objet: 'First Mate Band (Mortemines, Mr. Châtiment)' },
        {
          emplacement: 'Main droite',
          objet: "Fendoir du Boucher (Donjon d'Ombrecroc, Razorclaw the Butcher)",
        },
        { emplacement: 'Bouclier', objet: 'Carapace de Kresh (Cavernes des Lamentations, Kresh)' },
        { emplacement: 'Distance', objet: "Dull Sawblade (Mortemines, Sneed's Shredder)" },
      ],
    },
    {
      tranche: 'Niveau 30 (Protection, Alliance)',
      pieces: [
        { emplacement: 'Tête', objet: "Camail en acier trempé (quête Grimand's Armor)" },
        {
          emplacement: 'Cou',
          objet: 'Thermaplugg Medal of Honor (Gnomeregan, Crowd Pummeler 9-60)',
        },
        {
          emplacement: 'Épaules',
          objet: 'Reliquary Mantle (Excavation Site: Wetlands, Relic Guardian)',
        },
        { emplacement: 'Dos', objet: "Peau de Fenrus (Donjon d'Ombrecroc, Fenrus the Devourer)" },
        { emplacement: 'Torse', objet: "Haubert en acier trempé (quête Furen's Armor)" },
        {
          emplacement: 'Poignets',
          objet: "Cultist's Armguards (quête Blackfathom Villainy, Profondeurs de Brassenoire)",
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
            'Rune-Etched Ring (quête Gleaning Our Future, Les Paluns) ; Sceau de Wrynn (quête An Audience with the King, Stormwind)',
        },
        {
          emplacement: 'Main droite',
          objet: 'Hache à crocs (Kraal de Tranchebauge, Charlga Razorflank)',
        },
        {
          emplacement: 'Main gauche',
          objet: "Coeur d'Agamaggan (Kraal de Tranchebauge, Charlga Razorflank)",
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
        { emplacement: 'Tête', objet: 'Casque viking à cornes (Uldaman, Eric "The Swift")' },
        { emplacement: 'Cou', objet: 'Abomination Chain (Souilles de Tranchebauge, Glutton)' },
        { emplacement: 'Épaules', objet: 'Epaulières ornées en mithril (forge)' },
        {
          emplacement: 'Dos',
          objet: 'Waterlogged Burial Shroud (The Drowned City, Primeval Elemental)',
        },
        {
          emplacement: 'Torse',
          objet: "Carapace de Tuten'kash (Souilles de Tranchebauge, Tuten'kash)",
        },
        { emplacement: 'Mains', objet: 'Gantelets en vrai-argent (forge)' },
        { emplacement: 'Jambes', objet: 'Jambières ornées en mithril (forge)' },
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
          objet: 'Egide of the Scarlet Commander (Monastère écarlate, Scarlet Commander Mograine)',
        },
        { emplacement: 'Distance', objet: 'Arc court de Baelog (Uldaman, Baelog)' },
      ],
    },
    {
      tranche: 'Niveau 50 (Protection, Alliance)',
      pieces: [
        { emplacement: 'Tête', objet: 'Visière de fureur (quête Plumes vaudou)' },
        { emplacement: 'Cou', objet: 'Sentimental Locket (Alcaz Prison, Katerina the Cleaner)' },
        { emplacement: 'Épaules', objet: "Epaulières d'acier-rasoir (quête Plumes vaudou)" },
        {
          emplacement: 'Dos',
          objet: "Cloak of the Tidemistress (Alcaz Prison, Tidemistress Ca'zass)",
        },
        { emplacement: 'Torse', objet: "Carapace de Tuten'kash (Souilles de Tranchebauge)" },
        {
          emplacement: 'Poignets',
          objet: 'Garde-poignets de sergent-major en plaques (vendeur Officer Areyn, Stormwind)',
        },
        {
          emplacement: 'Mains',
          objet:
            'Gantelets de plaques mâchefer (quête Curse These Fat Fingers, Gorge des Vents brûlants)',
        },
        {
          emplacement: 'Taille',
          objet: 'Girdle of Extracted Answers (Alcaz Prison, The Questioner)',
        },
        {
          emplacement: 'Jambes',
          objet: 'Jambières élémentaires de Rockridge (Maraudon, Princess Theradras)',
        },
        { emplacement: 'Pieds', objet: 'Bottes des forgeurs (quête Return to Tymor, Ironforge)' },
        {
          emplacement: 'Doigts',
          objet:
            "Anneau de noirepierre (Maraudon) ; Wrex's Pinky Ring (Alcaz Prison, Overseer Wrex)",
        },
        {
          emplacement: 'Bijoux',
          objet:
            'Cleansed Vilebranch Medallion (quête Saving Sharpbeak, Hinterlands) ; Boussole de Smotts (quête Facing Negolash, Vallée de Strangleronce)',
        },
        {
          emplacement: 'Main droite',
          objet: "Katerina's Shanker (Alcaz Prison, Katerina the Cleaner)",
        },
        {
          emplacement: 'Bouclier',
          objet: 'Bouclier de garde renforcée (Profondeurs de Blackrock, Lord Roccor)',
        },
        {
          emplacement: 'Distance',
          objet: "Truthseeker's Bow (quête Greater Friend of the Library)",
        },
      ],
    },
    {
      tranche: 'Armes Fureur et Armes par niveau (Alliance)',
      pieces: [
        {
          emplacement: 'Niveau 10',
          objet:
            "Fureur : Hache de Haggard + Dague d'Umbral (quête Grey Iron Weapons). Armes : Empyrean Greatsword (quête Confront Lorthuna)",
        },
        {
          emplacement: 'Niveau 20',
          objet:
            "Fureur : Lame de cruauté (Mortemines, VanCleef) + Fendoir du Boucher (Donjon d'Ombrecroc). Armes : Puissant marteau de Smite (Mortemines, Mr. Châtiment)",
        },
        {
          emplacement: 'Niveau 30',
          objet:
            'Fureur : Hache à crocs (Kraal de Tranchebauge) + Coup de poing sanglant en laiton (Monastère écarlate). Armes : Démembreur (Kraal de Tranchebauge, Overlord Ramtusk)',
        },
        {
          emplacement: 'Niveau 40',
          objet:
            "Fureur : Slavecrusher Scepter + Epée du triomphe (quête Bring the Light, Souilles de Tranchebauge). Armes : Bloodied Gutslicer (Krol'dok Stronghold)",
        },
        {
          emplacement: 'Niveau 50',
          objet:
            "Fureur : Eater of the Dead (Temple of Atal'Hakkar) + Katerina's Shanker (Alcaz Prison). Armes : Alcaz Willcrusher (Alcaz Prison, Overseer Wrex)",
        },
      ],
    },
  ],
  bis60: [
    { emplacement: 'Tête', objet: 'Heaume Coeur-de-lion (forge)' },
    {
      emplacement: 'Cou',
      objet:
        "Perles de puissance ogre (quête Falrin's Vendetta, Hache-tripes) ; tank : Horn of Ve'han (quête Work Well Done, Mount Hyjal)",
    },
    {
      emplacement: 'Épaules',
      objet:
        'Epaulières de précision (Pic Blackrock, Pyroguard Emberseer) ; tank : Spallières de Sancteforge (Pic Blackrock, The Beast)',
    },
    {
      emplacement: 'Dos',
      objet:
        'Cape of the Black Baron (Stratholme, Baron Rivendare) ; tank : Cape changeante (travail du cuir)',
    },
    {
      emplacement: 'Torse',
      objet:
        "Dawn Armor (travail du cuir) ; tank : Breastplate of the Chromatic Flight (quête, Maleterres de l'ouest)",
    },
    {
      emplacement: 'Poignets',
      objet:
        "Bracières du champ d'honneur (Pic Blackrock, Warchief Rend Blackhand) ; tank : Spike Crested Bracers (Blackmaw Hold, Bonesnout the Unbroken)",
    },
    {
      emplacement: 'Mains',
      objet: "Poignes de fer de Voone (quête Maxwell's Mission, Pic Blackrock)",
    },
    { emplacement: 'Taille', objet: 'Ceinturon de Brigam (Pic Blackrock, General Drakkisath)' },
    { emplacement: 'Jambes', objet: 'Jambières titanesques (forge)' },
    { emplacement: 'Pieds', objet: 'Greaves of Glory (forge)' },
    { emplacement: 'Doigt 1', objet: 'Anneau de noirepierre (Maraudon, Princess Theradras)' },
    { emplacement: 'Doigt 2', objet: "Venomvessel Ring (The Shaper's Terrace, Venomridge)" },
    { emplacement: 'Bijou 1', objet: 'Oeil de Couveuse (Pic Blackrock, Mother Smolderweb)' },
    {
      emplacement: 'Bijou 2',
      objet: 'Cleansed Vilebranch Medallion (quête Saving Sharpbeak, Hinterlands)',
    },
    { emplacement: 'Armes Fureur', objet: 'Persuader + Ironwood Blade (forge)' },
    { emplacement: 'Arme Armes', objet: "Forest Defender's Axe (forge)" },
    { emplacement: 'Armes tank', objet: 'Greenhammer + Evergreen Shield (forge)' },
    { emplacement: 'Distance', objet: 'Arc du satyre (Hache-tripes, Zevrim Thornhoof)' },
    {
      emplacement: 'Consommables',
      objet:
        'DPS : Flask of the Titans, Elixir of the Mongoose, Pierre à aiguiser dense. Tank : Flask of Natural Precision, Elixir of the Phalanx, Pierre à aiguiser dense',
    },
  ],

  raid: [
    'Fureur est le meilleur DPS guerrier en raid (tier A chez timesaver) : meilleur cleave de mêlée avec Tourbillon, forte phase Exécution et Fracasser armure. Armes est tier C, environ 6 à 10 % derrière.',
    'Protection Warrior est le premier choix de tank de timesaver pour Barrow Deeps (10) et Hyjal Summit (20), à côté du Farouche Druid.',
    'Seul guerrier du groupe ? Cri de guerre, 5 Fracasser armure, Coup de tonnerre et Cri démoralisant passent avant tes propres dégâts. Fracasser armure est le plus gros bouton de DPS de raid que tu puisses presser.',
    'Tank : Mur protecteur réduit les dégâts de 60 % pendant 12 s ; recharge de 15 min, 4 min avec Mur protecteur amélioré. Garde-le pour quand tu mourrais sans. Dernier rempart donne 30 % de vie max pendant 20 s.',
    'Tank : Coup railleur (Posture de combat) et Cri de défi sont tes secours si Provocation rate.',
    'Fureur : vise 9 % de toucher et Weapon Skill 305. Tes techniques ratent un boss 8 % du temps, tes attaques auto en double arme bien plus.',
    'Fureur : Souhait mortel (+20 % de dégâts physiques, 3 min de recharge) pendant l’Execute ou une phase de cleave ; avec Témérité sur les phases de burn.',
    "Repaire d'Onyxia : chaque membre du raid doit avoir le Amulette drakefeu dans ses sacs. Monte ta résistance au feu avant d'entrer.",
    'Les buffs mondiaux tombent quand tu entres dans un raid (correctif du 23 novembre) : ne compte pas dessus.',
  ],

  macros: [
    {
      titre: 'Charge ou Interception',
      code: '#showtooltip\n/cast [stance:1] Charge; [stance:3] Interception; Posture de combat',
      note: 'Avec Vanguard, remplace [stance:1] par [stance:1/2] pour charger en Posture défensive.',
    },
    {
      titre: 'Fulgurance avec changement de posture',
      code: '#showtooltip Fulgurance\n/cast [nostance:1] Posture de combat; Fulgurance',
      note: 'Premier appui : Posture de combat. Deuxième appui : Fulgurance.',
    },
    {
      titre: 'Une seule touche d’interruption',
      code: '#showtooltip\n/cast [stance:3] Volée de coups; Coup de bouclier',
    },
    {
      titre: 'Frappe héroïque ou Enchaînement',
      code: '#showtooltip\n/startattack\n/cast [mod:shift] Enchaînement; Frappe héroïque',
      note: 'Appui simple : Frappe héroïque. Avec Maj : Enchaînement. Seulement avec de la Rage en trop.',
    },
    {
      titre: 'Sanguinaire + Frappe héroïque',
      code: '#showtooltip Sanguinaire\n/startattack\n/cast [mod:shift] Frappe héroïque\n/cast Sanguinaire',
      note: 'Armes : remplace Sanguinaire par Frappe mortelle. Tank : par Heurt de bouclier.',
    },
    {
      titre: 'Burst (Souhait mortel, Témérité, bijoux)',
      code: '#showtooltip Témérité\n/cast Souhait mortel\n/cast [stance:3] Témérité; Posture berserker\n/use 13\n/use 14',
      note: 'Appuie jusqu’à ce que tout soit parti. Pas Fureur : supprime la ligne Souhait mortel.',
    },
    {
      titre: 'Provocation',
      code: '#showtooltip Provocation\n/cast [nostance:2] Posture défensive; Provocation',
    },
    {
      titre: 'Maîtrise du blocage + Vengeance',
      code: '#showtooltip Vengeance\n/cast Maîtrise du blocage\n/cast Vengeance',
      note: 'Maîtrise du blocage est hors du temps de recharge global : une touche pour les deux.',
    },
    {
      titre: 'Mur protecteur ou Dernier rempart',
      code: '#showtooltip\n/cast [mod:shift] Dernier rempart; [nostance:2] Posture défensive; Mur protecteur',
    },
    {
      titre: 'Volée de coups sur le focus',
      code: '#showtooltip Volée de coups\n/cast [nostance:3] Posture berserker; [@focus,harm,nodead] Volée de coups; Volée de coups',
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
    "Minage + Forge (Forge) est le choix de timesaver pour presque tous les guerriers, du 1 au 60 : pierres à aiguiser et pierres de lest en leveling, puis Heaume Cœur-de-lion, Jambières titanesques, Greaves of Glory et la meilleure arme de chaque spé (Persuader, Ironwood Blade, Greenhammer, Evergreen Shield, Forest Defender's Axe). Seul un mineur 300 fond le Heavy Thorium Bar des nouvelles pièces Glory. Pour le raid, Forge + Alchimie (Flask of the Titans, Potion de rage puissante, transmutations Arcanite et Legionite). Pour l'or en leveling : Minage + Dépeçage (Camp Chair : 2 % de crit). Ingénierie pour le PvP. Achète Dawn Armor et Cape changeante (cuir, liés quand équipés) au lieu de lâcher la Forge. Prends aussi Secourisme, Cuisine (+5 % d'expérience avec Bien nourri) et Pêche.",

  sources: [
    {
      nom: 'Blizzard — WoW: Forever Hotfixes (15 décembre 2026)',
      url: 'https://news.blizzard.com/en-us/article/24315281/wow-forever-hotfixes-december-15-2026',
    },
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
      nom: 'timesaver.gg : rotation Fureur',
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
      nom: 'timesaver.gg : stuff de leveling Fureur',
      url: 'https://timesaver.gg/tools/wow-forever/leveling-gear/warrior/fury',
    },
    {
      nom: 'timesaver.gg : stuff de leveling Armes',
      url: 'https://timesaver.gg/tools/wow-forever/leveling-gear/warrior/arms',
    },
    {
      nom: 'timesaver.gg : tier list raid',
      url: 'https://timesaver.gg/guides/wow-forever/tier-list/raid',
    },
  ],
};
