// Arbres de talents du prêtre sur WoW Forever (build 1.60.1, novembre 2026), d'après
// wowclassicforever.info/talent/priest/ et classicwowforever.com/talents/priest/.
// Les paliers (rangées) sont sûrs ; l'ordre dans une rangée est celui des calculateurs, pas
// forcément la colonne du jeu (aucune source ne la donne).

// Identifiant d'arbre : 'discipline', 'sacre', 'ombre' pour le prêtre ; libre pour les autres classes.
export type TreeId = string;

export interface Talent {
  name: string; // nom anglais : clé des builds, comme RestedXP et les calculateurs
  fr?: string; // nom français affiché, s'il existe
  icon: string; // fichier de public/icons, sans .jpg
  max: number;
}

export interface Tree {
  id: TreeId;
  name: string;
  tiers: Talent[][]; // palier 1 en premier ; le palier N demande 5 × (N − 1) points dans l'arbre
}

// Noms français (affichés à la place de l'anglais). Officiels (Wowhead, données Blizzard, icône identique vérifiée),
// sauf ceux propres à Forever, repris du guide français de conquestcapped.com (seule source publiée, décembre 2026).
// Holy Binding et Twilight Focus : aucun nom français publié, l'anglais reste affiché.
const FR: Record<string, string> = {
  Blackout: 'Aveuglement',
  'Blessed Recovery': 'Rétablissement béni',
  'Dark Inspiration': 'Sombre inspiration',
  Darkness: 'Ténèbres',
  'Devouring Contagion': 'Contagion dévorante',
  'Divine Aegis': 'Égide divine',
  'Divine Fury': 'Fureur divine',
  'Early Demise': 'Trépas prématuré',
  'Holy Nova': 'Nova sacrée',
  'Holy Precision': 'Précision sacrée',
  'Holy Reach': 'Allonge du Sacré',
  'Holy Specialization': 'Spécialisation (Sacré)',
  'Improved Healing': 'Soin amélioré',
  'Improved Inner Fire': 'Feu intérieur amélioré',
  'Improved Mana Burn': 'Brûlure de mana améliorée',
  'Improved Mind Blast': 'Attaque mentale améliorée',
  'Improved Mind Flay': 'Fouet mental amélioré',
  'Improved Power Word: Shield': 'Mot de pouvoir : Bouclier amélioré',
  'Improved Psychic Scream': 'Cri psychique amélioré',
  'Improved Renew': 'Rénovation améliorée',
  'Improved Shadow Word: Pain': "Mot de l'ombre : Douleur amélioré",
  'Inner Focus': 'Focalisation améliorée',
  Inspiration: 'Inspiration',
  'Litany of Light': 'Litanie de Lumière',
  Martyrdom: 'Martyre',
  Meditation: 'Méditation',
  'Mental Agility': 'Sagacité',
  'Mental Strength': 'Force mentale',
  'Mind Flay': 'Fouet mental',
  Penance: 'Pénitence',
  'Power Infusion': 'Infusion de puissance',
  'Power in Light': 'Puissance de la Lumière',
  'Prayer of Mending': 'Prière de guérison',
  'Renewed Hope': "Regain d'espoir",
  'Searing Light': 'Lumière incendiaire',
  'Shadow Focus': "Focalisation de l'ombre",
  'Shadow Reach': "Allonge de l'Ombre",
  'Shadow Weaving': "Tissage de l'ombre",
  Shadowform: "Forme d'Ombre",
  Silence: 'Silence',
  'Silent Resolve': 'Résolution silencieuse',
  'Soul Warding': "Protection de l'âme",
  'Spell Warding': 'Protection contre les sorts',
  'Spirit Tap': 'Connexion spirituelle',
  'Spirit of Redemption': 'Esprit de rédemption',
  'Spiritual Guidance': 'Direction spirituelle',
  'Spiritual Healing': 'Soins spirituels',
  'Twin Disciplines': 'Disciplines jumelles',
  'Vampiric Embrace': 'Étreinte vampirique',
  'Wand Specialization': 'Spécialisation Baguette',
};

const t = (name: string, max: number, icon: string): Talent => ({ name, max, icon, fr: FR[name] });

