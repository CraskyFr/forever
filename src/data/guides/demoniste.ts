// Guide du Démoniste (Alliance) sur WoW Forever, patch 1.60.1, données du 11 décembre 2026.
// Arbres : wowclassicforever.info (build 1.60.1.71139), recoupés avec classicwowforever.com.
// Builds, rotations, stats, stuff, macros et métiers : timesaver.gg (guides du 4 au 10 décembre 2026).
// Ce qui vient seulement de la mémoire de Classic est marqué « repère Classic, à confirmer ».
import type { GuideClasse } from './types';

const t = (name: string, max: number, icon: string) => ({ name, max, icon });

export const guide: GuideClasse = {
  slug: 'demoniste',
  nom: 'Démoniste',
  icone: 'classicon_warlock',
  roles: 'DPS à distance (DoTs, démons, invocations)',
  resume:
    'Tu montes en Affliction : Corruption instantanée, ton démon tient le monstre, Life Tap pour le mana et Drain Life pour la vie, donc presque jamais de pause. Au 60, tu respécialises pour le raid : Affliction avec Wrack, Démonologie avec Demonic Pact ou Destruction pour le burst.',
  maj: '11 décembre 2026',

  plan: [
    {
      niveaux: '1-10',
      spe: 'Pas encore de talents',
      objectif:
        'Imp dès le niveau 1, Corruption (4) sur chaque monstre, baguette dès que tu en as une.',
    },
    {
      niveaux: '10-30',
      spe: 'Affliction (vers 39/12/0)',
      objectif:
        'Voidwalker à 10, Sayaad à 20. Corruption instantanée à 14. Baguette en remplissage.',
    },
    {
      niveaux: '30-40',
      spe: 'Affliction',
      objectif: 'Drain Life rang 3 remplace la baguette. Felhunter à 30, Siphon Life à 40.',
    },
    {
      niveaux: '40-60',
      spe: 'Affliction',
      objectif: 'Felsteed à 40, Inferno à 50. Shadow Mastery finie à 58.',
    },
    {
      niveaux: '60',
      spe: 'Affliction raid (35/11/5) ou Démonologie (2/31/18) ou Destruction (14/4/33)',
      objectif: 'Respec, cap de toucher, pré-raid de Couture, Dreadsteed.',
    },
  ],
  conseilsRace:
    "À l'Alliance, seuls Humain et Gnome peuvent être démonistes. Humain par défaut : Ruthless donne 1 % de critique à tous tes sorts et Will to Survive retire les étourdissements. Gnome : Eureka! renforce les dégâts directs (Shadow Bolt) mais pas les DoTs, donc il est faible en Affliction et meilleur en Destruction ou Démonologie ; Expansive Mind ajoute 5 % de mana et Escape Artist casse les ralentissements. L'écart est petit : prends le look qui te plaît.",

  arbres: [
    {
      id: 'affliction',
      name: 'Affliction',
      tiers: [
        [
          t('Improved Life Tap', 2, 'spell_shadow_burningspirit'),
          t('Suppression', 5, 'spell_shadow_unsummonbuilding'),
          t('Improved Corruption', 5, 'spell_shadow_abominationexplosion'),
        ],
        [
          t('Grim Reach', 2, 'spell_shadow_callofbone'),
          t('Soul Harvest', 2, 'inv_elemental_primal_shadow'),
          t('Improved Drains', 3, 'spell_shadow_haunting'),
        ],
        [
          t('Improved Bane of Agony', 2, 'spell_shadow_curseofsargeras'),
          t('Fel Concentration', 3, 'spell_shadow_fingerofdeath'),
          t('Amplify Curse', 1, 'spell_shadow_contagion'),
          t('Pandemic', 3, 'spell_shadow_unstableaffliction_2'),
        ],
        [
          t('Malevolence', 5, 'spell_shadow_focusedpower'),
          t('Nightfall', 2, 'spell_shadow_twilight'),
          t('Curse of Exhaustion', 1, 'spell_shadow_grimward'),
        ],
        [
          t('Siphon Life', 1, 'spell_shadow_requiem'),
          t('Soul Siphon', 3, 'spell_shadow_lifedrain02'),
        ],
        [t('Shadow Mastery', 5, 'spell_shadow_shadetruesight')],
        [t('Wrack', 1, 'ability_deathknight_hemorrhagicfever')],
      ],
    },
    {
      id: 'demonologie',
      name: 'Démonologie',
      tiers: [
        [
          t('Improved Health Funnel', 2, 'spell_shadow_lifedrain'),
          t('Improved Imp', 3, 'spell_shadow_summonimp'),
          t('Demonic Embrace', 5, 'spell_shadow_metamorphosis'),
          t('Unholy Power', 5, 'spell_shadow_shadowworddominate'),
        ],
        [
          t('Demonic Aegis', 2, 'spell_shadow_ragingscream'),
          t('Improved Voidwalker', 3, 'spell_shadow_summonvoidwalker'),
          t('Fel Vitality', 3, 'spell_shadow_demonictactics'),
          t('Demonic Energies', 2, 'spell_shadow_felmending'),
        ],
        [
          t('Improved Sayaad', 3, 'ability_warlock_randomizesuccubusincubus'),
          t('Demonic Sacrifice', 1, 'spell_shadow_psychicscream'),
          t('Master Summoner', 2, 'spell_shadow_impphaseshift'),
        ],
        [
          t('Decimation', 2, 'spell_fire_fireball02'),
          t('Fel Domination', 1, 'spell_nature_removecurse'),
          t('Demonic Brand', 3, 'ability_demonhunter_chaoticimprint_fire'),
        ],
        [
          t('Improved Felhunter', 3, 'spell_shadow_summonfelhunter'),
          t('Soul Link', 1, 'spell_shadow_gathershadows'),
          t('Demonic Knowledge', 3, 'spell_shadow_improvedvampiricembrace'),
        ],
        [t('Master Demonologist', 5, 'spell_shadow_shadowpact')],
        [t('Demonic Pact', 1, 'inv_ability_soulharvesterwarlock_demonicsoul')],
      ],
    },
    {
      id: 'destruction',
      name: 'Destruction',
      tiers: [
        [
          t('Destructive Reach', 2, 'spell_shadow_corpseexplode'),
          t('Improved Shadow Bolt', 5, 'spell_shadow_shadowbolt'),
          t('Bane', 5, 'spell_shadow_deathpact'),
        ],
        [
          t('Molten Skin', 5, 'ability_mage_moltenarmor'),
          t('Cataclysm', 3, 'spell_fire_windsofwoe'),
          t('Aftermath', 5, 'spell_fire_fire'),
        ],
        [
          t('Ruin', 5, 'spell_shadow_shadowwordpain'),
          t('Shadowburn', 1, 'spell_shadow_scourgebuild'),
        ],
        [
          t('Intensity', 3, 'spell_fire_lavaspawn'),
          t('Agonizing Flames', 3, 'spell_fire_soulburn'),
          t('Conflagrate', 1, 'spell_fire_fireball'),
        ],
        [
          t('Pyroclasm', 2, 'spell_fire_volcano'),
          t('Bane of Havoc', 1, 'ability_warlock_baneofhavoc'),
          t('Fire and Brimstone', 3, 'spell_fire_meteorstorm'),
        ],
        [t('Shadow and Flame', 5, 'spell_fire_playingwithfire')],
        [t('Incinerate', 1, 'spell_fire_burnout')],
      ],
    },
  ],

  builds: [
    {
      titre: 'Niveaux 10-60 : Affliction leveling (39/12/0)',
      intro:
        "Le build de leveling Drain Life : Corruption instantanée d'abord, puis Suppression, Unholy Power pour le démon et les talents de drain. Pas de Wrack ni de Demonic Sacrifice : respec au 60.",
      source: {
        nom: 'timesaver.gg, Warlock leveling',
        url: 'https://timesaver.gg/guides/wow-forever/warlock/leveling',
      },
      etapes: [
        { levels: '10-14', picks: [{ talent: 'Improved Corruption', points: 5 }] },
        { levels: '15-18', picks: [{ talent: 'Suppression', points: 4 }] },
        { levels: '19-23', picks: [{ talent: 'Unholy Power', points: 5 }] },
        { levels: '24-25', picks: [{ talent: 'Demonic Energies', points: 2 }] },
        { levels: '26-27', picks: [{ talent: 'Improved Life Tap', points: 2 }] },
        { levels: '28-30', picks: [{ talent: 'Improved Drains', points: 3 }] },
        { levels: '31-33', picks: [{ talent: 'Fel Concentration', points: 3 }] },
        { levels: '34-36', picks: [{ talent: 'Pandemic', points: 3 }] },
        { levels: '37-39', picks: [{ talent: 'Soul Siphon', points: 3 }] },
        { levels: '40', picks: [{ talent: 'Siphon Life', points: 1 }] },
        { levels: '41-45', picks: [{ talent: 'Malevolence', points: 5 }] },
        { levels: '46-47', picks: [{ talent: 'Improved Bane of Agony', points: 2 }] },
        { levels: '48-49', picks: [{ talent: 'Nightfall', points: 2 }] },
        { levels: '50', picks: [{ talent: 'Suppression', points: 1 }] },
        { levels: '51-53', picks: [{ talent: 'Fel Vitality', points: 3 }] },
        { levels: '54-58', picks: [{ talent: 'Shadow Mastery', points: 5 }] },
        { levels: '59-60', picks: [{ talent: 'Master Summoner', points: 2 }] },
      ],
    },
    {
      titre: 'Niveau 60 : Affliction raid (35/11/5)',
      intro:
        "Imp sacrifié (Demonic Sacrifice, +15 % de dégâts d'Ombre), Corruption, Bane of Agony et Siphon Life entretenus, puis Wrack en canalisation. Le choix raid de timesaver.",
      source: {
        nom: 'timesaver.gg, Affliction Warlock',
        url: 'https://timesaver.gg/guides/wow-forever/warlock/affliction',
      },
      etapes: [
        {
          levels: '60',
          note: 'respec complet au 60, rangée par rangée',
          picks: [
            { talent: 'Improved Life Tap', points: 2 },
            { talent: 'Suppression', points: 5 },
            { talent: 'Improved Corruption', points: 5 },
            { talent: 'Improved Bane of Agony', points: 2 },
            { talent: 'Amplify Curse', points: 1 },
            { talent: 'Pandemic', points: 3 },
            { talent: 'Malevolence', points: 5 },
            { talent: 'Nightfall', points: 2 },
            { talent: 'Siphon Life', points: 1 },
            { talent: 'Soul Siphon', points: 3 },
            { talent: 'Shadow Mastery', points: 5 },
            { talent: 'Wrack', points: 1 },
            { talent: 'Demonic Embrace', points: 5 },
            { talent: 'Demonic Aegis', points: 2 },
            { talent: 'Fel Vitality', points: 3 },
            { talent: 'Demonic Sacrifice', points: 1 },
            { talent: 'Improved Shadow Bolt', points: 5 },
          ],
        },
      ],
    },
    {
      titre: 'Niveau 60 : Affliction donjons (30/0/21)',
      intro:
        "Démon sorti, Shadow Bolt en remplissage à l'arrêt et Shadowburn en mouvement : tu ne peux pas canaliser Wrack en bougeant.",
      source: {
        nom: 'timesaver.gg, Affliction Warlock',
        url: 'https://timesaver.gg/guides/wow-forever/warlock/affliction',
      },
      etapes: [
        {
          levels: '60',
          note: 'respec complet au 60, rangée par rangée',
          picks: [
            { talent: 'Improved Life Tap', points: 2 },
            { talent: 'Suppression', points: 5 },
            { talent: 'Improved Corruption', points: 5 },
            { talent: 'Improved Bane of Agony', points: 1 },
            { talent: 'Amplify Curse', points: 1 },
            { talent: 'Pandemic', points: 3 },
            { talent: 'Malevolence', points: 5 },
            { talent: 'Nightfall', points: 2 },
            { talent: 'Siphon Life', points: 1 },
            { talent: 'Shadow Mastery', points: 5 },
            { talent: 'Improved Shadow Bolt', points: 5 },
            { talent: 'Bane', points: 5 },
            { talent: 'Cataclysm', points: 2 },
            { talent: 'Ruin', points: 5 },
            { talent: 'Shadowburn', points: 1 },
            { talent: 'Agonizing Flames', points: 3 },
          ],
        },
      ],
    },
    {
      titre: 'Niveau 60 : Démonologie raid et donjons (2/31/18)',
      intro:
        "Sacrifie le Sayaad (+15 % de dégâts de Feu), puis invoque l'Imp : Demonic Pact garde le bonus. Searing Pain en remplissage. Avec 1/5 Suppression, il faut 16 % de toucher en équipement sur un boss de raid, et Corruption n'est pas instantanée.",
      source: {
        nom: 'timesaver.gg, Demonology Warlock',
        url: 'https://timesaver.gg/guides/wow-forever/warlock/demonology',
      },
      etapes: [
        {
          levels: '60',
          note: 'respec complet au 60, rangée par rangée',
          picks: [
            { talent: 'Suppression', points: 1 },
            { talent: 'Improved Corruption', points: 1 },
            { talent: 'Improved Imp', points: 3 },
            { talent: 'Unholy Power', points: 5 },
            { talent: 'Fel Vitality', points: 3 },
            { talent: 'Demonic Energies', points: 2 },
            { talent: 'Demonic Sacrifice', points: 1 },
            { talent: 'Master Summoner', points: 2 },
            { talent: 'Decimation', points: 2 },
            { talent: 'Demonic Brand', points: 3 },
            { talent: 'Soul Link', points: 1 },
            { talent: 'Demonic Knowledge', points: 3 },
            { talent: 'Master Demonologist', points: 5 },
            { talent: 'Demonic Pact', points: 1 },
            { talent: 'Bane', points: 5 },
            { talent: 'Aftermath', points: 5 },
            { talent: 'Ruin', points: 5 },
            { talent: 'Agonizing Flames', points: 3 },
          ],
        },
      ],
    },
    {
      titre: 'Niveau 60 : Destruction raid (14/4/33)',
      intro:
        "Destruction jusqu'à Incinerate avec Shadow and Flame 5/5. En donjon, timesaver déplace 2 points de Suppression (3/5) vers Improved Corruption (5/5) pour une Corruption instantanée.",
      source: {
        nom: 'timesaver.gg, Destruction Warlock',
        url: 'https://timesaver.gg/guides/wow-forever/warlock/destruction',
      },
      etapes: [
        {
          levels: '60',
          note: 'respec complet au 60, rangée par rangée',
          picks: [
            { talent: 'Improved Life Tap', points: 2 },
            { talent: 'Suppression', points: 5 },
            { talent: 'Improved Corruption', points: 3 },
            { talent: 'Amplify Curse', points: 1 },
            { talent: 'Pandemic', points: 3 },
            { talent: 'Unholy Power', points: 4 },
            { talent: 'Bane', points: 5 },
            { talent: 'Cataclysm', points: 3 },
            { talent: 'Aftermath', points: 5 },
            { talent: 'Ruin', points: 5 },
            { talent: 'Shadowburn', points: 1 },
            { talent: 'Agonizing Flames', points: 3 },
            { talent: 'Conflagrate', points: 1 },
            { talent: 'Bane of Havoc', points: 1 },
            { talent: 'Fire and Brimstone', points: 3 },
            { talent: 'Shadow and Flame', points: 5 },
            { talent: 'Incinerate', points: 1 },
          ],
        },
      ],
    },
  ],

  paliers: [
    {
      niveaux: '1-9',
      sorts:
        '4 : Corruption, Curse of Weakness. 6 : Shadow Bolt (rang), Life Tap. 8 : Bane of Agony, Fear.',
      utiliser:
        'Imp devant, Corruption puis Shadow Bolt. Life Tap quand tu as de la vie en trop. Achève à la baguette.',
      achats:
        'Chaque rang au maître de classe tous les 2 niveaux. Une baguette dès que possible (quête ou Enchantement).',
    },
    {
      niveaux: '10-18',
      sorts:
        '10 : Demon Skin, Immolate, Drain Soul, Create Healthstone. 12 : Health Funnel. 14 : Drain Life, Curse of Recklessness. 16 : Unending Breath. 18 : Create Soulstone, Searing Pain.',
      utiliser:
        'Voidwalker pour tenir le monstre. Deux monstres : DoT et Fear sur le premier, démon sur le second. Drain Soul rang 1 pour achever et gagner un Soul Shard.',
      achats: 'Quête du Voidwalker à 10 (Gakin the Darkbinder, Stormwind). Rangs au maître.',
    },
    {
      niveaux: '20-28',
      sorts:
        '20 : Ritual of Summoning, Demon Armor, Rain of Fire, Curse of the Elements, Sayaad. 22 : Eye of Kilrogg. 24 : Drain Mana, Sense Demons. 26 : Detect Invisibility, Curse of Tongues. 28 : Banish, Create Firestone.',
      utiliser:
        "Sayaad (Succubus ou Incubus) : ton démon de 20 à 60 selon timesaver. Demon Armor remplace Demon Skin. Ritual of Summoning : seule invocation du jeu, les Meeting Stones n'invoquent pas.",
      achats:
        'Quête du Sayaad à 20 (Gakin the Darkbinder, Stormwind). Sac à Soul Shards : repère Classic, à confirmer.',
    },
    {
      niveaux: '30-38',
      sorts:
        '30 : Drain Life rang 3, Subjugate Demon (ancien Enslave Demon), Hellfire. 32 : Shadow Ward. 36 : Create Spellstone. 38 : Siphon Life (rang du talent).',
      utiliser:
        'Drain Life devient ton remplissage à la place de la baguette. Hellfire dans un groupe de monstres (il te brûle aussi). Spellstone sur ton arme en Affliction ou Démonologie.',
      achats: 'Quête du Felhunter à 30 (mêmes maîtres que pour le Sayaad).',
    },
    {
      niveaux: '40-48',
      sorts: '40 : Howl of Terror, Felsteed. 42 : Death Coil. 48 : Soul Fire.',
      utiliser:
        'Siphon Life sur chaque monstre qui vit assez longtemps : Soul Siphon renforce Drain Life pour chaque DoT posé.',
      achats:
        'Felsteed (monture) à 40 auprès de ton maître de classe en capitale. Le prix est un repère Classic, à confirmer.',
    },
    {
      niveaux: '50-60',
      sorts: "50 : quête de l'Inferno. 60 : Bane of Doom, Portal of Summoning, Ritual of Doom.",
      utiliser:
        'Bane of Doom sur une cible qui vit encore au moins une minute, sinon Bane of Agony. Au 60, respec pour le raid.',
      achats:
        "Quête de l'Inferno (Niby the Almighty, Gangrebois). Au total environ 106 po de sorts au maître jusqu'au 60, aux prix de Classic (classicwowforever).",
    },
  ],
  quetes: [
    {
      niveau: '1',
      quete: 'Imp',
      detail:
        'Quête de la zone de départ : Northshire Valley (Humain) ou Coldridge Valley (Gnome).',
    },
    {
      niveau: '10',
      quete: 'Voidwalker',
      detail: 'Gakin the Darkbinder, Stormwind. Il tient mieux un deuxième monstre que l’Imp.',
    },
    {
      niveau: '20',
      quete: 'Sayaad (Succubus ou Incubus)',
      detail: "Gakin the Darkbinder, Stormwind. L'Incubus est une invocation à part dans Forever.",
    },
    {
      niveau: '30',
      quete: 'Felhunter',
      detail: 'Mêmes maîtres que la quête du Sayaad. Spell Lock et Devour Magic.',
    },
    {
      niveau: '40',
      quete: 'Felsteed',
      detail:
        "Ton maître de classe en capitale. Le 8 décembre, Blizzard a corrigé des démonistes qui n'apprenaient pas la monte Apprentice avec cette monture : monte dessus pour la recevoir.",
    },
    { niveau: '50', quete: 'Inferno', detail: 'Niby the Almighty, Gangrebois (Felwood).' },
    {
      niveau: '60',
      quete: 'Dreadsteed of Xoroth',
      detail:
        "Chaîne de Mor'zul Bloodbringer (Burning Steppes) : composants du rituel, une étape à Scholomance, rituel final à Dire Maul Ouest. Elle apprend Journeyman Riding depuis le 25 novembre ; si tu l'as finie avant, Ursula Deline (Slaughtered Lamb, Stormwind) te l'apprend gratuitement. Étapes détaillées et coûts : repère Classic, à confirmer.",
    },
  ],

  rotations: [
    {
      titre: 'Solo Affliction (leveling)',
      etapes: [
        'Envoie ton démon sur la cible.',
        'Corruption sur chaque monstre (instantanée avec 5/5 Improved Corruption).',
        'Bane of Agony si le monstre vit plus de 24 secondes.',
        'Immolate au début si le monstre vit plus de 8 secondes ; Siphon Life dès que tu l’as.',
        'Avant 30 : baguette. À partir de 30 : Drain Life en remplissage.',
        'Achève à la baguette : ne lance pas une canalisation pour les derniers points de vie.',
        'Life Tap quand le mana est bas et la vie haute.',
      ],
      note: 'Un monstre presque mort ne mérite pas tous tes DoTs : baguette. Démon mort au début : réinvoque-le plutôt que Health Funnel.',
    },
    {
      titre: 'Deux monstres (Fear)',
      etapes: [
        'DoTs sur le premier, puis Fear.',
        'Démon sur le second, DoTs dessus aussi.',
        'Tue le second avec ton remplissage ; refais Fear sur le premier quand il revient.',
        'Le second mort, envoie le démon sur le premier et finis-le.',
      ],
      note: 'Les ticks de DoT cassent rarement Fear, un Shadow Bolt souvent. Un monstre en fuite peut amener un autre groupe.',
    },
    {
      titre: 'Groupe de monstres (AoE)',
      etapes: [
        'Démon devant, ou le tank qui tient le groupe en donjon.',
        'Corruption, Bane of Agony et Siphon Life sur ceux qui vivront longtemps.',
        'Hellfire au milieu du groupe : surveille ta vie, il te brûle aussi.',
        'Tu ne peux pas rester dedans : Rain of Fire.',
      ],
    },
    {
      titre: 'Raid Affliction (35/11/5)',
      etapes: [
        'Imp sacrifié (Demonic Sacrifice) avant le combat.',
        'Bane of Agony, puis ta malédiction de raid, puis Corruption et Siphon Life, chacun rafraîchi à la fin.',
        'Shadow Bolt instantané quand Shadow Trance (Nightfall) se déclenche.',
        'Wrack en canalisation : Corruption, Bane of Agony et Siphon Life tiquent deux fois plus vite pendant ce temps.',
        'Life Tap après une canalisation complète si le mana manque ; Drain Life dans les trous.',
      ],
      note: 'Les trois DoTs doivent être posés avant Wrack. Wrack a changé le 10 novembre : chiffres exacts à vérifier en jeu.',
    },
    {
      titre: 'Démonologie au 60 (2/31/18)',
      etapes: [
        'Sayaad sacrifié, puis Imp invoqué (Demonic Pact garde le bonus).',
        'Ton Bane : Bane of Doom s’il reste au moins une minute, sinon Bane of Agony.',
        'Ta malédiction de raid.',
        'Searing Pain quand Demonic Brand n’est plus sur la cible.',
        'Immolate, puis Corruption.',
        'Life Tap dans le trou avant un rafraîchissement.',
        'Remplissage : Searing Pain (timesaver) ou Shadow Bolt selon la page.',
      ],
      note: 'Réinvoquer le démon sacrifié annule le bonus. Ton démon actuel est étourdi pendant une invocation : change de démon avant le pull.',
    },
    {
      titre: 'Destruction au 60 (14/4/33)',
      etapes: [
        'Ton Bane (Doom ou Agony), puis ta malédiction.',
        'Immolate, puis Corruption, chacun rafraîchi à la fin.',
        'Conflagrate et Shadowburn dès qu’ils sont prêts.',
        'Life Tap dans le trou avant un rafraîchissement si le mana manque.',
        'Incinerate dans tous les autres trous (25 % de plus sur une cible sous Immolate).',
      ],
      note: 'Deux cibles : Bane of Havoc sur la seconde. 3 ou plus : Bane of Havoc sur une, puis Hellfire. Avec Shadow and Flame 5/5, Conflagrate ne consomme plus Immolate.',
    },
  ],
  stats: [
    {
      contexte: 'Leveling (toutes spés)',
      ordre:
        'Puissance des sorts, Intelligence et Esprit. L’Esprit n’est pas perdu : Life Tap en profite dans Forever.',
    },
    {
      contexte: 'Affliction au 60',
      ordre:
        'Puissance des sorts / dégâts d’Ombre > Toucher (12 % en équipement avec 5/5 Suppression) > Critique > Hâte > Spell Pierce > Intelligence > Esprit',
    },
    {
      contexte: 'Démonologie au 60',
      ordre:
        'Puissance des sorts / dégâts d’Ombre ou de Feu > Toucher (17 % moins tes points de Suppression, donc 16 % en 2/31/18) > Critique > Hâte > Spell Pierce > Intelligence > Endurance > Esprit',
    },
    {
      contexte: 'Destruction au 60',
      ordre:
        'Puissance des sorts / dégâts de Feu > Toucher (12 % en équipement) > Critique > Hâte > Spell Pierce > Intelligence > Esprit > Endurance',
    },
    {
      contexte: 'Consommables au 60',
      ordre:
        'Flask of Supreme Power, Greater Arcane Elixir, Brilliant Wizard Oil (cumulable avec Firestone ou Spellstone sur l’arme).',
    },
  ],

  stuff: [
    {
      tranche: 'Niveau 10',
      pieces: [
        { emplacement: 'Dos', objet: "Forest Oracle's Cloak — quête « Teldrassil » (Teldrassil)" },
        {
          emplacement: 'Torse',
          objet: 'Apprentice Wizard\'s Gown — quête « WANTED: "Hogger" » (Elwynn Forest)',
        },
        {
          emplacement: 'Poignets',
          objet: 'Windsong Bangles — quête « Breaking the Breaker » (Zephras Isle)',
        },
        {
          emplacement: 'Mains',
          objet: 'Broken Cultist Gloves — quête « Desperate Times » (Zephras Isle)',
        },
        {
          emplacement: 'Taille',
          objet: 'Sash of Sorrow — quête « Avenged Tenfold » (Zephras Isle)',
        },
        {
          emplacement: 'Jambes',
          objet: "Rancher's Trousers — quête « Protecting the Herd » (Dun Morogh)",
        },
        {
          emplacement: 'Pieds',
          objet: 'Empyrean Shoes — quête « Confront Lorthuna » (Zephras Isle)',
        },
        {
          emplacement: 'Main droite',
          objet: "Apprentice's Spellstaff — quête « Rare Books » (Elwynn Forest)",
        },
        {
          emplacement: 'Baguette',
          objet: 'Dowsing Rod — quête « A Magical Affront » (Zephras Isle)',
        },
      ],
    },
    {
      tranche: 'Niveau 15',
      pieces: [
        { emplacement: 'Cou', objet: 'Ephemeral Choker — The Hall of Thanes: Faldrim Anvilmar' },
        {
          emplacement: 'Dos',
          objet: 'Cloak of the Honored Guest — quête « Exploring the Alliance » (Stormwind City)',
        },
        {
          emplacement: 'Torse',
          objet: 'Robes of the Disgraced Thane — The Hall of Thanes: Durgen Dirgehammer',
        },
        {
          emplacement: 'Poignets',
          objet: 'Aetherwisp Bracers — The Hall of Thanes: Faldrim Anvilmar',
        },
        {
          emplacement: 'Mains',
          objet: "Tomb Robber's Gloves — quête « Important Heirlooms » (The Hall of Thanes)",
        },
        {
          emplacement: 'Taille',
          objet: "Captain Sander's Sash — quête « Captain Sander's Hidden Treasure » (Westfall)",
        },
        {
          emplacement: 'Jambes',
          objet: "Leggings of the People's Militia — quête « Red Leather Bandanas » (Westfall)",
        },
        {
          emplacement: 'Pieds',
          objet: 'Empyrean Shoes — quête « Confront Lorthuna » (Zephras Isle)',
        },
        { emplacement: 'Main droite', objet: 'Fang of Magmatus — The Hall of Thanes: Magmatus' },
        {
          emplacement: 'Main gauche',
          objet: 'Dwarven Tome — quête « Important Heirlooms » (The Hall of Thanes)',
        },
        {
          emplacement: 'Baguette',
          objet: 'Deepblaze — quête « Old Ironforge Incursion » (The Hall of Thanes)',
        },
      ],
    },
    {
      tranche: 'Niveau 20',
      pieces: [
        { emplacement: 'Tête', objet: 'Shadow Circlet — Couture' },
        {
          emplacement: 'Cou',
          objet: 'Tarnished Locket — quête « Remember That I Love You » (Duskwood)',
        },
        {
          emplacement: 'Épaules',
          objet: 'Slime-encrusted Pads — Wailing Caverns: Mutanus the Devourer',
        },
        { emplacement: 'Dos', objet: 'Sporid Cape — Wailing Caverns: Verdan the Everliving' },
        {
          emplacement: 'Torse',
          objet: 'Robes of the Disgraced Thane — The Hall of Thanes: Durgen Dirgehammer',
        },
        {
          emplacement: 'Poignets',
          objet: 'Aetherwisp Bracers — The Hall of Thanes: Faldrim Anvilmar',
        },
        { emplacement: 'Mains', objet: 'Serpent Gloves — Wailing Caverns: Lord Serpentis' },
        { emplacement: 'Taille', objet: 'Slither Cord — Wailing Caverns: Lord Pythas' },
        {
          emplacement: 'Jambes',
          objet: 'Scarab Trousers — quête « Escape Through Stealth » (Darkshore)',
        },
        {
          emplacement: 'Pieds',
          objet: 'Empyrean Shoes — quête « Confront Lorthuna » (Zephras Isle)',
        },
        {
          emplacement: 'Doigt',
          objet: "Minor Channeling Ring — quête « WANTED: Chok'sul » (Loch Modan)",
        },
        { emplacement: 'Doigt', objet: 'Lavishly Jeweled Ring — The Deadmines: Gilnid' },
        { emplacement: 'Bijou', objet: "Lookie's Spyglass — The Deadmines: Cookie" },
        {
          emplacement: 'Main droite',
          objet: 'Emberstone Staff — The Deadmines: Captain Greenskin',
        },
        { emplacement: 'Baguette', objet: "Cookie's Stirring Rod — The Deadmines: Cookie" },
      ],
    },
    {
      tranche: 'Niveau 25',
      pieces: [
        {
          emplacement: 'Tête',
          objet: "Blindwatcher's Sight — Shadowfang Keep: Odo the Blindwatcher",
        },
        {
          emplacement: 'Cou',
          objet: 'Tarnished Locket — quête « Remember That I Love You » (Duskwood)',
        },
        { emplacement: 'Épaules', objet: 'Feline Mantle — Shadowfang Keep: Wolf Master Nandos' },
        { emplacement: 'Dos', objet: 'Thornweaver Drape — Razorfen Kraul: Roogug' },
        {
          emplacement: 'Torse',
          objet: 'Robes of the Disgraced Thane — The Hall of Thanes: Durgen Dirgehammer',
        },
        {
          emplacement: 'Poignets',
          objet: 'Aetherwisp Bracers — The Hall of Thanes: Faldrim Anvilmar',
        },
        { emplacement: 'Mains', objet: 'Serpent Gloves — Wailing Caverns: Lord Serpentis' },
        { emplacement: 'Taille', objet: 'Belt of Arugal — Shadowfang Keep: Archmage Arugal' },
        {
          emplacement: 'Jambes',
          objet: 'Gaze Dreamer Pants — Blackfathom Deeps: Twilight Lord Kelris',
        },
        {
          emplacement: 'Pieds',
          objet: "Incinerator's Boots — quête « WANTED: Incinerator Gar'im » (Redridge Mountains)",
        },
        { emplacement: 'Doigt', objet: 'Dark Horde Band — The Stockade: Targorr the Dread' },
        {
          emplacement: 'Doigt',
          objet: "Minor Channeling Ring — quête « WANTED: Chok'sul » (Loch Modan)",
        },
        {
          emplacement: 'Bijou',
          objet: 'Worgenbane Talisman — Shadowfang Keep: Commander Springvale',
        },
        { emplacement: 'Bijou', objet: "Roogug's Severed Head — Razorfen Kraul: Roogug" },
        {
          emplacement: 'Main droite',
          objet: "Staff of Soran'ruk — quête « The Orb of Soran'ruk »",
        },
        {
          emplacement: 'Baguette',
          objet:
            'Gravestone Scepter — quête « Blackfathom Villainy (Blackfathom Deeps) / (Horde) / · / Quest: Blackfathom Villainy » (Blackfathom Deeps)',
        },
      ],
    },
    {
      tranche: 'Niveau 30',
      pieces: [
        {
          emplacement: 'Tête',
          objet: 'Dread Mage Hat — quête « You Have Served Us Well » (Stormwind City)',
        },
        {
          emplacement: 'Cou',
          objet: "Master Sergeant's Insignia — vendeur Officer Areyn (Stormwind City)",
        },
        {
          emplacement: 'Épaules',
          objet: 'Death Speaker Mantle — Razorfen Kraul: Death Speaker Jargba',
        },
        { emplacement: 'Dos', objet: 'Thornweaver Drape — Razorfen Kraul: Roogug' },
        {
          emplacement: 'Torse',
          objet: "Violet Sorcerer's Robes — City of Dalaran: Arcanic Enigma",
        },
        { emplacement: 'Poignets', objet: 'Spidertank Oilrag — Gnomeregan: Electrocutioner 6000' },
        { emplacement: 'Mains', objet: 'Ephemeral Grips — City of Dalaran: Arcane Anomaly' },
        { emplacement: 'Taille', objet: 'Belt of Arugal — Shadowfang Keep: Archmage Arugal' },
        {
          emplacement: 'Jambes',
          objet: 'Gaze Dreamer Pants — Blackfathom Deeps: Twilight Lord Kelris',
        },
        { emplacement: 'Pieds', objet: 'Glinteye Slippers — Excavation Site: Wetlands: Saltspine' },
        {
          emplacement: 'Doigt',
          objet: 'Ring of Power Regulation — Excavation Site: Wetlands: Relic Guardian',
        },
        {
          emplacement: 'Doigt',
          objet: 'Snake Hoop — quête « Willix the Importer » (Razorfen Kraul)',
        },
        {
          emplacement: 'Bijou',
          objet: 'Worgenbane Talisman — Shadowfang Keep: Commander Springvale',
        },
        { emplacement: 'Bijou', objet: "Roogug's Severed Head — Razorfen Kraul: Roogug" },
        {
          emplacement: 'Main droite',
          objet: 'Swinetusk Shank — Razorfen Kraul: Agathelos the Raging',
        },
        {
          emplacement: 'Main gauche',
          objet: "Raptor's Gaze — Excavation Site: Wetlands: Shadetooth",
        },
        {
          emplacement: 'Baguette',
          objet: 'Wand of Mana Concentration — City of Dalaran: Arcanic Enigma',
        },
      ],
    },
    {
      tranche: 'Niveau 35',
      pieces: [
        {
          emplacement: 'Tête',
          objet: 'Electromagnetic Gigaflux Reactivator — Gnomeregan: Mekgineer Thermaplugg',
        },
        {
          emplacement: 'Cou',
          objet: "Master Sergeant's Insignia — vendeur Officer Areyn (Stormwind City)",
        },
        {
          emplacement: 'Épaules',
          objet: 'Bloodmage Mantle — Scarlet Monastery: Bloodmage Thalnos',
        },
        {
          emplacement: 'Dos',
          objet: 'Brilliant Cloak — quête « Strahnbrad Mystery » (Alterac Mountains)',
        },
        {
          emplacement: 'Torse',
          objet: 'Dustfall Robes — quête « Hints of a New Plague? » (Hillsbrad Foothills)',
        },
        { emplacement: 'Poignets', objet: 'Spidertank Oilrag — Gnomeregan: Electrocutioner 6000' },
        { emplacement: 'Mains', objet: 'Ephemeral Grips — City of Dalaran: Arcane Anomaly' },
        { emplacement: 'Taille', objet: 'Belt of Arugal — Shadowfang Keep: Archmage Arugal' },
        {
          emplacement: 'Jambes',
          objet: 'Gaze Dreamer Pants — Blackfathom Deeps: Twilight Lord Kelris',
        },
        { emplacement: 'Pieds', objet: 'Glinteye Slippers — Excavation Site: Wetlands: Saltspine' },
        {
          emplacement: 'Doigt',
          objet: "Philanthropist's Ring — quête « Greater Friend of the Library »",
        },
        {
          emplacement: 'Doigt',
          objet: 'Ring of Power Regulation — Excavation Site: Wetlands: Relic Guardian',
        },
        {
          emplacement: 'Bijou',
          objet: 'Worgenbane Talisman — Shadowfang Keep: Commander Springvale',
        },
        { emplacement: 'Bijou', objet: "Roogug's Severed Head — Razorfen Kraul: Roogug" },
        { emplacement: 'Main droite', objet: 'Hypnotic Blade — Scarlet Monastery: Arcanist Doan' },
        {
          emplacement: 'Main gauche',
          objet: 'Orb of the Forgotten Seer — Scarlet Monastery: Bloodmage Thalnos',
        },
        {
          emplacement: 'Baguette',
          objet: 'Wand of Mana Concentration — City of Dalaran: Arcanic Enigma',
        },
      ],
    },
    {
      tranche: 'Niveau 40',
      pieces: [
        {
          emplacement: 'Tête',
          objet: 'Electromagnetic Gigaflux Reactivator — Gnomeregan: Mekgineer Thermaplugg',
        },
        {
          emplacement: 'Cou',
          objet: 'Triune Amulet — Scarlet Monastery: High Inquisitor Whitemane',
        },
        {
          emplacement: 'Épaules',
          objet: 'Bloodmage Mantle — Scarlet Monastery: Bloodmage Thalnos',
        },
        {
          emplacement: 'Dos',
          objet: 'Brilliant Cloak — quête « Strahnbrad Mystery » (Alterac Mountains)',
        },
        {
          emplacement: 'Torse',
          objet: 'Robes of the Lich — Razorfen Downs: Amnennar the Coldbringer',
        },
        { emplacement: 'Poignets', objet: 'Spidertank Oilrag — Gnomeregan: Electrocutioner 6000' },
        { emplacement: 'Mains', objet: 'Ephemeral Grips — City of Dalaran: Arcane Anomaly' },
        { emplacement: 'Taille', objet: 'Deathmage Sash — Razorfen Downs: Mordresh Fire Eye' },
        {
          emplacement: 'Jambes',
          objet: "Shadecaster's Leggings — Krol'dok Stronghold: Twilight Commander Zarmok",
        },
        { emplacement: 'Pieds', objet: 'Glinteye Slippers — Excavation Site: Wetlands: Saltspine' },
        {
          emplacement: 'Doigt',
          objet: "Philanthropist's Ring — quête « Greater Friend of the Library »",
        },
        {
          emplacement: 'Doigt',
          objet: 'Purified Ring — quête « Bring the Light » (Razorfen Downs)',
        },
        {
          emplacement: 'Bijou',
          objet: 'Worgenbane Talisman — Shadowfang Keep: Commander Springvale',
        },
        { emplacement: 'Bijou', objet: "Roogug's Severed Head — Razorfen Kraul: Roogug" },
        {
          emplacement: 'Main droite',
          objet: "Shadowlight Athame — Krol'dok Stronghold: Twilight Commander Zarmok",
        },
        {
          emplacement: 'Main gauche',
          objet: "Mordresh's Lifeless Skull — Razorfen Downs: Mordresh Fire Eye",
        },
        { emplacement: 'Baguette', objet: 'White Obsidian Wand — Uldaman: Obsidian Sentinel' },
      ],
    },
    {
      tranche: 'Niveau 45',
      pieces: [
        { emplacement: 'Tête', objet: "Bad Mojo Mask — Zul'Farrak: Shadowpriest Sezz'ziz" },
        {
          emplacement: 'Cou',
          objet: "Talvash's Enhancing Necklace — quête « Restoring the Necklace » (Uldaman)",
        },
        {
          emplacement: 'Épaules',
          objet: 'Bloodmage Mantle — Scarlet Monastery: Bloodmage Thalnos',
        },
        {
          emplacement: 'Dos',
          objet: 'Brilliant Cloak — quête « Strahnbrad Mystery » (Alterac Mountains)',
        },
        { emplacement: 'Torse', objet: 'Acumen Robes — quête « Twisted Evils » (Maraudon)' },
        { emplacement: 'Poignets', objet: 'Spidertank Oilrag — Gnomeregan: Electrocutioner 6000' },
        {
          emplacement: 'Mains',
          objet: 'Prisoner Handwraps — quête « Dunston Checks Out » (Riverglades)',
        },
        { emplacement: 'Taille', objet: 'Satyrmane Sash — Maraudon: Lord Vyletongue' },
        {
          emplacement: 'Jambes',
          objet: "Shadecaster's Leggings — Krol'dok Stronghold: Twilight Commander Zarmok",
        },
        {
          emplacement: 'Pieds',
          objet: 'Southsea Mojo Boots — quête « Southsea Shakedown » (Tanaris)',
        },
        { emplacement: 'Doigt', objet: "Brainlash — Zul'Farrak: Sergeant Bly" },
        {
          emplacement: 'Doigt',
          objet: "Philanthropist's Ring — quête « Greater Friend of the Library »",
        },
        { emplacement: 'Bijou', objet: "Theka's Last Breath — Zul'Farrak: Theka the Martyr" },
        {
          emplacement: 'Bijou',
          objet: "Thunderbrew's Boot Flask — quête « Sweet Amber » (Westfall)",
        },
        {
          emplacement: 'Main droite',
          objet: "Shadowlight Athame — Krol'dok Stronghold: Twilight Commander Zarmok",
        },
        {
          emplacement: 'Main gauche',
          objet: "Mordresh's Lifeless Skull — Razorfen Downs: Mordresh Fire Eye",
        },
        { emplacement: 'Baguette', objet: "Peacekeeper Wand — Zul'Farrak: Ruuzlu" },
      ],
    },
    {
      tranche: 'Niveau 50',
      pieces: [
        { emplacement: 'Tête', objet: "Bad Mojo Mask — Zul'Farrak: Shadowpriest Sezz'ziz" },
        {
          emplacement: 'Cou',
          objet: "Talvash's Enhancing Necklace — quête « Restoring the Necklace » (Uldaman)",
        },
        {
          emplacement: 'Épaules',
          objet: 'Kentic Amice — Blackrock Depths: High Interrogator Gerstahn',
        },
        { emplacement: 'Dos', objet: 'Spritecaster Cape — Blackrock Depths: Houndmaster Grebmar' },
        { emplacement: 'Torse', objet: 'Robes of Servitude — quête « Trolls of a Feather »' },
        { emplacement: 'Poignets', objet: 'Spidertank Oilrag — Gnomeregan: Electrocutioner 6000' },
        {
          emplacement: 'Mains',
          objet: 'Prisoner Handwraps — quête « Dunston Checks Out » (Riverglades)',
        },
        { emplacement: 'Taille', objet: "Ban'thok Sash — Blackrock Depths: Ok'thor the Breaker" },
        {
          emplacement: 'Jambes',
          objet: "Shadecaster's Leggings — Krol'dok Stronghold: Twilight Commander Zarmok",
        },
        {
          emplacement: 'Pieds',
          objet: 'Southsea Mojo Boots — quête « Southsea Shakedown » (Tanaris)',
        },
        { emplacement: 'Doigt', objet: "Cyclopean Band — Blackrock Depths: Ok'thor the Breaker" },
        { emplacement: 'Doigt', objet: "Brainlash — Zul'Farrak: Sergeant Bly" },
        { emplacement: 'Bijou', objet: 'Abyss Shard — quête « Trolls of a Feather »' },
        { emplacement: 'Bijou', objet: "Zarla's Snack Pouch — Alcaz Prison: Blazeroar" },
        { emplacement: 'Main droite', objet: 'Soul Harvester — quête « Trolls of a Feather »' },
        { emplacement: 'Baguette', objet: "Tidesong Wand — Alcaz Prison: Tidemistress Ca'zass" },
      ],
    },
    {
      tranche: 'Niveau 55',
      pieces: [
        { emplacement: 'Tête', objet: 'Crimson Felt Hat — Stratholme: Magistrate Barthilas' },
        {
          emplacement: 'Cou',
          objet: "Talvash's Enhancing Necklace — quête « Restoring the Necklace » (Uldaman)",
        },
        {
          emplacement: 'Épaules',
          objet: 'Kentic Amice — Blackrock Depths: High Interrogator Gerstahn',
        },
        { emplacement: 'Dos', objet: 'Spritecaster Cape — Blackrock Depths: Houndmaster Grebmar' },
        {
          emplacement: 'Torse',
          objet: 'Robes of Dark Summons — Blackmaw Hold: Impaan the Imprisoner',
        },
        {
          emplacement: 'Poignets',
          objet: 'Manacle Cuffs — quête « The Love Potion » (Blackrock Depths)',
        },
        { emplacement: 'Mains', objet: 'Gloves of Shadowy Mist — Dire Maul: Zevrim Thornhoof' },
        { emplacement: 'Taille', objet: "Ban'thok Sash — Blackrock Depths: Ok'thor the Breaker" },
        {
          emplacement: 'Jambes',
          objet: "Shadecaster's Leggings — Krol'dok Stronghold: Twilight Commander Zarmok",
        },
        { emplacement: 'Pieds', objet: 'Omnicast Boots — Blackrock Depths: Golem Lord Argelmach' },
        { emplacement: 'Doigt', objet: 'Ring of Demonic Guile — Dire Maul: Alzzin the Wildshaper' },
        { emplacement: 'Doigt', objet: "Cyclopean Band — Blackrock Depths: Ok'thor the Breaker" },
        { emplacement: 'Bijou', objet: 'Abyss Shard — quête « Trolls of a Feather »' },
        {
          emplacement: 'Bijou',
          objet: 'Cleansed Vilebranch Icon — quête « Saving Sharpbeak » (The Hinterlands)',
        },
        { emplacement: 'Main droite', objet: 'Soul Harvester — quête « Trolls of a Feather »' },
        { emplacement: 'Baguette', objet: "Lethtendris's Wand — Dire Maul: Lethtendris" },
      ],
    },
  ],
  bis60: [
    { emplacement: 'Tête', objet: "Spellweaver's Turban — Blackrock Spire : General Drakkisath" },
    {
      emplacement: 'Cou',
      objet: 'Orb of the Darkmoon — quête « 1200 Tickets - Orb of the Darkmoon »',
    },
    { emplacement: 'Épaules', objet: 'Demonheart Spaulders — Couture (300)' },
    { emplacement: 'Dos', objet: 'Fel Cape — Couture (300) ; Destruction : Shroud of the Exile' },
    {
      emplacement: 'Torse',
      objet: 'Robe of the Void — Couture (295, lié quand ramassé : à fabriquer toi-même)',
    },
    {
      emplacement: 'Poignets',
      objet:
        'Netherpearl Cuffs — Couture (205, lié quand ramassé) ; Démonologie et Destruction : Runecloth Cuffs',
    },
    {
      emplacement: 'Mains',
      objet:
        'Felcloth Gloves — Couture (280) ; Démonologie : Demonheart Gloves ; Destruction : Hands of Power',
    },
    { emplacement: 'Taille', objet: 'Belt of the Archmage — Couture (295)' },
    { emplacement: 'Jambes', objet: 'Demonheart Leggings — Couture (300)' },
    { emplacement: 'Pieds', objet: 'Demonheart Boots — Couture (300)' },
    { emplacement: 'Doigt', objet: 'Rune Band of Wizardry — Blackrock Spire : Lord Valthalak' },
    { emplacement: 'Doigt', objet: "Jereman's Bauble — quête « Return to Jereman » (Mount Hyjal)" },
    { emplacement: 'Bijou', objet: 'Abyss Shard — quête « Trolls of a Feather »' },
    {
      emplacement: 'Bijou',
      objet:
        "Smolderweb's Eye — Blackrock Spire : Mother Smolderweb ; Démonologie et Destruction : Pimgib's Collar",
    },
    { emplacement: 'Main droite', objet: 'Sageblade — Forge (300, lié quand équipé : achète-la)' },
    {
      emplacement: 'Main gauche',
      objet:
        'Book of the Dead — Stratholme : Grand Crusader Dathrohan ; Démonologie et Destruction : Tome of the Lost',
    },
    { emplacement: 'Baguette', objet: 'Torch of Light — Enchantement (300)' },
    {
      emplacement: 'Attention',
      objet:
        "Les pièces Demonheart sont « Unique-Equipped: Artisan's Tier (1) » : une seule à la fois. Garde la meilleure, remplace les autres (ex. Mantle of the Timbermaw, Omnicast Boots). Patrons vendus par Aisarra Nightmeadow (Mount Hyjal).",
    },
  ],

  raid: [
    'Une malédiction et un Bane par démoniste sur la même cible : Bane of Agony (ou Bane of Doom) ne chasse plus ta malédiction. Répartissez les malédictions de raid entre démonistes.',
    "Curse of the Elements augmente maintenant tous les dégâts magiques subis ; Curse of Shadow n'existe plus dans Forever.",
    'Curse of Recklessness, Curse of Weakness et Curse of Tongues restent des malédictions : un seul de ces choix par démoniste et par cible.',
    "Toucher d'abord : 12 % en équipement avec 5/5 Suppression (Affliction, Destruction), 16 % en Démonologie 2/31/18. Un DoT résisté ne fait rien.",
    "Les DoTs peuvent faire des critiques dans Forever : Pandemic augmente leur bonus de critique, d'où le critique juste après le toucher.",
    'Suppression réduit ta menace de 20 % à 5/5 ; le cap reste ton souci principal.',
    "Ritual of Summoning est la seule invocation du jeu (les Meeting Stones n'invoquent pas) : prévois des Soul Shards avant le raid.",
    'Healthstones et Soulstones pour le raid ; les Healthstones soignent 25 % de plus depuis le 8 décembre.',
    'Banish sur les démons et élémentaires, Fear sur les cibles autorisées : repère Classic, à confirmer selon les boss de Barrow Deeps, Hyjal Summit et Onyxia.',
    'Démon : réinvoquer le démon sacrifié annule Demonic Sacrifice, et ton démon actuel est étourdi pendant une invocation : prépare-toi avant le pull.',
  ],

  macros: [
    {
      titre: 'Corruption sur la souris',
      code: '#showtooltip Corruption\n/cast [@mouseover,harm,nodead] Corruption; Corruption',
      note: 'Copie-la pour Bane of Agony et Siphon Life.',
    },
    {
      titre: 'Drain Life sans se couper',
      code: '#showtooltip Drain Life\n/cast [nochanneling:Drain Life] Drain Life',
      note: 'Tu peux spammer la touche sans interrompre la canalisation (method.gg).',
    },
    {
      titre: 'Amplify Curse + Bane of Agony',
      code: '#showtooltip\n/cast Amplify Curse\n/cast Bane of Agony',
      note: 'Pour l’ouverture ou dès qu’Amplify Curse est prêt (method.gg).',
    },
    {
      titre: 'Drain Soul ou Shadowburn',
      code: '#showtooltip\n/cast [mod:shift] Shadowburn; Drain Soul',
      note: 'Drain Soul pour un Soul Shard ; Maj pour Shadowburn.',
    },
    {
      titre: 'Shadow Bolt ou Soul Fire',
      code: '#showtooltip\n/cast [mod:shift] Soul Fire; Shadow Bolt',
    },
    {
      titre: 'Immolate ou Conflagrate',
      code: '#showtooltip\n/cast [mod:shift] Immolate; Conflagrate',
      note: 'Maj pose Immolate, sinon Conflagrate.',
    },
    {
      titre: 'Life Tap ou Health Funnel',
      code: '#showtooltip\n/cast [mod:shift] Health Funnel; Life Tap',
    },
    {
      titre: 'Pierres',
      code: '#showtooltip\n/cast [mod:shift] Create Soulstone; [mod:ctrl] Create Spellstone; [mod:alt] Create Firestone; Create Healthstone',
      note: 'Pour utiliser une pierre, glisse la pierre elle-même du sac vers ta barre.',
    },
    {
      titre: 'Envoyer le démon et ouvrir',
      code: '#showtooltip Immolate\n/petattack\n/cast Immolate',
      note: 'En Affliction, remplace Immolate par Corruption ; avec Demonic Brand, par Searing Pain.',
    },
    {
      titre: 'Rappeler le démon',
      code: '/petpassive\n/petfollow',
      note: 'Il reste en passif : renvoie-le toi-même ou remets-le en défensif.',
    },
    {
      titre: 'Capacité du démon',
      code: '#showtooltip\n/cast [pet:Felhunter] Spell Lock; [pet:Voidwalker] Sacrifice; [pet:Succubus/Incubus] Seduction',
    },
    {
      titre: 'Spell Lock sur le focus',
      code: '#showtooltip Spell Lock\n/cast [@focus,harm,nodead] Spell Lock; Spell Lock',
      note: 'Cible l’ennemi et tape /focus une fois.',
    },
    {
      titre: 'Fear sur le focus',
      code: '#showtooltip Fear\n/cast [@focus,harm,nodead] Fear; Fear',
    },
    {
      titre: 'Réinvocation rapide',
      code: '#showtooltip\n/cast Fel Domination\n/cast Summon Felhunter',
      note: 'Mets le démon que tu veux.',
    },
  ],
  addons: [
    {
      addon: 'Deadly Boss Mods ou BigWigs',
      pourquoi:
        'Le seul addon conseillé pour le démoniste (method.gg) : alertes et minuteurs de boss. Le fichier Forever ne garantit pas les minuteurs de chaque nouveau boss.',
    },
    {
      addon: 'Questie',
      pourquoi:
        'Donneurs de quêtes, objectifs et rendus sur la carte : utile pour les quêtes de démons.',
    },
    {
      addon: 'ForeverAuras',
      pourquoi:
        'Fork de WeakAuras pour Forever : suivre tes DoTs, Shadow Trance et Soul Shards. Certaines conditions ne marchent plus comme avant.',
    },
    {
      addon: 'Forever Threat',
      pourquoi: 'Fenêtre de menace sur ta cible, utile en Affliction et Destruction.',
    },
    {
      addon: 'Auctionator',
      pourquoi: 'Vendre tissus et objets, acheter Sageblade et les pièces de Couture.',
    },
    { addon: 'Baganator', pourquoi: 'Sacs regroupés et cherchables (demande Syndicator).' },
    { addon: 'Leatrix Plus', pourquoi: 'Petites options de confort.' },
  ],
  metiers:
    "Couture + Enchantement pour monter et pour le raid. La Couture fait la plupart de ton pré-raid (Robe of the Void, Belt of the Archmage, pièces Demonheart, Fel Cape, Felcloth Gloves) ; Robe of the Void et Netherpearl Cuffs sont liées quand ramassées, donc à fabriquer toi-même. L'Enchantement fait tes baguettes à chaque palier, Torch of Light (meilleure baguette), Frozen Heart of the Mountain (bijou lié) et Brilliant Wizard Oil. Au 60, Alchimie à la place de l'Enchantement pour tes Flask of Supreme Power et élixirs. Ingénierie + Couture si tu fais du PvP. Herboristerie + Minage si tu veux juste de l'or. Achète Sageblade plutôt que monter la Forge. Prends Secourisme, Cuisine et Pêche : elles ne prennent pas de place.",

  sources: [
    {
      nom: 'wowclassicforever.info, talents du démoniste',
      url: 'https://wowclassicforever.info/talent/warlock/',
    },
    {
      nom: 'classicwowforever.com, talents du démoniste',
      url: 'https://classicwowforever.com/talents/warlock/',
    },
    {
      nom: 'classicwowforever.com, guide du démoniste',
      url: 'https://classicwowforever.com/class-guides/warlock/',
    },
    { nom: 'timesaver.gg, Warlock guide', url: 'https://timesaver.gg/guides/wow-forever/warlock' },
    {
      nom: 'timesaver.gg, Warlock leveling',
      url: 'https://timesaver.gg/guides/wow-forever/warlock/leveling',
    },
    {
      nom: 'timesaver.gg, Affliction Warlock',
      url: 'https://timesaver.gg/guides/wow-forever/warlock/affliction',
    },
    {
      nom: 'timesaver.gg, Demonology Warlock',
      url: 'https://timesaver.gg/guides/wow-forever/warlock/demonology',
    },
    {
      nom: 'timesaver.gg, Destruction Warlock',
      url: 'https://timesaver.gg/guides/wow-forever/warlock/destruction',
    },
    {
      nom: 'timesaver.gg, Warlock races',
      url: 'https://timesaver.gg/guides/wow-forever/warlock/races',
    },
    {
      nom: 'timesaver.gg, Warlock macros',
      url: 'https://timesaver.gg/guides/wow-forever/warlock/macros',
    },
    {
      nom: 'timesaver.gg, Warlock professions',
      url: 'https://timesaver.gg/guides/wow-forever/warlock/professions',
    },
    {
      nom: 'timesaver.gg, stuff de leveling Affliction',
      url: 'https://timesaver.gg/tools/wow-forever/leveling-gear/warlock/affliction',
    },
    {
      nom: 'timesaver.gg, stuff de leveling Démonologie',
      url: 'https://timesaver.gg/tools/wow-forever/leveling-gear/warlock/demonology',
    },
    {
      nom: 'timesaver.gg, stuff de leveling Destruction',
      url: 'https://timesaver.gg/tools/wow-forever/leveling-gear/warlock/destruction',
    },
    {
      nom: 'method.gg, addons et macros Affliction',
      url: 'https://www.method.gg/wow-forever/class-guides/affliction-warlock/interface-addons-and-macros',
    },
    {
      nom: 'leprestore.com, meilleurs addons Forever',
      url: 'https://leprestore.com/guides/world-of-warcraft-forever/wow-forever-best-addons/',
    },
    {
      nom: 'leprestore.com, monture épique du démoniste',
      url: 'https://leprestore.com/guides/world-of-warcraft-forever/wow-forever-warlock-epic-mount-guide/',
    },
  ],
};
