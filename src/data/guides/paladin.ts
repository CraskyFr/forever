import type { GuideClasse } from './types';

// Guide du paladin (Alliance), d'après timesaver.gg (guides paladin, patch 1.60.1, 4-10 décembre 2026),
// wowclassicforever.info et classicwowforever.com (arbres de talents, build 1.60.1).
// Arbres : rangées sûres (les deux calculateurs concordent) ; ordre dans la rangée = colonne de classicwowforever.com.
const t = (name: string, max: number, icon: string) => ({ name, max, icon });
const pas = (levels: string, talent: string, points: number, note?: string) => ({
  levels,
  picks: [{ talent, points }],
  note,
});

export const guide: GuideClasse = {
  slug: 'paladin',
  nom: 'Paladin',
  icone: 'classicon_paladin',
  roles: 'Tank, soigneur, DPS mêlée',
  resume:
    'Monte en Vindicte (12/8/31) : Seal of Command au 20, une arme à deux mains lente, Judgement et Holy Strike ensemble à chaque recharge, Unsealed Wrath au 40. Au 60, garde la Vindicte pour le DPS ou passe Protection (tank) ou Sacré (soin).',
  maj: '11 décembre 2026',

  plan: [
    {
      niveaux: '1-10',
      spe: 'Pas de talent',
      objectif:
        'Seal of Righteousness, Judgement et Holy Strike (appris au 6) ; soigne-toi entre les packs',
    },
    {
      niveaux: '10-20',
      spe: 'Vindicte : Benediction, Conviction',
      objectif: "Quête Redemption au 12 ; Verigan's Fist au 20 (quête The Tome of Valor)",
    },
    {
      niveaux: '20-40',
      spe: 'Vindicte : Seal of Command, Two-Handed Weapon Specialization',
      objectif: 'Arme lente à deux mains ; Champion of the Light dès le 35, Unsealed Wrath au 40',
    },
    {
      niveaux: '40',
      spe: 'Double spé possible',
      objectif:
        'Summon Warhorse (quête The Tome of Nobility) ; double spé dès le 40 pour tanker ou soigner les donjons',
    },
    {
      niveaux: '40-60',
      spe: 'Sacré puis Protection : Divine Strength, Improved Seals, Divine Intellect, Precision',
      objectif: 'Force, dégâts des sceaux, Intelligence et toucher ; Hammer of Wrath au 44',
    },
    {
      niveaux: '60',
      spe: 'Respec : Vindicte, Protection ou Sacré',
      objectif: 'Summon Charger ; pré-raid puis Barrow Deeps, Hyjal Summit et Onyxia',
    },
  ],
  conseilsRace:
    "Côté Alliance, Human ou Dwarf. Human, léger favori pour la Vindicte : Ruthless (+1 % de critique), The Human Spirit (+10 % d'Esprit) et Will to Survive qui retire les étourdissements (le meilleur racial en JcJ). Dwarf pour tanker : Artisan's Precision (+1 % de toucher), Stoneform (saignements, poisons, maladies et −10 % de dégâts physiques 8 s) et Big Game Hunter (+5 % contre les bêtes). L'écart est faible : prends le look qui te plaît, la race ne se change pas.",

  arbres: [
    {
      id: 'sacre',
      name: 'Sacré',
      tiers: [
        [
          t('Spiritual Focus', 5, 'spell_arcane_blink'),
          t('Divine Strength', 5, 'ability_golemthunderclap'),
        ],
        [
          t('Healing Light', 3, 'spell_holy_holybolt'),
          t('Reverence', 2, 'spell_holy_divineillumination'),
          t('Improved Seals', 5, 'ability_thunderbolt'),
          t('Purifying Power', 2, 'spell_holy_purifyingpower'),
        ],
        [
          t('Divine Favor', 1, 'spell_holy_heal'),
          t('Illumination', 5, 'spell_holy_greaterheal'),
          t('Holy Conduit', 2, 'spell_holy_devineaegis'),
        ],
        [
          t('Divine Precision', 2, 'spell_holy_mindsooth'),
          t('Infusion of Light', 2, 'ability_paladin_infusionoflight'),
          t('Oath of Light', 1, 'spell_holy_greaterblessingoflight'),
        ],
        [
          t('Consecrated Ground', 2, 'spell_holy_innerfire'),
          t('Holy Shock', 1, 'spell_holy_searinglight'),
          t('Boundless Light', 2, 'ability_paladin_sacredcleansing'),
        ],
        [t('Holy Power', 5, 'spell_holy_power')],
        [t("Light's Vigil", 1, 'ability_paladin_judgementofthepure')],
      ],
    },
    {
      id: 'protection',
      name: 'Protection',
      tiers: [
        [t('Divine Intellect', 5, 'spell_nature_sleep'), t('Redoubt', 5, 'ability_defend')],
        [
          t('Precision', 3, 'ability_rogue_ambush'),
          t("Guardian's Favor", 2, 'spell_holy_sealofprotection'),
          t('Sacred Duty', 2, 'spell_holy_divineintervention'),
        ],
        [
          t("Templar's Bulwark", 1, 'ability_paladin_shieldofthetemplar'),
          t('Improved Hammer of Justice', 3, 'spell_holy_sealofmight'),
          t('Shield Specialization', 2, 'inv_shield_06'),
          t('Toughness', 5, 'spell_holy_devotion'),
        ],
        [
          t('Swift Judgement', 1, 'ability_paladin_judgementred'),
          t('Improved Righteous Fury', 3, 'spell_holy_sealoffury'),
          t('Anticipation', 5, 'spell_magic_lesserinvisibilty'),
        ],
        [
          t('Stoicism', 2, 'spell_holy_stoicism'),
          t('Holy Shield', 1, 'spell_holy_blessingofprotection'),
          t('Reckoning', 5, 'spell_holy_blessingofstrength'),
        ],
        [t('Iron Creed', 3, 'spell_holy_improvedresistanceauras')],
        [t('Shieldsworn', 1, 'spell_holy_greaterblessingofsanctuary')],
      ],
    },
    {
      id: 'vindicte',
      name: 'Vindicte',
      tiers: [
        [t('Deflection', 5, 'ability_parry'), t('Benediction', 5, 'spell_frost_windwalkon')],
        [
          t('Improved Judgement', 2, 'spell_holy_righteousfury'),
          t('Conviction', 3, 'spell_holy_retributionaura'),
          t('Sanctified Judgement', 3, 'ability_paladin_judgementblue'),
        ],
        [
          t('Vindication', 3, 'spell_holy_vindication'),
          t('Unyielding Faith', 2, 'spell_holy_unyieldingfaith'),
          t('Seal of Command', 1, 'ability_warrior_innerrage'),
          t('Pursuit of Justice', 2, 'spell_holy_persuitofjustice'),
        ],
        [
          t('Eye for an Eye', 2, 'spell_holy_eyeforaneye'),
          t('Sacred Arbiter', 1, 'inv_sword_08'),
          t('Two-Handed Weapon Specialization', 3, 'inv_hammer_04'),
        ],
        [
          t('Turn Evil', 2, 'spell_holy_turnundead'),
          t('Repentance', 1, 'spell_holy_prayerofhealing'),
          t('Vengeance', 3, 'ability_racial_avatar'),
        ],
        [t('Champion of the Light', 5, 'ability_paladin_enlightenedjudgements')],
        [t('Unsealed Wrath', 1, 'spell_holy_blessedresillience')],
      ],
    },
  ],

  builds: [
    {
      titre: 'Niveaux 10-60 : Vindicte (12/8/31)',
      intro:
        "Le build de leveling le plus rapide en solo. Benediction et Sanctified Judgement d'abord pour le mana, Seal of Command au 20, Unsealed Wrath au 40, puis Force, sceaux, Intelligence et toucher.",
      source: {
        nom: 'timesaver.gg : Paladin leveling',
        url: 'https://timesaver.gg/guides/wow-forever/paladin/leveling',
      },
      etapes: [
        pas('10-14', 'Benediction', 5, 'sorts instantanés 10 % moins chers'),
        pas('15-17', 'Conviction', 3),
        pas('18-19', 'Sanctified Judgement', 2),
        pas('20', 'Seal of Command', 1, 'prends une arme à deux mains lente'),
        pas('21-22', 'Pursuit of Justice', 2, '+15 % de vitesse'),
        pas('23', 'Sanctified Judgement', 1),
        pas('24', 'Improved Judgement', 1),
        pas('25-27', 'Two-Handed Weapon Specialization', 3),
        pas('28', 'Sacred Arbiter', 1, 'Holy Strike rafraîchit les Judgements'),
        pas('29', 'Improved Judgement', 1),
        pas('30-32', 'Vengeance', 3),
        pas('33', 'Repentance', 1),
        pas('34', 'Deflection', 1),
        pas('35-39', 'Champion of the Light', 5, "l'Intelligence devient dégâts des sorts"),
        pas('40', 'Unsealed Wrath', 1),
        pas('41-45', 'Divine Strength', 5),
        pas('46-47', 'Reverence', 2),
        pas('48-52', 'Improved Seals', 5),
        pas('53-57', 'Divine Intellect', 5),
        pas('58-60', 'Precision', 3, '+3 % de toucher'),
      ],
    },
    {
      titre: 'Niveau 60 : Vindicte raid et donjons (12/8/31)',
      intro:
        'Même répartition que le leveling, 3 points déplacés : Holy Conduit 2/2 au lieu de Reverence, Unyielding Faith 1/2 au lieu de Deflection. Precision donne 3 % de toucher, le stuff couvre le reste.',
      source: {
        nom: 'timesaver.gg : Retribution Paladin',
        url: 'https://timesaver.gg/guides/wow-forever/paladin/retribution',
      },
      etapes: [
        {
          levels: '60',
          note: 'respec complet, rangée par rangée',
          picks: [
            { talent: 'Benediction', points: 5 },
            { talent: 'Improved Judgement', points: 2 },
            { talent: 'Conviction', points: 3 },
            { talent: 'Sanctified Judgement', points: 3 },
            { talent: 'Unyielding Faith', points: 1 },
            { talent: 'Seal of Command', points: 1 },
            { talent: 'Pursuit of Justice', points: 2 },
            { talent: 'Sacred Arbiter', points: 1 },
            { talent: 'Two-Handed Weapon Specialization', points: 3 },
            { talent: 'Repentance', points: 1 },
            { talent: 'Vengeance', points: 3 },
            { talent: 'Champion of the Light', points: 5 },
            { talent: 'Unsealed Wrath', points: 1 },
            { talent: 'Divine Strength', points: 5 },
            { talent: 'Improved Seals', points: 5 },
            { talent: 'Holy Conduit', points: 2 },
            { talent: 'Divine Intellect', points: 5 },
            { talent: 'Precision', points: 3 },
          ],
        },
      ],
    },
    {
      titre: 'Niveau 60 : Protection raid (0/35/16)',
      intro:
        "Protection jusqu'à Shieldsworn avec Anticipation 5/5 (+20 Défense, vers 440). En Vindicte : Deflection, Sanctified Judgement, Pursuit of Justice et Sacred Arbiter. Pour les donjons, la source garde 0/32/19 (Guardian's Favor et Vindication au lieu d'Anticipation).",
      source: {
        nom: 'timesaver.gg : Protection Paladin',
        url: 'https://timesaver.gg/guides/wow-forever/paladin/protection',
      },
      etapes: [
        {
          levels: '60',
          note: 'respec complet, rangée par rangée',
          picks: [
            { talent: 'Redoubt', points: 5 },
            { talent: 'Precision', points: 3 },
            { talent: 'Sacred Duty', points: 2 },
            { talent: "Templar's Bulwark", points: 1 },
            { talent: 'Shield Specialization', points: 2 },
            { talent: 'Toughness', points: 3 },
            { talent: 'Swift Judgement', points: 1 },
            { talent: 'Improved Righteous Fury', points: 3 },
            { talent: 'Anticipation', points: 5 },
            { talent: 'Holy Shield', points: 1 },
            { talent: 'Reckoning', points: 5 },
            { talent: 'Iron Creed', points: 3 },
            { talent: 'Shieldsworn', points: 1 },
            { talent: 'Deflection', points: 5 },
            { talent: 'Improved Judgement', points: 2 },
            { talent: 'Conviction', points: 3 },
            { talent: 'Sanctified Judgement', points: 3 },
            { talent: 'Pursuit of Justice', points: 2 },
            { talent: 'Sacred Arbiter', points: 1 },
          ],
        },
      ],
    },
    {
      titre: 'Niveau 60 : Sacré raid (31/7/13)',
      intro:
        "Sacré jusqu'à Light's Vigil avec Holy Power, Illumination et Boundless Light ; Divine Intellect et Sacred Duty en Protection ; Benediction, Conviction, Sanctified Judgement et Pursuit of Justice en Vindicte. Pour les donjons, la source garde le 34/5/12 de leveling.",
      source: {
        nom: 'timesaver.gg : Holy Paladin',
        url: 'https://timesaver.gg/guides/wow-forever/paladin/holy',
      },
      etapes: [
        {
          levels: '60',
          note: 'respec complet, rangée par rangée',
          picks: [
            { talent: 'Spiritual Focus', points: 5 },
            { talent: 'Healing Light', points: 3 },
            { talent: 'Reverence', points: 2 },
            { talent: 'Purifying Power', points: 1 },
            { talent: 'Divine Favor', points: 1 },
            { talent: 'Illumination', points: 5 },
            { talent: 'Divine Precision', points: 2 },
            { talent: 'Infusion of Light', points: 2 },
            { talent: 'Oath of Light', points: 1 },
            { talent: 'Holy Shock', points: 1 },
            { talent: 'Boundless Light', points: 2 },
            { talent: 'Holy Power', points: 5 },
            { talent: "Light's Vigil", points: 1 },
            { talent: 'Divine Intellect', points: 5 },
            { talent: 'Sacred Duty', points: 2 },
            { talent: 'Benediction', points: 5 },
            { talent: 'Conviction', points: 3 },
            { talent: 'Sanctified Judgement', points: 3 },
            { talent: 'Pursuit of Justice', points: 2 },
          ],
        },
      ],
    },
  ],

  paliers: [
    {
      niveaux: '1-10',
      sorts:
        'Devotion Aura (1), Blessing of Might et Judgement (4), Holy Strike, Holy Light, Divine Protection et Seal of the Crusader (6), Hammer of Justice et Purify (8), Seal of Righteousness, Seal of Fury, Righteous Fury, Lay on Hands, Blessing of Protection (10)',
      utiliser:
        'Seal of Righteousness, Judgement puis Holy Strike à chaque recharge ; Holy Light entre les packs',
      achats:
        'Chaque rang de Holy Strike, Seal of the Crusader, Blessing of Might et Hammer of Justice ; Seal of Fury seulement si tu tankes',
    },
    {
      niveaux: '12-20',
      sorts:
        'Blessing of Wisdom (14), Retribution Aura (16), Blessing of Freedom (18), Exorcism, Flash of Light, Blessing of Kings et Consecration (20)',
      utiliser: 'Retribution Aura et Blessing of Might ; Exorcism contre morts-vivants et démons',
      achats:
        'Retribution Aura, Flash of Light, Holy Light, Consecration à chaque rang ; Devotion Aura et Lay on Hands : un rang suffit',
    },
    {
      niveaux: '22-30',
      sorts:
        'Concentration Aura et Seal of Justice (22), Turn Undead et Redemption (24), Shadow Resistance Aura (28), Divine Intervention, Seal of Light, Seal of Command (talent) (30)',
      utiliser:
        'Seal of Command avec une arme lente ; Hammer of Justice avant un Judgement (dégâts doublés sur cible étourdie)',
      achats: 'Ignore Seal of Justice, Concentration Aura et Turn Undead en quêtant',
    },
    {
      niveaux: '32-40',
      sorts:
        'Frost Resistance Aura (32), Divine Shield (34), Fire Resistance Aura (36), Seal of Wisdom (38), Holy Shock et Holy Shield (talents) (40)',
      utiliser: 'Divine Shield et Lay on Hands pour les pulls ratés ; Unsealed Wrath au 40',
      achats: "Double spé au 40 : 50 po (wowclassicforever.info, d'après Wowhead)",
    },
    {
      niveaux: '42-50',
      sorts:
        'Cleanse (42), Hammer of Wrath (44), Blessing of Sacrifice (46), Holy Wrath (50) ; nouveaux rangs de Holy Strike, Exorcism, Consecration',
      utiliser: 'Hammer of Wrath sous 20 % de vie',
      achats: 'Ignore Holy Wrath en quêtant',
    },
    {
      niveaux: '52-60',
      sorts:
        'Greater Blessing of Might (52), Greater Blessing of Wisdom (54), Greater Blessing of Kings (60) ; derniers rangs de Holy Strike, Consecration, Hammer of Wrath au 60',
      utiliser: 'Greater Blessings en groupe et en raid',
      achats:
        "Tous les rangs de tes boutons principaux ; les sorts de talents (Holy Shock, Holy Shield, Light's Vigil) seulement si tu les as",
    },
  ],
  quetes: [
    {
      niveau: '12',
      quete: 'The Tome of Divinity',
      detail: 'Duthorian Rall à Stormwind. Récompense : Redemption.',
    },
    {
      niveau: '20',
      quete: 'The Tome of Valor',
      detail:
        "Duthorian Rall. Récompense : Verigan's Fist (The Test of Righteousness), encore ton meilleur choix au 25 selon timesaver.gg.",
    },
    {
      niveau: '40',
      quete: 'The Tome of Nobility',
      detail: 'Duthorian Rall. Récompense : Summon Warhorse.',
    },
    {
      niveau: '60',
      quete: 'Lord Grayson Shadowbreaker',
      detail:
        'Duthorian Rall. Récompense : Summon Charger. wowclassicforever.info indique que les montures de paladin ne sont plus des sorts de maître : à confirmer en jeu.',
    },
  ],

  rotations: [
    {
      titre: 'Solo (Vindicte)',
      etapes: [
        'Avant le pull : Blessing of Might et Retribution Aura.',
        'Sur une cible qui dure : juge Seal of the Crusader, puis passe en Seal of Command (Seal of Righteousness avant le 20).',
        'Judgement et Holy Strike ensemble, à chaque recharge.',
        'Hammer of Wrath sous 20 % de vie (dès le 44).',
        'Avec Unsealed Wrath : à 3 charges, un coup en Seal of Righteousness, puis retour en Seal of Command.',
        'Exorcism contre morts-vivants et démons.',
      ],
      note: 'Pas de pull à distance : un ou deux monstres à la fois. Hammer of Justice puis Judgement : Seal of Command juge double sur une cible étourdie. Soigne-toi, puis bois.',
    },
    {
      titre: 'Plusieurs monstres (Vindicte)',
      etapes: [
        "Mêmes sceaux et mêmes boutons qu'en mono-cible.",
        'Consecration après Judgement, seulement si le mana suit.',
        "Holy Strike et Hammer of Wrath comme en mono-cible ; vide les 3 charges d'Unsealed Wrath avec Seal of Righteousness.",
      ],
    },
    {
      titre: 'Tank (Protection)',
      etapes: [
        'Avant le pull : Righteous Fury, Retribution Aura et Seal of Fury.',
        "Pack : Consecration et Holy Shield avant l'arrivée des monstres.",
        'Judgement et Holy Strike ensemble à chaque recharge ; juger Seal of Fury provoque la cible.',
        "Holy Shield dès qu'il n'a plus de charges.",
        'Swift Judgement pour les dégâts ou pour reprendre un monstre parti.',
        "Exorcism contre morts-vivants et démons ; Holy Wrath (dès le 50) quand tu n'es pas la cible.",
        "Templar's Bulwark en entrant dans un gros pull.",
      ],
      note: "Pas d'interruption. Les lanceurs de sorts ne frappent pas : pas de mana par blocage contre eux. Ne spamme pas Consecration.",
    },
    {
      titre: 'Soin (Sacré)',
      etapes: [
        'Avant le pull : Oath of Light sur le tank, Blessing of Wisdom et Seal of Wisdom sur toi.',
        "Flash of Light tant qu'il suit : le soin le plus rentable.",
        "Holy Light après un proc d'Infusion of Light ou avec Divine Favor.",
        "Holy Shock si le tank meurt avant la fin d'un cast.",
        "Groupe : Light's Vigil sur un joueur blessé, puis Holy Shock sur lui (sans recharge, soigne tout son groupe).",
        'Lay on Hands en dernier recours.',
      ],
      note: 'Les critiques rendent du mana (Illumination). Après 5 s sans dépenser de mana, la régénération repart à plein : dans les phases calmes, un Holy Light plutôt que plusieurs Flash of Light.',
    },
  ],
  stats: [
    {
      contexte: 'Vindicte en leveling',
      ordre:
        "Dégâts de l'arme (deux mains lente) > Toucher (8 %) > Force > Intelligence (dès Champion of the Light) > Agilité",
    },
    {
      contexte: 'Vindicte au 60',
      ordre:
        "Toucher (8 %) > Expertise (6,5 %) > Critique > Hâte > Compétence d'arme > DPS de l'arme > Force > Dégâts des sorts > Agilité > Intelligence",
    },
    {
      contexte: 'Protection',
      ordre:
        'Endurance > Puissance des sorts (ta menace) > Toucher (8 %) > Défense (440 au 60) > Armure > Expertise (6,5 %)',
    },
    { contexte: 'Sacré', ordre: 'Puissance des soins > Intelligence > Critique > Esprit' },
  ],

  stuff: [
    {
      tranche: 'Niveau 10 (Vindicte)',
      pieces: [
        {
          emplacement: 'Arme',
          objet: 'Empyrean Greatsword (quête Confront Lorthuna, Zephras Isle)',
        },
        { emplacement: 'Torse', objet: "Martyr's Armor (quête Avenged Tenfold, Zephras Isle)" },
        {
          emplacement: 'Jambes',
          objet: 'Stormwind Guard Leggings (quête WANTED: "Hogger", Elwynn Forest)',
        },
        { emplacement: 'Pieds', objet: 'Empyrean Treads (quête Confront Lorthuna)' },
        { emplacement: 'Taille', objet: 'Belt of Blades (quête Confront Lorthuna)' },
      ],
    },
    {
      tranche: 'Niveau 20 (Vindicte)',
      pieces: [
        { emplacement: 'Arme', objet: "Verigan's Fist (quête de classe)" },
        { emplacement: 'Tête', objet: "Veteran's Silvered Chain Helm (forge)" },
        {
          emplacement: 'Torse',
          objet: 'Mutant Scale Breastplate (Wailing Caverns : Mutanus the Devourer)',
        },
        {
          emplacement: 'Jambes',
          objet: 'Chausses of Westfall (quête The Defias Brotherhood, Deadmines)',
        },
        {
          emplacement: 'Pieds',
          objet: 'Treads of the Protector Golem (The Hall of Thanes : Plunder)',
        },
        { emplacement: 'Doigt', objet: 'First Mate Band (Deadmines : Mr. Smite)' },
      ],
    },
    {
      tranche: 'Niveau 30 (Vindicte)',
      pieces: [
        { emplacement: 'Arme', objet: 'Corpsemaker (Razorfen Kraul : Overlord Ramtusk)' },
        { emplacement: 'Tête', objet: 'Tusken Helm (Razorfen Kraul : Overlord Ramtusk)' },
        {
          emplacement: 'Cou',
          objet: 'Thermaplugg Medal of Honor (Gnomeregan : Crowd Pummeler 9-60)',
        },
        {
          emplacement: 'Torse',
          objet: 'Mana-Warped Chain Shirt (City of Dalaran : Arcane Anomaly)',
        },
        { emplacement: 'Jambes', objet: 'Ferine Leggings (Razorfen Kraul : Agathelos the Raging)' },
        {
          emplacement: 'Doigt',
          objet: 'Seal of Wrynn (quête An Audience with the King, Stormwind)',
        },
      ],
    },
    {
      tranche: 'Niveau 40 (Vindicte)',
      pieces: [
        {
          emplacement: 'Arme',
          objet: "Bloodied Gutslicer (Krol'dok Stronghold : War Handler Ashka)",
        },
        {
          emplacement: 'Tête',
          objet: 'Icemetal Barbute (Razorfen Downs : Amnennar the Coldbringer)',
        },
        { emplacement: 'Épaules', objet: 'Pauldrons of Vindication (quête Aeonas the Vindicated)' },
        { emplacement: 'Torse', objet: "Carapace of Tuten'kash (Razorfen Downs : Tuten'kash)" },
        { emplacement: 'Mains', objet: 'Truesilver Gauntlets (forge)' },
        { emplacement: 'Jambes', objet: 'Ornate Mithril Pants (forge)' },
      ],
    },
    {
      tranche: 'Niveau 50 (Vindicte)',
      pieces: [
        { emplacement: 'Arme', objet: 'Alcaz Willcrusher (Alcaz Prison : Overseer Wrex)' },
        { emplacement: 'Tête', objet: "Krol'dok Warplate Helmet (Krol'dok Stronghold : Nar'gurk)" },
        { emplacement: 'Épaules', objet: 'Earthslag Shoulders (Blackrock Depths : Lord Roccor)' },
        {
          emplacement: 'Torse',
          objet: 'Spiderfang Carapace (Blackrock Depths : Hedrum the Creeper)',
        },
        {
          emplacement: 'Jambes',
          objet: 'Centurion Legplates (quête Rise, Obsidion!, Searing Gorge)',
        },
        {
          emplacement: 'Bijou',
          objet: 'Cleansed Vilebranch Medallion (quête Saving Sharpbeak, The Hinterlands)',
        },
      ],
    },
    {
      tranche: 'Niveau 55 (Vindicte)',
      pieces: [
        {
          emplacement: 'Arme',
          objet: 'Flameslash Crescent (Blackmaw Hold : Impaan the Imprisoner)',
        },
        {
          emplacement: 'Tête',
          objet: "Foreman's Head Protector (Blackrock Depths : Fineous Darkvire)",
        },
        { emplacement: 'Épaules', objet: 'Lightforge Spaulders (Blackrock Spire : The Beast)' },
        { emplacement: 'Torse', objet: 'Energized Chestplate (Dire Maul : Alzzin the Wildshaper)' },
        { emplacement: 'Mains', objet: 'Fists of Phalanx (Blackrock Depths : Phalanx)' },
        { emplacement: 'Pieds', objet: 'Death Knight Sabatons (Scholomance : Marduk Blackpool)' },
      ],
    },
  ],
  bis60: [
    { emplacement: 'Tête (Vindicte)', objet: 'Lionheart Helm (forge)' },
    {
      emplacement: 'Cou (Vindicte)',
      objet: "Beads of Ogre Might (quête Falrin's Vendetta, Dire Maul)",
    },
    { emplacement: 'Épaules (Vindicte)', objet: 'Justice Spaulders (forge)' },
    {
      emplacement: 'Dos (Vindicte)',
      objet: 'Cape of the Black Baron (Stratholme : Baron Rivendare)',
    },
    { emplacement: 'Torse (Vindicte)', objet: 'Dawn Armor (travail du cuir)' },
    {
      emplacement: 'Poignets (Vindicte)',
      objet: 'Battleborn Armbraces (Blackrock Spire : Warchief Rend Blackhand)',
    },
    { emplacement: 'Mains (Vindicte)', objet: 'Justice Gauntlets (forge)' },
    {
      emplacement: 'Taille (Vindicte)',
      objet: 'Brigam Girdle (Blackrock Spire : General Drakkisath)',
    },
    { emplacement: 'Jambes (Vindicte)', objet: 'Titanic Leggings (forge)' },
    { emplacement: 'Pieds (Vindicte)', objet: 'Justice Greaves (forge)' },
    {
      emplacement: 'Doigts (Vindicte)',
      objet:
        'Blackstone Ring (Maraudon : Princess Theradras), Rune Band of Wizardry (Blackrock Spire : Lord Valthalak)',
    },
    {
      emplacement: 'Bijoux (Vindicte)',
      objet:
        "Smolderweb's Eye (Blackrock Spire : Mother Smolderweb), Cleansed Vilebranch Medallion (quête Saving Sharpbeak)",
    },
    { emplacement: 'Arme (Vindicte)', objet: "Forest Defender's Axe (forge)" },
    { emplacement: 'Tête (Protection)', objet: 'Stalwart Helm (forge)' },
    {
      emplacement: 'Cou (Protection)',
      objet: "Horn of Ve'han (quête Work Well Done, Mount Hyjal)",
    },
    { emplacement: 'Épaules (Protection)', objet: 'Justice Pauldrons (forge)' },
    { emplacement: 'Dos (Protection)', objet: 'Fel Cape (couture)' },
    {
      emplacement: 'Torse (Protection)',
      objet: 'Breastplate of the Chromatic Flight (quête du même nom, Western Plaguelands)',
    },
    {
      emplacement: 'Poignets (Protection)',
      objet: 'Vigorsteel Vambraces (Scholomance : Darkmaster Gandling)',
    },
    { emplacement: 'Mains (Protection)', objet: 'Justice Gauntlets (forge)' },
    {
      emplacement: 'Taille (Protection)',
      objet: 'Brigam Girdle (Blackrock Spire : General Drakkisath)',
    },
    { emplacement: 'Jambes (Protection)', objet: 'Justice Legguards (forge)' },
    { emplacement: 'Pieds (Protection)', objet: 'Depleted Thorium Sabatons (forge)' },
    {
      emplacement: 'Doigts (Protection)',
      objet:
        "Rune Band of Wizardry (Blackrock Spire : Lord Valthalak), Venomvessel Ring (The Shaper's Terrace : Venomridge)",
    },
    {
      emplacement: 'Bijoux (Protection)',
      objet: "Smolderweb's Eye (Blackrock Spire), Frozen Heart of the Mountain (enchantement)",
    },
    { emplacement: 'Armes (Protection)', objet: 'Sageblade et Evergreen Shield (forge)' },
    { emplacement: 'Tête (Sacré)', objet: 'Living Crown (travail du cuir)' },
    {
      emplacement: 'Cou (Sacré)',
      objet: 'Animated Chain Necklace (Stratholme : Ramstein the Gorger)',
    },
    { emplacement: 'Épaules (Sacré)', objet: 'Dawnbringer Shoulders (forge)' },
    { emplacement: 'Dos (Sacré)', objet: 'Hide of the Wild (travail du cuir)' },
    { emplacement: 'Torse (Sacré)', objet: 'Breastplate of Salvation (forge)' },
    {
      emplacement: 'Poignets (Sacré)',
      objet: 'Loomguard Armbraces (Scholomance : Kirtonos the Herald)',
    },
    { emplacement: 'Mains (Sacré)', objet: 'Harmonious Gauntlets (Dire Maul : King Gordok)' },
    { emplacement: 'Taille (Sacré)', objet: "Eyestalk Cord (Dire Maul : Immol'thar)" },
    { emplacement: 'Jambes (Sacré)', objet: "Martyr's Legplates (forge)" },
    { emplacement: 'Pieds (Sacré)', objet: "Broodwatcher's Treaders (travail du cuir)" },
    {
      emplacement: 'Doigts (Sacré)',
      objet:
        "Fordring's Seal (quête In Dreams, Western Plaguelands), Emerald Flame Ring (Dire Maul : Prince Tortheldrin)",
    },
    {
      emplacement: 'Bijoux (Sacré)',
      objet:
        "Royal Seal of Eldre'Thalas (quête The Light and How To Swing It, Dire Maul), Sanctified Orb (quête Forging the Mightstone)",
    },
    {
      emplacement: 'Armes (Sacré)',
      objet: 'Hammer of Revitalization (Dire Maul : Isalien) et Evergreen Shield (forge)',
    },
  ],

  raid: [
    'Barrow Deeps, Hyjal Summit et Onyxia sont ouverts depuis le 9 décembre. Le butin des boss est ajouté par timesaver.gg au fil des journaux de raid : les premiers épiques sont « source à confirmer ».',
    "Bénédictions : Might, Wisdom et Kings (et leurs versions Greater). Salvation, Light et Sanctuary n'existent pas dans les données 1.60.1. Les bénédictions durent une heure.",
    "Tier 1 : Justice Battlegear (Vindicte), bonus 2 pièces +1 % de vitesse d'attaque et d'incantation, 5 pièces −0,5 s sur Judgement. Protection : 2 pièces +7 Défense, 5 pièces −10 s de Forbearance. Sacré : 2 pièces +10 Esprit, 5 pièces −1 s sur Holy Shock.",
    "Attention : les pièces Justice de forge sont « Unique-Equipped: Artisan's Tier (1) » d'après timesaver.gg (métiers) : tu n'en portes qu'une à la fois, même si la liste pré-raid en prend trois. À vérifier en jeu.",
    'Vindicte : Flask of Supreme Power, Major Spellblasting Potion, Elixir of Holy Power ; enchantements Cloak - Agility, Chest - Greater Stats, Bracer - Greater Spellpower, Gloves - Superior Strength, Boots - Greater Agility, 2H Weapon - Spellblasting.',
    'Protection : vise 440 de Défense (plus de critique des boss). Flask of the Titans, Elixir of the Phalanx, Greater Arcane Elixir. Seal of Fury jugé = provocation ; Swift Judgement en secours.',
    "Sacré : Oath of Light sur le tank (un seul serment à la fois), Light's Vigil puis Holy Shock pour soigner un groupe entier (une Vigil par paladin et par groupe). Flask of Distilled Wisdom, Greater Cleric's Elixir, Brilliant Mana Oil.",
    "Tout le monde : Hammer of Justice est ta seule façon de couper un sort (pas d'interruption). Divine Shield divise tes dégâts par deux ; Templar's Bulwark pose Forbearance 1 min et ne passe pas tant qu'elle est active.",
  ],

  macros: [
    {
      titre: 'Holy Strike avec attaque auto',
      code: '#showtooltip Holy Strike\n/startattack\n/cast Holy Strike',
    },
    {
      titre: 'Judgement, Maj = Swift Judgement',
      code: '#showtooltip\n/startattack\n/cast [mod:shift] Swift Judgement; Judgement',
      note: 'Swift Judgement : talent Protection, recharge séparée.',
    },
    {
      titre: 'Seal of Command, Maj = Seal of Righteousness',
      code: '#showtooltip\n/cast [mod:shift] Seal of Righteousness; Seal of Command',
      note: 'Unsealed Wrath : 3 coups en Seal of Command, un coup en Seal of Righteousness, puis retour.',
    },
    {
      titre: 'Holy Light en survol',
      code: '#showtooltip Holy Light\n/cast [@mouseover,help,nodead][] Holy Light',
    },
    {
      titre: 'Holy Shock soin ou dégâts',
      code: '#showtooltip Holy Shock\n/cast [@mouseover,help,nodead][@mouseover,harm,nodead][] Holy Shock',
    },
    {
      titre: 'Divine Favor + Holy Light',
      code: '#showtooltip Holy Light\n/cast Divine Favor\n/cast [@mouseover,help,nodead][] Holy Light',
      note: 'Si le soin ne part pas, appuie une deuxième fois.',
    },
    {
      titre: 'Cleanse en survol, Maj = sur toi',
      code: '#showtooltip Cleanse\n/cast [mod:shift,@player] Cleanse; [@mouseover,help,nodead][] Cleanse',
      note: 'Avant le 42, même macro avec Purify.',
    },
    {
      titre: 'Bénédictions en survol',
      code: '#showtooltip\n/cast [mod:shift,@mouseover,help,nodead][mod:shift] Blessing of Might; [mod:ctrl,@mouseover,help,nodead][mod:ctrl] Blessing of Wisdom; [@mouseover,help,nodead][] Blessing of Kings',
      note: 'Clic : Kings ; Maj : Might ; Ctrl : Wisdom.',
    },
    {
      titre: 'Divine Shield, rappuyer pour annuler',
      code: '#showtooltip Divine Shield\n/stopcasting\n/cancelaura Divine Shield\n/cast Divine Shield',
    },
    {
      titre: 'Hammer of Justice sur focus',
      code: '#showtooltip Hammer of Justice\n/stopcasting\n/cast [@focus,harm,nodead] Hammer of Justice; Hammer of Justice',
      note: 'Ton seul « kick » : étourdis le soigneur ciblé en /focus.',
    },
  ],
  addons: [
    {
      addon: 'Questie',
      pourquoi:
        'Objectifs et rendus de quêtes sur la carte (version Forever officielle, avec QuestieDB).',
    },
    {
      addon: 'Deadly Boss Mods ou BigWigs',
      pourquoi: 'Alertes de boss en donjon et en raid (versions Forever).',
    },
    { addon: 'Details!', pourquoi: 'Compteur de dégâts et de soins (version Forever).' },
    {
      addon: 'Grid2',
      pourquoi:
        'Cadres de groupe et de raid pour soigner en Sacré, avec les macros en survol (version Forever).',
    },
    {
      addon: 'Auctionator',
      pourquoi:
        'Hôtel des ventes : utile pour acheter les pièces de forge liées quand équipées (version Forever).',
    },
    {
      addon: 'WeakAuras',
      pourquoi:
        "Suivi des charges d'Unsealed Wrath ou de Holy Shield. Pas de version Forever officielle au 6 novembre : à confirmer.",
    },
    {
      addon: 'ThreatClassic2',
      pourquoi:
        'Menace pour tanker. Compatibilité Forever « à revérifier » selon wowclassicforever.info.',
    },
  ],
  metiers:
    "Forge pour les trois spés : elle fabrique la plupart des pièces pré-raid (Lionheart Helm, pièces Justice, Evergreen Shield, Forest Defender's Axe). En leveling : Minage + Forge (ou Herboristerie + Minage pour l'or). Au 60 : Forge + Minage (seul un mineur 300 fond le Heavy Thorium Bar), ou Forge + Alchimie pour tes flacons. JcJ : Ingénierie + Minage. Les 15 pièces de forge de la liste sont liées quand équipées : sans Forge, achète-les. Les plans Justice se vendent chez Aisarra Nightmeadow (Mount Hyjal). Travail du cuir : sa Camp Tent donne de l'expérience reposée.",

  sources: [
    { nom: 'timesaver.gg : Paladin guide', url: 'https://timesaver.gg/guides/wow-forever/paladin' },
    {
      nom: 'timesaver.gg : Paladin leveling',
      url: 'https://timesaver.gg/guides/wow-forever/paladin/leveling',
    },
    {
      nom: 'timesaver.gg : Retribution Paladin',
      url: 'https://timesaver.gg/guides/wow-forever/paladin/retribution',
    },
    {
      nom: 'timesaver.gg : Protection Paladin',
      url: 'https://timesaver.gg/guides/wow-forever/paladin/protection',
    },
    {
      nom: 'timesaver.gg : Holy Paladin',
      url: 'https://timesaver.gg/guides/wow-forever/paladin/holy',
    },
    {
      nom: 'timesaver.gg : Paladin races',
      url: 'https://timesaver.gg/guides/wow-forever/paladin/races',
    },
    {
      nom: 'timesaver.gg : Paladin professions',
      url: 'https://timesaver.gg/guides/wow-forever/paladin/professions',
    },
    {
      nom: 'timesaver.gg : Paladin macros',
      url: 'https://timesaver.gg/guides/wow-forever/paladin/macros',
    },
    {
      nom: 'timesaver.gg : leveling gear Retribution',
      url: 'https://timesaver.gg/tools/wow-forever/leveling-gear/paladin/retribution',
    },
    {
      nom: 'timesaver.gg : leveling gear Protection',
      url: 'https://timesaver.gg/tools/wow-forever/leveling-gear/paladin/protection',
    },
    {
      nom: 'timesaver.gg : leveling gear Holy',
      url: 'https://timesaver.gg/tools/wow-forever/leveling-gear/paladin/holy',
    },
    {
      nom: 'timesaver.gg : BiS Retribution',
      url: 'https://timesaver.gg/tools/wow-forever/bis/paladin/retribution',
    },
    {
      nom: 'timesaver.gg : BiS Protection',
      url: 'https://timesaver.gg/tools/wow-forever/bis/paladin/protection',
    },
    {
      nom: 'timesaver.gg : BiS Holy',
      url: 'https://timesaver.gg/tools/wow-forever/bis/paladin/holy',
    },
    {
      nom: 'wowclassicforever.info : talents du paladin',
      url: 'https://wowclassicforever.info/talent/paladin/',
    },
    {
      nom: 'wowclassicforever.info : WoW Forever Paladin',
      url: 'https://wowclassicforever.info/classes/paladin/',
    },
    { nom: 'wowclassicforever.info : addons', url: 'https://wowclassicforever.info/addons/' },
    {
      nom: 'classicwowforever.com : talents du paladin',
      url: 'https://classicwowforever.com/talents/paladin/',
    },
  ],
};