export const trees: Tree[] = [
  {
    id: 'discipline',
    name: 'Discipline',
    tiers: [
      [
        t('Power in Light', 5, 'spell_holy_searinglight'),
        t('Wand Specialization', 2, 'inv_wand_01'),
        t('Twin Disciplines', 5, 'spell_holy_sealofvengeance'),
      ],
      [
        t('Silent Resolve', 3, 'spell_nature_manaregentotem'),
        t('Holy Precision', 3, 'spell_holy_divineillumination'),
        t('Mental Strength', 5, 'spell_nature_enchantarmor'),
        t('Martyrdom', 2, 'spell_nature_tranquility'),
      ],
      [
        t('Mental Agility', 3, 'ability_hibernation'),
        t('Inner Focus', 1, 'spell_frost_windwalkon'),
        t('Improved Power Word: Shield', 3, 'spell_holy_powerwordshield'),
        t('Meditation', 3, 'spell_nature_sleep'),
      ],
      [
        t('Improved Inner Fire', 3, 'spell_holy_innerfire'),
        t('Improved Mana Burn', 2, 'spell_shadow_manaburn'),
        t('Soul Warding', 1, 'spell_holy_pureofheart'),
      ],
      [t('Penance', 1, 'spell_holy_penance'), t('Renewed Hope', 5, 'spell_holy_holyprotection')],
      [t('Divine Aegis', 3, 'spell_holy_devineaegis')],
      [t('Power Infusion', 1, 'spell_holy_powerinfusion')],
    ],
  },
  {
    id: 'sacre',
    name: 'Sacré',
    tiers: [
      [
        t('Twilight Focus', 3, 'spell_holy_healingfocus'),
        t('Improved Renew', 3, 'spell_holy_renew'),
        t('Holy Specialization', 5, 'spell_holy_sealofsalvation'),
      ],
      [
        t('Spell Warding', 5, 'spell_holy_spellwarding'),
        t('Divine Fury', 5, 'spell_holy_sealofwrath'),
      ],
      [
        t('Holy Nova', 1, 'spell_holy_holynova'),
        t('Blessed Recovery', 3, 'spell_holy_blessedrecovery'),
        t('Inspiration', 3, 'spell_holy_layonhands'),
      ],
      [
        t('Holy Reach', 2, 'spell_holy_purify'),
        t('Improved Healing', 3, 'spell_holy_heal02'),
        t('Searing Light', 2, 'spell_holy_searinglightpriest'),
        t('Holy Binding', 1, 'spell_holy_blindingheal'),
      ],
      [
        t('Litany of Light', 2, 'inv_scroll_07'),
        t('Spirit of Redemption', 1, 'inv_enchant_essenceeternallarge'),
        t('Spiritual Guidance', 5, 'spell_holy_spiritualguidence'),
      ],
      [t('Spiritual Healing', 3, 'spell_nature_moonglow')],
      [t('Prayer of Mending', 1, 'spell_holy_prayerofmendingtga')],
    ],
  },
  {
    id: 'ombre',
    name: 'Ombre',
    tiers: [
      [
        t('Shadow Focus', 5, 'spell_shadow_burningspirit'),
        t('Blackout', 5, 'spell_shadow_gathershadows'),
        t('Spirit Tap', 5, 'spell_shadow_requiem'),
      ],
      [
        t('Improved Mind Blast', 5, 'spell_shadow_unholyfrenzy'),
        t('Improved Shadow Word: Pain', 2, 'spell_shadow_shadowwordpain'),
        t('Shadow Reach', 2, 'spell_shadow_chilltouch'),
      ],
      [
        t('Improved Psychic Scream', 2, 'spell_shadow_psychicscream'),
        t('Mind Flay', 1, 'spell_shadow_siphonmana'),
        t('Improved Mind Flay', 2, 'spell_shadow_soulleech_2'),
      ],
      [
        t('Dark Inspiration', 5, 'spell_warlock_demonsoul'),
        t('Vampiric Embrace', 1, 'spell_shadow_unsummonbuilding'),
        t('Shadow Weaving', 3, 'spell_shadow_blackplague'),
      ],
      [
        t('Silence', 1, 'spell_shadow_impphaseshift'),
        t('Devouring Contagion', 2, 'spell_shadow_devouringplague'),
      ],
      [
        t('Early Demise', 2, 'spell_shadow_demonicfortitude'),
        t('Darkness', 5, 'spell_shadow_twilight'),
      ],
      [t('Shadowform', 1, 'spell_shadow_shadowform')],
    ],
  },
];

export interface Pick {
  talent: string;
  points: number; // rangs pris à cette étape
}

export interface Step {
  levels: string;
  picks: Pick[]; // un talent par niveau en général ; plusieurs au moment d'une (double) spé
  note?: string;
}

const pas = (levels: string, talent: string, points: number, note?: string): Step => ({
  levels,
  picks: [{ talent, points }],
  note,
});

// Build hybride 21 Discipline / 3 Sacré / 7 Ombre, niveaux 10 à 40 (un point par niveau).
export const leveling: Step[] = [
  pas('10-11', 'Wand Specialization', 2),
  pas('12-16', 'Spirit Tap', 5),
  pas('17-18', 'Improved Shadow Word: Pain', 2),
  pas('19-23', 'Twin Disciplines', 5),
  pas('24-26', 'Mental Strength', 3, '+Intelligence'),
  pas('27-29', 'Meditation', 3),
  pas('30-32', 'Mental Agility', 3, 'sorts instantanés moins chers'),
  pas('33', 'Inner Focus', 1),
  pas('34-36', 'Improved Power Word: Shield', 3),
  pas('37-39', 'Twilight Focus', 3),
  pas('40', 'Penance', 1),
];

