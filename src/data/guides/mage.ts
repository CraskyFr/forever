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
    'Tu montes en Givre, la spé la plus sûre : Eclair de givre ralentit, Nova de givre et Morsure de givre gèlent, Javelot de glace achève. Au 60, tu passes Feu pour les raids (Montée en température et Explosion pyrotechnique), avec Arcanes juste derrière.',
  maj: '11 décembre 2026',

  plan: [
    {
      niveaux: '1-10',
      spe: 'Pas de talents',
      objectif:
        'Eclair de givre pour ouvrir, baguette pour finir. Baguette magique inférieure dès le 5 si tu es enchanteur.',
    },
    {
      niveaux: '10-40',
      spe: 'Givre 18/0/33 (ou Givre profond 0/6/45)',
      objectif:
        'Javelot de glace sur cible gelée, Nova de givre, Fracasser. Téléportations dès le 20.',
    },
    {
      niveaux: '26-35',
      spe: 'Quêtes de classe',
      objectif: 'Robe au 26, baguette au 30, Orbe céleste au 35.',
    },
    {
      niveaux: '40-60',
      spe: 'Givre jusqu’à Barrière de glace',
      objectif: 'Éclair de givrefeu au 40. Armure du mage dès le 34 pour moins boire.',
    },
    {
      niveaux: '60',
      spe: 'Feu 16/32/3 (raid et donjons)',
      objectif: 'Hit vers 17 %, 5 stacks d’Improved Brûlure, Combustion avec les bijoux.',
    },
    {
      niveaux: '60',
      spe: 'Arcanes 32/16/3 ou Givre 18/0/33',
      objectif: 'Arcanes si le boss est immunisé au feu (35/13/3) ; Givre pour le PvP.',
    },
  ],
  conseilsRace:
    "Gnome, le choix de timesaver : Eureka! (sorts 10 % moins chers et 10 % plus forts pendant 8 s) et Pensée expansive (+5 % de mana max), plus Maître de l'évasion en PvP. Humain : +1 % de crit, +10 % d'esprit et Volonté de survie contre les étourdissements. High Order Skyborne est le choix du leveling : Read Leyline (+50 % de régénération de vie et de mana 15 s, doublé si tu es Attuned près d'une ligne tellurique) et Wind Blessed (+2 % de hâte). La race compte peu en PvE.",

  // Arbres Forever 1.60.1 (wowclassicforever.info, recoupé avec classicwowforever.com) : 18 / 17 / 18 talents.
  arbres: [
    {
      id: 'arcane',
      name: 'Arcanes',
      tiers: [
        [
          t('Spécialisation Baguette', 2, 'inv_wand_01'),
          t('Improved Channeling', 5, 'spell_nature_starfall'),
          t('Résistance des arcanes', 3, 'spell_arcane_arcaneresilience'),
        ],
        [
          t('Subtilité des arcanes', 2, 'spell_holy_dispelmagic'),
          t('Absorption de magie', 2, 'spell_nature_astralrecalgroup'),
          t('Concentration des arcanes', 5, 'spell_shadow_manaburn'),
          t('Barrage de projectiles', 2, 'ability_mage_missilebarrage'),
        ],
        [
          t('Arcane Geometry', 2, 'inv_ability_mage_radiantspark'),
          t('Arcane Impact', 3, 'spell_nature_wispsplode'),
          t('Déflagration des arcanes', 1, 'spell_arcane_blast'),
        ],
        [
          t('Arcane Shielding', 2, 'spell_shadow_detectlesserinvisibility'),
          t('Contresort amélioré', 2, 'spell_frost_iceshock'),
          t('Méditation des arcanes', 3, 'spell_shadow_siphonmana'),
          t('Colère des Arcanes', 1, 'ability_mage_netherwindpresence'),
        ],
        [
          t('Présence spirituelle', 1, 'spell_nature_enchantarmor'),
          t('Esprit des arcanes', 5, 'spell_shadow_charm'),
        ],
        [t('Instabilité des arcanes', 3, 'spell_shadow_teleport')],
        [t('Pouvoir des arcanes', 1, 'spell_nature_lightning')],
      ],
    },
    {
      id: 'feu',
      name: 'Feu',
      tiers: [
        [t('Incinération', 5, 'spell_fire_flameshock'), t('Accelerant', 5, 'spell_fire_flamebolt')],
        [
          t('Enflammer', 5, 'spell_fire_incinerate'),
          t('Jet de flammes', 2, 'spell_fire_flare'),
          t('Impact', 3, 'spell_fire_meteorstorm'),
        ],
        [
          t('Ame ardente', 3, 'spell_fire_fire'),
          t('Choc de flammes amélioré', 3, 'spell_fire_selfdestruct'),
          t('Explosion pyrotechnique', 1, 'spell_fire_fireball02'),
          t('Trait de feu amélioré', 2, 'spell_fire_lavaspawn'),
        ],
        [
          t('Brûlure améliorée', 3, 'spell_fire_soulburn'),
          t('Gardien de feu amélioré', 2, 'spell_fire_firearmor'),
          t('Montée en température', 1, 'spell_fire_firebolt'),
          t('Maître des éléments', 3, 'spell_fire_masterofelements'),
        ],
        [
          t('Masse critique', 3, 'spell_nature_wispheal'),
          t('Vague explosive', 1, 'spell_holy_excorcism_02'),
        ],
        [t('Puissance du feu', 3, 'spell_fire_immolation')],
        [t('Combustion', 1, 'spell_fire_sealoffire')],
      ],
    },
    {
      id: 'givre',
      name: 'Givre',
      tiers: [
        [
          t('Protection contre le Givre', 2, 'spell_frost_frostward'),
          t('Eclair de givre amélioré', 5, 'spell_frost_frostbolt02'),
          t('Précision', 3, 'spell_ice_magicdamage'),
        ],
        [
          t('Eclats de glace', 5, 'spell_frost_iceshard'),
          t('Morsure de givre', 3, 'spell_frost_frostarmor'),
          t('Nova de givre améliorée', 2, 'spell_frost_freezingbreath'),
          t('Gel prolongé', 3, 'spell_frost_wisp'),
        ],
        [
          t('Canalisation du givre', 3, 'spell_frost_stun'),
          t('Blizzard amélioré', 3, 'spell_frost_icestorm'),
          t('Javelot de glace', 1, 'spell_frost_frostblast'),
        ],
        [
          t('Allonge arctique', 2, 'spell_shadow_darkritual'),
          t('Bloc de glace', 1, 'spell_frost_frost'),
          t('Fracasser', 3, 'spell_frost_frostshock'),
        ],
        [
          t('Cône de froid amélioré', 3, 'spell_frost_glacier'),
          t('Morsure du froid', 1, 'spell_frost_wizardmark'),
          t('Doigts de givre', 2, 'ability_mage_wintersgrasp'),
        ],
        [t('Froid hivernal', 5, 'spell_frost_chillingblast')],
        [t('Barrière de glace', 1, 'spell_ice_lament')],
      ],
    },
  ],

  builds: [
    {
      titre: 'Leveling : Givre (18/0/33)',
      intro:
        "Le build de leveling conseillé par timesaver. La source ne publie pas d'ordre par niveau : voici la répartition finale, rangée par rangée. Monte le Givre d'abord (Eclair de givre amélioré, Javelot de glace, Fracasser), l'Arcane ensuite.",
      source: timesaverLeveling,
      etapes: [
        {
          levels: '10-60',
          note: 'répartition à 60 ; ordre par niveau non publié par la source',
          picks: [
            { talent: 'Eclair de givre amélioré', points: 5 },
            { talent: 'Précision', points: 3 },
            { talent: 'Eclats de glace', points: 5 },
            { talent: 'Morsure de givre', points: 3 },
            { talent: 'Gel prolongé', points: 3 },
            { talent: 'Canalisation du givre', points: 3 },
            { talent: 'Javelot de glace', points: 1 },
            { talent: 'Allonge arctique', points: 2 },
            { talent: 'Bloc de glace', points: 1 },
            { talent: 'Fracasser', points: 3 },
            { talent: 'Morsure du froid', points: 1 },
            { talent: 'Doigts de givre', points: 2 },
            { talent: 'Barrière de glace', points: 1 },
            { talent: 'Improved Channeling', points: 5 },
            { talent: 'Subtilité des arcanes', points: 2 },
            { talent: 'Concentration des arcanes', points: 5 },
            { talent: 'Barrage de projectiles', points: 2 },
            { talent: 'Déflagration des arcanes', points: 1 },
            { talent: 'Méditation des arcanes', points: 3 },
          ],
        },
      ],
    },
    {
      titre: 'Leveling : Givre profond (0/6/45), point par point',
      intro:
        "Le plan de classicwowforever, avec l'ordre par niveau : Javelot de glace au 20, Fracasser au 26-28, Barrière de glace au 40, Froid hivernal ensuite. Timesaver cite aussi une variante Givre profond (7/0/44).",
      source: cwf,
      etapes: [
        { levels: '10-14', picks: [{ talent: 'Eclair de givre amélioré', points: 5 }] },
        { levels: '15-17', picks: [{ talent: 'Gel prolongé', points: 3 }] },
        { levels: '18-19', picks: [{ talent: 'Nova de givre améliorée', points: 2 }] },
        { levels: '20', picks: [{ talent: 'Javelot de glace', points: 1 }] },
        { levels: '21-23', picks: [{ talent: 'Morsure de givre', points: 3 }] },
        { levels: '24', picks: [{ talent: 'Canalisation du givre', points: 1 }] },
        { levels: '25', picks: [{ talent: 'Bloc de glace', points: 1 }] },
        { levels: '26-28', picks: [{ talent: 'Fracasser', points: 3 }] },
        { levels: '29', picks: [{ talent: 'Allonge arctique', points: 1 }] },
        { levels: '30', picks: [{ talent: 'Morsure du froid', points: 1 }] },
        { levels: '31-35', picks: [{ talent: 'Eclats de glace', points: 5 }] },
        { levels: '36', picks: [{ talent: 'Allonge arctique', points: 1 }] },
        { levels: '37-38', picks: [{ talent: 'Doigts de givre', points: 2 }] },
        { levels: '39', picks: [{ talent: 'Froid hivernal', points: 1 }] },
        { levels: '40', picks: [{ talent: 'Barrière de glace', points: 1 }] },
        { levels: '41-44', picks: [{ talent: 'Froid hivernal', points: 4 }] },
        { levels: '45-46', picks: [{ talent: 'Canalisation du givre', points: 2 }] },
        { levels: '47-48', picks: [{ talent: 'Protection contre le Givre', points: 2 }] },
        { levels: '49-51', picks: [{ talent: 'Précision', points: 3 }] },
        { levels: '52-54', picks: [{ talent: 'Cône de froid amélioré', points: 3 }] },
        { levels: '55-59', picks: [{ talent: 'Incinération', points: 5 }] },
        { levels: '60', picks: [{ talent: 'Jet de flammes', points: 1 }] },
      ],
    },
    {
      titre: 'Leveling : Feu (18/31/2), point par point',
      intro:
        "L'ordre par niveau publié par timesaver. Feu démarre lentement, puis accélère avec Montée en température au 26. Barrage de projectiles dès le 35, Combustion au 50.",
      source: timesaverLeveling,
      etapes: [
        { levels: '10-14', picks: [{ talent: 'Accelerant', points: 5 }] },
        { levels: '15', picks: [{ talent: 'Précision', points: 1 }] },
        { levels: '16-20', picks: [{ talent: 'Incinération', points: 5 }] },
        { levels: '21', picks: [{ talent: 'Explosion pyrotechnique', points: 1 }] },
        { levels: '22-23', picks: [{ talent: 'Trait de feu amélioré', points: 2 }] },
        { levels: '24-25', picks: [{ talent: 'Enflammer', points: 2 }] },
        { levels: '26', picks: [{ talent: 'Montée en température', points: 1 }] },
        { levels: '27-29', picks: [{ talent: 'Enflammer', points: 3 }] },
        { levels: '30-34', picks: [{ talent: 'Improved Channeling', points: 5 }] },
        { levels: '35-36', picks: [{ talent: 'Barrage de projectiles', points: 2 }] },
        { levels: '37-38', picks: [{ talent: 'Subtilité des arcanes', points: 2 }] },
        { levels: '39-40', picks: [{ talent: 'Jet de flammes', points: 2 }] },
        { levels: '41-43', picks: [{ talent: 'Masse critique', points: 3 }] },
        { levels: '44', picks: [{ talent: 'Ame ardente', points: 1 }] },
        { levels: '45-47', picks: [{ talent: 'Puissance du feu', points: 3 }] },
        { levels: '48-49', picks: [{ talent: 'Ame ardente', points: 2 }] },
        { levels: '50', picks: [{ talent: 'Combustion', points: 1 }] },
        { levels: '51', picks: [{ talent: 'Précision', points: 1 }] },
        { levels: '52-56', picks: [{ talent: 'Concentration des arcanes', points: 5 }] },
        { levels: '57', picks: [{ talent: 'Déflagration des arcanes', points: 1 }] },
        { levels: '58-60', picks: [{ talent: 'Méditation des arcanes', points: 3 }] },
      ],
    },
    {
      titre: 'Leveling : Arcanes (38/10/3), point par point',
      intro:
        'Le plan « Short Blast windows » de classicwowforever : Barrage de projectiles dès le 15, Déflagration des arcanes au 20, Colère des Arcanes au 25, Pouvoir des arcanes au 40. Timesaver conseille plutôt 35/5/11 (sans ordre publié).',
      source: cwf,
      etapes: [
        { levels: '10-14', picks: [{ talent: 'Improved Channeling', points: 5 }] },
        { levels: '15-16', picks: [{ talent: 'Barrage de projectiles', points: 2 }] },
        { levels: '17-19', picks: [{ talent: 'Concentration des arcanes', points: 3 }] },
        { levels: '20', picks: [{ talent: 'Déflagration des arcanes', points: 1 }] },
        { levels: '21-22', picks: [{ talent: 'Concentration des arcanes', points: 2 }] },
        { levels: '23-24', picks: [{ talent: 'Arcane Impact', points: 2 }] },
        { levels: '25', picks: [{ talent: 'Colère des Arcanes', points: 1 }] },
        { levels: '26-28', picks: [{ talent: 'Méditation des arcanes', points: 3 }] },
        { levels: '29', picks: [{ talent: 'Arcane Impact', points: 1 }] },
        { levels: '30', picks: [{ talent: 'Présence spirituelle', points: 1 }] },
        { levels: '31-35', picks: [{ talent: 'Esprit des arcanes', points: 5 }] },
        { levels: '36-38', picks: [{ talent: 'Instabilité des arcanes', points: 3 }] },
        { levels: '39', picks: [{ talent: 'Subtilité des arcanes', points: 1 }] },
        { levels: '40', picks: [{ talent: 'Pouvoir des arcanes', points: 1 }] },
        { levels: '41', picks: [{ talent: 'Subtilité des arcanes', points: 1 }] },
        { levels: '42-44', picks: [{ talent: 'Précision', points: 3 }] },
        { levels: '45-49', picks: [{ talent: 'Incinération', points: 5 }] },
        { levels: '50-54', picks: [{ talent: 'Accelerant', points: 5 }] },
        { levels: '55-56', picks: [{ talent: 'Absorption de magie', points: 2 }] },
        { levels: '57-58', picks: [{ talent: 'Arcane Geometry', points: 2 }] },
        { levels: '59-60', picks: [{ talent: 'Arcane Shielding', points: 2 }] },
      ],
    },
    {
      titre: 'Niveau 60 : Feu raid et donjons (16/32/3)',
      intro:
        'Le build de raid de timesaver, la spé la mieux placée pour les raids (prévision faite sur les données de talents, pas sur des logs). Brûlure améliorée et Maître des éléments remplacent Jet de flammes et Ame ardente ; Précision passe à 3/3.',
      source: {
        nom: 'timesaver.gg (Feu Mage)',
        url: 'https://timesaver.gg/guides/wow-forever/mage/fire',
      },
      etapes: [
        {
          levels: '60',
          note: 'respec complet, rangée par rangée',
          picks: [
            { talent: 'Incinération', points: 5 },
            { talent: 'Accelerant', points: 5 },
            { talent: 'Enflammer', points: 5 },
            { talent: 'Explosion pyrotechnique', points: 1 },
            { talent: 'Trait de feu amélioré', points: 2 },
            { talent: 'Brûlure améliorée', points: 3 },
            { talent: 'Montée en température', points: 1 },
            { talent: 'Maître des éléments', points: 3 },
            { talent: 'Masse critique', points: 3 },
            { talent: 'Puissance du feu', points: 3 },
            { talent: 'Combustion', points: 1 },
            { talent: 'Improved Channeling', points: 5 },
            { talent: 'Subtilité des arcanes', points: 2 },
            { talent: 'Concentration des arcanes', points: 5 },
            { talent: 'Barrage de projectiles', points: 2 },
            { talent: 'Déflagration des arcanes', points: 1 },
            { talent: 'Méditation des arcanes', points: 1 },
            { talent: 'Précision', points: 3 },
          ],
        },
      ],
    },
    {
      titre: 'Niveau 60 : Arcanes raid et donjons (32/16/3)',
      intro:
        "Le build de raid Arcanes de timesaver : Arcanes jusqu'à Pouvoir des arcanes, plus 16 points en Feu pour Explosion pyrotechnique et Montée en température. Contre un boss immunisé au feu, timesaver indique une version Arcanes pure 35/13/3.",
      source: {
        nom: 'timesaver.gg (Arcanes Mage)',
        url: 'https://timesaver.gg/guides/wow-forever/mage/arcane',
      },
      etapes: [
        {
          levels: '60',
          note: 'respec complet, rangée par rangée',
          picks: [
            { talent: 'Improved Channeling', points: 5 },
            { talent: 'Subtilité des arcanes', points: 2 },
            { talent: 'Concentration des arcanes', points: 5 },
            { talent: 'Barrage de projectiles', points: 2 },
            { talent: 'Arcane Impact', points: 3 },
            { talent: 'Déflagration des arcanes', points: 1 },
            { talent: 'Méditation des arcanes', points: 3 },
            { talent: 'Colère des Arcanes', points: 1 },
            { talent: 'Présence spirituelle', points: 1 },
            { talent: 'Esprit des arcanes', points: 5 },
            { talent: 'Instabilité des arcanes', points: 3 },
            { talent: 'Pouvoir des arcanes', points: 1 },
            { talent: 'Incinération', points: 5 },
            { talent: 'Accelerant', points: 2 },
            { talent: 'Enflammer', points: 5 },
            { talent: 'Explosion pyrotechnique', points: 1 },
            { talent: 'Trait de feu amélioré', points: 2 },
            { talent: 'Montée en température', points: 1 },
            { talent: 'Précision', points: 3 },
          ],
        },
      ],
    },
    {
      titre: 'Niveau 60 : Givre raid (18/0/33)',
      intro:
        'Le preset raid Givre de timesaver : Froid hivernal 5/5 et Cône de froid amélioré 3/3, Canalisation du givre 2/3 pour la menace. En donjon, timesaver remplace Canalisation du givre et Allonge arctique par Morsure de givre 3/3 et Blizzard amélioré 1/3.',
      source: {
        nom: 'timesaver.gg (Givre Mage)',
        url: 'https://timesaver.gg/guides/wow-forever/mage/frost',
      },
      etapes: [
        {
          levels: '60',
          note: 'respec complet, rangée par rangée',
          picks: [
            { talent: 'Spécialisation Baguette', points: 2 },
            { talent: 'Résistance des arcanes', points: 3 },
            { talent: 'Subtilité des arcanes', points: 2 },
            { talent: 'Absorption de magie', points: 2 },
            { talent: 'Concentration des arcanes', points: 5 },
            { talent: 'Arcane Geometry', points: 1 },
            { talent: 'Méditation des arcanes', points: 3 },
            { talent: 'Eclair de givre amélioré', points: 5 },
            { talent: 'Précision', points: 3 },
            { talent: 'Eclats de glace', points: 5 },
            { talent: 'Canalisation du givre', points: 2 },
            { talent: 'Javelot de glace', points: 1 },
            { talent: 'Allonge arctique', points: 2 },
            { talent: 'Fracasser', points: 3 },
            { talent: 'Cône de froid amélioré', points: 3 },
            { talent: 'Morsure du froid', points: 1 },
            { talent: 'Doigts de givre', points: 2 },
            { talent: 'Froid hivernal', points: 5 },
            { talent: 'Barrière de glace', points: 1 },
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
        "Intelligence des arcanes (1), Eclair de givre et Invocation d'eau (4), Boule de feu, Invocation de nourriture, Trait de feu (6), Métamorphose et Projectiles des arcanes (8), Nova de givre et Armure de givre (10).",
      utiliser:
        'Eclair de givre pour ouvrir (le ralentissement réduit les dégâts reçus). Baguette pour finir les mobs.',
      achats: 'Baguette magique inférieure (Enchantement 10, portable au 5).',
    },
    {
      niveaux: '12-20',
      sorts:
        'Chute lente, Atténuation de la magie (12), Explosion des arcanes (14), Choc de flammes (16), Délivrance de la malédiction mineure, Amplification de la magie (18), Blizzard, Gardien de feu, Bouclier de mana, Transfert, Évocation (20).',
      utiliser:
        'Évocation dès que tu manques de mana, pas en réserve. Transfert te libère aussi des étourdissements.',
      achats:
        'Téléportations vers deux capitales au 20 (hors table du maître) : achète-les tout de suite. Baguette magique supérieure (portable au 13).',
    },
    {
      niveaux: '22-30',
      sorts:
        "Brûlure, Gardien de givre (22), Contresort (24), Cône de froid (26), Invocation d'une agate de mana (28), Armure de glace (30). Selon talents : Explosion pyrotechnique (24), Javelot de glace (28), Déflagration des arcanes (30).",
      utiliser:
        'Nova de givre, puis Javelot de glace sur la cible gelée. Métamorphose sur un mob en trop.',
      achats:
        'Téléportation vers la troisième capitale au 30. Baguette mystique inférieure (portable au 26).',
    },
    {
      niveaux: '32-40',
      sorts:
        "Armure du mage (34), Invocation d'une jade de mana (38), Éclair de givrefeu pour tous les mages (40). Selon talents : Vague explosive et Colère des Arcanes (36).",
      utiliser: 'Au 34, remplace Armure de glace par Armure du mage : tu bois moins.',
      achats:
        'Portails au 40 (Darnassus au 50) : inutiles pour toi, mais les joueurs les paient plus cher que le sort. Twisted Nether Wand (portable au 37).',
    },
    {
      niveaux: '42-50',
      sorts:
        "Invocation d'une citrine de mana (48), nouveaux rangs de Éclair de givrefeu et Armure de glace (50). Selon talents : Barrière de glace (46).",
      utiliser:
        'Barrière de glace avant le pull : bouclier et +15 % de dégâts de givre pendant 1 min.',
      achats: 'Portail de Darnassus au 50. Dreambough Wand (43), Lesser Eternal Wand (49).',
    },
    {
      niveaux: '52-60',
      sorts:
        "Invocation d'un rubis de mana (58), derniers rangs de Eclair de givre, Projectiles des arcanes (56), Boule de feu, Métamorphose, Éclair de givrefeu (60).",
      utiliser: 'Conjure ta nourriture et ton eau avant chaque session.',
      achats:
        'Brilliant Wand (portable au 55). Optionnels en leveling : Chute lente, Atténuation de la magie, Amplification de la magie, Bouclier de mana, Gardien de feu, Gardien de givre ; Brûlure hors Feu.',
    },
  ],

  quetes: [
    {
      niveau: '26',
      quete: 'Waters of Xavian ou Laughing Sisters',
      detail:
        'Alliance : Bink à Ironforge ou High Sorcerer Andromath. Récompense : Robe du noeud astral ou Robe du Néant.',
    },
    {
      niveau: '30',
      quete: 'Journey to the Marsh',
      detail:
        "Donnée par un maître des mages. Récompense : une baguette au choix (Baguette d'Icefury, Baguette de Ragefire ou Baguette de force du Néant).",
    },
    {
      niveau: '35',
      quete: 'Return to the Marsh',
      detail: 'La suite de Journey to the Marsh. Récompense : Orbe céleste.',
    },
  ],

  rotations: [
    {
      titre: 'Solo Givre (leveling)',
      etapes: [
        'Sous le niveau 20 : ouvre avec Boule de feu, puis Eclair de givre.',
        'Pré-lance Frostbolt, puis un autre pendant que le mob court vers toi.',
        'Javelot de glace quand la cible est gelée ou que Doigts de givre est actif.',
        'Nova de givre quand le mob arrive, recule pendant le temps global, puis Javelot de glace sur la cible gelée.',
        'Trait de feu pour finir un mob qui va te toucher.',
        'Baguette sur la fin de vie du mob pour garder ta mana.',
      ],
      note: 'Certains mobs sont immunisés au givre ou aux immobilisations : passe alors à Boule de feu, Trait de feu et Projectiles des arcanes. Garde Bloc de glace pour le pull qui tourne mal.',
    },
    {
      titre: 'Plusieurs mobs (AoE Givre)',
      etapes: [
        'Ouvre avec Choc de flammes.',
        'Un Blizzard si tu peux finir l’incantation, sinon Explosion des arcanes si les mobs sont déjà au contact.',
        'Cône de froid pour ralentir le groupe.',
        'Nova de givre, puis Javelot de glace sur les mobs gelés un par un.',
        'Avec Fracasser 3/3 : Nova de givre, Choc de flammes, Cône de froid sur un pack groupé.',
        'Morsure du froid remet Nova de givre et Cône de froid à zéro pour un second tour.',
      ],
    },
    {
      titre: 'Solo Feu (leveling)',
      etapes: [
        'Pré-lance Pyroblast au pull.',
        'Explosion pyrotechnique dès que tu as 3 stacks de Montée en température.',
        'Trait de feu à chaque recharge : il donne toujours un stack, et c’est ton sort en mouvement.',
        'Projectiles des arcanes quand Barrage de projectiles se déclenche.',
        'Boule de feu en remplissage ; baguette pour finir.',
      ],
      note: 'Feu manque de mana au début : baguette, Évocation dès que tu es bas, et consommables pas chers comme Minor Arcane Elixir et Huile de sorcier mineure.',
    },
    {
      titre: 'Raid Feu (16/32/3)',
      etapes: [
        'Ouvre avec Brûlure jusqu’à 5 stacks d’Improved Brûlure, puis rafraîchis-les avant 30 s.',
        'Déflagration des arcanes quand son unique stack expire.',
        'Explosion pyrotechnique à 3 stacks de Montée en température.',
        'Trait de feu à chaque recharge.',
        'Projectiles des arcanes sur un proc de Barrage de projectiles.',
        'Boule de feu, ou Brûlure si Trait de feu revient dans moins de 3 s.',
        'Combustion à chaque recharge, une fois 3 stacks en main, avec tes bijoux.',
      ],
    },
    {
      titre: 'Raid Arcanes',
      etapes: [
        'Projectiles des arcanes sur un proc de Barrage de projectiles.',
        'Colère des Arcanes dès qu’il est disponible.',
        'Déflagration des arcanes jusqu’à 4 stacks, puis Pouvoir des arcanes.',
        'À 4 stacks : encore Déflagration des arcanes si ta mana tient, sinon un Projectiles des arcanes complet jusqu’à la fin des stacks.',
        'Avec le build 32/16/3 : Explosion pyrotechnique à 3 stacks de Montée en température et Trait de feu à chaque recharge.',
      ],
      note: 'Chaque stack d’Arcane Blast ajoute 100 % à son coût en mana : 1 ou 2 stacks sur les mobs normaux, 4 sur les élites et boss.',
    },
    {
      titre: 'Raid Givre et AoE de groupe',
      etapes: [
        'Givre : monte Froid hivernal avec Eclair de givre et Javelot de glace renforcé par Doigts de givre, puis Cône de froid à 5 stacks.',
        'Givre : Barrière de glace quand il casse ou que le buff d’une minute arrive à sa fin.',
        'Feu et Arcanes en AoE : Choc de flammes pendant que le pack se regroupe (si la menace le permet), puis Explosion des arcanes jusqu’à la fin.',
        'Cône de froid ou Nova de givre quand les mêlées arrivent sur toi.',
      ],
      note: 'Timesaver qualifie la priorité AoE Givre 18/0/33 de provisoire.',
    },
  ],

  stats: [
    {
      contexte: 'Leveling Givre',
      ordre:
        'Intelligence > puissance des sorts > endurance > esprit (surtout avec Armure du mage) > toucher (Précision 3/3 donne déjà 6 %)',
    },
    {
      contexte: 'Leveling Feu',
      ordre:
        'Puissance des sorts > Intelligence > critique > toucher (4 % avec Précision 2/3) > esprit',
    },
    {
      contexte: 'Leveling Arcanes',
      ordre: 'Intelligence > puissance des sorts > esprit > endurance > toucher (6 % de Précision)',
    },
    {
      contexte: '60 Feu et Arcanes',
      ordre:
        'Toucher jusqu’à 17 % (cible provisoire) > puissance des sorts > critique > Spell Piercing > hâte > Intelligence > esprit > endurance',
    },
    {
      contexte: '60 Givre',
      ordre:
        'Toucher jusqu’à 17 % (provisoire) > critique (Eclats de glace) > puissance des sorts > Intelligence > esprit > endurance',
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
          objet: 'Pantalon de Rancher (quête Protecting the Herd, Dun Morogh)',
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
          objet: 'Tarnished Locket (quête Remember That I Love You, Bois de la Pénombre)',
        },
        { emplacement: 'Épaules', objet: 'Ailettes visqueuses (Cavernes des Lamentations)' },
        { emplacement: 'Dos', objet: 'Cape des spores (Cavernes des Lamentations)' },
        { emplacement: 'Torse', objet: 'Robes of the Disgraced Thane (The Hall of Thanes)' },
        { emplacement: 'Poignets', objet: 'Aetherwisp Bracers (The Hall of Thanes)' },
        { emplacement: 'Mains', objet: 'Gants du serpent (Cavernes des Lamentations)' },
        { emplacement: 'Taille', objet: 'Slither Cord (Cavernes des Lamentations)' },
        {
          emplacement: 'Jambes',
          objet: 'Pantalon du scarabée (quête Escape Through Stealth, Sombrivage)',
        },
        { emplacement: 'Anneaux', objet: 'Anneau de canalisation mineure, Anneau somptueux' },
        { emplacement: 'Bijou', objet: "Lookie's Spyglass" },
        { emplacement: 'Main droite', objet: 'Bâton de Pierrebraise' },
        { emplacement: 'Baguette', objet: 'Bâton à touiller de Macaron' },
      ],
    },
    {
      tranche: 'Niveau 30',
      pieces: [
        { emplacement: 'Tête', objet: "Blindwatcher's Sight (Donjon d'Ombrecroc)" },
        {
          emplacement: 'Cou',
          objet: 'Insigne de sergent-chef (vendeur Officer Areyn, Stormwind)',
        },
        { emplacement: 'Épaules', objet: 'Mantelet de nécrorateur (Kraal de Tranchebauge)' },
        { emplacement: 'Torse', objet: "Violet Sorcerer's Robes (City of Dalaran)" },
        { emplacement: 'Mains', objet: 'Ephemeral Grips (City of Dalaran)' },
        { emplacement: 'Taille', objet: "Ceinture d'Arugal (Donjon d'Ombrecroc)" },
        { emplacement: 'Jambes', objet: 'Pantalon du rêveur (Profondeurs de Brassenoire)' },
        { emplacement: 'Pieds', objet: 'Glinteye Slippers (Excavation Site: Wetlands)' },
        {
          emplacement: 'Bijoux',
          objet:
            "Worgenbane Talisman (Donjon d'Ombrecroc), Roogug's Severed Head (Kraal de Tranchebauge)",
        },
        { emplacement: 'Main gauche', objet: "Raptor's Gaze (Excavation Site: Wetlands)" },
        { emplacement: 'Baguette', objet: 'Wand of Mana Concentration (City of Dalaran)' },
      ],
    },
    {
      tranche: 'Niveau 40',
      pieces: [
        { emplacement: 'Tête', objet: 'Réactivateur de gigaflux électromagnétique (Gnomeregan)' },
        { emplacement: 'Cou', objet: 'Amulette de Triune (Monastère écarlate)' },
        { emplacement: 'Épaules', objet: 'Mantelet de mage de sang (Monastère écarlate)' },
        { emplacement: 'Dos', objet: 'Brilliant Cloak (quête Strahnbrad Mystery, Alterac)' },
        { emplacement: 'Torse', objet: 'Robes of the Lich (Souilles de Tranchebauge)' },
        { emplacement: 'Taille', objet: 'Echarpe de mage mortel (Souilles de Tranchebauge)' },
        {
          emplacement: 'Jambes',
          objet: "Apprentice Sorcerer's Slacks (quête The Web of Magic, Alterac)",
        },
        {
          emplacement: 'Anneaux',
          objet: "Philanthropist's Ring, Purified Ring (quête Bring the Light)",
        },
        { emplacement: 'Main droite', objet: 'Coldbringer Spine (Souilles de Tranchebauge)' },
        { emplacement: 'Baguette', objet: 'White Obsidian Wand (Uldaman)' },
      ],
    },
    {
      tranche: 'Niveau 50',
      pieces: [
        { emplacement: 'Tête', objet: "Magister Cowl (quête Bâtonnet divino-matic, Zul'Farrak)" },
        { emplacement: 'Cou', objet: 'Pendentif de cristal arcanique (quête Destroy Morphaz)' },
        { emplacement: 'Épaules', objet: "Amict d'illumination (Profondeurs de Blackrock)" },
        { emplacement: 'Dos', objet: "Cape de l'esprit follet (Profondeurs de Blackrock)" },
        { emplacement: 'Torse', objet: 'Singed Cloth Robe (quête WANTED: Overseer Maltorius)' },
        {
          emplacement: 'Mains',
          objet: 'Prisoner Handwraps (quête Dunston Checks Out, Riverglades)',
        },
        { emplacement: 'Taille', objet: "Echarpe de Ban'thok (Profondeurs de Blackrock)" },
        {
          emplacement: 'Pieds',
          objet: 'Bottes mojo des Mers du sud (quête Southsea Shakedown, Tanaris)',
        },
        {
          emplacement: 'Bijou',
          objet: 'Cleansed Vilebranch Icon (quête Saving Sharpbeak, Hinterlands)',
        },
        { emplacement: 'Main droite', objet: "Epée focale de l'Inventeur (Maraudon)" },
        { emplacement: 'Main gauche', objet: 'Grimoire personnel (quête A Lesson in Literacy)' },
        { emplacement: 'Baguette', objet: 'Tidesong Wand (Alcaz Prison)' },
      ],
    },
    {
      tranche: 'Niveau 55',
      pieces: [
        { emplacement: 'Tête', objet: 'Chapeau de feutre cramoisi (Stratholme)' },
        { emplacement: 'Épaules', objet: 'Mantelet boréal (Profondeurs de Blackrock)' },
        { emplacement: 'Torse', objet: 'Robes of Dark Summons (Blackmaw Hold)' },
        {
          emplacement: 'Poignets',
          objet: 'Bracelets de prisonnier (quête The Love Potion, Profondeurs de Blackrock)',
        },
        {
          emplacement: 'Jambes',
          objet: "Marshdweller's Pants (quête A Bit of Wet Work, Alcaz Prison)",
        },
        { emplacement: 'Pieds', objet: 'Chaussures de la marée (Hache-tripes)' },
        {
          emplacement: 'Anneaux',
          objet:
            'Anneau de fourberie démoniaque (Hache-tripes), Anneau des Cyclopes (Profondeurs de Blackrock)',
        },
        { emplacement: 'Main droite', objet: "Lame de l'arbitre (Profondeurs de Blackrock)" },
        { emplacement: 'Main gauche', objet: 'Colifichet en obsidienne (Hache-tripes)' },
        { emplacement: 'Baguette', objet: 'Baguette de Lethtendris (Hache-tripes)' },
      ],
    },
  ],

  // Pré-raid BiS Givre de timesaver (colonne Alliance) ; les écarts Feu et Arcane sont notés.
  bis60: [
    { emplacement: 'Tête', objet: 'Turban de tisse-sort (Pic Blackrock : General Drakkisath)' },
    {
      emplacement: 'Cou',
      objet:
        'Orb of the Darkmoon (quête 1200 Tickets, Darkmoon) ; Arcanes : Collier de coquillages nacrés',
    },
    { emplacement: 'Épaules', objet: 'Mantle of the Timbermaw (Couture)' },
    { emplacement: 'Dos', objet: "Shroud of the Exile (quête In Dreams, Maleterres de l'ouest)" },
    { emplacement: 'Torse', objet: 'Robe of the Archmage (Couture, lié au ramassage)' },
    {
      emplacement: 'Poignets',
      objet: 'Netherfroth Cuffs (Couture) ; Feu : Netherflame Cuffs ; Arcanes : Nethershine Cuffs',
    },
    { emplacement: 'Mains', objet: 'Manaflare Gloves (Couture) ; Feu : Gants de maîtrise magique' },
    { emplacement: 'Taille', objet: 'Belt of the Archmage (Couture)' },
    { emplacement: 'Jambes', objet: 'Pantalon du voile céleste (Pic Blackrock : Highlord Omokk)' },
    { emplacement: 'Pieds', objet: 'Manaflare Boots (Couture)' },
    {
      emplacement: 'Anneau 1',
      objet: 'Anneau runique de sorcellerie (Pic Blackrock : Lord Valthalak)',
    },
    {
      emplacement: 'Anneau 2',
      objet: 'Anneau de domination de Don Mauricio (Scholomance : Darkmaster Gandling)',
    },
    {
      emplacement: 'Bijou 1',
      objet:
        "Cleansed Vilebranch Icon (quête Saving Sharpbeak) ; Arcanes : Sceau royal d'Eldre'Thalas",
    },
    {
      emplacement: 'Bijou 2',
      objet: 'Oeil de Couveuse (Pic Blackrock : Mother Smolderweb) ; Feu : Rubis de feu',
    },
    { emplacement: 'Main droite', objet: 'Lame feuille-de-saule (Forge)' },
    { emplacement: 'Main gauche', objet: 'Colifichet en obsidienne (Hache-tripes : Pusillin)' },
    { emplacement: 'Baguette', objet: 'Torch of Light (Enchantement)' },
  ],

  raid: [
    'Toucher : timesaver vise 17 % contre les boss de raid (chiffre provisoire, pas confirmé pour Forever). Précision 3/3 en donne 6 %, il reste 11 % à trouver sur l’équipement.',
    'Feu : garde 5 stacks d’Improved Brûlure sur la cible et rafraîchis-les avant 30 s.',
    'Arcanes : contre un boss immunisé au feu, passe en Arcanes pur 35/13/3.',
    'Menace : Subtilité des arcanes réduit la menace des sorts arcanes de 30 %, Ame ardente celle du feu, Canalisation du givre celle du givre.',
    'Consommables : Flacon de pouvoir suprême, Elixir des arcanes supérieur, Potion de mana majeure ; Huile de sorcier brillante sur l’arme. Greater Mageblood Elixir est aussi sur la liste.',
    'Robe of the Archmage : son effet rend 375 à 625 mana. Garde aussi ta gemme de mana à portée.',
    'Délivrance de la malédiction mineure sur le survol de la souris : utile quand le raid prend des malédictions.',
    "Premiers épiques 60 (ilvl 65) repérés par timesaver : Manaflare Crown, King's Covenant, Astral Veil, Wildweave Pants ; sources des drops encore à confirmer.",
  ],

  macros: [
    {
      titre: 'Métamorphose sur le focus',
      code: '#showtooltip Métamorphose\n/cast [@focus,harm,nodead][] Métamorphose',
      note: 'Cible l’ennemi et tape /focus avant le combat. Sans focus, le sort part sur ta cible.',
    },
    {
      titre: 'Contresort sur le focus',
      code: '#showtooltip Contresort\n/stopcasting\n/cast [@focus,harm,nodead] Contresort; Contresort',
      note: '/stopcasting coupe ton incantation pour interrompre tout de suite.',
    },
    {
      titre: 'Nova de givre immédiate',
      code: '#showtooltip Nova de givre\n/stopcasting\n/cast Nova de givre',
    },
    {
      titre: 'Bloc de glace, à nouveau pour annuler',
      code: '#showtooltip Bloc de glace\n/stopcasting\n/cancelaura Bloc de glace\n/cast Bloc de glace',
    },
    {
      titre: 'Barrière de glace, Maj pour Morsure du froid',
      code: '#showtooltip\n/cast [mod:shift] Morsure du froid; Barrière de glace',
    },
    {
      titre: 'Blizzard au curseur',
      code: '#showtooltip Blizzard\n/cast [@cursor] Blizzard',
      note: 'En Feu, mets Choc de flammes à la place.',
    },
    {
      titre: 'Burst Pouvoir des arcanes et bijoux',
      code: '#showtooltip Pouvoir des arcanes\n/cast Pouvoir des arcanes\n/use 13\n/use 14',
      note: 'Même principe avec Combustion en Feu.',
    },
    {
      titre: 'Présence spirituelle + Explosion pyrotechnique',
      code: '#showtooltip Explosion pyrotechnique\n/stopcasting\n/cast Présence spirituelle\n/cast Explosion pyrotechnique',
    },
    {
      titre: 'Un seul bouton pour conjurer',
      code: "#showtooltip\n/cast [mod:shift] Invocation de nourriture; [mod:alt] Invocation d'un rubis de mana; Invocation d'eau",
      note: "Sous le 58, remplace la gemme par celle que tu as (Invocation d'une citrine de mana dès le 48).",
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
        'Chiffres de recharge sur les boutons, pratique pour Nova de givre et Morsure du froid (repère Classic, à confirmer).',
    },
  ],

  metiers:
    "Couture + Enchantement, le duo conseillé par timesaver pour le leveling et le raid. La Couture fait la Robe of the Archmage et les Netherfroth / Netherflame / Nethershine Cuffs (liés au ramassage : seul un tailleur les a), plus Manaflare Boots, Belt of the Archmage et Mantle of the Timbermaw. L'Enchantement fait une baguette à chaque palier (Baguette magique inférieure au 5, Baguette magique supérieure au 13, puis Lesser Mystic, Twisted Nether, Branchonirique, Lesser Eternal et Brilliant Wand), Torch of Light au 60 et Huile de sorcier brillante. Pour l'or au début : Dépeçage les 10 premiers niveaux, puis Couture. Alternative raid : Couture + Alchimie pour tes flacons. PvP : Couture + Ingénierie.",

  sources: [
    {
      nom: 'wowclassicforever.info (talents mage)',
      url: 'https://wowclassicforever.info/talent/mage/',
    },
    cwf,
    timesaver,
    timesaverLeveling,
    { nom: 'timesaver.gg (Givre Mage)', url: 'https://timesaver.gg/guides/wow-forever/mage/frost' },
    { nom: 'timesaver.gg (Feu Mage)', url: 'https://timesaver.gg/guides/wow-forever/mage/fire' },
    {
      nom: 'timesaver.gg (Arcanes Mage)',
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
