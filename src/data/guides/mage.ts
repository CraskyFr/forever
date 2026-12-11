import type { GuideClasse } from './types';

// Guide du mage (Alliance) pour WoW Forever 1.60.1, d'après timesaver.gg (guides du 4 au 10 décembre 2026),
// wowclassicforever.info et classicwowforever.com (calculateurs de talents, 9 décembre 2026).
const t = (name: string, max: number, icon: string) => ({ name, max, icon });

const timesaver = {
  nom: 'timesaver.gg (guides mage, patch 1.60.1)',
  url: 'https://timesaver.gg/guides/wow-forever/mage',
};
const timesaverLeveling = {
  nom: 'timesaver.gg (mage leveling)',
  url: 'https://timesaver.gg/guides/wow-forever/mage/leveling',
};
const cwf = {
  nom: 'classicwowforever.com (talents mage)',
  url: 'https://classicwowforever.com/talents/mage/',
};

export const guide: GuideClasse = {
  slug: 'mage',
  nom: 'Mage',
  icone: 'classicon_mage',
  roles: 'DPS distance',
  resume:
    'Tu montes en Givre, la spé la plus sûre : Frostbolt ralentit, Frost Nova et Frostbite gèlent, Ice Lance achève. Au 60, tu passes Feu pour les raids (Heating Up et Pyroblast), avec Arcane juste derrière.',
  maj: '11 décembre 2026',

  plan: [
    {
      niveaux: '1-10',
      spe: 'Pas de talents',
      objectif:
        'Frostbolt pour ouvrir, baguette pour finir. Lesser Magic Wand dès le 5 si tu es enchanteur.',
    },
    {
      niveaux: '10-40',
      spe: 'Givre 18/0/33 (ou Givre profond 0/6/45)',
      objectif: 'Ice Lance sur cible gelée, Frost Nova, Shatter. Téléportations dès le 20.',
    },
    {
      niveaux: '26-35',
      spe: 'Quêtes de classe',
      objectif: 'Robe au 26, baguette au 30, Celestial Orb au 35.',
    },
    {
      niveaux: '40-60',
      spe: 'Givre jusqu’à Ice Barrier',
      objectif: 'Frostfire Bolt au 40. Mage Armor dès le 34 pour moins boire.',
    },
    {
      niveaux: '60',
      spe: 'Feu 16/32/3 (raid et donjons)',
      objectif: 'Hit vers 17 %, 5 stacks d’Improved Scorch, Combustion avec les bijoux.',
    },
    {
      niveaux: '60',
      spe: 'Arcane 32/16/3 ou Givre 18/0/33',
      objectif: 'Arcane si le boss est immunisé au feu (35/13/3) ; Givre pour le PvP.',
    },
  ],
  conseilsRace:
    "Gnome, le choix de timesaver : Eureka! (sorts 10 % moins chers et 10 % plus forts pendant 8 s) et Expansive Mind (+5 % de mana max), plus Escape Artist en PvP. Humain : +1 % de crit, +10 % d'esprit et Will to Survive contre les étourdissements. High Order Skyborne est le choix du leveling : Read Leyline (+50 % de régénération de vie et de mana 15 s, doublé si tu es Attuned près d'une ligne tellurique) et Wind Blessed (+2 % de hâte). La race compte peu en PvE.",

  // Arbres Forever 1.60.1 (wowclassicforever.info, recoupé avec classicwowforever.com) : 18 / 17 / 18 talents.
  arbres: [
    {
      id: 'arcane',
      name: 'Arcane',
      tiers: [
        [
          t('Wand Specialization', 2, 'inv_wand_01'),
          t('Improved Channeling', 5, 'spell_nature_starfall'),
          t('Arcane Resilience', 3, 'spell_arcane_arcaneresilience'),
        ],
        [
          t('Arcane Subtlety', 2, 'spell_holy_dispelmagic'),
          t('Magic Absorption', 2, 'spell_nature_astralrecalgroup'),
          t('Arcane Concentration', 5, 'spell_shadow_manaburn'),
          t('Missile Barrage', 2, 'ability_mage_missilebarrage'),
        ],
        [
          t('Arcane Geometry', 2, 'inv_ability_mage_radiantspark'),
          t('Arcane Impact', 3, 'spell_nature_wispsplode'),
          t('Arcane Blast', 1, 'spell_arcane_blast'),
        ],
        [
          t('Arcane Shielding', 2, 'spell_shadow_detectlesserinvisibility'),
          t('Improved Counterspell', 2, 'spell_frost_iceshock'),
          t('Arcane Meditation', 3, 'spell_shadow_siphonmana'),
          t('Arcane Wrath', 1, 'ability_mage_netherwindpresence'),
        ],
        [
          t('Presence of Mind', 1, 'spell_nature_enchantarmor'),
          t('Arcane Mind', 5, 'spell_shadow_charm'),
        ],
        [t('Arcane Instability', 3, 'spell_shadow_teleport')],
        [t('Arcane Power', 1, 'spell_nature_lightning')],
      ],
    },
    {
      id: 'feu',
      name: 'Feu',
      tiers: [
        [t('Incineration', 5, 'spell_fire_flameshock'), t('Accelerant', 5, 'spell_fire_flamebolt')],
        [
          t('Ignite', 5, 'spell_fire_incinerate'),
          t('Flame Throwing', 2, 'spell_fire_flare'),
          t('Impact', 3, 'spell_fire_meteorstorm'),
        ],
        [
          t('Burning Soul', 3, 'spell_fire_fire'),
          t('Improved Flamestrike', 3, 'spell_fire_selfdestruct'),
          t('Pyroblast', 1, 'spell_fire_fireball02'),
          t('Improved Fire Blast', 2, 'spell_fire_lavaspawn'),
        ],
        [
          t('Improved Scorch', 3, 'spell_fire_soulburn'),
          t('Improved Fire Ward', 2, 'spell_fire_firearmor'),
          t('Heating Up', 1, 'spell_fire_firebolt'),
          t('Master of Elements', 3, 'spell_fire_masterofelements'),
        ],
        [
          t('Critical Mass', 3, 'spell_nature_wispheal'),
          t('Blast Wave', 1, 'spell_holy_excorcism_02'),
        ],
        [t('Fire Power', 3, 'spell_fire_immolation')],
        [t('Combustion', 1, 'spell_fire_sealoffire')],
      ],
    },
    {
      id: 'givre',
      name: 'Givre',
      tiers: [
        [
          t('Frost Warding', 2, 'spell_frost_frostward'),
          t('Improved Frostbolt', 5, 'spell_frost_frostbolt02'),
          t('Precision', 3, 'spell_ice_magicdamage'),
        ],
        [
          t('Ice Shards', 5, 'spell_frost_iceshard'),
          t('Frostbite', 3, 'spell_frost_frostarmor'),
          t('Improved Frost Nova', 2, 'spell_frost_freezingbreath'),
          t('Permafrost', 3, 'spell_frost_wisp'),
        ],
        [
          t('Frost Channeling', 3, 'spell_frost_stun'),
          t('Improved Blizzard', 3, 'spell_frost_icestorm'),
          t('Ice Lance', 1, 'spell_frost_frostblast'),
        ],
        [
          t('Arctic Reach', 2, 'spell_shadow_darkritual'),
          t('Ice Block', 1, 'spell_frost_frost'),
          t('Shatter', 3, 'spell_frost_frostshock'),
        ],
        [
          t('Improved Cone of Cold', 3, 'spell_frost_glacier'),
          t('Cold Snap', 1, 'spell_frost_wizardmark'),
          t('Fingers of Frost', 2, 'ability_mage_wintersgrasp'),
        ],
        [t("Winter's Chill", 5, 'spell_frost_chillingblast')],
        [t('Ice Barrier', 1, 'spell_ice_lament')],
      ],
    },
  ],

  builds: [
    {
      titre: 'Leveling : Givre (18/0/33)',
      intro:
        "Le build de leveling conseillé par timesaver. La source ne publie pas d'ordre par niveau : voici la répartition finale, rangée par rangée. Monte le Givre d'abord (Improved Frostbolt, Ice Lance, Shatter), l'Arcane ensuite.",
      source: timesaverLeveling,
      etapes: [
        {
          levels: '10-60',
          note: 'répartition à 60 ; ordre par niveau non publié par la source',
          picks: [
            { talent: 'Improved Frostbolt', points: 5 },
            { talent: 'Precision', points: 3 },
            { talent: 'Ice Shards', points: 5 },
            { talent: 'Frostbite', points: 3 },
            { talent: 'Permafrost', points: 3 },
            { talent: 'Frost Channeling', points: 3 },
            { talent: 'Ice Lance', points: 1 },
            { talent: 'Arctic Reach', points: 2 },
            { talent: 'Ice Block', points: 1 },
            { talent: 'Shatter', points: 3 },
            { talent: 'Cold Snap', points: 1 },
            { talent: 'Fingers of Frost', points: 2 },
            { talent: 'Ice Barrier', points: 1 },
            { talent: 'Improved Channeling', points: 5 },
            { talent: 'Arcane Subtlety', points: 2 },
            { talent: 'Arcane Concentration', points: 5 },
            { talent: 'Missile Barrage', points: 2 },
            { talent: 'Arcane Blast', points: 1 },
            { talent: 'Arcane Meditation', points: 3 },
          ],
        },
      ],
    },
    {
      titre: 'Leveling : Givre profond (0/6/45), point par point',
      intro:
        "Le plan de classicwowforever, avec l'ordre par niveau : Ice Lance au 20, Shatter au 26-28, Ice Barrier au 40, Winter's Chill ensuite. Timesaver cite aussi une variante Givre profond (7/0/44).",
      source: cwf,
      etapes: [
        { levels: '10-14', picks: [{ talent: 'Improved Frostbolt', points: 5 }] },
        { levels: '15-17', picks: [{ talent: 'Permafrost', points: 3 }] },
        { levels: '18-19', picks: [{ talent: 'Improved Frost Nova', points: 2 }] },
        { levels: '20', picks: [{ talent: 'Ice Lance', points: 1 }] },
        { levels: '21-23', picks: [{ talent: 'Frostbite', points: 3 }] },
        { levels: '24', picks: [{ talent: 'Frost Channeling', points: 1 }] },
        { levels: '25', picks: [{ talent: 'Ice Block', points: 1 }] },
        { levels: '26-28', picks: [{ talent: 'Shatter', points: 3 }] },
        { levels: '29', picks: [{ talent: 'Arctic Reach', points: 1 }] },
        { levels: '30', picks: [{ talent: 'Cold Snap', points: 1 }] },
        { levels: '31-35', picks: [{ talent: 'Ice Shards', points: 5 }] },
        { levels: '36', picks: [{ talent: 'Arctic Reach', points: 1 }] },
        { levels: '37-38', picks: [{ talent: 'Fingers of Frost', points: 2 }] },
        { levels: '39', picks: [{ talent: "Winter's Chill", points: 1 }] },
        { levels: '40', picks: [{ talent: 'Ice Barrier', points: 1 }] },
        { levels: '41-44', picks: [{ talent: "Winter's Chill", points: 4 }] },
        { levels: '45-46', picks: [{ talent: 'Frost Channeling', points: 2 }] },
        { levels: '47-48', picks: [{ talent: 'Frost Warding', points: 2 }] },
        { levels: '49-51', picks: [{ talent: 'Precision', points: 3 }] },
        { levels: '52-54', picks: [{ talent: 'Improved Cone of Cold', points: 3 }] },
        { levels: '55-59', picks: [{ talent: 'Incineration', points: 5 }] },
        { levels: '60', picks: [{ talent: 'Flame Throwing', points: 1 }] },
      ],
    },
    {
      titre: 'Leveling : Feu (18/31/2), point par point',
      intro:
        "L'ordre par niveau publié par timesaver. Feu démarre lentement, puis accélère avec Heating Up au 26. Missile Barrage dès le 35, Combustion au 50.",
      source: timesaverLeveling,
      etapes: [
        { levels: '10-14', picks: [{ talent: 'Accelerant', points: 5 }] },
        { levels: '15', picks: [{ talent: 'Precision', points: 1 }] },
        { levels: '16-20', picks: [{ talent: 'Incineration', points: 5 }] },
        { levels: '21', picks: [{ talent: 'Pyroblast', points: 1 }] },
        { levels: '22-23', picks: [{ talent: 'Improved Fire Blast', points: 2 }] },
        { levels: '24-25', picks: [{ talent: 'Ignite', points: 2 }] },
        { levels: '26', picks: [{ talent: 'Heating Up', points: 1 }] },
        { levels: '27-29', picks: [{ talent: 'Ignite', points: 3 }] },
        { levels: '30-34', picks: [{ talent: 'Improved Channeling', points: 5 }] },
        { levels: '35-36', picks: [{ talent: 'Missile Barrage', points: 2 }] },
        { levels: '37-38', picks: [{ talent: 'Arcane Subtlety', points: 2 }] },
        { levels: '39-40', picks: [{ talent: 'Flame Throwing', points: 2 }] },
        { levels: '41-43', picks: [{ talent: 'Critical Mass', points: 3 }] },
        { levels: '44', picks: [{ talent: 'Burning Soul', points: 1 }] },
        { levels: '45-47', picks: [{ talent: 'Fire Power', points: 3 }] },
        { levels: '48-49', picks: [{ talent: 'Burning Soul', points: 2 }] },
        { levels: '50', picks: [{ talent: 'Combustion', points: 1 }] },
        { levels: '51', picks: [{ talent: 'Precision', points: 1 }] },
        { levels: '52-56', picks: [{ talent: 'Arcane Concentration', points: 5 }] },
        { levels: '57', picks: [{ talent: 'Arcane Blast', points: 1 }] },
        { levels: '58-60', picks: [{ talent: 'Arcane Meditation', points: 3 }] },
      ],
    },
    {
      titre: 'Leveling : Arcane (38/10/3), point par point',
      intro:
        'Le plan « Short Blast windows » de classicwowforever : Missile Barrage dès le 15, Arcane Blast au 20, Arcane Wrath au 25, Arcane Power au 40. Timesaver conseille plutôt 35/5/11 (sans ordre publié).',
      source: cwf,
      etapes: [
        { levels: '10-14', picks: [{ talent: 'Improved Channeling', points: 5 }] },
        { levels: '15-16', picks: [{ talent: 'Missile Barrage', points: 2 }] },
        { levels: '17-19', picks: [{ talent: 'Arcane Concentration', points: 3 }] },
        { levels: '20', picks: [{ talent: 'Arcane Blast', points: 1 }] },
        { levels: '21-22', picks: [{ talent: 'Arcane Concentration', points: 2 }] },
        { levels: '23-24', picks: [{ talent: 'Arcane Impact', points: 2 }] },
        { levels: '25', picks: [{ talent: 'Arcane Wrath', points: 1 }] },
        { levels: '26-28', picks: [{ talent: 'Arcane Meditation', points: 3 }] },
        { levels: '29', picks: [{ talent: 'Arcane Impact', points: 1 }] },
        { levels: '30', picks: [{ talent: 'Presence of Mind', points: 1 }] },
        { levels: '31-35', picks: [{ talent: 'Arcane Mind', points: 5 }] },
        { levels: '36-38', picks: [{ talent: 'Arcane Instability', points: 3 }] },
        { levels: '39', picks: [{ talent: 'Arcane Subtlety', points: 1 }] },
        { levels: '40', picks: [{ talent: 'Arcane Power', points: 1 }] },
        { levels: '41', picks: [{ talent: 'Arcane Subtlety', points: 1 }] },
        { levels: '42-44', picks: [{ talent: 'Precision', points: 3 }] },
        { levels: '45-49', picks: [{ talent: 'Incineration', points: 5 }] },
        { levels: '50-54', picks: [{ talent: 'Accelerant', points: 5 }] },
        { levels: '55-56', picks: [{ talent: 'Magic Absorption', points: 2 }] },
        { levels: '57-58', picks: [{ talent: 'Arcane Geometry', points: 2 }] },
        { levels: '59-60', picks: [{ talent: 'Arcane Shielding', points: 2 }] },
      ],
    },
    {
      titre: 'Niveau 60 : Feu raid et donjons (16/32/3)',
      intro:
        'Le build de raid de timesaver, la spé la mieux placée pour les raids (prévision faite sur les données de talents, pas sur des logs). Improved Scorch et Master of Elements remplacent Flame Throwing et Burning Soul ; Precision passe à 3/3.',
      source: {
        nom: 'timesaver.gg (Fire Mage)',
        url: 'https://timesaver.gg/guides/wow-forever/mage/fire',
      },
      etapes: [
        {
          levels: '60',
          note: 'respec complet, rangée par rangée',
          picks: [
            { talent: 'Incineration', points: 5 },
            { talent: 'Accelerant', points: 5 },
            { talent: 'Ignite', points: 5 },
            { talent: 'Pyroblast', points: 1 },
            { talent: 'Improved Fire Blast', points: 2 },
            { talent: 'Improved Scorch', points: 3 },
            { talent: 'Heating Up', points: 1 },
            { talent: 'Master of Elements', points: 3 },
            { talent: 'Critical Mass', points: 3 },
            { talent: 'Fire Power', points: 3 },
            { talent: 'Combustion', points: 1 },
            { talent: 'Improved Channeling', points: 5 },
            { talent: 'Arcane Subtlety', points: 2 },
            { talent: 'Arcane Concentration', points: 5 },
            { talent: 'Missile Barrage', points: 2 },
            { talent: 'Arcane Blast', points: 1 },
            { talent: 'Arcane Meditation', points: 1 },
            { talent: 'Precision', points: 3 },
          ],
        },
      ],
    },
    {
      titre: 'Niveau 60 : Arcane raid et donjons (32/16/3)',
      intro:
        "Le build de raid Arcane de timesaver : Arcane jusqu'à Arcane Power, plus 16 points en Feu pour Pyroblast et Heating Up. Contre un boss immunisé au feu, timesaver indique une version Arcane pure 35/13/3.",
      source: {
        nom: 'timesaver.gg (Arcane Mage)',
        url: 'https://timesaver.gg/guides/wow-forever/mage/arcane',
      },
      etapes: [
        {
          levels: '60',
          note: 'respec complet, rangée par rangée',
          picks: [
            { talent: 'Improved Channeling', points: 5 },
            { talent: 'Arcane Subtlety', points: 2 },
            { talent: 'Arcane Concentration', points: 5 },
            { talent: 'Missile Barrage', points: 2 },
            { talent: 'Arcane Impact', points: 3 },
            { talent: 'Arcane Blast', points: 1 },
            { talent: 'Arcane Meditation', points: 3 },
            { talent: 'Arcane Wrath', points: 1 },
            { talent: 'Presence of Mind', points: 1 },
            { talent: 'Arcane Mind', points: 5 },
            { talent: 'Arcane Instability', points: 3 },
            { talent: 'Arcane Power', points: 1 },
            { talent: 'Incineration', points: 5 },
            { talent: 'Accelerant', points: 2 },
            { talent: 'Ignite', points: 5 },
            { talent: 'Pyroblast', points: 1 },
            { talent: 'Improved Fire Blast', points: 2 },
            { talent: 'Heating Up', points: 1 },
            { talent: 'Precision', points: 3 },
          ],
        },
      ],
    },
    {
      titre: 'Niveau 60 : Givre raid (18/0/33)',
      intro:
        "Le preset raid Givre de timesaver : Winter's Chill 5/5 et Improved Cone of Cold 3/3, Frost Channeling 2/3 pour la menace. En donjon, timesaver remplace Frost Channeling et Arctic Reach par Frostbite 3/3 et Improved Blizzard 1/3.",
      source: {
        nom: 'timesaver.gg (Frost Mage)',
        url: 'https://timesaver.gg/guides/wow-forever/mage/frost',
      },
      etapes: [
        {
          levels: '60',
          note: 'respec complet, rangée par rangée',
          picks: [
            { talent: 'Wand Specialization', points: 2 },
            { talent: 'Arcane Resilience', points: 3 },
            { talent: 'Arcane Subtlety', points: 2 },
            { talent: 'Magic Absorption', points: 2 },
            { talent: 'Arcane Concentration', points: 5 },
            { talent: 'Arcane Geometry', points: 1 },
            { talent: 'Arcane Meditation', points: 3 },
            { talent: 'Improved Frostbolt', points: 5 },
            { talent: 'Precision', points: 3 },
            { talent: 'Ice Shards', points: 5 },
            { talent: 'Frost Channeling', points: 2 },
            { talent: 'Ice Lance', points: 1 },
            { talent: 'Arctic Reach', points: 2 },
            { talent: 'Shatter', points: 3 },
            { talent: 'Improved Cone of Cold', points: 3 },
            { talent: 'Cold Snap', points: 1 },
            { talent: 'Fingers of Frost', points: 2 },
            { talent: "Winter's Chill", points: 5 },
            { talent: 'Ice Barrier', points: 1 },
          ],
        },
      ],
    },
  ],

  // Table « When to visit the trainer » de timesaver (leveling), regroupée par tranche.
  paliers: [
    {
      niveaux: '1-10',
      sorts:
        'Arcane Intellect (1), Frostbolt et Conjure Water (4), Fireball, Conjure Food, Fire Blast (6), Polymorph et Arcane Missiles (8), Frost Nova et Frost Armor (10).',
      utiliser:
        'Frostbolt pour ouvrir (le ralentissement réduit les dégâts reçus). Baguette pour finir les mobs.',
      achats: 'Lesser Magic Wand (Enchantement 10, portable au 5).',
    },
    {
      niveaux: '12-20',
      sorts:
        'Slow Fall, Dampen Magic (12), Arcane Explosion (14), Flamestrike (16), Remove Lesser Curse, Amplify Magic (18), Blizzard, Fire Ward, Mana Shield, Blink, Evocation (20).',
      utiliser:
        'Evocation dès que tu manques de mana, pas en réserve. Blink te libère aussi des étourdissements.',
      achats:
        'Téléportations vers deux capitales au 20 (hors table du maître) : achète-les tout de suite. Greater Magic Wand (portable au 13).',
    },
    {
      niveaux: '22-30',
      sorts:
        'Scorch, Frost Ward (22), Counterspell (24), Cone of Cold (26), Conjure Mana Agate (28), Ice Armor (30). Selon talents : Pyroblast (24), Ice Lance (28), Arcane Blast (30).',
      utiliser: 'Frost Nova, puis Ice Lance sur la cible gelée. Polymorph sur un mob en trop.',
      achats:
        'Téléportation vers la troisième capitale au 30. Lesser Mystic Wand (portable au 26).',
    },
    {
      niveaux: '32-40',
      sorts:
        'Mage Armor (34), Conjure Mana Jade (38), Frostfire Bolt pour tous les mages (40). Selon talents : Blast Wave et Arcane Wrath (36).',
      utiliser: 'Au 34, remplace Ice Armor par Mage Armor : tu bois moins.',
      achats:
        'Portails au 40 (Darnassus au 50) : inutiles pour toi, mais les joueurs les paient plus cher que le sort. Twisted Nether Wand (portable au 37).',
    },
    {
      niveaux: '42-50',
      sorts:
        'Conjure Mana Citrine (48), nouveaux rangs de Frostfire Bolt et Ice Armor (50). Selon talents : Ice Barrier (46).',
      utiliser: 'Ice Barrier avant le pull : bouclier et +15 % de dégâts de givre pendant 1 min.',
      achats: 'Portail de Darnassus au 50. Dreambough Wand (43), Lesser Eternal Wand (49).',
    },
    {
      niveaux: '52-60',
      sorts:
        'Conjure Mana Ruby (58), derniers rangs de Frostbolt, Arcane Missiles (56), Fireball, Polymorph, Frostfire Bolt (60).',
      utiliser: 'Conjure ta nourriture et ton eau avant chaque session.',
      achats:
        'Brilliant Wand (portable au 55). Optionnels en leveling : Slow Fall, Dampen Magic, Amplify Magic, Mana Shield, Fire Ward, Frost Ward ; Scorch hors Feu.',
    },
  ],

  quetes: [
    {
      niveau: '26',
      quete: 'Waters of Xavian ou Laughing Sisters',
      detail:
        'Alliance : Bink à Ironforge ou High Sorcerer Andromath. Récompense : Astral Knot Robe ou Nether-lace Robe.',
    },
    {
      niveau: '30',
      quete: 'Journey to the Marsh',
      detail:
        'Donnée par un maître des mages. Récompense : une baguette au choix (Icefury Wand, Ragefire Wand ou Nether Force Wand).',
    },
    {
      niveau: '35',
      quete: 'Return to the Marsh',
      detail: 'La suite de Journey to the Marsh. Récompense : Celestial Orb.',
    },
  ],

  rotations: [
    {
      titre: 'Solo Givre (leveling)',
      etapes: [
        'Sous le niveau 20 : ouvre avec Fireball, puis Frostbolt.',
        'Pré-lance Frostbolt, puis un autre pendant que le mob court vers toi.',
        'Ice Lance quand la cible est gelée ou que Fingers of Frost est actif.',
        'Frost Nova quand le mob arrive, recule pendant le temps global, puis Ice Lance sur la cible gelée.',
        'Fire Blast pour finir un mob qui va te toucher.',
        'Baguette sur la fin de vie du mob pour garder ta mana.',
      ],
      note: 'Certains mobs sont immunisés au givre ou aux immobilisations : passe alors à Fireball, Fire Blast et Arcane Missiles. Garde Ice Block pour le pull qui tourne mal.',
    },
    {
      titre: 'Plusieurs mobs (AoE Givre)',
      etapes: [
        'Ouvre avec Flamestrike.',
        'Un Blizzard si tu peux finir l’incantation, sinon Arcane Explosion si les mobs sont déjà au contact.',
        'Cone of Cold pour ralentir le groupe.',
        'Frost Nova, puis Ice Lance sur les mobs gelés un par un.',
        'Avec Shatter 3/3 : Frost Nova, Flamestrike, Cone of Cold sur un pack groupé.',
        'Cold Snap remet Frost Nova et Cone of Cold à zéro pour un second tour.',
      ],
    },
    {
      titre: 'Solo Feu (leveling)',
      etapes: [
        'Pré-lance Pyroblast au pull.',
        'Pyroblast dès que tu as 3 stacks de Heating Up.',
        'Fire Blast à chaque recharge : il donne toujours un stack, et c’est ton sort en mouvement.',
        'Arcane Missiles quand Missile Barrage se déclenche.',
        'Fireball en remplissage ; baguette pour finir.',
      ],
      note: 'Feu manque de mana au début : baguette, Evocation dès que tu es bas, et consommables pas chers comme Minor Arcane Elixir et Minor Wizard Oil.',
    },
    {
      titre: 'Raid Feu (16/32/3)',
      etapes: [
        'Ouvre avec Scorch jusqu’à 5 stacks d’Improved Scorch, puis rafraîchis-les avant 30 s.',
        'Arcane Blast quand son unique stack expire.',
        'Pyroblast à 3 stacks de Heating Up.',
        'Fire Blast à chaque recharge.',
        'Arcane Missiles sur un proc de Missile Barrage.',
        'Fireball, ou Scorch si Fire Blast revient dans moins de 3 s.',
        'Combustion à chaque recharge, une fois 3 stacks en main, avec tes bijoux.',
      ],
    },
    {
      titre: 'Raid Arcane',
      etapes: [
        'Arcane Missiles sur un proc de Missile Barrage.',
        'Arcane Wrath dès qu’il est disponible.',
        'Arcane Blast jusqu’à 4 stacks, puis Arcane Power.',
        'À 4 stacks : encore Arcane Blast si ta mana tient, sinon un Arcane Missiles complet jusqu’à la fin des stacks.',
        'Avec le build 32/16/3 : Pyroblast à 3 stacks de Heating Up et Fire Blast à chaque recharge.',
      ],
      note: 'Chaque stack d’Arcane Blast ajoute 100 % à son coût en mana : 1 ou 2 stacks sur les mobs normaux, 4 sur les élites et boss.',
    },
    {
      titre: 'Raid Givre et AoE de groupe',
      etapes: [
        "Givre : monte Winter's Chill avec Frostbolt et Ice Lance renforcé par Fingers of Frost, puis Cone of Cold à 5 stacks.",
        'Givre : Ice Barrier quand il casse ou que le buff d’une minute arrive à sa fin.',
        'Feu et Arcane en AoE : Flamestrike pendant que le pack se regroupe (si la menace le permet), puis Arcane Explosion jusqu’à la fin.',
        'Cone of Cold ou Frost Nova quand les mêlées arrivent sur toi.',
      ],
      note: 'Timesaver qualifie la priorité AoE Givre 18/0/33 de provisoire.',
    },
  ],

  stats: [
    {
      contexte: 'Leveling Givre',
      ordre:
        'Intelligence > puissance des sorts > endurance > esprit (surtout avec Mage Armor) > toucher (Precision 3/3 donne déjà 6 %)',
    },
    {
      contexte: 'Leveling Feu',
      ordre:
        'Puissance des sorts > Intelligence > critique > toucher (4 % avec Precision 2/3) > esprit',
    },
    {
      contexte: 'Leveling Arcane',
      ordre: 'Intelligence > puissance des sorts > esprit > endurance > toucher (6 % de Precision)',
    },
    {
      contexte: '60 Feu et Arcane',
      ordre:
        'Toucher jusqu’à 17 % (cible provisoire) > puissance des sorts > critique > Spell Piercing > hâte > Intelligence > esprit > endurance',
    },
    {
      contexte: '60 Givre',
      ordre:
        'Toucher jusqu’à 17 % (provisoire) > critique (Ice Shards) > puissance des sorts > Intelligence > esprit > endurance',
    },
  ],

  // Outil « leveling gear » de timesaver, liste Givre, colonne Alliance (données du 13 novembre 2026).
  stuff: [
    {
      tranche: 'Niveau 10',
      pieces: [
        { emplacement: 'Dos', objet: "Forest Oracle's Cloak (quête Teldrassil)" },
        {
          emplacement: 'Torse',
          objet: 'Apprentice Wizard\'s Gown (quête WANTED: "Hogger", Elwynn)',
        },
        {
          emplacement: 'Poignets',
          objet: 'Windsong Bangles (quête Breaking the Breaker, Zephras Isle)',
        },
        {
          emplacement: 'Mains',
          objet: 'Broken Cultist Gloves (quête Desperate Times, Zephras Isle)',
        },
        { emplacement: 'Taille', objet: 'Sash of Sorrow (quête Avenged Tenfold, Zephras Isle)' },
        {
          emplacement: 'Jambes',
          objet: "Rancher's Trousers (quête Protecting the Herd, Dun Morogh)",
        },
        { emplacement: 'Pieds', objet: 'Empyrean Shoes (quête Confront Lorthuna, Zephras Isle)' },
        { emplacement: 'Main droite', objet: "Apprentice's Spellstaff (quête Rare Books, Elwynn)" },
        { emplacement: 'Baguette', objet: 'Windbough Wand (quête Boughs in the Wind)' },
      ],
    },
    {
      tranche: 'Niveau 20',
      pieces: [
        { emplacement: 'Tête', objet: 'Silky Circlet (Couture)' },
        {
          emplacement: 'Cou',
          objet: 'Tarnished Locket (quête Remember That I Love You, Duskwood)',
        },
        { emplacement: 'Épaules', objet: 'Slime-encrusted Pads (Wailing Caverns)' },
        { emplacement: 'Dos', objet: 'Sporid Cape (Wailing Caverns)' },
        { emplacement: 'Torse', objet: 'Robes of the Disgraced Thane (The Hall of Thanes)' },
        { emplacement: 'Poignets', objet: 'Aetherwisp Bracers (The Hall of Thanes)' },
        { emplacement: 'Mains', objet: 'Serpent Gloves (Wailing Caverns)' },
        { emplacement: 'Taille', objet: 'Slither Cord (Wailing Caverns)' },
        {
          emplacement: 'Jambes',
          objet: 'Scarab Trousers (quête Escape Through Stealth, Darkshore)',
        },
        { emplacement: 'Anneaux', objet: 'Minor Channeling Ring, Lavishly Jeweled Ring' },
        { emplacement: 'Bijou', objet: "Lookie's Spyglass" },
        { emplacement: 'Main droite', objet: 'Emberstone Staff' },
        { emplacement: 'Baguette', objet: "Cookie's Stirring Rod" },
      ],
    },
    {
      tranche: 'Niveau 30',
      pieces: [
        { emplacement: 'Tête', objet: "Blindwatcher's Sight (Shadowfang Keep)" },
        {
          emplacement: 'Cou',
          objet: "Master Sergeant's Insignia (vendeur Officer Areyn, Stormwind)",
        },
        { emplacement: 'Épaules', objet: 'Death Speaker Mantle (Razorfen Kraul)' },
        { emplacement: 'Torse', objet: "Violet Sorcerer's Robes (City of Dalaran)" },
        { emplacement: 'Mains', objet: 'Ephemeral Grips (City of Dalaran)' },
        { emplacement: 'Taille', objet: 'Belt of Arugal (Shadowfang Keep)' },
        { emplacement: 'Jambes', objet: 'Gaze Dreamer Pants (Blackfathom Deeps)' },
        { emplacement: 'Pieds', objet: 'Glinteye Slippers (Excavation Site: Wetlands)' },
        {
          emplacement: 'Bijoux',
          objet: "Worgenbane Talisman (Shadowfang Keep), Roogug's Severed Head (Razorfen Kraul)",
        },
        { emplacement: 'Main gauche', objet: "Raptor's Gaze (Excavation Site: Wetlands)" },
        { emplacement: 'Baguette', objet: 'Wand of Mana Concentration (City of Dalaran)' },
      ],
    },
    {
      tranche: 'Niveau 40',
      pieces: [
        { emplacement: 'Tête', objet: 'Electromagnetic Gigaflux Reactivator (Gnomeregan)' },
        { emplacement: 'Cou', objet: 'Triune Amulet (Scarlet Monastery)' },
        { emplacement: 'Épaules', objet: 'Bloodmage Mantle (Scarlet Monastery)' },
        { emplacement: 'Dos', objet: 'Brilliant Cloak (quête Strahnbrad Mystery, Alterac)' },
        { emplacement: 'Torse', objet: 'Robes of the Lich (Razorfen Downs)' },
        { emplacement: 'Taille', objet: 'Deathmage Sash (Razorfen Downs)' },
        {
          emplacement: 'Jambes',
          objet: "Apprentice Sorcerer's Slacks (quête The Web of Magic, Alterac)",
        },
        {
          emplacement: 'Anneaux',
          objet: "Philanthropist's Ring, Purified Ring (quête Bring the Light)",
        },
        { emplacement: 'Main droite', objet: 'Coldbringer Spine (Razorfen Downs)' },
        { emplacement: 'Baguette', objet: 'White Obsidian Wand (Uldaman)' },
      ],
    },
    {
      tranche: 'Niveau 50',
      pieces: [
        { emplacement: 'Tête', objet: "Magister Cowl (quête Divino-matic Rod, Zul'Farrak)" },
        { emplacement: 'Cou', objet: 'Arcane Crystal Pendant (quête Destroy Morphaz)' },
        { emplacement: 'Épaules', objet: 'Kentic Amice (Blackrock Depths)' },
        { emplacement: 'Dos', objet: 'Spritecaster Cape (Blackrock Depths)' },
        { emplacement: 'Torse', objet: 'Singed Cloth Robe (quête WANTED: Overseer Maltorius)' },
        {
          emplacement: 'Mains',
          objet: 'Prisoner Handwraps (quête Dunston Checks Out, Riverglades)',
        },
        { emplacement: 'Taille', objet: "Ban'thok Sash (Blackrock Depths)" },
        { emplacement: 'Pieds', objet: 'Southsea Mojo Boots (quête Southsea Shakedown, Tanaris)' },
        {
          emplacement: 'Bijou',
          objet: 'Cleansed Vilebranch Icon (quête Saving Sharpbeak, Hinterlands)',
        },
        { emplacement: 'Main droite', objet: "Inventor's Focal Sword (Maraudon)" },
        { emplacement: 'Main gauche', objet: 'Personal Spellbook (quête A Lesson in Literacy)' },
        { emplacement: 'Baguette', objet: 'Tidesong Wand (Alcaz Prison)' },
      ],
    },
    {
      tranche: 'Niveau 55',
      pieces: [
        { emplacement: 'Tête', objet: 'Crimson Felt Hat (Stratholme)' },
        { emplacement: 'Épaules', objet: 'Boreal Mantle (Blackrock Depths)' },
        { emplacement: 'Torse', objet: 'Robes of Dark Summons (Blackmaw Hold)' },
        {
          emplacement: 'Poignets',
          objet: 'Manacle Cuffs (quête The Love Potion, Blackrock Depths)',
        },
        {
          emplacement: 'Jambes',
          objet: "Marshdweller's Pants (quête A Bit of Wet Work, Alcaz Prison)",
        },
        { emplacement: 'Pieds', objet: 'Riptide Shoes (Dire Maul)' },
        {
          emplacement: 'Anneaux',
          objet: 'Ring of Demonic Guile (Dire Maul), Cyclopean Band (Blackrock Depths)',
        },
        { emplacement: 'Main droite', objet: "Arbiter's Blade (Blackrock Depths)" },
        { emplacement: 'Main gauche', objet: 'Obsidian Bauble (Dire Maul)' },
        { emplacement: 'Baguette', objet: "Lethtendris's Wand (Dire Maul)" },
      ],
    },
  ],

  // Pré-raid BiS Givre de timesaver (colonne Alliance) ; les écarts Feu et Arcane sont notés.
  bis60: [
    { emplacement: 'Tête', objet: "Spellweaver's Turban (Blackrock Spire : General Drakkisath)" },
    {
      emplacement: 'Cou',
      objet:
        'Orb of the Darkmoon (quête 1200 Tickets, Darkmoon) ; Arcane : Nacreous Shell Necklace',
    },
    { emplacement: 'Épaules', objet: 'Mantle of the Timbermaw (Couture)' },
    { emplacement: 'Dos', objet: 'Shroud of the Exile (quête In Dreams, Western Plaguelands)' },
    { emplacement: 'Torse', objet: 'Robe of the Archmage (Couture, lié au ramassage)' },
    {
      emplacement: 'Poignets',
      objet: 'Netherfroth Cuffs (Couture) ; Feu : Netherflame Cuffs ; Arcane : Nethershine Cuffs',
    },
    { emplacement: 'Mains', objet: 'Manaflare Gloves (Couture) ; Feu : Gloves of Spell Mastery' },
    { emplacement: 'Taille', objet: 'Belt of the Archmage (Couture)' },
    { emplacement: 'Jambes', objet: 'Skyshroud Leggings (Blackrock Spire : Highlord Omokk)' },
    { emplacement: 'Pieds', objet: 'Manaflare Boots (Couture)' },
    { emplacement: 'Anneau 1', objet: 'Rune Band of Wizardry (Blackrock Spire : Lord Valthalak)' },
    {
      emplacement: 'Anneau 2',
      objet: "Don Mauricio's Band of Domination (Scholomance : Darkmaster Gandling)",
    },
    {
      emplacement: 'Bijou 1',
      objet:
        "Cleansed Vilebranch Icon (quête Saving Sharpbeak) ; Arcane : Royal Seal of Eldre'Thalas",
    },
    {
      emplacement: 'Bijou 2',
      objet: "Smolderweb's Eye (Blackrock Spire : Mother Smolderweb) ; Feu : Fire Ruby",
    },
    { emplacement: 'Main droite', objet: 'Sageblade (Forge)' },
    { emplacement: 'Main gauche', objet: 'Obsidian Bauble (Dire Maul : Pusillin)' },
    { emplacement: 'Baguette', objet: 'Torch of Light (Enchantement)' },
  ],

  raid: [
    'Toucher : timesaver vise 17 % contre les boss de raid (chiffre provisoire, pas confirmé pour Forever). Precision 3/3 en donne 6 %, il reste 11 % à trouver sur l’équipement.',
    'Feu : garde 5 stacks d’Improved Scorch sur la cible et rafraîchis-les avant 30 s.',
    'Arcane : contre un boss immunisé au feu, passe en Arcane pur 35/13/3.',
    'Menace : Arcane Subtlety réduit la menace des sorts arcanes de 30 %, Burning Soul celle du feu, Frost Channeling celle du givre.',
    'Consommables : Flask of Supreme Power, Greater Arcane Elixir, Major Mana Potion ; Brilliant Wizard Oil sur l’arme. Greater Mageblood Elixir est aussi sur la liste.',
    'Robe of the Archmage : son effet rend 375 à 625 mana. Garde aussi ta gemme de mana à portée.',
    'Remove Lesser Curse sur le survol de la souris : utile quand le raid prend des malédictions.',
    "Premiers épiques 60 (ilvl 65) repérés par timesaver : Manaflare Crown, King's Covenant, Astral Veil, Wildweave Pants ; sources des drops encore à confirmer.",
  ],

  macros: [
    {
      titre: 'Polymorph sur le focus',
      code: '#showtooltip Polymorph\n/cast [@focus,harm,nodead][] Polymorph',
      note: 'Cible l’ennemi et tape /focus avant le combat. Sans focus, le sort part sur ta cible.',
    },
    {
      titre: 'Counterspell sur le focus',
      code: '#showtooltip Counterspell\n/stopcasting\n/cast [@focus,harm,nodead] Counterspell; Counterspell',
      note: '/stopcasting coupe ton incantation pour interrompre tout de suite.',
    },
    {
      titre: 'Frost Nova immédiate',
      code: '#showtooltip Frost Nova\n/stopcasting\n/cast Frost Nova',
    },
    {
      titre: 'Ice Block, à nouveau pour annuler',
      code: '#showtooltip Ice Block\n/stopcasting\n/cancelaura Ice Block\n/cast Ice Block',
    },
    {
      titre: 'Ice Barrier, Maj pour Cold Snap',
      code: '#showtooltip\n/cast [mod:shift] Cold Snap; Ice Barrier',
    },
    {
      titre: 'Blizzard au curseur',
      code: '#showtooltip Blizzard\n/cast [@cursor] Blizzard',
      note: 'En Feu, mets Flamestrike à la place.',
    },
    {
      titre: 'Burst Arcane Power et bijoux',
      code: '#showtooltip Arcane Power\n/cast Arcane Power\n/use 13\n/use 14',
      note: 'Même principe avec Combustion en Feu.',
    },
    {
      titre: 'Presence of Mind + Pyroblast',
      code: '#showtooltip Pyroblast\n/stopcasting\n/cast Presence of Mind\n/cast Pyroblast',
    },
    {
      titre: 'Un seul bouton pour conjurer',
      code: '#showtooltip\n/cast [mod:shift] Conjure Food; [mod:alt] Conjure Mana Ruby; Conjure Water',
      note: 'Sous le 58, remplace la gemme par celle que tu as (Conjure Mana Citrine dès le 48).',
    },
  ],

  addons: [
    {
      addon: 'Questie',
      pourquoi:
        'Quêtes sur la carte pendant le leveling (repère Classic, à confirmer sur Forever).',
    },
    {
      addon: 'Details!',
      pourquoi:
        'Compteur de dégâts et de menace en groupe (repère Classic, à confirmer sur Forever).',
    },
    {
      addon: 'Deadly Boss Mods ou BigWigs',
      pourquoi: 'Alertes des boss de raid (repère Classic, à confirmer sur Forever).',
    },
    {
      addon: 'OmniCC',
      pourquoi:
        'Chiffres de recharge sur les boutons, pratique pour Frost Nova et Cold Snap (repère Classic, à confirmer).',
    },
  ],

  metiers:
    "Couture + Enchantement, le duo conseillé par timesaver pour le leveling et le raid. La Couture fait la Robe of the Archmage et les Netherfroth / Netherflame / Nethershine Cuffs (liés au ramassage : seul un tailleur les a), plus Manaflare Boots, Belt of the Archmage et Mantle of the Timbermaw. L'Enchantement fait une baguette à chaque palier (Lesser Magic Wand au 5, Greater Magic Wand au 13, puis Lesser Mystic, Twisted Nether, Dreambough, Lesser Eternal et Brilliant Wand), Torch of Light au 60 et Brilliant Wizard Oil. Pour l'or au début : Dépeçage les 10 premiers niveaux, puis Couture. Alternative raid : Couture + Alchimie pour tes flacons. PvP : Couture + Ingénierie.",

  sources: [
    {
      nom: 'wowclassicforever.info (talents mage)',
      url: 'https://wowclassicforever.info/talent/mage/',
    },
    cwf,
    timesaver,
    timesaverLeveling,
    { nom: 'timesaver.gg (Frost Mage)', url: 'https://timesaver.gg/guides/wow-forever/mage/frost' },
    { nom: 'timesaver.gg (Fire Mage)', url: 'https://timesaver.gg/guides/wow-forever/mage/fire' },
    {
      nom: 'timesaver.gg (Arcane Mage)',
      url: 'https://timesaver.gg/guides/wow-forever/mage/arcane',
    },
    {
      nom: 'timesaver.gg (races du mage)',
      url: 'https://timesaver.gg/guides/wow-forever/mage/races',
    },
    {
      nom: 'timesaver.gg (métiers du mage)',
      url: 'https://timesaver.gg/guides/wow-forever/mage/professions',
    },
    {
      nom: 'timesaver.gg (macros du mage)',
      url: 'https://timesaver.gg/guides/wow-forever/mage/macros',
    },
    {
      nom: 'timesaver.gg (stuff de leveling Givre)',
      url: 'https://timesaver.gg/tools/wow-forever/leveling-gear/mage/frost',
    },
  ],
};
