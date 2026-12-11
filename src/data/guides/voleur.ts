import type { GuideClasse } from './types';

// Guide du voleur (Alliance) sur WoW Forever, patch 1.60.1.
// Arbres : wowclassicforever.info/talent/rogue/ (rangées, icônes) recoupé avec classicwowforever.com.
// Builds, rotations, stats et stuff : timesaver.gg (vérifié après les hotfixes du 8 décembre 2026).
const t = (name: string, max: number, icon: string) => ({ name, max, icon });

export const guide: GuideClasse = {
  slug: 'voleur',
  nom: 'Voleur',
  icone: 'classicon_rogue',
  roles: 'DPS mêlée',
  resume:
    'Monte en Combat (16/35/0) : Riposte, Evasion et Vanish te gardent en vie, Blade Flurry frappe un deuxième monstre. Au 60, Subtlety (12/8/31) est classé S en DPS ; Combat reste le choix simple en raid.',
  maj: '11 décembre 2026',

  plan: [
    {
      niveaux: '1-10',
      spe: 'Aucune',
      objectif:
        'Sinister Strike, Eviscerate, Slice and Dice. Quête de classe au 10 pour Blade of Cunning.',
    },
    {
      niveaux: '10-20',
      spe: 'Combat',
      objectif:
        'Remorseless Attacks, Efficient Strikes, Coup de Grace, Deflection. Quête des poisons au 20.',
    },
    {
      niveaux: '20-32',
      spe: 'Combat',
      objectif: 'Riposte au 22, Shank au 24, Cheap Shot au 26, Blade Flurry au 32.',
    },
    {
      niveaux: '32-42',
      spe: 'Combat',
      objectif:
        'Hack and Slash, puis Adrenaline Rush au 42. The Eye of Bhossca dès le 30 pour Ruby-Adorned Blade.',
    },
    {
      niveaux: '42-60',
      spe: 'Combat',
      objectif: 'Malice, Improved Slice and Dice, Lethality, Cold Blood, puis Flash of Steel.',
    },
    {
      niveaux: '60',
      spe: 'Subtlety, Combat ou Assassination',
      objectif:
        'Respec raid : Subtlety 12/8/31, Combat 16/35/0 ou Assassination 31/19/1. Hit 8 %, Expertise 6,5 %.',
    },
  ],
  conseilsRace:
    "Gnome en premier : Eureka! (−10 % d'énergie sur tes techniques de dégâts non périodiques et +10 % de dégâts pendant 8 s) est le meilleur racial, plus Expansive Mind (+5 % d'énergie max) et Escape Artist. Humain pour le PvP : Will to Survive retire les étourdissements, Ruthless donne +1 % de critique. Night Elf : Elune's Light (+10 % de critique 15 s) et Shadowmeld. Dwarf : Stoneform retire saignements, poisons et maladies ; Artisan's Precision donne +1 % de toucher. High Order Skyborne est jugé faible (Wind Blessed : +2 % de hâte). L'écart est petit : joue la race qui te plaît.",

  arbres: [
    {
      id: 'assassination',
      name: 'Assassination',
      tiers: [
        [
          t('Improved Gouge', 3, 'ability_gouge'),
          t('Remorseless Attacks', 2, 'ability_fiegndead'),
          t('Malice', 5, 'ability_racial_bloodrage'),
        ],
        [
          t('Ruthlessness', 3, 'ability_druid_disembowel'),
          t('Improved Expose Armor', 2, 'ability_warrior_riposte'),
          t('Improved Slice and Dice', 3, 'ability_rogue_slicedice'),
        ],
        [
          t('Vigor', 2, 'spell_nature_earthbindtotem'),
          t('Blood Splatter', 1, 'ability_rogue_rupture'),
          t('Lethality', 2, 'ability_criticalstrike'),
        ],
        [
          t('Vile Poisons', 5, 'ability_rogue_feigndeath'),
          t('Cold Blood', 1, 'spell_ice_lament'),
          t('Improved Poisons', 5, 'ability_poisons'),
        ],
        [
          t('Relentless Strikes', 5, 'ability_warrior_decisivestrike'),
          t('Venom', 1, 'inv_sword_31'),
          t('Improved Kidney Shot', 2, 'ability_rogue_kidneyshot'),
        ],
        [t('Seal Fate', 3, 'spell_shadow_chilltouch')],
        [t('Mutilate', 1, 'ability_rogue_deadlybrew')],
      ],
    },
    {
      id: 'combat',
      name: 'Combat',
      tiers: [
        [
          t('Coup de Grace', 3, 'ability_rogue_eviscerate'),
          t('Efficient Strikes', 2, 'spell_shadow_ritualofsacrifice'),
          t('Lightning Reflexes', 5, 'spell_nature_invisibilty'),
        ],
        [
          t('Puncturing Wounds', 3, 'ability_backstab'),
          t('Deflection', 3, 'ability_parry'),
          t('Precision', 3, 'ability_marksmanship'),
          t('Improved Sprint', 2, 'ability_rogue_sprint'),
        ],
        [
          t('Endurance', 2, 'spell_shadow_shadowward'),
          t('Riposte', 1, 'ability_warrior_challange'),
          t('Composure', 2, 'ability_rogue_fleetfooted'),
        ],
        [
          t('Improved Kick', 2, 'ability_kick'),
          t('Flawless Execution', 1, 'inv_sword_35'),
          t('Weapon Expertise', 2, 'spell_holy_blessingofstrength'),
          t('Aggression', 3, 'ability_racial_avatar'),
        ],
        [
          t('Dual Wield Specialization', 2, 'ability_dualwield'),
          t('Blade Flurry', 1, 'ability_warrior_punishingblow'),
          t('Hack and Slash', 5, 'inv_sword_27'),
        ],
        [t('Flash of Steel', 5, 'ability_rogue_restlessblades')],
        [t('Adrenaline Rush', 1, 'spell_shadow_shadowworddominate')],
      ],
    },
    {
      id: 'subtlety',
      name: 'Subtlety',
      tiers: [
        [
          t('Setup', 3, 'spell_nature_mirrorimage'),
          t('Master of Deception', 3, 'spell_shadow_charm'),
          t('Opportunity', 5, 'ability_warrior_warcry'),
        ],
        [
          t('Dirty Deeds', 2, 'spell_shadow_summonsuccubus'),
          t('Camouflage', 3, 'ability_stealth'),
          t('Improved Ambush', 3, 'ability_rogue_ambush'),
          t('Dirty Tricks', 2, 'ability_sap'),
        ],
        [
          t('Initiative', 3, 'spell_shadow_fumble'),
          t('Premeditation', 1, 'spell_shadow_possession'),
          t('Serrated Blades', 3, 'inv_sword_17'),
        ],
        [
          t('Elusiveness', 2, 'spell_magic_lesserinvisibilty'),
          t('Ghostly Strike', 1, 'spell_shadow_curse'),
          t('Quick Getaway', 2, 'ability_rogue_blackjack'),
        ],
        [
          t('Heightened Senses', 2, 'ability_ambush'),
          t('Preparation', 1, 'spell_shadow_antishadow'),
          t('Hemorrhage', 1, 'spell_shadow_lifedrain'),
        ],
        [t('Boot Knife', 5, 'inv_sword_32')],
        [t('Death Mark', 1, 'ability_creature_cursed_02')],
      ],
    },
  ],

  builds: [
    {
      titre: 'Niveaux 10-60 : Combat (16/35/0)',
      intro:
        'Le build le plus simple en solo. Riposte, Evasion et Vanish te gardent en vie ; Blade Flurry touche un monstre de plus.',
      source: {
        nom: 'Timesaver : leveling voleur',
        url: 'https://timesaver.gg/guides/wow-forever/rogue/leveling',
      },
      etapes: [
        { levels: '10-11', picks: [{ talent: 'Remorseless Attacks', points: 2 }] },
        { levels: '12-13', picks: [{ talent: 'Efficient Strikes', points: 2 }] },
        { levels: '14-16', picks: [{ talent: 'Coup de Grace', points: 3 }] },
        { levels: '17-19', picks: [{ talent: 'Deflection', points: 3 }] },
        { levels: '20-21', picks: [{ talent: 'Precision', points: 2 }] },
        { levels: '22', picks: [{ talent: 'Riposte', points: 1 }] },
        { levels: '23', picks: [{ talent: 'Precision', points: 1 }] },
        { levels: '24-25', picks: [{ talent: 'Endurance', points: 2 }] },
        { levels: '26', picks: [{ talent: 'Lightning Reflexes', points: 1 }] },
        { levels: '27', picks: [{ talent: 'Flawless Execution', points: 1 }] },
        { levels: '28-30', picks: [{ talent: 'Aggression', points: 3 }] },
        { levels: '31', picks: [{ talent: 'Weapon Expertise', points: 1 }] },
        { levels: '32', picks: [{ talent: 'Blade Flurry', points: 1 }] },
        { levels: '33', picks: [{ talent: 'Weapon Expertise', points: 1 }] },
        { levels: '34-35', picks: [{ talent: 'Dual Wield Specialization', points: 2 }] },
        { levels: '36-40', picks: [{ talent: 'Hack and Slash', points: 5 }] },
        { levels: '41', picks: [{ talent: 'Flash of Steel', points: 1 }] },
        { levels: '42', picks: [{ talent: 'Adrenaline Rush', points: 1 }] },
        { levels: '43-45', picks: [{ talent: 'Malice', points: 3 }] },
        { levels: '46-48', picks: [{ talent: 'Improved Slice and Dice', points: 3 }] },
        { levels: '49-50', picks: [{ talent: 'Ruthlessness', points: 2 }] },
        { levels: '51-52', picks: [{ talent: 'Malice', points: 2 }] },
        { levels: '53-54', picks: [{ talent: 'Lethality', points: 2 }] },
        { levels: '55', picks: [{ talent: 'Ruthlessness', points: 1 }] },
        { levels: '56', picks: [{ talent: 'Cold Blood', points: 1 }] },
        { levels: '57-60', picks: [{ talent: 'Flash of Steel', points: 4 }] },
      ],
    },
    {
      titre: 'Niveaux 10-60 : Subtlety (9/21/21)',
      intro:
        'Alternative pour monter en groupe, ou dès le 30 si tu as une bonne dague. Ouvertures en Ambush et Garrote.',
      source: {
        nom: 'Timesaver : leveling voleur',
        url: 'https://timesaver.gg/guides/wow-forever/rogue/leveling',
      },
      etapes: [
        { levels: '10-11', picks: [{ talent: 'Remorseless Attacks', points: 2 }] },
        { levels: '12-13', picks: [{ talent: 'Efficient Strikes', points: 2 }] },
        { levels: '14-18', picks: [{ talent: 'Opportunity', points: 5 }] },
        { levels: '19-21', picks: [{ talent: 'Improved Ambush', points: 3 }] },
        { levels: '22-23', picks: [{ talent: 'Camouflage', points: 2 }] },
        { levels: '24-26', picks: [{ talent: 'Initiative', points: 3 }] },
        { levels: '27', picks: [{ talent: 'Premeditation', points: 1 }] },
        { levels: '28', picks: [{ talent: 'Serrated Blades', points: 1 }] },
        { levels: '29', picks: [{ talent: 'Ghostly Strike', points: 1 }] },
        { levels: '30-31', picks: [{ talent: 'Serrated Blades', points: 2 }] },
        { levels: '32-33', picks: [{ talent: 'Elusiveness', points: 2 }] },
        { levels: '34', picks: [{ talent: 'Hemorrhage', points: 1 }] },
        { levels: '35-37', picks: [{ talent: 'Coup de Grace', points: 3 }] },
        { levels: '38-40', picks: [{ talent: 'Precision', points: 3 }] },
        { levels: '41-43', picks: [{ talent: 'Deflection', points: 3 }] },
        { levels: '44', picks: [{ talent: 'Riposte', points: 1 }] },
        { levels: '45-46', picks: [{ talent: 'Composure', points: 2 }] },
        { levels: '47', picks: [{ talent: 'Endurance', points: 1 }] },
        { levels: '48', picks: [{ talent: 'Flawless Execution', points: 1 }] },
        { levels: '49-50', picks: [{ talent: 'Weapon Expertise', points: 2 }] },
        { levels: '51-52', picks: [{ talent: 'Aggression', points: 2 }] },
        { levels: '53', picks: [{ talent: 'Blade Flurry', points: 1 }] },
        { levels: '54-58', picks: [{ talent: 'Malice', points: 5 }] },
        { levels: '59-60', picks: [{ talent: 'Ruthlessness', points: 2 }] },
      ],
    },
    {
      titre: 'Niveau 60 : Subtlety raid et donjons (12/8/31)',
      intro:
        'Classé S en DPS. Dague en main droite, Hemorrhage et Death Mark. Pas de Blade Flurry : joue mono-cible.',
      source: {
        nom: 'Timesaver : Subtlety',
        url: 'https://timesaver.gg/guides/wow-forever/rogue/subtlety',
      },
      etapes: [
        {
          levels: '60',
          note: "respec complet, rangée par rangée (la source ne donne pas d'ordre)",
          picks: [
            { talent: 'Opportunity', points: 5 },
            { talent: 'Malice', points: 5 },
            { talent: 'Coup de Grace', points: 3 },
            { talent: 'Efficient Strikes', points: 2 },
            { talent: 'Dirty Deeds', points: 2 },
            { talent: 'Camouflage', points: 3 },
            { talent: 'Improved Ambush', points: 3 },
            { talent: 'Ruthlessness', points: 3 },
            { talent: 'Improved Slice and Dice', points: 3 },
            { talent: 'Precision', points: 3 },
            { talent: 'Initiative', points: 3 },
            { talent: 'Premeditation', points: 1 },
            { talent: 'Serrated Blades', points: 3 },
            { talent: 'Blood Splatter', points: 1 },
            { talent: 'Elusiveness', points: 2 },
            { talent: 'Ghostly Strike', points: 1 },
            { talent: 'Preparation', points: 1 },
            { talent: 'Hemorrhage', points: 1 },
            { talent: 'Boot Knife', points: 5 },
            { talent: 'Death Mark', points: 1 },
          ],
        },
      ],
    },
    {
      titre: 'Niveau 60 : Combat raid et donjons (16/35/0)',
      intro:
        'Dégâts indépendants des saignements et des poisons. Remplace Remorseless Attacks, Lightning Reflexes, Riposte et 2 points de Deflection par Vigor, Improved Sprint et Composure.',
      source: {
        nom: 'Timesaver : Combat',
        url: 'https://timesaver.gg/guides/wow-forever/rogue/combat',
      },
      etapes: [
        {
          levels: '60',
          note: 'respec raid, rangée par rangée',
          picks: [
            { talent: 'Malice', points: 5 },
            { talent: 'Coup de Grace', points: 3 },
            { talent: 'Efficient Strikes', points: 2 },
            { talent: 'Ruthlessness', points: 3 },
            { talent: 'Improved Slice and Dice', points: 3 },
            { talent: 'Deflection', points: 1 },
            { talent: 'Precision', points: 3 },
            { talent: 'Improved Sprint', points: 2 },
            { talent: 'Vigor', points: 2 },
            { talent: 'Lethality', points: 2 },
            { talent: 'Cold Blood', points: 1 },
            { talent: 'Endurance', points: 2 },
            { talent: 'Composure', points: 2 },
            { talent: 'Flawless Execution', points: 1 },
            { talent: 'Weapon Expertise', points: 2 },
            { talent: 'Aggression', points: 3 },
            { talent: 'Dual Wield Specialization', points: 2 },
            { talent: 'Blade Flurry', points: 1 },
            { talent: 'Hack and Slash', points: 5 },
            { talent: 'Flash of Steel', points: 5 },
            { talent: 'Adrenaline Rush', points: 1 },
          ],
        },
      ],
    },
    {
      titre: 'Niveau 60 : Assassination raid et donjons (31/19/1)',
      intro:
        'Deux dagues pour Mutilate. Passe devant Combat en mono-cible une fois les talents de poison pris, mais souffre contre les ennemis immunisés.',
      source: {
        nom: 'Timesaver : Assassination',
        url: 'https://timesaver.gg/guides/wow-forever/rogue/assassination',
      },
      etapes: [
        {
          levels: '60',
          note: 'respec raid, rangée par rangée',
          picks: [
            { talent: 'Malice', points: 5 },
            { talent: 'Coup de Grace', points: 3 },
            { talent: 'Efficient Strikes', points: 2 },
            { talent: 'Opportunity', points: 1 },
            { talent: 'Ruthlessness', points: 3 },
            { talent: 'Improved Slice and Dice', points: 3 },
            { talent: 'Puncturing Wounds', points: 3 },
            { talent: 'Precision', points: 3 },
            { talent: 'Vigor', points: 1 },
            { talent: 'Blood Splatter', points: 1 },
            { talent: 'Lethality', points: 2 },
            { talent: 'Endurance', points: 2 },
            { talent: 'Composure', points: 2 },
            { talent: 'Vile Poisons', points: 3 },
            { talent: 'Cold Blood', points: 1 },
            { talent: 'Improved Poisons', points: 2 },
            { talent: 'Flawless Execution', points: 1 },
            { talent: 'Aggression', points: 3 },
            { talent: 'Relentless Strikes', points: 5 },
            { talent: 'Venom', points: 1 },
            { talent: 'Seal Fate', points: 3 },
            { talent: 'Mutilate', points: 1 },
          ],
        },
      ],
    },
  ],

  paliers: [
    {
      niveaux: '1-9',
      sorts:
        'Stealth (1), Backstab et Pick Pocket (4), Sinister Strike et Gouge (6), Evasion et Eviscerate (8)',
      utiliser: 'Ouvre en Stealth, Sinister Strike, Eviscerate à 5 points.',
      achats: "Remplace vite l'arme de départ : les dégâts d'arme font Sinister Strike.",
    },
    {
      niveaux: '10-19',
      sorts:
        'Sprint, Slice and Dice, Sap (10), Kick (12), Garrote, Expose Armor (14), Feint (16), Ambush, Poised (18)',
      utiliser: "Slice and Dice en permanence. Gouge, recule, récupère de l'énergie ou bande-toi.",
      achats:
        'Apprends Dual Wield et Slice and Dice au 10 : gros gain de dégâts. Garrote, Expose Armor, Feint, Ambush peuvent attendre en Combat.',
    },
    {
      niveaux: '20-29',
      sorts: 'Rupture (20), Distract, Vanish (22), Detect Traps, Shank (24), Cheap Shot (26)',
      utiliser:
        'Poisons dès le 20. Shank à chaque recharge sans plafonner l’énergie. Cheap Shot en ouverture.',
      achats: 'Instant Poison pour monter. Rupture et Detect Traps peuvent attendre en Combat.',
    },
    {
      niveaux: '30-39',
      sorts: 'Kidney Shot, Disarm Trap (30), Blind (34)',
      utiliser: 'Blade Flurry (talent 32) quand un deuxième monstre arrive.',
      achats:
        'Deadly Poison dès le 30 pour les combats longs (conseil Assassination). Garde Disarm Trap pour plus tard.',
    },
    {
      niveaux: '40-49',
      sorts: 'Safe Fall, Mutilate si talent (40), Death Mark si talent (48)',
      utiliser: 'Adrenaline Rush (talent 42) avec Blade Flurry sur les packs dangereux.',
      achats: 'Monture au 40 : garde de l’or.',
    },
    {
      niveaux: '50-60',
      sorts: 'Derniers rangs : Stealth, Rupture et Backstab au 60',
      utiliser: 'Respec raid au 60.',
      achats: 'Elixir of the Mongoose, Elemental Sharpening Stone, Thistle Tea.',
    },
  ],
  quetes: [
    {
      niveau: '10',
      quete: "Quête de classe du maître (Snatch and Grab, Destiny Calls, Onin's Report)",
      detail: 'Récompense : Blade of Cunning, une dague, grosse amélioration précoce.',
    },
    { niveau: '20', quete: "Klaven's Tower", detail: 'Débloque les poisons et Thistle Tea.' },
    {
      niveau: '30+',
      quete: 'The Eye of Bhossca',
      detail: 'Récompense : Ruby-Adorned Blade, une arme forte.',
    },
  ],

  rotations: [
    {
      titre: 'Solo (Combat)',
      etapes: [
        'Commence chaque combat à pleine énergie, depuis Stealth. Cheap Shot dès le 26.',
        'Riposte après chaque parade.',
        "Shank à chaque recharge (dès le 24) s'il ne fait pas déborder l'énergie.",
        'Sinister Strike pour les points de combo.',
        'Slice and Dice à 3-5 points si le combat dure.',
        'Eviscerate à 5 points, ou avant si ça tue.',
        'Garde Evasion ou Vanish si le pull tourne mal. Gouge et bandage entre deux coups durs.',
      ],
      note: 'Arme lente en main droite. Blade Flurry quand un deuxième monstre arrive.',
    },
    {
      titre: 'Raid mono-cible (Combat)',
      etapes: [
        "Shank à chaque recharge sans plafonner l'énergie.",
        'Sinister Strike pour les points.',
        'Slice and Dice à 3-5 points.',
        'Eviscerate à 5 points ; Cold Blood juste avant.',
        'Expose Armor seulement sur une cible à beaucoup de vie, avec Slice and Dice actif.',
      ],
      note: 'Blade Flurry ajoute UNE cible proche, pas tout le pack. Shank cleave aussi sous Blade Flurry.',
    },
    {
      titre: 'Raid mono-cible (Subtlety)',
      etapes: [
        'Slice and Dice, puis Rupture.',
        'Ghostly Strike puis Garrote avant expiration.',
        "Shank sans plafonner l'énergie ni les points.",
        'Premeditation quand il reste la place pour 2 points.',
        'Garde Hemorrhage appliqué ; les points en trop vont dans Death Mark.',
      ],
      note: 'Contre les ennemis immunisés aux saignements (élémentaires, fantômes, constructs) : Ambush, Eviscerate et Hemorrhage.',
    },
    {
      titre: 'Raid mono-cible (Assassination)',
      etapes: [
        'Poisons sur les deux dagues. Ouverture Ambush (cible qui meurt vite) ou Garrote (combat long).',
        'Slice and Dice, rafraîchi avec 1 point.',
        'Shank à chaque recharge ; avec Venom, il ouvre une fenêtre de poison.',
        'Mutilate tant que tu as moins de 3 points.',
        'Eviscerate à 3 points ou plus pendant que Slice and Dice tient. Cold Blood avant un Eviscerate à 5 points.',
      ],
      note: 'Mutilate fait 50 % de dégâts en plus sur une cible empoisonnée. Pas de cleave.',
    },
  ],
  stats: [
    {
      contexte: 'Leveling',
      ordre:
        "Prends l'objet qui cumule le plus d'Agilité, Puissance d'attaque, Expertise, Toucher et Critique. Dégâts d'arme d'abord.",
    },
    {
      contexte: 'Raid (toutes spés)',
      ordre:
        "Dégâts d'arme > Toucher 8 % (Precision en donne 3 %) > Expertise 6,5 % > Compétence d'arme 308 > Toucher jusqu'à 17 % (poisons) > Agilité > Critique > Hâte > Force > Puissance d'attaque > Endurance",
    },
    { contexte: 'Combat', ordre: 'Main droite lente.' },
    {
      contexte: 'Subtlety et Assassination',
      ordre: 'Dague en main droite (deux dagues pour Mutilate).',
    },
  ],

  stuff: [
    {
      tranche: '5-9',
      pieces: [
        { emplacement: 'Dos', objet: 'Bear Shawl (quête A New Threat, Dun Morogh)' },
        {
          emplacement: 'Torse',
          objet: "Bandit's Jerkin (quête The Criminal Element, Zephras Isle)",
        },
        {
          emplacement: 'Poignets',
          objet: 'Wolfskin Bracers (quête Wolves Across the Border, Elwynn)',
        },
        {
          emplacement: 'Mains',
          objet: 'Wolf Handler Gloves (quête Dwarven Outfitters, Dun Morogh)',
        },
        {
          emplacement: 'Taille',
          objet: 'Blackened Leather Belt (quête The Balance of Nature, Teldrassil)',
        },
        {
          emplacement: 'Jambes',
          objet: 'Dwarven Leather Pants (quête The Boar Hunter, Dun Morogh)',
        },
        { emplacement: 'Pieds', objet: 'Handstitched Leather Boots (Travail du cuir)' },
        {
          emplacement: 'Armes',
          objet: 'Militia Sword + Militia Shortblade (quête Rare Books, Elwynn)',
        },
        { emplacement: 'Distance', objet: 'Militia Bow (quête Rare Books, Elwynn)' },
      ],
    },
    {
      tranche: '10-19',
      pieces: [
        {
          emplacement: 'Dos',
          objet: "Forest Oracle's Cloak, puis Spiritwraith Drape (Hall of Thanes)",
        },
        { emplacement: 'Torse', objet: "Martyr's Armor (quête Avenged Tenfold, Zephras Isle)" },
        {
          emplacement: 'Poignets',
          objet: "Defender's Bracers (quête Tower Defense, Zephras Isle)",
        },
        { emplacement: 'Mains', objet: 'Driving Gloves, puis Flamefist Grips (Hall of Thanes)' },
        { emplacement: 'Taille', objet: 'Belt of Blades (quête Confront Lorthuna, Zephras Isle)' },
        {
          emplacement: 'Jambes',
          objet: "Tracker's Pants, puis Direhammer Leggings (Hall of Thanes)",
        },
        {
          emplacement: 'Pieds',
          objet: 'Empyrean Treads, puis Freedom Walkers (quête Free the Hollows)',
        },
        {
          emplacement: 'Main droite',
          objet: 'Compact Hammer, puis Solid Shortblade (quête Red Silk Bandanas, Deadmines)',
        },
        {
          emplacement: 'Main gauche',
          objet: 'Blade of Cunning (quête de classe), puis Scrimshaw Dagger (Red Silk Bandanas)',
        },
        {
          emplacement: 'Distance',
          objet: "Harvester's Pestslayer (quête The Killing Fields, Westfall)",
        },
      ],
    },
    {
      tranche: '20-29',
      pieces: [
        {
          emplacement: 'Tête',
          objet:
            "Brawler's Leather Hood (Travail du cuir), puis Geomancer Headdress (Razorfen Kraul)",
        },
        {
          emplacement: 'Cou',
          objet: "Erudite's Amulet (quête Friend of the Library), puis Replica Crescent Necklace",
        },
        {
          emplacement: 'Épaules',
          objet: "Serpent's Shoulders (Wailing Caverns), puis Executioner Mantle (Stockade)",
        },
        { emplacement: 'Dos', objet: 'Glowing Lizardscale Cloak (Wailing Caverns : Skum)' },
        { emplacement: 'Torse', objet: 'Tunic of Westfall (quête The Defias Brotherhood)' },
        {
          emplacement: 'Poignets',
          objet: "Bravo's Armbands, puis Cultist's Armguards (quête Blackfathom Villainy)",
        },
        { emplacement: 'Mains', objet: 'Gloves of the Fang (Wailing Caverns)' },
        { emplacement: 'Taille', objet: 'Blackened Defias Belt (Deadmines : Captain Greenskin)' },
        {
          emplacement: 'Jambes',
          objet: 'Leggings of the Fang, puis Worgpelt Leggings (Shadowfang Keep)',
        },
        { emplacement: 'Pieds', objet: 'Footpads of the Fang (Wailing Caverns : Lord Serpentis)' },
        {
          emplacement: 'Main droite',
          objet: 'Cruel Barb (Deadmines : VanCleef), puis Darkwater Talwar (Blackfathom Deeps)',
        },
        {
          emplacement: 'Main gauche',
          objet: 'Buzz Saw (Deadmines), puis Meteor Shard (Shadowfang Keep : Arugal)',
        },
      ],
    },
    {
      tranche: '30-39',
      pieces: [
        { emplacement: 'Tête', objet: "Humbert's Helm (Dun Garok Rifleman, Hillsbrad)" },
        { emplacement: 'Épaules', objet: 'Unstable Crystalline Shoulderpads (City of Dalaran)' },
        {
          emplacement: 'Mains',
          objet: 'Thorncursed Grips (Razorfen Kraul), puis Dog Training Gloves (Scarlet Monastery)',
        },
        { emplacement: 'Taille', objet: 'Slitherwrap Girdle (City of Dalaran : Mana Devourer)' },
        {
          emplacement: 'Jambes',
          objet:
            'Ferine Leggings, puis Triprunner Dungarees (quête The Grand Betrayal, Gnomeregan)',
        },
        { emplacement: 'Anneau', objet: 'Pyrewood Signet Ring, Seal of Wrynn puis Swamp Ring' },
        {
          emplacement: 'Main droite',
          objet: 'Bloody Brass Knuckles (Scarlet Monastery), puis Dreadfrost Saber (Drowned City)',
        },
        {
          emplacement: 'Main gauche',
          objet: 'Thornspike (Razorfen Kraul), puis Ruby-Adorned Blade (The Eye of Bhossca)',
        },
        { emplacement: 'Distance', objet: 'Golemsight Long Gun (Excavation Site, Wetlands)' },
      ],
    },
    {
      tranche: '40-49',
      pieces: [
        { emplacement: 'Tête', objet: "War Handler's Gaze (Krol'dok Stronghold)" },
        {
          emplacement: 'Cou',
          objet: 'Zealous Shadowshard Pendant (quête Shadowshard Fragments, Maraudon)',
        },
        {
          emplacement: 'Épaules',
          objet: 'Rune-Etched Epaulets, puis Failed Flying Experiment (quête Rescue OOX-22/FE!)',
        },
        { emplacement: 'Mains', objet: "Outrider's Gloves (Krol'dok Stronghold)" },
        {
          emplacement: 'Taille',
          objet: 'Sagebrush Girdle (quête Vyletongue Corruption, Maraudon)',
        },
        { emplacement: 'Pieds', objet: 'Worn Running Boots (Uldaman)' },
        { emplacement: 'Bijou', objet: "Emblem of Slamming (Krol'dok Stronghold : Overlord Mugg)" },
        {
          emplacement: 'Main droite',
          objet:
            "Vanquisher's Sword (quête Bring the Light), puis Jang'thraze the Protector (Zul'Farrak)",
        },
        {
          emplacement: 'Main gauche',
          objet: "Nordic Longshank (Uldaman), puis Satyr's Lash (Maraudon)",
        },
        {
          emplacement: 'Distance',
          objet: "Truthseeker's Bow (quête Greater Friend of the Library)",
        },
      ],
    },
    {
      tranche: '50-59',
      pieces: [
        {
          emplacement: 'Tête',
          objet: 'Ebon Mask (quête The Azure Key), puis Mask of the Unforgiven (Stratholme)',
        },
        { emplacement: 'Cou', objet: 'Sentimental Locket (Alcaz Prison)' },
        {
          emplacement: 'Épaules',
          objet: "Defias Enforcer's Shoulderpads, puis Dark Warder's Pauldrons (Blackrock Depths)",
        },
        { emplacement: 'Dos', objet: 'Blackveil Cape (Blackrock Depths)' },
        {
          emplacement: 'Torse',
          objet: 'Blazewind Breastplate (quête Tremors of the Earth, Badlands)',
        },
        { emplacement: 'Mains', objet: 'Panic Hands (quête Deadliest Catch, Azshara)' },
        { emplacement: 'Taille', objet: 'Girdle of Beastial Fury (Blackrock Depths)' },
        { emplacement: 'Jambes', objet: "Defias Enforcer's Legguards (Alcaz Prison)" },
        { emplacement: 'Pieds', objet: 'Albino Crocscale Boots (Maraudon)' },
        {
          emplacement: 'Anneaux',
          objet: 'Blackstone Ring (Maraudon), Ring of Demonic Guile (Dire Maul)',
        },
        {
          emplacement: 'Bijoux',
          objet: 'Cleansed Vilebranch Medallion (quête Saving Sharpbeak), Emblem of Slamming',
        },
        {
          emplacement: 'Main droite',
          objet: "Fist of the Damned, puis Dragon's Call (Temple of Atal'Hakkar)",
        },
        {
          emplacement: 'Main gauche',
          objet: "Katerina's Shanker (Alcaz Prison), puis Fiendish Machete (Dire Maul)",
        },
        {
          emplacement: 'Distance',
          objet: "Houndmaster's Rifle (Blackrock Depths), puis Satyr's Bow (Dire Maul)",
        },
      ],
    },
  ],
  bis60: [
    { emplacement: 'Tête', objet: 'Mask of the Unforgiven (Stratholme : The Unforgiven)' },
    { emplacement: 'Cou', objet: "Beads of Ogre Might (quête Falrin's Vendetta, Dire Maul)" },
    {
      emplacement: 'Épaules',
      objet: 'Truestrike Shoulders (Blackrock Spire : Pyroguard Emberseer)',
    },
    { emplacement: 'Dos', objet: 'Cape of the Black Baron (Stratholme : Baron Rivendare)' },
    { emplacement: 'Torse', objet: 'Dawn Armor (Travail du cuir)' },
    { emplacement: 'Poignets', objet: 'Blackmist Armguards (Blackrock Spire : The Beast)' },
    { emplacement: 'Mains', objet: 'Stormshroud Gloves (Travail du cuir)' },
    { emplacement: 'Taille', objet: 'Might of the Timbermaw (Travail du cuir)' },
    { emplacement: 'Jambes', objet: 'Grimstitch Pants (Travail du cuir)' },
    { emplacement: 'Pieds', objet: 'Grimstitch Boots (Travail du cuir)' },
    { emplacement: 'Anneau 1', objet: 'Blackstone Ring (Maraudon : Princess Theradras)' },
    { emplacement: 'Anneau 2', objet: "Venomvessel Ring (The Shaper's Terrace : Venomridge)" },
    { emplacement: 'Bijou 1', objet: "Royal Seal of Eldre'Thalas (quête Garona, Dire Maul)" },
    { emplacement: 'Bijou 2', objet: "Smolderweb's Eye (Blackrock Spire : Mother Smolderweb)" },
    { emplacement: 'Main droite', objet: 'Combat : Greenhammer (Forge). Dagues : Black Amnesty' },
    { emplacement: 'Main gauche', objet: 'Combat : Persuader (Forge). Dagues : Greenhammer' },
    { emplacement: 'Distance', objet: "Satyr's Bow (Dire Maul : Zevrim Thornhoof)" },
  ],

  raid: [
    'Toucher 8 % puis Expertise 6,5 % avant tout le reste. Precision donne déjà 3 % de toucher.',
    'Respec au 60 : le tank prend les coups, parade et esquive comptent moins.',
    'Feint fait tomber beaucoup de menace : utilise-le avant de reprendre l’aggro.',
    'Vanish efface toute la menace et rend les techniques de Stealth utilisables en combat.',
    'Blade Flurry ne touche qu’une cible proche de plus. Évite-le près des monstres contrôlés.',
    'Combat : Blade Flurry et Adrenaline Rush ensemble pour la phase de burst.',
    'Subtlety et Assassination perdent des dégâts sur les ennemis immunisés aux saignements ou aux poisons (élémentaires, fantômes, constructs).',
    'Les poisons montent avec la Puissance d’attaque et se cumulent avec Windfury Totem et les pierres à aiguiser.',
    'Consommables : Elixir of the Mongoose, Elemental Sharpening Stone, Thistle Tea. Pas de soin sur toi : bandages et nourriture.',
    "Nouveaux objets épiques mieux notés que le pré-raid dans la plupart des emplacements (Cloak of the Unerring, Wildkeeper's Cord, Gloomrunner's Ring). Boss sources non confirmés.",
  ],

  macros: [
    {
      titre: 'Ouverture Cheap Shot, sinon Sinister Strike',
      code: '#showtooltip\n/cast [stealth] Cheap Shot; Sinister Strike',
      note: 'Ouverture par défaut en Combat et en PvP.',
    },
    {
      titre: 'Ambush, sinon Backstab',
      code: '#showtooltip\n/cast [stealth] Ambush; Backstab',
      note: 'Builds dague. Garde un bouton Ambush seul pour la fenêtre de Ghostly Strike.',
    },
    {
      titre: 'Garrote, sinon Sinister Strike',
      code: '#showtooltip\n/cast [stealth] Garrote; Sinister Strike',
      note: 'En Assassination, mets Mutilate après le point-virgule.',
    },
    {
      titre: 'Pick Pocket puis ouverture',
      code: '#showtooltip Cheap Shot\n/cast Pick Pocket\n/cast Cheap Shot',
      note: "Or gratuit à chaque pull. Appuie une deuxième fois si l'ouverture ne part pas.",
    },
    {
      titre: 'Poison main droite',
      code: '/use 0 1\n/use 16',
      note: 'Poison dans la première case du sac à dos.',
    },
    {
      titre: 'Poison main gauche',
      code: '/use 0 2\n/use 17',
      note: 'Poison dans la deuxième case du sac à dos.',
    },
    { titre: 'Stealth sans se dévoiler', code: '#showtooltip Stealth\n/cast [nostealth] Stealth' },
    {
      titre: 'Vanish propre',
      code: '#showtooltip Vanish\n/stopattack\n/cast Vanish',
      note: "Coupe l'attaque auto pour ne pas sortir du camouflage.",
    },
    {
      titre: 'Burst Combat',
      code: '#showtooltip Adrenaline Rush\n/cast Blade Flurry\n/cast Adrenaline Rush\n/use 13\n/use 14',
      note: 'Blade Flurry, Adrenaline Rush et les deux bijoux.',
    },
    {
      titre: 'Cold Blood + Eviscerate',
      code: '#showtooltip Eviscerate\n/cast Cold Blood\n/cast Eviscerate',
      note: 'Critique garanti.',
    },
    {
      titre: 'Kick sur la focalisation',
      code: '#showtooltip Kick\n/cast [@focus,harm,nodead] Kick; Kick',
      note: 'Syntaxe tirée de la source ; la focalisation existe-t-elle sur Forever ? À confirmer.',
    },
  ],
  addons: [
    {
      addon: 'Details! ou Recount',
      pourquoi: 'Mesurer tes dégâts et comparer les spés (repère Classic, à confirmer).',
    },
    {
      addon: 'WeakAuras',
      pourquoi: 'Suivre Slice and Dice, Rupture et l’énergie (repère Classic, à confirmer).',
    },
    {
      addon: 'Poisoner (ou équivalent)',
      pourquoi: 'Appliquer les poisons en un clic (repère Classic, à confirmer).',
    },
  ],
  metiers:
    "En montant : Dépeçage + Travail du cuir (le Camp Tent donne de l'expérience reposée), ou deux métiers de récolte si l'or compte plus (monture au 40). Au 60 : Travail du cuir + Ingénierie. Le cuir fabrique la plupart du pré-raid (Dawn Armor, Stormshroud Gloves, Might of the Timbermaw, Grimstitch). L'Ingénierie est le meilleur métier PvP. Ne monte pas la Forge : achète Greenhammer et Persuader. Secourisme presque obligatoire : tu ne te soignes pas. Le Secourisme, la Cuisine et la Pêche ne prennent pas de place de métier.",

  sources: [
    {
      nom: 'WoW Classic Forever Info : talents voleur',
      url: 'https://wowclassicforever.info/talent/rogue/',
    },
    {
      nom: 'Classic WoW Forever : talents voleur',
      url: 'https://classicwowforever.com/talents/rogue/',
    },
    { nom: 'Timesaver : guide voleur', url: 'https://timesaver.gg/guides/wow-forever/rogue' },
    {
      nom: 'Timesaver : leveling voleur',
      url: 'https://timesaver.gg/guides/wow-forever/rogue/leveling',
    },
    { nom: 'Timesaver : Combat', url: 'https://timesaver.gg/guides/wow-forever/rogue/combat' },
    { nom: 'Timesaver : Subtlety', url: 'https://timesaver.gg/guides/wow-forever/rogue/subtlety' },
    {
      nom: 'Timesaver : Assassination',
      url: 'https://timesaver.gg/guides/wow-forever/rogue/assassination',
    },
    { nom: 'Timesaver : races', url: 'https://timesaver.gg/guides/wow-forever/rogue/races' },
    {
      nom: 'Timesaver : métiers',
      url: 'https://timesaver.gg/guides/wow-forever/rogue/professions',
    },
    { nom: 'Timesaver : macros', url: 'https://timesaver.gg/guides/wow-forever/rogue/macros' },
    {
      nom: 'Timesaver : stuff de leveling Combat',
      url: 'https://timesaver.gg/tools/wow-forever/leveling-gear/rogue/combat',
    },
  ],
};
