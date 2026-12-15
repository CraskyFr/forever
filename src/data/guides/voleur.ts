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
    'Monte en Combat (16/35/0) : Riposte, Evasion et Disparition te gardent en vie, Déluge de lames frappe un deuxième monstre. Au 60, Finesse (12/8/31) est classé S en DPS ; Combat reste le choix simple en raid.',
  maj: '11 décembre 2026',

  plan: [
    {
      niveaux: '1-10',
      spe: 'Aucune',
      objectif:
        'Attaque pernicieuse, Eviscération, Débiter. Quête de classe au 10 pour Lame de malice.',
    },
    {
      niveaux: '10-20',
      spe: 'Combat',
      objectif:
        'Attaques impitoyables, Efficient Strikes, Coup de Grace, Déviation. Quête des poisons au 20.',
    },
    {
      niveaux: '20-32',
      spe: 'Combat',
      objectif: 'Riposte au 22, Shank au 24, Coup bas au 26, Déluge de lames au 32.',
    },
    {
      niveaux: '32-42',
      spe: 'Combat',
      objectif:
        "Hack and Slash, puis Poussée d'adrénaline au 42. The Eye of Bhossca dès le 30 pour Ruby-Adorned Blade.",
    },
    {
      niveaux: '42-60',
      spe: 'Combat',
      objectif: "Malveillance, Débiter amélioré, Mortalité, Sang froid, puis L'éclat de l'acier.",
    },
    {
      niveaux: '60',
      spe: 'Finesse, Combat ou Assassinat',
      objectif:
        'Respec raid : Finesse 12/8/31, Combat 16/35/0 ou Assassinat 31/19/1. Hit 8 %, Expertise 6,5 %.',
    },
  ],
  conseilsRace:
    "Gnome en premier : Eureka! (−10 % d'énergie sur tes techniques de dégâts non périodiques et +10 % de dégâts pendant 8 s) est le meilleur racial, plus Pensée expansive (+5 % d'énergie max) et Maître de l'évasion. Humain pour le PvP : Volonté de survie retire les étourdissements, Ruthless donne +1 % de critique. Night Elf : Elune's Light (+10 % de critique 15 s) et Camouflage dans l'ombre. Dwarf : Forme de pierre retire saignements, poisons et maladies ; Artisan's Precision donne +1 % de toucher. High Order Skyborne est jugé faible (Wind Blessed : +2 % de hâte). L'écart est petit : joue la race qui te plaît.",

  arbres: [
    {
      id: 'assassination',
      name: 'Assassinat',
      tiers: [
        [
          t('Suriner amélioré', 3, 'ability_gouge'),
          t('Attaques impitoyables', 2, 'ability_fiegndead'),
          t('Malveillance', 5, 'ability_racial_bloodrage'),
        ],
        [
          t('Némésis', 3, 'ability_druid_disembowel'),
          t("Exposer l'armure amélioré", 2, 'ability_warrior_riposte'),
          t('Débiter amélioré', 3, 'ability_rogue_slicedice'),
        ],
        [
          t('Vigueur', 2, 'spell_nature_earthbindtotem'),
          t('Blood Splatter', 1, 'ability_rogue_rupture'),
          t('Mortalité', 2, 'ability_criticalstrike'),
        ],
        [
          t('Poisons abominables', 5, 'ability_rogue_feigndeath'),
          t('Sang froid', 1, 'spell_ice_lament'),
          t('Poisons améliorés', 5, 'ability_poisons'),
        ],
        [
          t('Frappes implacables', 5, 'ability_warrior_decisivestrike'),
          t('Venom', 1, 'inv_sword_31'),
          t('Aiguillon perfide amélioré', 2, 'ability_rogue_kidneyshot'),
        ],
        [t('Scelle le destin', 3, 'spell_shadow_chilltouch')],
        [t('Estropier', 1, 'ability_rogue_deadlybrew')],
      ],
    },
    {
      id: 'combat',
      name: 'Combat',
      tiers: [
        [
          t('Achèvement', 3, 'ability_rogue_eviscerate'),
          t('Efficient Strikes', 2, 'spell_shadow_ritualofsacrifice'),
          t('Réflexes éclairs', 5, 'spell_nature_invisibilty'),
        ],
        [
          t('Puncturing Wounds', 3, 'ability_backstab'),
          t('Déviation', 3, 'ability_parry'),
          t('Précision', 3, 'ability_marksmanship'),
          t('Sprint amélioré', 2, 'ability_rogue_sprint'),
        ],
        [
          t('Endurcissement', 2, 'spell_shadow_shadowward'),
          t('Riposte', 1, 'ability_warrior_challange'),
          t('Composure', 2, 'ability_rogue_fleetfooted'),
        ],
        [
          t('Coup de pied amélioré', 2, 'ability_kick'),
          t('Flawless Execution', 1, 'inv_sword_35'),
          t('Expertise en armes', 2, 'spell_holy_blessingofstrength'),
          t('Agressivité', 3, 'ability_racial_avatar'),
        ],
        [
          t('Spécialisation Ambidextrie', 2, 'ability_dualwield'),
          t('Déluge de lames', 1, 'ability_warrior_punishingblow'),
          t('Hack and Slash', 5, 'inv_sword_27'),
        ],
        [t("L'éclat de l'acier", 5, 'ability_rogue_restlessblades')],
        [t("Poussée d'adrénaline", 1, 'spell_shadow_shadowworddominate')],
      ],
    },
    {
      id: 'subtlety',
      name: 'Finesse',
      tiers: [
        [
          t('Préparatifs', 3, 'spell_nature_mirrorimage'),
          t('Maître des illusions', 3, 'spell_shadow_charm'),
          t('Opportunité', 5, 'ability_warrior_warcry'),
        ],
        [
          t('Coups fourrés', 2, 'spell_shadow_summonsuccubus'),
          t('Dissimulation', 3, 'ability_stealth'),
          t('Embuscade améliorée', 3, 'ability_rogue_ambush'),
          t('Coup tordu', 2, 'ability_sap'),
        ],
        [
          t('Initiative', 3, 'spell_shadow_fumble'),
          t('Préméditation', 1, 'spell_shadow_possession'),
          t('Lames dentelées', 3, 'inv_sword_17'),
        ],
        [
          t('Insaisissable', 2, 'spell_magic_lesserinvisibilty'),
          t('Frappe fantomatique', 1, 'spell_shadow_curse'),
          t('Quick Getaway', 2, 'ability_rogue_blackjack'),
        ],
        [
          t('Sens amplifiés', 2, 'ability_ambush'),
          t('Préparation', 1, 'spell_shadow_antishadow'),
          t('Hémorragie', 1, 'spell_shadow_lifedrain'),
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
        'Le build le plus simple en solo. Riposte, Evasion et Disparition te gardent en vie ; Déluge de lames touche un monstre de plus.',
      source: {
        nom: 'Timesaver : leveling voleur',
        url: 'https://timesaver.gg/guides/wow-forever/rogue/leveling',
      },
      etapes: [
        { levels: '10-11', picks: [{ talent: 'Attaques impitoyables', points: 2 }] },
        { levels: '12-13', picks: [{ talent: 'Efficient Strikes', points: 2 }] },
        { levels: '14-16', picks: [{ talent: 'Achèvement', points: 3 }] },
        { levels: '17-19', picks: [{ talent: 'Déviation', points: 3 }] },
        { levels: '20-21', picks: [{ talent: 'Précision', points: 2 }] },
        { levels: '22', picks: [{ talent: 'Riposte', points: 1 }] },
        { levels: '23', picks: [{ talent: 'Précision', points: 1 }] },
        { levels: '24-25', picks: [{ talent: 'Endurcissement', points: 2 }] },
        { levels: '26', picks: [{ talent: 'Réflexes éclairs', points: 1 }] },
        { levels: '27', picks: [{ talent: 'Flawless Execution', points: 1 }] },
        { levels: '28-30', picks: [{ talent: 'Agressivité', points: 3 }] },
        { levels: '31', picks: [{ talent: 'Expertise en armes', points: 1 }] },
        { levels: '32', picks: [{ talent: 'Déluge de lames', points: 1 }] },
        { levels: '33', picks: [{ talent: 'Expertise en armes', points: 1 }] },
        { levels: '34-35', picks: [{ talent: 'Spécialisation Ambidextrie', points: 2 }] },
        { levels: '36-40', picks: [{ talent: 'Hack and Slash', points: 5 }] },
        { levels: '41', picks: [{ talent: "L'éclat de l'acier", points: 1 }] },
        { levels: '42', picks: [{ talent: "Poussée d'adrénaline", points: 1 }] },
        { levels: '43-45', picks: [{ talent: 'Malveillance', points: 3 }] },
        { levels: '46-48', picks: [{ talent: 'Débiter amélioré', points: 3 }] },
        { levels: '49-50', picks: [{ talent: 'Némésis', points: 2 }] },
        { levels: '51-52', picks: [{ talent: 'Malveillance', points: 2 }] },
        { levels: '53-54', picks: [{ talent: 'Mortalité', points: 2 }] },
        { levels: '55', picks: [{ talent: 'Némésis', points: 1 }] },
        { levels: '56', picks: [{ talent: 'Sang froid', points: 1 }] },
        { levels: '57-60', picks: [{ talent: "L'éclat de l'acier", points: 4 }] },
      ],
    },
    {
      titre: 'Niveaux 10-60 : Finesse (9/21/21)',
      intro:
        'Alternative pour monter en groupe, ou dès le 30 si tu as une bonne dague. Ouvertures en Embuscade et Garrot.',
      source: {
        nom: 'Timesaver : leveling voleur',
        url: 'https://timesaver.gg/guides/wow-forever/rogue/leveling',
      },
      etapes: [
        { levels: '10-11', picks: [{ talent: 'Attaques impitoyables', points: 2 }] },
        { levels: '12-13', picks: [{ talent: 'Efficient Strikes', points: 2 }] },
        { levels: '14-18', picks: [{ talent: 'Opportunité', points: 5 }] },
        { levels: '19-21', picks: [{ talent: 'Embuscade améliorée', points: 3 }] },
        { levels: '22-23', picks: [{ talent: 'Dissimulation', points: 2 }] },
        { levels: '24-26', picks: [{ talent: 'Initiative', points: 3 }] },
        { levels: '27', picks: [{ talent: 'Préméditation', points: 1 }] },
        { levels: '28', picks: [{ talent: 'Lames dentelées', points: 1 }] },
        { levels: '29', picks: [{ talent: 'Frappe fantomatique', points: 1 }] },
        { levels: '30-31', picks: [{ talent: 'Lames dentelées', points: 2 }] },
        { levels: '32-33', picks: [{ talent: 'Insaisissable', points: 2 }] },
        { levels: '34', picks: [{ talent: 'Hémorragie', points: 1 }] },
        { levels: '35-37', picks: [{ talent: 'Achèvement', points: 3 }] },
        { levels: '38-40', picks: [{ talent: 'Précision', points: 3 }] },
        { levels: '41-43', picks: [{ talent: 'Déviation', points: 3 }] },
        { levels: '44', picks: [{ talent: 'Riposte', points: 1 }] },
        { levels: '45-46', picks: [{ talent: 'Composure', points: 2 }] },
        { levels: '47', picks: [{ talent: 'Endurcissement', points: 1 }] },
        { levels: '48', picks: [{ talent: 'Flawless Execution', points: 1 }] },
        { levels: '49-50', picks: [{ talent: 'Expertise en armes', points: 2 }] },
        { levels: '51-52', picks: [{ talent: 'Agressivité', points: 2 }] },
        { levels: '53', picks: [{ talent: 'Déluge de lames', points: 1 }] },
        { levels: '54-58', picks: [{ talent: 'Malveillance', points: 5 }] },
        { levels: '59-60', picks: [{ talent: 'Némésis', points: 2 }] },
      ],
    },
    {
      titre: 'Niveau 60 : Finesse raid et donjons (12/8/31)',
      intro:
        'Classé S en DPS. Dague en main droite, Hémorragie et Death Mark. Pas de Déluge de lames : joue mono-cible.',
      source: {
        nom: 'Timesaver : Finesse',
        url: 'https://timesaver.gg/guides/wow-forever/rogue/subtlety',
      },
      etapes: [
        {
          levels: '60',
          note: "respec complet, rangée par rangée (la source ne donne pas d'ordre)",
          picks: [
            { talent: 'Opportunité', points: 5 },
            { talent: 'Malveillance', points: 5 },
            { talent: 'Achèvement', points: 3 },
            { talent: 'Efficient Strikes', points: 2 },
            { talent: 'Coups fourrés', points: 2 },
            { talent: 'Dissimulation', points: 3 },
            { talent: 'Embuscade améliorée', points: 3 },
            { talent: 'Némésis', points: 3 },
            { talent: 'Débiter amélioré', points: 3 },
            { talent: 'Précision', points: 3 },
            { talent: 'Initiative', points: 3 },
            { talent: 'Préméditation', points: 1 },
            { talent: 'Lames dentelées', points: 3 },
            { talent: 'Blood Splatter', points: 1 },
            { talent: 'Insaisissable', points: 2 },
            { talent: 'Frappe fantomatique', points: 1 },
            { talent: 'Préparation', points: 1 },
            { talent: 'Hémorragie', points: 1 },
            { talent: 'Boot Knife', points: 5 },
            { talent: 'Death Mark', points: 1 },
          ],
        },
      ],
    },
    {
      titre: 'Niveau 60 : Combat raid et donjons (16/35/0)',
      intro:
        'Dégâts indépendants des saignements et des poisons. Remplace Attaques impitoyables, Réflexes éclairs, Riposte et 2 points de Déviation par Vigueur, Sprint amélioré et Composure.',
      source: {
        nom: 'Timesaver : Combat',
        url: 'https://timesaver.gg/guides/wow-forever/rogue/combat',
      },
      etapes: [
        {
          levels: '60',
          note: 'respec raid, rangée par rangée',
          picks: [
            { talent: 'Malveillance', points: 5 },
            { talent: 'Achèvement', points: 3 },
            { talent: 'Efficient Strikes', points: 2 },
            { talent: 'Némésis', points: 3 },
            { talent: 'Débiter amélioré', points: 3 },
            { talent: 'Déviation', points: 1 },
            { talent: 'Précision', points: 3 },
            { talent: 'Sprint amélioré', points: 2 },
            { talent: 'Vigueur', points: 2 },
            { talent: 'Mortalité', points: 2 },
            { talent: 'Sang froid', points: 1 },
            { talent: 'Endurcissement', points: 2 },
            { talent: 'Composure', points: 2 },
            { talent: 'Flawless Execution', points: 1 },
            { talent: 'Expertise en armes', points: 2 },
            { talent: 'Agressivité', points: 3 },
            { talent: 'Spécialisation Ambidextrie', points: 2 },
            { talent: 'Déluge de lames', points: 1 },
            { talent: 'Hack and Slash', points: 5 },
            { talent: "L'éclat de l'acier", points: 5 },
            { talent: "Poussée d'adrénaline", points: 1 },
          ],
        },
      ],
    },
    {
      titre: 'Niveau 60 : Assassinat raid et donjons (31/19/1)',
      intro:
        'Deux dagues pour Estropier. Passe devant Combat en mono-cible une fois les talents de poison pris, mais souffre contre les ennemis immunisés.',
      source: {
        nom: 'Timesaver : Assassinat',
        url: 'https://timesaver.gg/guides/wow-forever/rogue/assassination',
      },
      etapes: [
        {
          levels: '60',
          note: 'respec raid, rangée par rangée',
          picks: [
            { talent: 'Malveillance', points: 5 },
            { talent: 'Achèvement', points: 3 },
            { talent: 'Efficient Strikes', points: 2 },
            { talent: 'Opportunité', points: 1 },
            { talent: 'Némésis', points: 3 },
            { talent: 'Débiter amélioré', points: 3 },
            { talent: 'Puncturing Wounds', points: 3 },
            { talent: 'Précision', points: 3 },
            { talent: 'Vigueur', points: 1 },
            { talent: 'Blood Splatter', points: 1 },
            { talent: 'Mortalité', points: 2 },
            { talent: 'Endurcissement', points: 2 },
            { talent: 'Composure', points: 2 },
            { talent: 'Poisons abominables', points: 3 },
            { talent: 'Sang froid', points: 1 },
            { talent: 'Poisons améliorés', points: 2 },
            { talent: 'Flawless Execution', points: 1 },
            { talent: 'Agressivité', points: 3 },
            { talent: 'Frappes implacables', points: 5 },
            { talent: 'Venom', points: 1 },
            { talent: 'Scelle le destin', points: 3 },
            { talent: 'Estropier', points: 1 },
          ],
        },
      ],
    },
  ],

  paliers: [
    {
      niveaux: '1-9',
      sorts:
        'Camouflage (1), Attaque sournoise et Vol à la tire (4), Attaque pernicieuse et Suriner (6), Evasion et Eviscération (8)',
      utiliser: 'Ouvre en Camouflage, Attaque pernicieuse, Eviscération à 5 points.',
      achats: "Remplace vite l'arme de départ : les dégâts d'arme font Attaque pernicieuse.",
    },
    {
      niveaux: '10-19',
      sorts:
        "Sprint, Débiter, Sap (10), Coup de pied (12), Garrot, Exposer l'armure (14), Feinte (16), Embuscade, Poised (18)",
      utiliser: "Débiter en permanence. Suriner, recule, récupère de l'énergie ou bande-toi.",
      achats:
        "Apprends Dual Wield et Débiter au 10 : gros gain de dégâts. Garrot, Exposer l'armure, Feinte, Embuscade peuvent attendre en Combat.",
    },
    {
      niveaux: '20-29',
      sorts:
        'Rupture (20), Distract, Disparition (22), Détection des pièges, Shank (24), Coup bas (26)',
      utiliser:
        'Poisons dès le 20. Shank à chaque recharge sans plafonner l’énergie. Coup bas en ouverture.',
      achats:
        'Poison instantané pour monter. Rupture et Détection des pièges peuvent attendre en Combat.',
    },
    {
      niveaux: '30-39',
      sorts: 'Aiguillon perfide, Désarmement de piège (30), Cécité (34)',
      utiliser: 'Déluge de lames (talent 32) quand un deuxième monstre arrive.',
      achats:
        'Poison mortel dès le 30 pour les combats longs (conseil Assassinat). Garde Désarmement de piège pour plus tard.',
    },
    {
      niveaux: '40-49',
      sorts: 'Chute amortie, Estropier si talent (40), Death Mark si talent (48)',
      utiliser: "Poussée d'adrénaline (talent 42) avec Déluge de lames sur les packs dangereux.",
      achats: 'Monture au 40 : garde de l’or.',
    },
    {
      niveaux: '50-60',
      sorts: 'Derniers rangs : Camouflage, Rupture et Attaque sournoise au 60',
      utiliser: 'Respec raid au 60.',
      achats: 'Elixir of the Mongoose, Pierre à aiguiser élémentaire, Thé de chardon.',
    },
  ],
  quetes: [
    {
      niveau: '10',
      quete: "Quête de classe du maître (Snatch and Grab, Destiny Calls, Rapport d'Onin)",
      detail: 'Récompense : Lame de malice, une dague, grosse amélioration précoce.',
    },
    { niveau: '20', quete: "Klaven's Tower", detail: 'Débloque les poisons et Thé de chardon.' },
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
        'Commence chaque combat à pleine énergie, depuis Camouflage. Coup bas dès le 26.',
        'Riposte après chaque parade.',
        "Shank à chaque recharge (dès le 24) s'il ne fait pas déborder l'énergie.",
        'Attaque pernicieuse pour les points de combo.',
        'Débiter à 3-5 points si le combat dure.',
        'Eviscération à 5 points, ou avant si ça tue.',
        'Garde Evasion ou Disparition si le pull tourne mal. Suriner et bandage entre deux coups durs.',
      ],
      note: 'Arme lente en main droite. Déluge de lames quand un deuxième monstre arrive.',
    },
    {
      titre: 'Raid mono-cible (Combat)',
      etapes: [
        "Shank à chaque recharge sans plafonner l'énergie.",
        'Attaque pernicieuse pour les points.',
        'Débiter à 3-5 points.',
        'Eviscération à 5 points ; Sang froid juste avant.',
        "Exposer l'armure seulement sur une cible à beaucoup de vie, avec Débiter actif.",
      ],
      note: 'Déluge de lames ajoute UNE cible proche, pas tout le pack. Shank cleave aussi sous Déluge de lames.',
    },
    {
      titre: 'Raid mono-cible (Finesse)',
      etapes: [
        'Débiter, puis Rupture.',
        'Frappe fantomatique puis Garrot avant expiration.',
        "Shank sans plafonner l'énergie ni les points.",
        'Préméditation quand il reste la place pour 2 points.',
        'Garde Hémorragie appliqué ; les points en trop vont dans Death Mark.',
      ],
      note: 'Contre les ennemis immunisés aux saignements (élémentaires, fantômes, constructs) : Embuscade, Eviscération et Hémorragie.',
    },
    {
      titre: 'Raid mono-cible (Assassinat)',
      etapes: [
        'Poisons sur les deux dagues. Ouverture Embuscade (cible qui meurt vite) ou Garrot (combat long).',
        'Débiter, rafraîchi avec 1 point.',
        'Shank à chaque recharge ; avec Venom, il ouvre une fenêtre de poison.',
        'Estropier tant que tu as moins de 3 points.',
        'Eviscération à 3 points ou plus pendant que Débiter tient. Sang froid avant un Eviscération à 5 points.',
      ],
      note: 'Estropier fait 50 % de dégâts en plus sur une cible empoisonnée. Pas de cleave.',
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
        "Dégâts d'arme > Toucher 8 % (Précision en donne 3 %) > Expertise 6,5 % > Compétence d'arme 308 > Toucher jusqu'à 17 % (poisons) > Agilité > Critique > Hâte > Force > Puissance d'attaque > Endurcissement",
    },
    { contexte: 'Combat', ordre: 'Main droite lente.' },
    {
      contexte: 'Finesse et Assassinat',
      ordre: 'Dague en main droite (deux dagues pour Estropier).',
    },
  ],

  stuff: [
    {
      tranche: '5-9',
      pieces: [
        { emplacement: 'Dos', objet: "Châle de l'ours (quête A New Threat, Dun Morogh)" },
        {
          emplacement: 'Torse',
          objet: "Bandit's Jerkin (quête The Criminal Element, Zephras Isle)",
        },
        {
          emplacement: 'Poignets',
          objet: 'Brassards en peau de loup (quête Wolves Across the Border, Elwynn)',
        },
        {
          emplacement: 'Mains',
          objet: "Gants d'éleveur de loups (quête Dwarven Outfitters, Dun Morogh)",
        },
        {
          emplacement: 'Taille',
          objet: 'Ceinture en cuir noirci (quête The Balance of Nature, Teldrassil)',
        },
        {
          emplacement: 'Jambes',
          objet: 'Pantalon nain en cuir (quête The Boar Hunter, Dun Morogh)',
        },
        { emplacement: 'Pieds', objet: 'Bottes en cuir cousu main (Travail du cuir)' },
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
        { emplacement: 'Mains', objet: 'Gants de pilotage, puis Flamefist Grips (Hall of Thanes)' },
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
          objet: 'Marteau compact, puis Epée courte endurcie (quête Red Silk Bandanas, Mortemines)',
        },
        {
          emplacement: 'Main gauche',
          objet: 'Lame de malice (quête de classe), puis Dague Scrimshaw (Red Silk Bandanas)',
        },
        {
          emplacement: 'Distance',
          objet: "Harvester's Pestslayer (quête The Killing Fields, Marche de l'Ouest)",
        },
      ],
    },
    {
      tranche: '20-29',
      pieces: [
        {
          emplacement: 'Tête',
          objet:
            "Brawler's Leather Hood (Travail du cuir), puis Geomancer Headdress (Kraal de Tranchebauge)",
        },
        {
          emplacement: 'Cou',
          objet: "Erudite's Amulet (quête Friend of the Library), puis Replica Crescent Necklace",
        },
        {
          emplacement: 'Épaules',
          objet:
            'Epaulières ophidiennes (Cavernes des Lamentations), puis Executioner Mantle (Stockade)',
        },
        {
          emplacement: 'Dos',
          objet: 'Cape en écailles de lézard luminescentes (Cavernes des Lamentations : Skum)',
        },
        {
          emplacement: 'Torse',
          objet: "Tunique de la marche de l'Ouest (quête The Defias Brotherhood)",
        },
        {
          emplacement: 'Poignets',
          objet: "Bravo's Armbands, puis Cultist's Armguards (quête Blackfathom Villainy)",
        },
        { emplacement: 'Mains', objet: 'Gloves of the Fang (Cavernes des Lamentations)' },
        {
          emplacement: 'Taille',
          objet: 'Ceinture défias noircie (Mortemines : Captain Greenskin)',
        },
        {
          emplacement: 'Jambes',
          objet: "Leggings of the Fang, puis Worgpelt Leggings (Donjon d'Ombrecroc)",
        },
        {
          emplacement: 'Pieds',
          objet: 'Footpads of the Fang (Cavernes des Lamentations : Lord Serpentis)',
        },
        {
          emplacement: 'Main droite',
          objet:
            'Lame de cruauté (Mortemines : VanCleef), puis Tulwar des eaux sombres (Profondeurs de Brassenoire)',
        },
        {
          emplacement: 'Main gauche',
          objet:
            "Coutelas trancheur (Mortemines), puis Fragment de météore (Donjon d'Ombrecroc : Arugal)",
        },
      ],
    },
    {
      tranche: '30-39',
      pieces: [
        { emplacement: 'Tête', objet: "Casque d'Humbert (Dun Garok Rifleman, Hillsbrad)" },
        { emplacement: 'Épaules', objet: 'Unstable Crystalline Shoulderpads (City of Dalaran)' },
        {
          emplacement: 'Mains',
          objet:
            'Thorncursed Grips (Kraal de Tranchebauge), puis Gants de dressage de chien (Monastère écarlate)',
        },
        { emplacement: 'Taille', objet: 'Slitherwrap Girdle (City of Dalaran : Mana Devourer)' },
        {
          emplacement: 'Jambes',
          objet:
            'Jambières de Ferine, puis Chausses du coureur (quête The Grand Betrayal, Gnomeregan)',
        },
        {
          emplacement: 'Anneau',
          objet: 'Pyrewood Signet Ring, Sceau de Wrynn puis Anneau lacustre',
        },
        {
          emplacement: 'Main droite',
          objet:
            'Coup de poing sanglant en laiton (Monastère écarlate), puis Dreadfrost Saber (Drowned City)',
        },
        {
          emplacement: 'Main gauche',
          objet:
            "Fleur d'épines (Kraal de Tranchebauge), puis Ruby-Adorned Blade (The Eye of Bhossca)",
        },
        { emplacement: 'Distance', objet: 'Golemsight Long Gun (Excavation Site, Les Paluns)' },
      ],
    },
    {
      tranche: '40-49',
      pieces: [
        { emplacement: 'Tête', objet: "War Handler's Gaze (Krol'dok Stronghold)" },
        {
          emplacement: 'Cou',
          objet: 'Pendentif Ombréclat zélé (quête Shadowshard Fragments, Maraudon)',
        },
        {
          emplacement: 'Épaules',
          objet: 'Rune-Etched Epaulets, puis Expérience de vol ratée (quête Rescue OOX-22/FE!)',
        },
        { emplacement: 'Mains', objet: "Outrider's Gloves (Krol'dok Stronghold)" },
        {
          emplacement: 'Taille',
          objet: "Ceinturon d'armoise (quête Vyletongue Corruption, Maraudon)",
        },
        { emplacement: 'Pieds', objet: 'Bottes de course usées (Uldaman)' },
        { emplacement: 'Bijou', objet: "Emblem of Slamming (Krol'dok Stronghold : Overlord Mugg)" },
        {
          emplacement: 'Main droite',
          objet:
            "Epée du triomphe (quête Bring the Light), puis Jang'thraze le Protecteur (Zul'Farrak)",
        },
        {
          emplacement: 'Main gauche',
          objet: 'Sabre nordique (Uldaman), puis Fouet des satyres (Maraudon)',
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
          objet: "Masque d'ébène (quête The Azure Key), puis Mask of the Unforgiven (Stratholme)",
        },
        { emplacement: 'Cou', objet: 'Sentimental Locket (Alcaz Prison)' },
        {
          emplacement: 'Épaules',
          objet:
            "Defias Enforcer's Shoulderpads, puis Espauliers du Sombre gardien (Profondeurs de Blackrock)",
        },
        { emplacement: 'Dos', objet: 'Cape du voile noir (Profondeurs de Blackrock)' },
        {
          emplacement: 'Torse',
          objet: 'Cuirasse des vents brûlants (quête Tremors of the Earth, Terres ingrates)',
        },
        { emplacement: 'Mains', objet: 'Panic Hands (quête Deadliest Catch, Azshara)' },
        { emplacement: 'Taille', objet: 'Ceinturon de furie bestiale (Profondeurs de Blackrock)' },
        { emplacement: 'Jambes', objet: "Defias Enforcer's Legguards (Alcaz Prison)" },
        { emplacement: 'Pieds', objet: 'Bottes en écailles de crocilisque albinos (Maraudon)' },
        {
          emplacement: 'Anneaux',
          objet: 'Anneau de noirepierre (Maraudon), Anneau de fourberie démoniaque (Hache-tripes)',
        },
        {
          emplacement: 'Bijoux',
          objet: 'Cleansed Vilebranch Medallion (quête Saving Sharpbeak), Emblem of Slamming',
        },
        {
          emplacement: 'Main droite',
          objet: "Fist of the Damned, puis Appel du dragon (Temple of Atal'Hakkar)",
        },
        {
          emplacement: 'Main gauche',
          objet: "Katerina's Shanker (Alcaz Prison), puis Machette démoniaque (Hache-tripes)",
        },
        {
          emplacement: 'Distance',
          objet:
            'Carabine de maître-chien (Profondeurs de Blackrock), puis Arc du satyre (Hache-tripes)',
        },
      ],
    },
  ],
  bis60: [
    { emplacement: 'Tête', objet: 'Mask of the Unforgiven (Stratholme : The Unforgiven)' },
    {
      emplacement: 'Cou',
      objet: "Perles de puissance ogre (quête Falrin's Vendetta, Hache-tripes)",
    },
    {
      emplacement: 'Épaules',
      objet: 'Epaulières de précision (Pic Blackrock : Pyroguard Emberseer)',
    },
    { emplacement: 'Dos', objet: 'Cape of the Black Baron (Stratholme : Baron Rivendare)' },
    { emplacement: 'Torse', objet: 'Dawn Armor (Travail du cuir)' },
    { emplacement: 'Poignets', objet: 'Garde-bras de la brume noire (Pic Blackrock : The Beast)' },
    { emplacement: 'Mains', objet: 'Gants tempétueux (Travail du cuir)' },
    { emplacement: 'Taille', objet: 'Might of the Timbermaw (Travail du cuir)' },
    { emplacement: 'Jambes', objet: 'Grimstitch Pants (Travail du cuir)' },
    { emplacement: 'Pieds', objet: 'Grimstitch Boots (Travail du cuir)' },
    { emplacement: 'Anneau 1', objet: 'Anneau de noirepierre (Maraudon : Princess Theradras)' },
    { emplacement: 'Anneau 2', objet: "Venomvessel Ring (The Shaper's Terrace : Venomridge)" },
    { emplacement: 'Bijou 1', objet: "Sceau royal d'Eldre'Thalas (quête Garona, Hache-tripes)" },
    { emplacement: 'Bijou 2', objet: 'Oeil de Couveuse (Pic Blackrock : Mother Smolderweb)' },
    { emplacement: 'Main droite', objet: 'Combat : Greenhammer (Forge). Dagues : Amnistie noire' },
    { emplacement: 'Main gauche', objet: 'Combat : Persuader (Forge). Dagues : Greenhammer' },
    { emplacement: 'Distance', objet: 'Arc du satyre (Hache-tripes : Zevrim Thornhoof)' },
  ],

  raid: [
    'Toucher 8 % puis Expertise 6,5 % avant tout le reste. Précision donne déjà 3 % de toucher.',
    'Respec au 60 : le tank prend les coups, parade et esquive comptent moins.',
    'Feinte fait tomber beaucoup de menace : utilise-le avant de reprendre l’aggro.',
    'Disparition efface toute la menace et rend les techniques de Camouflage utilisables en combat.',
    'Déluge de lames ne touche qu’une cible proche de plus. Évite-le près des monstres contrôlés.',
    "Combat : Déluge de lames et Poussée d'adrénaline ensemble pour la phase de burst.",
    'Finesse et Assassinat perdent des dégâts sur les ennemis immunisés aux saignements ou aux poisons (élémentaires, fantômes, constructs).',
    'Les poisons montent avec la Puissance d’attaque et se cumulent avec Totem Furie-des-vents et les pierres à aiguiser.',
    'Consommables : Elixir of the Mongoose, Pierre à aiguiser élémentaire, Thé de chardon. Pas de soin sur toi : bandages et nourriture.',
    "Nouveaux objets épiques mieux notés que le pré-raid dans la plupart des emplacements (Cloak of the Unerring, Wildkeeper's Cord, Gloomrunner's Ring). Boss sources non confirmés.",
  ],

  macros: [
    {
      titre: 'Ouverture Coup bas, sinon Attaque pernicieuse',
      code: '#showtooltip\n/cast [stealth] Coup bas; Attaque pernicieuse',
      note: 'Ouverture par défaut en Combat et en PvP.',
    },
    {
      titre: 'Embuscade, sinon Attaque sournoise',
      code: '#showtooltip\n/cast [stealth] Embuscade; Attaque sournoise',
      note: 'Builds dague. Garde un bouton Embuscade seul pour la fenêtre de Frappe fantomatique.',
    },
    {
      titre: 'Garrot, sinon Attaque pernicieuse',
      code: '#showtooltip\n/cast [stealth] Garrot; Attaque pernicieuse',
      note: 'En Assassinat, mets Estropier après le point-virgule.',
    },
    {
      titre: 'Vol à la tire puis ouverture',
      code: '#showtooltip Coup bas\n/cast Vol à la tire\n/cast Coup bas',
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
    {
      titre: 'Camouflage sans se dévoiler',
      code: '#showtooltip Camouflage\n/cast [nostealth] Camouflage',
    },
    {
      titre: 'Disparition propre',
      code: '#showtooltip Disparition\n/stopattack\n/cast Disparition',
      note: "Coupe l'attaque auto pour ne pas sortir du camouflage.",
    },
    {
      titre: 'Burst Combat',
      code: "#showtooltip Poussée d'adrénaline\n/cast Déluge de lames\n/cast Poussée d'adrénaline\n/use 13\n/use 14",
      note: "Déluge de lames, Poussée d'adrénaline et les deux bijoux.",
    },
    {
      titre: 'Sang froid + Eviscération',
      code: '#showtooltip Eviscération\n/cast Sang froid\n/cast Eviscération',
      note: 'Critique garanti.',
    },
    {
      titre: 'Coup de pied sur la focalisation',
      code: '#showtooltip Coup de pied\n/cast [@focus,harm,nodead] Coup de pied; Coup de pied',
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
      pourquoi: 'Suivre Débiter, Rupture et l’énergie (repère Classic, à confirmer).',
    },
    {
      addon: 'Poisoner (ou équivalent)',
      pourquoi: 'Appliquer les poisons en un clic (repère Classic, à confirmer).',
    },
  ],
  metiers:
    "En montant : Dépeçage + Travail du cuir (le Camp Tent donne de l'expérience reposée), ou deux métiers de récolte si l'or compte plus (monture au 40). Au 60 : Travail du cuir + Ingénierie. Le cuir fabrique la plupart du pré-raid (Dawn Armor, Gants tempétueux, Might of the Timbermaw, Grimstitch). L'Ingénierie est le meilleur métier PvP. Ne monte pas la Forge : achète Greenhammer et Persuader. Secourisme presque obligatoire : tu ne te soignes pas. Le Secourisme, la Cuisine et la Pêche ne prennent pas de place de métier.",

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
    { nom: 'Timesaver : Finesse', url: 'https://timesaver.gg/guides/wow-forever/rogue/subtlety' },
    {
      nom: 'Timesaver : Assassinat',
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
