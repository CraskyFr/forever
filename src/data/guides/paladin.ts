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
    "Monte en Vindicte (12/8/31) : Sceau d'autorité au 20, une arme à deux mains lente, Jugement et Frappe sacrée ensemble à chaque recharge, Unsealed Wrath au 40. Au 60, garde la Vindicte pour le DPS ou passe Protection (tank) ou Sacré (soin).",
  maj: '11 décembre 2026',

  plan: [
    {
      niveaux: '1-10',
      spe: 'Pas de talent',
      objectif:
        'Sceau de piété, Jugement et Frappe sacrée (appris au 6) ; soigne-toi entre les packs',
    },
    {
      niveaux: '10-20',
      spe: 'Vindicte : Bénédiction, Conviction',
      objectif: 'Quête Rédemption au 12 ; Poing de Verigan au 20 (quête The Tome of Valor)',
    },
    {
      niveaux: '20-40',
      spe: "Vindicte : Sceau d'autorité, Spécialisation Arme 2M",
      objectif: 'Arme lente à deux mains ; Champion of the Light dès le 35, Unsealed Wrath au 40',
    },
    {
      niveaux: '40',
      spe: 'Double spé possible',
      objectif:
        "Invocation d'un cheval de guerre (quête The Tome of Nobility) ; double spé dès le 40 pour tanker ou soigner les donjons",
    },
    {
      niveaux: '40-60',
      spe: 'Sacré puis Protection : Force divine, Improved Seals, Intelligence divine, Précision',
      objectif: 'Force, dégâts des sceaux, Intelligence et toucher ; Marteau de courroux au 44',
    },
    {
      niveaux: '60',
      spe: 'Respec : Vindicte, Protection ou Sacré',
      objectif: 'Invocation de destrier ; pré-raid puis Barrow Deeps, Hyjal Summit et Onyxia',
    },
  ],
  conseilsRace:
    "Côté Alliance, Human ou Dwarf. Human, léger favori pour la Vindicte : Ruthless (+1 % de critique), L'esprit humain (+10 % d'Esprit) et Volonté de survie qui retire les étourdissements (le meilleur racial en JcJ). Dwarf pour tanker : Artisan's Precision (+1 % de toucher), Forme de pierre (saignements, poisons, maladies et −10 % de dégâts physiques 8 s) et Chasseur de gros gibiers (+5 % contre les bêtes). L'écart est faible : prends le look qui te plaît, la race ne se change pas.",

  arbres: [
    {
      id: 'sacre',
      name: 'Sacré',
      tiers: [
        [
          t('Focalisation spirituelle', 5, 'spell_arcane_blink'),
          t('Force divine', 5, 'ability_golemthunderclap'),
        ],
        [
          t('Lumière guérisseuse', 3, 'spell_holy_holybolt'),
          t('Reverence', 2, 'spell_holy_divineillumination'),
          t('Improved Seals', 5, 'ability_thunderbolt'),
          t('Puissance purifiante', 2, 'spell_holy_purifyingpower'),
        ],
        [
          t('Faveur divine', 1, 'spell_holy_heal'),
          t('Illumination', 5, 'spell_holy_greaterheal'),
          t('Holy Conduit', 2, 'spell_holy_devineaegis'),
        ],
        [
          t('Divine Precision', 2, 'spell_holy_mindsooth'),
          t('Imprégnation de lumière', 2, 'ability_paladin_infusionoflight'),
          t('Oath of Light', 1, 'spell_holy_greaterblessingoflight'),
        ],
        [
          t('Consecrated Ground', 2, 'spell_holy_innerfire'),
          t('Horion sacré', 1, 'spell_holy_searinglight'),
          t('Boundless Light', 2, 'ability_paladin_sacredcleansing'),
        ],
        [t('Puissance sacrée', 5, 'spell_holy_power')],
        [t("Light's Vigil", 1, 'ability_paladin_judgementofthepure')],
      ],
    },
    {
      id: 'protection',
      name: 'Protection',
      tiers: [
        [t('Intelligence divine', 5, 'spell_nature_sleep'), t('Redoute', 5, 'ability_defend')],
        [
          t('Précision', 3, 'ability_rogue_ambush'),
          t('Faveur du Gardien', 2, 'spell_holy_sealofprotection'),
          t('Sacred Duty', 2, 'spell_holy_divineintervention'),
        ],
        [
          t("Templar's Bulwark", 1, 'ability_paladin_shieldofthetemplar'),
          t('Marteau de la justice amélioré', 3, 'spell_holy_sealofmight'),
          t('Spécialisation Bouclier', 2, 'inv_shield_06'),
          t('Résistance', 5, 'spell_holy_devotion'),
        ],
        [
          t('Jugement rapide', 1, 'ability_paladin_judgementred'),
          t('Fureur vertueuse améliorée', 3, 'spell_holy_sealoffury'),
          t('Anticipation', 5, 'spell_magic_lesserinvisibilty'),
        ],
        [
          t('Stoïcisme', 2, 'spell_holy_stoicism'),
          t('Bouclier sacré', 1, 'spell_holy_blessingofprotection'),
          t('Rétribution', 5, 'spell_holy_blessingofstrength'),
        ],
        [t('Iron Creed', 3, 'spell_holy_improvedresistanceauras')],
        [t('Shieldsworn', 1, 'spell_holy_greaterblessingofsanctuary')],
      ],
    },
    {
      id: 'vindicte',
      name: 'Vindicte',
      tiers: [
        [t('Déviation', 5, 'ability_parry'), t('Bénédiction', 5, 'spell_frost_windwalkon')],
        [
          t('Jugement amélioré', 2, 'spell_holy_righteousfury'),
          t('Conviction', 3, 'spell_holy_retributionaura'),
          t('Sanctified Judgement', 3, 'ability_paladin_judgementblue'),
        ],
        [
          t('Justification', 3, 'spell_holy_vindication'),
          t('Foi inflexible', 2, 'spell_holy_unyieldingfaith'),
          t("Sceau d'autorité", 1, 'ability_warrior_innerrage'),
          t('Poursuite de la justice', 2, 'spell_holy_persuitofjustice'),
        ],
        [
          t('Oeil pour oeil', 2, 'spell_holy_eyeforaneye'),
          t('Sacred Arbiter', 1, 'inv_sword_08'),
          t('Spécialisation Arme 2M', 3, 'inv_hammer_04'),
        ],
        [
          t('Renvoi du mal', 2, 'spell_holy_turnundead'),
          t('Repentir', 1, 'spell_holy_prayerofhealing'),
          t('Vengeance', 3, 'ability_racial_avatar'),
        ],
        [t('Champion de la lumière', 5, 'ability_paladin_enlightenedjudgements')],
        [t('Unsealed Wrath', 1, 'spell_holy_blessedresillience')],
      ],
    },
  ],

  builds: [
    {
      titre: 'Niveaux 10-60 : Vindicte (12/8/31)',
      intro:
        "Le build de leveling le plus rapide en solo. Bénédiction et Sanctified Judgement d'abord pour le mana, Sceau d'autorité au 20, Unsealed Wrath au 40, puis Force, sceaux, Intelligence et toucher.",
      source: {
        nom: 'timesaver.gg : Paladin leveling',
        url: 'https://timesaver.gg/guides/wow-forever/paladin/leveling',
      },
      etapes: [
        pas('10-14', 'Bénédiction', 5, 'sorts instantanés 10 % moins chers'),
        pas('15-17', 'Conviction', 3),
        pas('18-19', 'Sanctified Judgement', 2),
        pas('20', "Sceau d'autorité", 1, 'prends une arme à deux mains lente'),
        pas('21-22', 'Poursuite de la justice', 2, '+15 % de vitesse'),
        pas('23', 'Sanctified Judgement', 1),
        pas('24', 'Jugement amélioré', 1),
        pas('25-27', 'Spécialisation Arme 2M', 3),
        pas('28', 'Sacred Arbiter', 1, 'Frappe sacrée rafraîchit les Judgements'),
        pas('29', 'Jugement amélioré', 1),
        pas('30-32', 'Vengeance', 3),
        pas('33', 'Repentir', 1),
        pas('34', 'Déviation', 1),
        pas('35-39', 'Champion de la lumière', 5, "l'Intelligence devient dégâts des sorts"),
        pas('40', 'Unsealed Wrath', 1),
        pas('41-45', 'Force divine', 5),
        pas('46-47', 'Reverence', 2),
        pas('48-52', 'Improved Seals', 5),
        pas('53-57', 'Intelligence divine', 5),
        pas('58-60', 'Précision', 3, '+3 % de toucher'),
      ],
    },
    {
      titre: 'Niveau 60 : Vindicte raid et donjons (12/8/31)',
      intro:
        'Même répartition que le leveling, 3 points déplacés : Holy Conduit 2/2 au lieu de Reverence, Foi inflexible 1/2 au lieu de Déviation. Précision donne 3 % de toucher, le stuff couvre le reste.',
      source: {
        nom: 'timesaver.gg : Vindicte Paladin',
        url: 'https://timesaver.gg/guides/wow-forever/paladin/retribution',
      },
      etapes: [
        {
          levels: '60',
          note: 'respec complet, rangée par rangée',
          picks: [
            { talent: 'Bénédiction', points: 5 },
            { talent: 'Jugement amélioré', points: 2 },
            { talent: 'Conviction', points: 3 },
            { talent: 'Sanctified Judgement', points: 3 },
            { talent: 'Foi inflexible', points: 1 },
            { talent: "Sceau d'autorité", points: 1 },
            { talent: 'Poursuite de la justice', points: 2 },
            { talent: 'Sacred Arbiter', points: 1 },
            { talent: 'Spécialisation Arme 2M', points: 3 },
            { talent: 'Repentir', points: 1 },
            { talent: 'Vengeance', points: 3 },
            { talent: 'Champion de la lumière', points: 5 },
            { talent: 'Unsealed Wrath', points: 1 },
            { talent: 'Force divine', points: 5 },
            { talent: 'Improved Seals', points: 5 },
            { talent: 'Holy Conduit', points: 2 },
            { talent: 'Intelligence divine', points: 5 },
            { talent: 'Précision', points: 3 },
          ],
        },
      ],
    },
    {
      titre: 'Niveau 60 : Protection raid (0/35/16)',
      intro:
        "Protection jusqu'à Shieldsworn avec Anticipation 5/5 (+20 Défense, vers 440). En Vindicte : Déviation, Sanctified Judgement, Poursuite de la justice et Sacred Arbiter. Pour les donjons, la source garde 0/32/19 (Faveur du Gardien et Justification au lieu d'Anticipation).",
      source: {
        nom: 'timesaver.gg : Protection Paladin',
        url: 'https://timesaver.gg/guides/wow-forever/paladin/protection',
      },
      etapes: [
        {
          levels: '60',
          note: 'respec complet, rangée par rangée',
          picks: [
            { talent: 'Redoute', points: 5 },
            { talent: 'Précision', points: 3 },
            { talent: 'Sacred Duty', points: 2 },
            { talent: "Templar's Bulwark", points: 1 },
            { talent: 'Spécialisation Bouclier', points: 2 },
            { talent: 'Résistance', points: 3 },
            { talent: 'Jugement rapide', points: 1 },
            { talent: 'Fureur vertueuse améliorée', points: 3 },
            { talent: 'Anticipation', points: 5 },
            { talent: 'Bouclier sacré', points: 1 },
            { talent: 'Rétribution', points: 5 },
            { talent: 'Iron Creed', points: 3 },
            { talent: 'Shieldsworn', points: 1 },
            { talent: 'Déviation', points: 5 },
            { talent: 'Jugement amélioré', points: 2 },
            { talent: 'Conviction', points: 3 },
            { talent: 'Sanctified Judgement', points: 3 },
            { talent: 'Poursuite de la justice', points: 2 },
            { talent: 'Sacred Arbiter', points: 1 },
          ],
        },
      ],
    },
    {
      titre: 'Niveau 60 : Sacré raid (31/7/13)',
      intro:
        "Sacré jusqu'à Light's Vigil avec Puissance sacrée, Illumination et Boundless Light ; Intelligence divine et Sacred Duty en Protection ; Bénédiction, Conviction, Sanctified Judgement et Poursuite de la justice en Vindicte. Pour les donjons, la source garde le 34/5/12 de leveling.",
      source: {
        nom: 'timesaver.gg : Sacré Paladin',
        url: 'https://timesaver.gg/guides/wow-forever/paladin/holy',
      },
      etapes: [
        {
          levels: '60',
          note: 'respec complet, rangée par rangée',
          picks: [
            { talent: 'Focalisation spirituelle', points: 5 },
            { talent: 'Lumière guérisseuse', points: 3 },
            { talent: 'Reverence', points: 2 },
            { talent: 'Puissance purifiante', points: 1 },
            { talent: 'Faveur divine', points: 1 },
            { talent: 'Illumination', points: 5 },
            { talent: 'Divine Precision', points: 2 },
            { talent: 'Imprégnation de lumière', points: 2 },
            { talent: 'Oath of Light', points: 1 },
            { talent: 'Horion sacré', points: 1 },
            { talent: 'Boundless Light', points: 2 },
            { talent: 'Puissance sacrée', points: 5 },
            { talent: "Light's Vigil", points: 1 },
            { talent: 'Intelligence divine', points: 5 },
            { talent: 'Sacred Duty', points: 2 },
            { talent: 'Bénédiction', points: 5 },
            { talent: 'Conviction', points: 3 },
            { talent: 'Sanctified Judgement', points: 3 },
            { talent: 'Poursuite de la justice', points: 2 },
          ],
        },
      ],
    },
  ],

  paliers: [
    {
      niveaux: '1-10',
      sorts:
        'Aura de dévotion (1), Bénédiction de puissance et Jugement (4), Frappe sacrée, Lumière sacrée, Protection divine et Seal of the Croisé (6), Marteau de la justice et Purification (8), Sceau de piété, Sceau de fureur, Fureur vertueuse, Imposition des mains, Bénédiction de protection (10)',
      utiliser:
        'Sceau de piété, Jugement puis Frappe sacrée à chaque recharge ; Lumière sacrée entre les packs',
      achats:
        'Chaque rang de Frappe sacrée, Seal of the Croisé, Bénédiction de puissance et Marteau de la justice ; Sceau de fureur seulement si tu tankes',
    },
    {
      niveaux: '12-20',
      sorts:
        'Bénédiction de sagesse (14), Aura de vindicte (16), Bénédiction de liberté (18), Exorcisme, Eclair lumineux, Bénédiction des rois et Consécration (20)',
      utiliser:
        'Aura de vindicte et Bénédiction de puissance ; Exorcisme contre morts-vivants et démons',
      achats:
        'Aura de vindicte, Eclair lumineux, Lumière sacrée, Consécration à chaque rang ; Aura de dévotion et Imposition des mains : un rang suffit',
    },
    {
      niveaux: '22-30',
      sorts:
        "Aura de concentration et Sceau de justice (22), Renvoi des morts-vivants et Rédemption (24), Aura de résistance à l'Ombre (28), Intervention divine, Sceau de lumière, Sceau d'autorité (talent) (30)",
      utiliser:
        "Sceau d'autorité avec une arme lente ; Marteau de la justice avant un Jugement (dégâts doublés sur cible étourdie)",
      achats:
        'Ignore Seal of Justice, Aura de concentration et Renvoi des morts-vivants en quêtant',
    },
    {
      niveaux: '32-40',
      sorts:
        'Aura de résistance au Givre (32), Bouclier divin (34), Aura de résistance au Feu (36), Sceau de sagesse (38), Horion sacré et Bouclier sacré (talents) (40)',
      utiliser:
        'Bouclier divin et Imposition des mains pour les pulls ratés ; Unsealed Wrath au 40',
      achats: "Double spé au 40 : 50 po (wowclassicforever.info, d'après Wowhead)",
    },
    {
      niveaux: '42-50',
      sorts:
        'Epuration (42), Marteau de courroux (44), Bénédiction de sacrifice (46), Colère divine (50) ; nouveaux rangs de Frappe sacrée, Exorcisme, Consécration',
      utiliser: 'Marteau de courroux sous 20 % de vie',
      achats: 'Ignore Holy Wrath en quêtant',
    },
    {
      niveaux: '52-60',
      sorts:
        'Bénédiction de puissance supérieure (52), Bénédiction de sagesse supérieure (54), Bénédiction des rois supérieure (60) ; derniers rangs de Frappe sacrée, Consécration, Marteau de courroux au 60',
      utiliser: 'Greater Blessings en groupe et en raid',
      achats:
        "Tous les rangs de tes boutons principaux ; les sorts de talents (Horion sacré, Bouclier sacré, Light's Vigil) seulement si tu les as",
    },
  ],
  quetes: [
    {
      niveau: '12',
      quete: 'The Tome of Divinity',
      detail: 'Duthorian Rall à Stormwind. Récompense : Rédemption.',
    },
    {
      niveau: '20',
      quete: 'The Tome of Valor',
      detail:
        'Duthorian Rall. Récompense : Poing de Verigan (The Test of Righteousness), encore ton meilleur choix au 25 selon timesaver.gg.',
    },
    {
      niveau: '40',
      quete: 'The Tome of Nobility',
      detail:
        "Duthorian Rall. Récompense : Invocation d'un cheval de guerre. Depuis le 18 décembre, s'il te manque la monte Apprentice après la quête, Lord Grayson Shadowbreaker (cathédrale de Hurlevent) te l'apprend gratuitement, hotfix du 18 décembre 2026.",
    },
    {
      niveau: '60',
      quete: 'Lord Grayson Shadowbreaker',
      detail:
        'Duthorian Rall. Récompense : Invocation de destrier. wowclassicforever.info indique que les montures de paladin ne sont plus des sorts de maître : à confirmer en jeu.',
    },
  ],

  rotations: [
    {
      titre: 'Solo (Vindicte)',
      etapes: [
        'Avant le pull : Bénédiction de puissance et Aura de vindicte.',
        "Sur une cible qui dure : juge Seal of the Croisé, puis passe en Sceau d'autorité (Sceau de piété avant le 20).",
        'Jugement et Frappe sacrée ensemble, à chaque recharge.',
        'Marteau de courroux sous 20 % de vie (dès le 44).',
        "Avec Unsealed Wrath : à 3 charges, un coup en Sceau de piété, puis retour en Sceau d'autorité.",
        'Exorcisme contre morts-vivants et démons.',
      ],
      note: "Pas de pull à distance : un ou deux monstres à la fois. Marteau de la justice puis Jugement : Sceau d'autorité juge double sur une cible étourdie. Soigne-toi, puis bois.",
    },
    {
      titre: 'Plusieurs monstres (Vindicte)',
      etapes: [
        "Mêmes sceaux et mêmes boutons qu'en mono-cible.",
        'Consécration après Jugement, seulement si le mana suit.',
        "Frappe sacrée et Marteau de courroux comme en mono-cible ; vide les 3 charges d'Unsealed Colère avec Sceau de piété.",
      ],
    },
    {
      titre: 'Tank (Protection)',
      etapes: [
        'Avant le pull : Fureur vertueuse, Aura de vindicte et Sceau de fureur.',
        "Pack : Consécration et Bouclier sacré avant l'arrivée des monstres.",
        'Jugement et Frappe sacrée ensemble à chaque recharge ; juger Sceau de fureur provoque la cible.',
        "Bouclier sacré dès qu'il n'a plus de charges.",
        'Jugement rapide pour les dégâts ou pour reprendre un monstre parti.',
        "Exorcisme contre morts-vivants et démons ; Colère divine (dès le 50) quand tu n'es pas la cible.",
        "Templar's Bulwark en entrant dans un gros pull.",
      ],
      note: "Pas d'interruption. Les lanceurs de sorts ne frappent pas : pas de mana par blocage contre eux. Ne spamme pas Consécration.",
    },
    {
      titre: 'Soin (Sacré)',
      etapes: [
        'Avant le pull : Oath of Light sur le tank (sans coût en mana depuis le 15 décembre 2026), Bénédiction de sagesse et Sceau de sagesse sur toi.',
        "Eclair lumineux tant qu'il suit : le soin le plus rentable.",
        "Lumière sacrée pendant Infusion of Light (depuis le hotfix du 15 décembre 2026 : plus de charges, −1 s d'incantation pendant les 15 s entières) ou avec Faveur divine.",
        "Horion sacré si le tank meurt avant la fin d'un cast.",
        "Groupe : Light's Vigil sur un joueur blessé, puis Horion sacré sur lui (sans recharge, soigne tout son groupe).",
        'Imposition des mains en dernier recours.',
      ],
      note: 'Les critiques rendent du mana (Illumination). Après 5 s sans dépenser de mana, la régénération repart à plein : dans les phases calmes, un Lumière sacrée plutôt que plusieurs Eclair lumineux.',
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
          objet: 'Jambières de garde de Stormwind (quête WANTED: "Hogger", Forêt d\'Elwynn)',
        },
        { emplacement: 'Pieds', objet: 'Empyrean Treads (quête Confront Lorthuna)' },
        { emplacement: 'Taille', objet: 'Belt of Blades (quête Confront Lorthuna)' },
      ],
    },
    {
      tranche: 'Niveau 20 (Vindicte)',
      pieces: [
        { emplacement: 'Arme', objet: 'Poing de Verigan (quête de classe)' },
        { emplacement: 'Tête', objet: "Veteran's Silvered Chain Helm (forge)" },
        {
          emplacement: 'Torse',
          objet: "Cuirasse d'écailles du mutant (Cavernes des Lamentations : Mutanus the Devourer)",
        },
        {
          emplacement: 'Jambes',
          objet: "Chausses de la marche de l'Ouest (quête The Defias Brotherhood, Mortemines)",
        },
        {
          emplacement: 'Pieds',
          objet: 'Treads of the Protector Golem (The Hall of Thanes : Plunder)',
        },
        { emplacement: 'Doigt', objet: 'First Mate Band (Mortemines : Mr. Châtiment)' },
      ],
    },
    {
      tranche: 'Niveau 30 (Vindicte)',
      pieces: [
        { emplacement: 'Arme', objet: 'Démembreur (Kraal de Tranchebauge : Overlord Ramtusk)' },
        {
          emplacement: 'Tête',
          objet: 'Heaume du phacochère (Kraal de Tranchebauge : Overlord Ramtusk)',
        },
        {
          emplacement: 'Cou',
          objet: 'Thermaplugg Medal of Honor (Gnomeregan : Crowd Pummeler 9-60)',
        },
        {
          emplacement: 'Torse',
          objet: 'Mana-Warped Chain Shirt (City of Dalaran : Arcane Anomaly)',
        },
        {
          emplacement: 'Jambes',
          objet: 'Jambières de Ferine (Kraal de Tranchebauge : Agathelos the Raging)',
        },
        {
          emplacement: 'Doigt',
          objet: 'Sceau de Wrynn (quête An Audience with the King, Stormwind)',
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
          objet: 'Barbute en glace-acier (Souilles de Tranchebauge : Amnennar the Coldbringer)',
        },
        { emplacement: 'Épaules', objet: 'Pauldrons of Vindication (quête Aeonas the Vindicated)' },
        {
          emplacement: 'Torse',
          objet: "Carapace de Tuten'kash (Souilles de Tranchebauge : Tuten'kash)",
        },
        { emplacement: 'Mains', objet: 'Gantelets en vrai-argent (forge)' },
        { emplacement: 'Jambes', objet: 'Jambières ornées en mithril (forge)' },
      ],
    },
    {
      tranche: 'Niveau 50 (Vindicte)',
      pieces: [
        { emplacement: 'Arme', objet: 'Alcaz Willcrusher (Alcaz Prison : Overseer Wrex)' },
        { emplacement: 'Tête', objet: "Krol'dok Warplate Helmet (Krol'dok Stronghold : Nar'gurk)" },
        {
          emplacement: 'Épaules',
          objet: 'Epaulières du terril (Profondeurs de Blackrock : Lord Roccor)',
        },
        {
          emplacement: 'Torse',
          objet: "Carapace croc-d'épeire (Profondeurs de Blackrock : Hedrum the Creeper)",
        },
        {
          emplacement: 'Jambes',
          objet: 'Cuissards de centurion (quête Rise, Obsidion!, Gorge des Vents brûlants)',
        },
        {
          emplacement: 'Bijou',
          objet: 'Cleansed Vilebranch Medallion (quête Saving Sharpbeak, Les Hinterlands)',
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
          objet: 'Protège-tête de contremaître (Profondeurs de Blackrock : Fineous Darkvire)',
        },
        { emplacement: 'Épaules', objet: 'Spallières de Sancteforge (Pic Blackrock : The Beast)' },
        {
          emplacement: 'Torse',
          objet: 'Pansière énergétique (Hache-tripes : Alzzin the Wildshaper)',
        },
        {
          emplacement: 'Mains',
          objet: 'Poings de la Phalange (Profondeurs de Blackrock : Phalanx)',
        },
        {
          emplacement: 'Pieds',
          objet: 'Solerets de chevalier de la mort (Scholomance : Marduk Blackpool)',
        },
      ],
    },
  ],
  bis60: [
    { emplacement: 'Tête (Vindicte)', objet: 'Heaume Coeur-de-lion (forge)' },
    {
      emplacement: 'Cou (Vindicte)',
      objet: "Perles de puissance ogre (quête Falrin's Vendetta, Hache-tripes)",
    },
    { emplacement: 'Épaules (Vindicte)', objet: 'Justice Spaulders (forge)' },
    {
      emplacement: 'Dos (Vindicte)',
      objet: 'Cape of the Black Baron (Stratholme : Baron Rivendare)',
    },
    { emplacement: 'Torse (Vindicte)', objet: 'Dawn Armor (travail du cuir)' },
    {
      emplacement: 'Poignets (Vindicte)',
      objet: "Bracières du champ d'honneur (Pic Blackrock : Warchief Rend Blackhand)",
    },
    { emplacement: 'Mains (Vindicte)', objet: 'Justice Gauntlets (forge)' },
    {
      emplacement: 'Taille (Vindicte)',
      objet: 'Ceinturon de Brigam (Pic Blackrock : General Drakkisath)',
    },
    { emplacement: 'Jambes (Vindicte)', objet: 'Jambières titanesques (forge)' },
    { emplacement: 'Pieds (Vindicte)', objet: 'Justice Greaves (forge)' },
    {
      emplacement: 'Doigts (Vindicte)',
      objet:
        'Anneau de noirepierre (Maraudon : Princess Theradras), Anneau runique de sorcellerie (Pic Blackrock : Lord Valthalak)',
    },
    {
      emplacement: 'Bijoux (Vindicte)',
      objet:
        'Oeil de Couveuse (Pic Blackrock : Mother Smolderweb), Cleansed Vilebranch Medallion (quête Saving Sharpbeak)',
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
      objet: "Breastplate of the Chromatic Flight (quête du même nom, Maleterres de l'ouest)",
    },
    {
      emplacement: 'Poignets (Protection)',
      objet: 'Protège-bras de vigueur (Scholomance : Darkmaster Gandling)',
    },
    { emplacement: 'Mains (Protection)', objet: 'Justice Gauntlets (forge)' },
    {
      emplacement: 'Taille (Protection)',
      objet: 'Ceinturon de Brigam (Pic Blackrock : General Drakkisath)',
    },
    { emplacement: 'Jambes (Protection)', objet: 'Justice Legguards (forge)' },
    { emplacement: 'Pieds (Protection)', objet: 'Depleted Thorium Sabatons (forge)' },
    {
      emplacement: 'Doigts (Protection)',
      objet:
        "Anneau runique de sorcellerie (Pic Blackrock : Lord Valthalak), Venomvessel Ring (The Shaper's Terrace : Venomridge)",
    },
    {
      emplacement: 'Bijoux (Protection)',
      objet: 'Oeil de Couveuse (Pic Blackrock), Frozen Heart of the Mountain (enchantement)',
    },
    {
      emplacement: 'Armes (Protection)',
      objet: 'Lame feuille-de-saule et Evergreen Shield (forge)',
    },
    { emplacement: 'Tête (Sacré)', objet: 'Living Crown (travail du cuir)' },
    {
      emplacement: 'Cou (Sacré)',
      objet: 'Chaîne de cou animée (Stratholme : Ramstein the Gorger)',
    },
    { emplacement: 'Épaules (Sacré)', objet: 'Epaulières du point du jour (forge)' },
    { emplacement: 'Dos (Sacré)', objet: 'Hide of the Wild (travail du cuir)' },
    { emplacement: 'Torse (Sacré)', objet: 'Breastplate of Salvation (forge)' },
    {
      emplacement: 'Poignets (Sacré)',
      objet: 'Bracières en faisceaux renforcés (Scholomance : Kirtonos the Herald)',
    },
    { emplacement: 'Mains (Sacré)', objet: "Gantelets d'harmonie (Hache-tripes : King Gordok)" },
    { emplacement: 'Taille (Sacré)', objet: "Corde de pédoncule (Hache-tripes : Immol'thar)" },
    { emplacement: 'Jambes (Sacré)', objet: "Martyr's Legplates (forge)" },
    { emplacement: 'Pieds (Sacré)', objet: "Broodwatcher's Treaders (travail du cuir)" },
    {
      emplacement: 'Doigts (Sacré)',
      objet:
        "Sceau de Fordring (quête In Dreams, Maleterres de l'ouest), Anneau de flamme émeraude (Hache-tripes : Prince Tortheldrin)",
    },
    {
      emplacement: 'Bijoux (Sacré)',
      objet:
        "Sceau royal d'Eldre'Thalas (quête La lumière et comment l'altérer, Hache-tripes), Orbe sanctifié (quête Forging the Mightstone)",
    },
    {
      emplacement: 'Armes (Sacré)',
      objet: 'Marteau de revitalisation (Hache-tripes : Isalien) et Evergreen Shield (forge)',
    },
  ],

  raid: [
    'Barrow Deeps, Hyjal Summit et Onyxia sont ouverts depuis le 9 décembre. Le butin des boss est ajouté par timesaver.gg au fil des journaux de raid : les premiers épiques sont « source à confirmer ».',
    "Bénédictions : Might, Wisdom et Kings (et leurs versions Greater). Salvation, Light et Sanctuary n'existent pas dans les données 1.60.1. Les bénédictions durent une heure.",
    "Tier 1 : Justice Battlegear (Vindicte), bonus 2 pièces +1 % de vitesse d'attaque et d'incantation, 5 pièces −0,5 s sur Jugement. Protection : 2 pièces +7 Défense, 5 pièces −10 s de Longanimité. Sacré : 2 pièces +10 Esprit, 5 pièces −1 s sur Horion sacré.",
    "Attention : les pièces Justice de forge sont « Unique-Equipped: Artisan's Tier (1) » d'après timesaver.gg (métiers) : tu n'en portes qu'une à la fois, même si la liste pré-raid en prend trois. À vérifier en jeu.",
    'Vindicte : Flacon de pouvoir suprême, Major Spellblasting Potion, Elixir of Holy Power ; enchantements Cloak - Agility, Chest - Caractéristiques supérieures, Bracer - Greater Spellpower, Gloves - Force excellente, Boots - Agilité supérieure, 2H Weapon - Spellblasting.',
    'Protection : vise 440 de Défense (plus de critique des boss). Flask of the Titans, Elixir of the Phalanx, Elixir des arcanes supérieur. Sceau de fureur jugé = provocation ; Jugement rapide en secours.',
    "Sacré : Oath of Light sur le tank (un seul serment à la fois), Light's Vigil puis Horion sacré pour soigner un groupe entier (une Vigil par paladin et par groupe). Flacon de sagesse distillée, Greater Cleric's Elixir, Huile de mana brillante.",
    "Tout le monde : Marteau de la justice est ta seule façon de couper un sort (pas d'interruption). Bouclier divin divise tes dégâts par deux ; Templar's Bulwark pose Longanimité 1 min et ne passe pas tant qu'elle est active.",
  ],

  macros: [
    {
      titre: 'Frappe sacrée avec attaque auto',
      code: '#showtooltip Frappe sacrée\n/startattack\n/cast Frappe sacrée',
    },
    {
      titre: 'Jugement, Maj = Jugement rapide',
      code: '#showtooltip\n/startattack\n/cast [mod:shift] Jugement rapide; Jugement',
      note: 'Jugement rapide : talent Protection, recharge séparée.',
    },
    {
      titre: "Sceau d'autorité, Maj = Sceau de piété",
      code: "#showtooltip\n/cast [mod:shift] Sceau de piété; Sceau d'autorité",
      note: "Unsealed Wrath : 3 coups en Sceau d'autorité, un coup en Sceau de piété, puis retour.",
    },
    {
      titre: 'Lumière sacrée en survol',
      code: '#showtooltip Lumière sacrée\n/cast [@mouseover,help,nodead][] Lumière sacrée',
    },
    {
      titre: 'Horion sacré soin ou dégâts',
      code: '#showtooltip Horion sacré\n/cast [@mouseover,help,nodead][@mouseover,harm,nodead][] Horion sacré',
    },
    {
      titre: 'Faveur divine + Lumière sacrée',
      code: '#showtooltip Lumière sacrée\n/cast Faveur divine\n/cast [@mouseover,help,nodead][] Lumière sacrée',
      note: 'Si le soin ne part pas, appuie une deuxième fois.',
    },
    {
      titre: 'Epuration en survol, Maj = sur toi',
      code: '#showtooltip Epuration\n/cast [mod:shift,@player] Epuration; [@mouseover,help,nodead][] Epuration',
      note: 'Avant le 42, même macro avec Purification.',
    },
    {
      titre: 'Bénédictions en survol',
      code: '#showtooltip\n/cast [mod:shift,@mouseover,help,nodead][mod:shift] Bénédiction de puissance; [mod:ctrl,@mouseover,help,nodead][mod:ctrl] Bénédiction de sagesse; [@mouseover,help,nodead][] Bénédiction des rois',
      note: 'Clic : Kings ; Maj : Might ; Ctrl : Wisdom.',
    },
    {
      titre: 'Bouclier divin, rappuyer pour annuler',
      code: '#showtooltip Bouclier divin\n/stopcasting\n/cancelaura Bouclier divin\n/cast Bouclier divin',
    },
    {
      titre: 'Marteau de la justice sur focus',
      code: '#showtooltip Marteau de la justice\n/stopcasting\n/cast [@focus,harm,nodead] Marteau de la justice; Marteau de la justice',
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
        "Suivi des charges d'Unsealed Colère ou de Bouclier sacré. Pas de version Forever officielle au 6 novembre : à confirmer.",
    },
    {
      addon: 'ThreatClassic2',
      pourquoi:
        'Menace pour tanker. Compatibilité Forever « à revérifier » selon wowclassicforever.info.',
    },
  ],
  metiers:
    "Forge pour les trois spés : elle fabrique la plupart des pièces pré-raid (Heaume Cœur-de-lion, pièces Justice, Evergreen Shield, Forest Defender's Axe). En leveling : Minage + Forge (ou Herboristerie + Minage pour l'or). Au 60 : Forge + Minage (seul un mineur 300 fond le Heavy Thorium Bar), ou Forge + Alchimie pour tes flacons. JcJ : Ingénierie + Minage. Les 15 pièces de forge de la liste sont liées quand équipées : sans Forge, achète-les. Les plans Justice se vendent chez Aisarra Nightmeadow (Mount Hyjal). Travail du cuir : sa Camp Tent donne de l'expérience reposée.",

  sources: [
    {
      nom: 'Blizzard — WoW: Forever Hotfixes (18 décembre 2026)',
      url: 'https://news.blizzard.com/en-us/article/24315281/wow-forever-hotfixes-december-18-2026',
    },
    {
      nom: 'Blizzard — WoW: Forever Hotfixes (15 décembre 2026)',
      url: 'https://news.blizzard.com/en-us/article/24315281/wow-forever-hotfixes-december-15-2026',
    },
    { nom: 'timesaver.gg : Paladin guide', url: 'https://timesaver.gg/guides/wow-forever/paladin' },
    {
      nom: 'timesaver.gg : Paladin leveling',
      url: 'https://timesaver.gg/guides/wow-forever/paladin/leveling',
    },
    {
      nom: 'timesaver.gg : Vindicte Paladin',
      url: 'https://timesaver.gg/guides/wow-forever/paladin/retribution',
    },
    {
      nom: 'timesaver.gg : Protection Paladin',
      url: 'https://timesaver.gg/guides/wow-forever/paladin/protection',
    },
    {
      nom: 'timesaver.gg : Sacré Paladin',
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
      nom: 'timesaver.gg : leveling gear Vindicte',
      url: 'https://timesaver.gg/tools/wow-forever/leveling-gear/paladin/retribution',
    },
    {
      nom: 'timesaver.gg : leveling gear Protection',
      url: 'https://timesaver.gg/tools/wow-forever/leveling-gear/paladin/protection',
    },
    {
      nom: 'timesaver.gg : leveling gear Sacré',
      url: 'https://timesaver.gg/tools/wow-forever/leveling-gear/paladin/holy',
    },
    {
      nom: 'timesaver.gg : BiS Vindicte',
      url: 'https://timesaver.gg/tools/wow-forever/bis/paladin/retribution',
    },
    {
      nom: 'timesaver.gg : BiS Protection',
      url: 'https://timesaver.gg/tools/wow-forever/bis/paladin/protection',
    },
    {
      nom: 'timesaver.gg : BiS Sacré',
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