// Spé Ombre 40-60 (17 Discipline / 34 Ombre), d'après timesaver.gg (patch 1.60.1, 8 décembre 2026).
// Au niveau 40, les 31 points vont d'un coup en Ombre jusqu'à Shadowform (rangée par rangée) ;
// ensuite l'ordre 41-60 de la source.
export const ombre: Step[] = [
  {
    levels: '40',
    note: 'double spé : 31 points en Ombre, rangée par rangée',
    picks: [
      { talent: 'Shadow Focus', points: 3 },
      { talent: 'Spirit Tap', points: 5 },
      { talent: 'Improved Shadow Word: Pain', points: 2 },
      { talent: 'Shadow Reach', points: 2 },
      { talent: 'Mind Flay', points: 1 },
      { talent: 'Improved Mind Flay', points: 2 },
      { talent: 'Dark Inspiration', points: 3 },
      { talent: 'Vampiric Embrace', points: 1 },
      { talent: 'Shadow Weaving', points: 3 },
      { talent: 'Silence', points: 1 },
      { talent: 'Devouring Contagion', points: 2 },
      { talent: 'Darkness', points: 5 },
      { talent: 'Shadowform', points: 1 },
    ],
  },
  pas('41-42', 'Wand Specialization', 2),
  pas('43-47', 'Twin Disciplines', 5),
  pas('48-50', 'Mental Strength', 3),
  pas('51', 'Inner Focus', 1),
  pas('52-54', 'Meditation', 3),
  pas('55-57', 'Mental Agility', 3),
  pas('58-59', 'Dark Inspiration', 2),
  pas('60', 'Shadow Focus', 1),
];

// Spé 2 Discipline, soins en donjon 40-60 (36 Discipline / 15 Sacré), d'après timesaver.gg
// (« Discipline healer 40-60 », patch 1.60.1). Au niveau 40, 31 points en Discipline jusqu'à
// Power Infusion, dans l'ordre 10-40 de la source ; ensuite l'ordre 41-60 de la source.
export const discipline: Step[] = [
  {
    levels: '40',
    note: "double spé : 31 points en Discipline jusqu'à Power Infusion",
    picks: [
      { talent: 'Wand Specialization', points: 2 },
      { talent: 'Twin Disciplines', points: 5 },
      { talent: 'Holy Precision', points: 1 },
      { talent: 'Mental Strength', points: 2 },
      { talent: 'Inner Focus', points: 1 },
      { talent: 'Meditation', points: 3 },
      { talent: 'Improved Power Word: Shield', points: 3 },
      { talent: 'Mental Agility', points: 3 },
      { talent: 'Soul Warding', points: 1 },
      { talent: 'Penance', points: 1 },
      { talent: 'Renewed Hope', points: 5 },
      { talent: 'Divine Aegis', points: 3 },
      { talent: 'Power Infusion', points: 1 },
    ],
  },
  pas('41-45', 'Holy Specialization', 5),
  pas('46-50', 'Divine Fury', 5),
  pas('51-53', 'Twilight Focus', 3),
  pas('54-58', 'Power in Light', 5),
  pas('59-60', 'Improved Renew', 2),
];

// Spé Sacré à 60 pour les raids (17 Discipline / 34 Sacré), d'après timesaver.gg
// (« Holy level 60 raid », mis à jour le 5 décembre 2026) : respec complet, rangée par rangée.
export const sacre60: Step[] = [
  {
    levels: '60',
    note: "respec de la spé 2 : 17 Discipline et 34 Sacré jusqu'à Prayer of Mending",
    picks: [
      { talent: 'Twin Disciplines', points: 5 },
      { talent: 'Mental Strength', points: 5 },
      { talent: 'Mental Agility', points: 3 },
      { talent: 'Inner Focus', points: 1 },
      { talent: 'Meditation', points: 3 },
      { talent: 'Twilight Focus', points: 2 },
      { talent: 'Improved Renew', points: 3 },
      { talent: 'Holy Specialization', points: 5 },
      { talent: 'Divine Fury', points: 5 },
      { talent: 'Inspiration', points: 3 },
      { talent: 'Improved Healing', points: 3 },
      { talent: 'Holy Binding', points: 1 },
      { talent: 'Litany of Light', points: 2 },
      { talent: 'Spirit of Redemption', points: 1 },
      { talent: 'Spiritual Guidance', points: 5 },
      { talent: 'Spiritual Healing', points: 3 },
      { talent: 'Prayer of Mending', points: 1 },
    ],
  },
];

// Où se trouve un talent : arbre, palier (1 en haut) et fiche. Par défaut, les arbres du prêtre.
export function locate(name: string, arbres: Tree[] = trees) {
  for (const tree of arbres)
    for (const [i, tier] of tree.tiers.entries()) {
      const talent = tier.find((x) => x.name === name);
      if (talent) return { tree, tier: i + 1, talent };
    }
  throw new Error(`Talent inconnu : ${name}`);
}
