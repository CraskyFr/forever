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
    'Tu montes en Affliction : Corruption instantanée, ton démon tient le monstre, Connexion pour le mana et Drain de vie pour la vie, donc presque jamais de pause. Au 60, tu respécialises pour le raid : Affliction avec Calvaire, Démonologie avec Pacte démoniaque ou Destruction pour le burst.',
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
        'Marcheur du Vide à 10, Sayaad à 20. Corruption instantanée à 14. Baguette en remplissage.',
    },
    {
      niveaux: '30-40',
      spe: 'Affliction',
      objectif: 'Drain de vie rang 3 remplace la baguette. Felhunter à 30, Siphon de vie à 40.',
    },
    {
      niveaux: '40-60',
      spe: 'Affliction',
      objectif: "Palefroi corrompu à 40, Inferno à 50. Maîtrise de l'ombre finie à 58.",
    },
    {
      niveaux: '60',
      spe: 'Affliction raid (35/11/5) ou Démonologie (2/31/18) ou Destruction (14/4/33)',
      objectif: "Respec, cap de toucher, pré-raid de Couture, Destrier de l'effroi.",
    },
  ],
  conseilsRace:
    "À l'Alliance, seuls Humain et Gnome peuvent être démonistes. Humain par défaut : Ruthless donne 1 % de critique à tous tes sorts et Volonté de survie retire les étourdissements. Gnome : Eureka! renforce les dégâts directs (Trait de l'ombre) mais pas les DoTs, donc il est faible en Affliction et meilleur en Destruction ou Démonologie ; Pensée expansive ajoute 5 % de mana et Maître de l'évasion casse les ralentissements. L'écart est petit : prends le look qui te plaît.",

  arbres: [
    {
      id: 'affliction',
      name: 'Affliction',
      tiers: [
        [
          t('Connexion améliorée', 2, 'spell_shadow_burningspirit'),
          t('Suppression', 5, 'spell_shadow_unsummonbuilding'),
          t('Corruption améliorée', 5, 'spell_shadow_abominationexplosion'),
        ],
        [
          t('Allonge sinistre', 2, 'spell_shadow_callofbone'),
          t("Récolte d'âmes", 2, 'inv_elemental_primal_shadow'),
          t('Improved Drains', 3, 'spell_shadow_haunting'),
        ],
        [
          t('Improved Bane of Agony', 2, 'spell_shadow_curseofsargeras'),
          t('Concentration corrompue', 3, 'spell_shadow_fingerofdeath'),
          t('Malédiction amplifiée', 1, 'spell_shadow_contagion'),
          t('Pandémie', 3, 'spell_shadow_unstableaffliction_2'),
        ],
        [
          t('Malveillance', 5, 'spell_shadow_focusedpower'),
          t('Crépuscule', 2, 'spell_shadow_twilight'),
          t('Malédiction de fatigue', 1, 'spell_shadow_grimward'),
        ],
        [
          t('Siphon de vie', 1, 'spell_shadow_requiem'),
          t("Siphon d'âme", 3, 'spell_shadow_lifedrain02'),
        ],
        [t("Maîtrise de l'ombre", 5, 'spell_shadow_shadetruesight')],
        [t('Calvaire', 1, 'ability_deathknight_hemorrhagicfever')],
      ],
    },
    {
      id: 'demonologie',
      name: 'Démonologie',
      tiers: [
        [
          t('Captation de vie améliorée', 2, 'spell_shadow_lifedrain'),
          t('Diablotin amélioré', 3, 'spell_shadow_summonimp'),
          t('Baiser démoniaque', 5, 'spell_shadow_metamorphosis'),
          t('Puissance impie', 5, 'spell_shadow_shadowworddominate'),
        ],
        [
          t('Égide démoniaque', 2, 'spell_shadow_ragingscream'),
          t('Marcheur du Vide amélioré', 3, 'spell_shadow_summonvoidwalker'),
          t('Fel Vitality', 3, 'spell_shadow_demonictactics'),
          t('Demonic Energies', 2, 'spell_shadow_felmending'),
        ],
        [
          t('Sayaad amélioré', 3, 'ability_warlock_randomizesuccubusincubus'),
          t('Sacrifice démoniaque', 1, 'spell_shadow_psychicscream'),
          t('Maître invocateur', 2, 'spell_shadow_impphaseshift'),
        ],
        [
          t('Décimation', 2, 'spell_fire_fireball02'),
          t('Domination corrompue', 1, 'spell_nature_removecurse'),
          t('Demonic Brand', 3, 'ability_demonhunter_chaoticimprint_fire'),
        ],
        [
          t('Improved Felhunter', 3, 'spell_shadow_summonfelhunter'),
          t('Lien spirituel', 1, 'spell_shadow_gathershadows'),
          t('Connaissance démoniaque', 3, 'spell_shadow_improvedvampiricembrace'),
        ],
        [t('Maître démonologue', 5, 'spell_shadow_shadowpact')],
        [t('Pacte démoniaque', 1, 'inv_ability_soulharvesterwarlock_demonicsoul')],
      ],
    },
    {
      id: 'destruction',
      name: 'Destruction',
      tiers: [
        [
          t('Allonge de destruction', 2, 'spell_shadow_corpseexplode'),
          t("Trait de l'ombre amélioré", 5, 'spell_shadow_shadowbolt'),
          t('Fléau', 5, 'spell_shadow_deathpact'),
        ],
        [
          t('Molten Skin', 5, 'ability_mage_moltenarmor'),
          t('Cataclysme', 3, 'spell_fire_windsofwoe'),
          t('Conséquences', 5, 'spell_fire_fire'),
        ],
        [
          t('Ruine', 5, 'spell_shadow_shadowwordpain'),
          t("Brûlure de l'ombre", 1, 'spell_shadow_scourgebuild'),
        ],
        [
          t('Intensité', 3, 'spell_fire_lavaspawn'),
          t('Flammes déchirantes', 3, 'spell_fire_soulburn'),
          t('Conflagration', 1, 'spell_fire_fireball'),
        ],
        [
          t('Pyroclasme', 2, 'spell_fire_volcano'),
          t('Bane of Havoc', 1, 'ability_warlock_baneofhavoc'),
          t('Feu et soufre', 3, 'spell_fire_meteorstorm'),
        ],
        [t('Ombre et flammes', 5, 'spell_fire_playingwithfire')],
        [t('Incinérer', 1, 'spell_fire_burnout')],
      ],
    },
  ],

  builds: [
    {
      titre: 'Niveaux 10-60 : Affliction leveling (39/12/0)',
      intro:
        "Le build de leveling Drain de vie : Corruption instantanée d'abord, puis Suppression, Puissance impie pour le démon et les talents de drain. Pas de Calvaire ni de Sacrifice démoniaque : respec au 60.",
      source: {
        nom: 'timesaver.gg, Warlock leveling',
        url: 'https://timesaver.gg/guides/wow-forever/warlock/leveling',
      },
      etapes: [
        { levels: '10-14', picks: [{ talent: 'Corruption améliorée', points: 5 }] },
        { levels: '15-18', picks: [{ talent: 'Suppression', points: 4 }] },
        { levels: '19-23', picks: [{ talent: 'Puissance impie', points: 5 }] },
        { levels: '24-25', picks: [{ talent: 'Demonic Energies', points: 2 }] },
        { levels: '26-27', picks: [{ talent: 'Connexion améliorée', points: 2 }] },
        { levels: '28-30', picks: [{ talent: 'Improved Drains', points: 3 }] },
        { levels: '31-33', picks: [{ talent: 'Concentration corrompue', points: 3 }] },
        { levels: '34-36', picks: [{ talent: 'Pandémie', points: 3 }] },
        { levels: '37-39', picks: [{ talent: "Siphon d'âme", points: 3 }] },
        { levels: '40', picks: [{ talent: 'Siphon de vie', points: 1 }] },
        { levels: '41-45', picks: [{ talent: 'Malveillance', points: 5 }] },
        { levels: '46-47', picks: [{ talent: 'Improved Bane of Agony', points: 2 }] },
        { levels: '48-49', picks: [{ talent: 'Crépuscule', points: 2 }] },
        { levels: '50', picks: [{ talent: 'Suppression', points: 1 }] },
        { levels: '51-53', picks: [{ talent: 'Fel Vitality', points: 3 }] },
        { levels: '54-58', picks: [{ talent: "Maîtrise de l'ombre", points: 5 }] },
        { levels: '59-60', picks: [{ talent: 'Maître invocateur', points: 2 }] },
      ],
    },
    {
      titre: 'Niveau 60 : Affliction raid (35/11/5)',
      intro:
        "Imp sacrifié (Sacrifice démoniaque, +15 % de dégâts d'Ombre), Corruption, Bane of Agony et Siphon de vie entretenus, puis Calvaire en canalisation. Le choix raid de timesaver.",
      source: {
        nom: 'timesaver.gg, Affliction Warlock',
        url: 'https://timesaver.gg/guides/wow-forever/warlock/affliction',
      },
      etapes: [
        {
          levels: '60',
          note: 'respec complet au 60, rangée par rangée',
          picks: [
            { talent: 'Connexion améliorée', points: 2 },
            { talent: 'Suppression', points: 5 },
            { talent: 'Corruption améliorée', points: 5 },
            { talent: 'Improved Bane of Agony', points: 2 },
            { talent: 'Malédiction amplifiée', points: 1 },
            { talent: 'Pandémie', points: 3 },
            { talent: 'Malveillance', points: 5 },
            { talent: 'Crépuscule', points: 2 },
            { talent: 'Siphon de vie', points: 1 },
            { talent: "Siphon d'âme", points: 3 },
            { talent: "Maîtrise de l'ombre", points: 5 },
            { talent: 'Calvaire', points: 1 },
            { talent: 'Baiser démoniaque', points: 5 },
            { talent: 'Égide démoniaque', points: 2 },
            { talent: 'Fel Vitality', points: 3 },
            { talent: 'Sacrifice démoniaque', points: 1 },
            { talent: "Trait de l'ombre amélioré", points: 5 },
          ],
        },
      ],
    },
    {
      titre: 'Niveau 60 : Affliction donjons (30/0/21)',
      intro:
        "Démon sorti, Trait de l'ombre en remplissage à l'arrêt et Brûlure de l'ombre en mouvement : tu ne peux pas canaliser Calvaire en bougeant.",
      source: {
        nom: 'timesaver.gg, Affliction Warlock',
        url: 'https://timesaver.gg/guides/wow-forever/warlock/affliction',
      },
      etapes: [
        {
          levels: '60',
          note: 'respec complet au 60, rangée par rangée',
          picks: [
            { talent: 'Connexion améliorée', points: 2 },
            { talent: 'Suppression', points: 5 },
            { talent: 'Corruption améliorée', points: 5 },
            { talent: 'Improved Bane of Agony', points: 1 },
            { talent: 'Malédiction amplifiée', points: 1 },
            { talent: 'Pandémie', points: 3 },
            { talent: 'Malveillance', points: 5 },
            { talent: 'Crépuscule', points: 2 },
            { talent: 'Siphon de vie', points: 1 },
            { talent: "Maîtrise de l'ombre", points: 5 },
            { talent: "Trait de l'ombre amélioré", points: 5 },
            { talent: 'Fléau', points: 5 },
            { talent: 'Cataclysme', points: 2 },
            { talent: 'Ruine', points: 5 },
            { talent: "Brûlure de l'ombre", points: 1 },
            { talent: 'Flammes déchirantes', points: 3 },
          ],
        },
      ],
    },
    {
      titre: 'Niveau 60 : Démonologie raid et donjons (2/31/18)',
      intro:
        "Sacrifie le Sayaad (+15 % de dégâts de Feu), puis invoque l'Imp : Pacte démoniaque garde le bonus. Douleur brûlante en remplissage. Avec 1/5 Suppression, il faut 16 % de toucher en équipement sur un boss de raid, et Corruption n'est pas instantanée.",
      source: {
        nom: 'timesaver.gg, Démonologie Warlock',
        url: 'https://timesaver.gg/guides/wow-forever/warlock/demonology',
      },
      etapes: [
        {
          levels: '60',
          note: 'respec complet au 60, rangée par rangée',
          picks: [
            { talent: 'Suppression', points: 1 },
            { talent: 'Corruption améliorée', points: 1 },
            { talent: 'Diablotin amélioré', points: 3 },
            { talent: 'Puissance impie', points: 5 },
            { talent: 'Fel Vitality', points: 3 },
            { talent: 'Demonic Energies', points: 2 },
            { talent: 'Sacrifice démoniaque', points: 1 },
            { talent: 'Maître invocateur', points: 2 },
            { talent: 'Décimation', points: 2 },
            { talent: 'Demonic Brand', points: 3 },
            { talent: 'Lien spirituel', points: 1 },
            { talent: 'Connaissance démoniaque', points: 3 },
            { talent: 'Maître démonologue', points: 5 },
            { talent: 'Pacte démoniaque', points: 1 },
            { talent: 'Fléau', points: 5 },
            { talent: 'Conséquences', points: 5 },
            { talent: 'Ruine', points: 5 },
            { talent: 'Flammes déchirantes', points: 3 },
          ],
        },
      ],
    },
    {
      titre: 'Niveau 60 : Destruction raid (14/4/33)',
      intro:
        "Destruction jusqu'à Incinérer avec Ombre et flammes 5/5. En donjon, timesaver déplace 2 points de Suppression (3/5) vers Corruption améliorée (5/5) pour une Corruption instantanée.",
      source: {
        nom: 'timesaver.gg, Destruction Warlock',
        url: 'https://timesaver.gg/guides/wow-forever/warlock/destruction',
      },
      etapes: [
        {
          levels: '60',
          note: 'respec complet au 60, rangée par rangée',
          picks: [
            { talent: 'Connexion améliorée', points: 2 },
            { talent: 'Suppression', points: 5 },
            { talent: 'Corruption améliorée', points: 3 },
            { talent: 'Malédiction amplifiée', points: 1 },
            { talent: 'Pandémie', points: 3 },
            { talent: 'Puissance impie', points: 4 },
            { talent: 'Fléau', points: 5 },
            { talent: 'Cataclysme', points: 3 },
            { talent: 'Conséquences', points: 5 },
            { talent: 'Ruine', points: 5 },
            { talent: "Brûlure de l'ombre", points: 1 },
            { talent: 'Flammes déchirantes', points: 3 },
            { talent: 'Conflagration', points: 1 },
            { talent: 'Bane of Havoc', points: 1 },
            { talent: 'Feu et soufre', points: 3 },
            { talent: 'Ombre et flammes', points: 5 },
            { talent: 'Incinérer', points: 1 },
          ],
        },
      ],
    },
  ],

  paliers: [
    {
      niveaux: '1-9',
      sorts:
        "4 : Corruption, Malédiction de faiblesse. 6 : Trait de l'ombre (rang), Connexion. 8 : Bane of Agony, Peur.",
      utiliser:
        "Imp devant, Corruption puis Trait de l'ombre. Connexion quand tu as de la vie en trop. Achève à la baguette.",
      achats:
        'Chaque rang au maître de classe tous les 2 niveaux. Une baguette dès que possible (quête ou Enchantement).',
    },
    {
      niveaux: '10-18',
      sorts:
        "10 : Peau de démon, Immolation, Siphon d'âme, Création de Pierre de soins. 12 : Captation de vie. 14 : Drain de vie, Malédiction de témérité. 16 : Respiration interminable. 18 : Création de Pierre d'âme, Douleur brûlante.",
      utiliser:
        "Marcheur du Vide pour tenir le monstre. Deux monstres : DoT et Peur sur le premier, démon sur le second. Siphon d'âme rang 1 pour achever et gagner un Fragment d'âme.",
      achats: 'Quête du Marcheur du Vide à 10 (Gakin the Darkbinder, Stormwind). Rangs au maître.',
    },
    {
      niveaux: '20-28',
      sorts:
        "20 : Rituel d'invocation, Armure démoniaque, Pluie de feu, Curse of the Elements, Sayaad. 22 : Oeil de Kilrogg. 24 : Drain de mana, Détection des démons. 26 : Détection de l'invisibilité, Malédiction des langages. 28 : Bannir, Création de Pierre de feu.",
      utiliser:
        "Sayaad (Succubus ou Incubus) : ton démon de 20 à 60 selon timesaver. Armure démoniaque remplace Peau de démon. Rituel d'invocation : seule invocation du jeu, les Meeting Stones n'invoquent pas.",
      achats:
        "Quête du Sayaad à 20 (Gakin the Darkbinder, Stormwind). Sac à Eclats d'âme : repère Classic, à confirmer.",
    },
    {
      niveaux: '30-38',
      sorts:
        "30 : Drain de vie rang 3, Subjugation de démon (ancien Enslave Demon), Flammes infernales. 32 : Gardien de l'ombre. 36 : Création de Pierre de sort. 38 : Siphon de vie (rang du talent).",
      utiliser:
        'Drain de vie devient ton remplissage à la place de la baguette. Flammes infernales dans un groupe de monstres (il te brûle aussi). Pierre de sort sur ton arme en Affliction ou Démonologie.',
      achats: 'Quête du Felhunter à 30 (mêmes maîtres que pour le Sayaad).',
    },
    {
      niveaux: '40-48',
      sorts: "40 : Hurlement de terreur, Palefroi corrompu. 42 : Voile mortel. 48 : Feu de l'âme.",
      utiliser:
        "Siphon de vie sur chaque monstre qui vit assez longtemps : Siphon d'âme renforce Drain de vie pour chaque DoT posé.",
      achats:
        'Palefroi corrompu (monture) à 40 auprès de ton maître de classe en capitale. Le prix est un repère Classic, à confirmer.',
    },
    {
      niveaux: '50-60',
      sorts:
        "50 : quête de l'Inferno. 60 : Plaie funeste, Portail d'invocation, Rituel de malédiction.",
      utiliser:
        'Plaie funeste sur une cible qui vit encore au moins une minute, sinon Bane of Agony. Au 60, respec pour le raid.',
      achats:
        "Quête de l'Inferno (Niby the Almighty, Gangrebois). Au total environ 106 po de sorts au maître jusqu'au 60, aux prix de Classic (classicwowforever).",
    },
  ],
  quetes: [
    {
      niveau: '1',
      quete: 'Imp',
      detail:
        'Quête de la zone de départ : Vallée de Northshire (Humain) ou Vallée des Frigères (Gnome).',
    },
    {
      niveau: '10',
      quete: 'Marcheur du Vide',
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
      detail: 'Mêmes maîtres que la quête du Sayaad. Verrou magique et Dévorer la magie.',
    },
    {
      niveau: '40',
      quete: 'Palefroi corrompu',
      detail:
        "Ton maître de classe en capitale. Le 8 décembre, Blizzard a corrigé des démonistes qui n'apprenaient pas la monte Apprentice avec cette monture : monte dessus pour la recevoir. Depuis le 18 décembre, s'il te manque toujours la monte Apprentice après la quête, Ursula Deline (taverne de l'Agneau assommé, Hurlevent) te l'apprend gratuitement, hotfix du 18 décembre 2026.",
    },
    { niveau: '50', quete: 'Inferno', detail: 'Niby the Almighty, Gangrebois (Gangrebois).' },
    {
      niveau: '60',
      quete: 'Dreadsteed of Xoroth',
      detail:
        "Chaîne de Mor'zul Bloodbringer (Steppes ardentes) : composants du rituel, une étape à Scholomance, rituel final à Hache-tripes Ouest. Elle apprend Compagnon cavalier depuis le 25 novembre ; si tu l'as finie avant, Ursula Deline (Slaughtered Lamb, Stormwind) te l'apprend gratuitement. Étapes détaillées et coûts : repère Classic, à confirmer.",
    },
  ],

  rotations: [
    {
      titre: 'Solo Affliction (leveling)',
      etapes: [
        'Envoie ton démon sur la cible.',
        'Corruption sur chaque monstre (instantanée avec 5/5 Corruption améliorée).',
        'Bane of Agony si le monstre vit plus de 24 secondes.',
        'Immolation au début si le monstre vit plus de 8 secondes ; Siphon de vie dès que tu l’as.',
        'Avant 30 : baguette. À partir de 30 : Drain de vie en remplissage.',
        'Achève à la baguette : ne lance pas une canalisation pour les derniers points de vie.',
        'Connexion quand le mana est bas et la vie haute.',
      ],
      note: 'Un monstre presque mort ne mérite pas tous tes DoTs : baguette. Démon mort au début : réinvoque-le plutôt que Captation de vie.',
    },
    {
      titre: 'Deux monstres (Peur)',
      etapes: [
        'DoTs sur le premier, puis Peur.',
        'Démon sur le second, DoTs dessus aussi.',
        'Tue le second avec ton remplissage ; refais Peur sur le premier quand il revient.',
        'Le second mort, envoie le démon sur le premier et finis-le.',
      ],
      note: "Les ticks de DoT cassent rarement Peur, un Trait de l'ombre souvent. Un monstre en fuite peut amener un autre groupe.",
    },
    {
      titre: 'Groupe de monstres (AoE)',
      etapes: [
        'Démon devant, ou le tank qui tient le groupe en donjon.',
        'Corruption, Bane of Agony et Siphon de vie sur ceux qui vivront longtemps.',
        'Flammes infernales au milieu du groupe : surveille ta vie, il te brûle aussi.',
        'Tu ne peux pas rester dedans : Pluie de feu.',
      ],
    },
    {
      titre: 'Raid Affliction (35/11/5)',
      etapes: [
        'Imp sacrifié (Sacrifice démoniaque) avant le combat.',
        'Bane of Agony, puis ta malédiction de raid, puis Corruption et Siphon de vie, chacun rafraîchi à la fin.',
        "Trait de l'ombre instantané quand Transe de l'ombre (Crépuscule) se déclenche.",
        'Calvaire en canalisation : Corruption, Bane of Agony et Siphon de vie tiquent deux fois plus vite pendant ce temps.',
        'Connexion après une canalisation complète si le mana manque ; Drain de vie dans les trous.',
      ],
      note: 'Les trois DoTs doivent être posés avant Calvaire. Calvaire a changé le 10 novembre : chiffres exacts à vérifier en jeu.',
    },
    {
      titre: 'Démonologie au 60 (2/31/18)',
      etapes: [
        'Sayaad sacrifié, puis Imp invoqué (Pacte démoniaque garde le bonus).',
        'Ton Fléau : Plaie funeste s’il reste au moins une minute, sinon Bane of Agony.',
        'Ta malédiction de raid.',
        'Douleur brûlante quand Demonic Brand n’est plus sur la cible.',
        'Immolation, puis Corruption.',
        'Connexion dans le trou avant un rafraîchissement.',
        "Remplissage : Douleur brûlante (timesaver) ou Trait de l'ombre selon la page.",
      ],
      note: 'Réinvoquer le démon sacrifié annule le bonus. Ton démon actuel est étourdi pendant une invocation : change de démon avant le pull.',
    },
    {
      titre: 'Destruction au 60 (14/4/33)',
      etapes: [
        'Ton Fléau (Destin funeste ou Agonie), puis ta malédiction.',
        'Immolation, puis Corruption, chacun rafraîchi à la fin.',
        "Conflagration et Brûlure de l'ombre dès qu’ils sont prêts.",
        'Connexion dans le trou avant un rafraîchissement si le mana manque.',
        'Incinérer dans tous les autres trous (25 % de plus sur une cible sous Immolation).',
      ],
      note: 'Deux cibles : Bane of Havoc sur la seconde. 3 ou plus : Bane of Havoc sur une, puis Flammes infernales. Avec Ombre et flammes 5/5, Conflagration ne consomme plus Immolation.',
    },
  ],
  stats: [
    {
      contexte: 'Leveling (toutes spés)',
      ordre:
        'Puissance des sorts, Intelligence et Esprit. L’Esprit n’est pas perdu : Connexion en profite dans Forever.',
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
        'Flacon de pouvoir suprême, Elixir des arcanes supérieur, Huile de sorcier brillante (cumulable avec Pierre de feu ou Pierre de sort sur l’arme).',
    },
  ],

  stuff: [
    {
      tranche: 'Niveau 10',
      pieces: [
        { emplacement: 'Dos', objet: "Forest Oracle's Cloak — quête « Teldrassil » (Teldrassil)" },
        {
          emplacement: 'Torse',
          objet: 'Apprentice Wizard\'s Gown — quête « WANTED: "Hogger" » (Forêt d\'Elwynn)',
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
          objet: 'Pantalon de Rancher — quête « Protecting the Herd » (Dun Morogh)',
        },
        {
          emplacement: 'Pieds',
          objet: 'Empyrean Shoes — quête « Confront Lorthuna » (Zephras Isle)',
        },
        {
          emplacement: 'Main droite',
          objet: "Apprentice's Spellstaff — quête « Rare Books » (Forêt d'Elwynn)",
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
          objet:
            'Cloak of the Honored Guest — quête « Exploring the Alliance » (Cité de Stormwind)',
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
          objet:
            "Echarpe du capitaine Sander — quête « Captain Sander's Hidden Treasure » (Marche de l'Ouest)",
        },
        {
          emplacement: 'Jambes',
          objet:
            "Leggings of the People's Militia — quête « Red Leather Bandanas » (Marche de l'Ouest)",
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
          objet: 'Tarnished Locket — quête « Remember That I Love You » (Bois de la Pénombre)',
        },
        {
          emplacement: 'Épaules',
          objet: 'Ailettes visqueuses — Cavernes des Lamentations: Mutanus the Devourer',
        },
        {
          emplacement: 'Dos',
          objet: 'Cape des spores — Cavernes des Lamentations: Verdan the Everliving',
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
          objet: 'Gants du serpent — Cavernes des Lamentations: Lord Serpentis',
        },
        { emplacement: 'Taille', objet: 'Slither Cord — Cavernes des Lamentations: Lord Pythas' },
        {
          emplacement: 'Jambes',
          objet: 'Pantalon du scarabée — quête « Escape Through Stealth » (Sombrivage)',
        },
        {
          emplacement: 'Pieds',
          objet: 'Empyrean Shoes — quête « Confront Lorthuna » (Zephras Isle)',
        },
        {
          emplacement: 'Doigt',
          objet: "Anneau de canalisation mineure — quête « WANTED: Chok'sul » (Loch Modan)",
        },
        { emplacement: 'Doigt', objet: 'Anneau somptueux — Les Mortemines: Gilnid' },
        { emplacement: 'Bijou', objet: "Lookie's Spyglass — Les Mortemines: Cookie" },
        {
          emplacement: 'Main droite',
          objet: 'Bâton de Pierrebraise — Les Mortemines: Captain Greenskin',
        },
        { emplacement: 'Baguette', objet: 'Bâton à touiller de Macaron — Les Mortemines: Cookie' },
      ],
    },
    {
      tranche: 'Niveau 25',
      pieces: [
        {
          emplacement: 'Tête',
          objet: "Blindwatcher's Sight — Donjon d'Ombrecroc: Odo the Blindwatcher",
        },
        {
          emplacement: 'Cou',
          objet: 'Tarnished Locket — quête « Remember That I Love You » (Bois de la Pénombre)',
        },
        {
          emplacement: 'Épaules',
          objet: "Mantelet félin — Donjon d'Ombrecroc: Wolf Master Nandos",
        },
        { emplacement: 'Dos', objet: 'Thornweaver Drape — Kraal de Tranchebauge: Roogug' },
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
          objet: 'Gants du serpent — Cavernes des Lamentations: Lord Serpentis',
        },
        { emplacement: 'Taille', objet: "Ceinture d'Arugal — Donjon d'Ombrecroc: Archmage Arugal" },
        {
          emplacement: 'Jambes',
          objet: 'Pantalon du rêveur — Profondeurs de Brassenoire: Twilight Lord Kelris',
        },
        {
          emplacement: 'Pieds',
          objet: "Incinerator's Boots — quête « WANTED: Incinerator Gar'im » (Les Carmines)",
        },
        { emplacement: 'Doigt', objet: 'Dark Horde Band — La Prison: Targorr the Dread' },
        {
          emplacement: 'Doigt',
          objet: "Anneau de canalisation mineure — quête « WANTED: Chok'sul » (Loch Modan)",
        },
        {
          emplacement: 'Bijou',
          objet: "Worgenbane Talisman — Donjon d'Ombrecroc: Commander Springvale",
        },
        { emplacement: 'Bijou', objet: "Roogug's Severed Head — Kraal de Tranchebauge: Roogug" },
        {
          emplacement: 'Main droite',
          objet: "Bâton de Soran'ruk — quête « The Orb of Soran'ruk »",
        },
        {
          emplacement: 'Baguette',
          objet:
            'Sceptre du tombeau — quête « Blackfathom Villainy (Profondeurs de Brassenoire) / (Horde) / · / Quest: Blackfathom Villainy » (Profondeurs de Brassenoire)',
        },
      ],
    },
    {
      tranche: 'Niveau 30',
      pieces: [
        {
          emplacement: 'Tête',
          objet: "Chapeau de mage d'effroi — quête « You Have Served Us Well » (Cité de Stormwind)",
        },
        {
          emplacement: 'Cou',
          objet: 'Insigne de sergent-chef — vendeur Officer Areyn (Cité de Stormwind)',
        },
        {
          emplacement: 'Épaules',
          objet: 'Mantelet de nécrorateur — Kraal de Tranchebauge: Death Speaker Jargba',
        },
        { emplacement: 'Dos', objet: 'Thornweaver Drape — Kraal de Tranchebauge: Roogug' },
        {
          emplacement: 'Torse',
          objet: "Violet Sorcerer's Robes — City of Dalaran: Arcanic Enigma",
        },
        {
          emplacement: 'Poignets',
          objet: 'Chiffon graisseux de mécano-tank — Gnomeregan: Electrocutioner 6000',
        },
        { emplacement: 'Mains', objet: 'Ephemeral Grips — City of Dalaran: Arcane Anomaly' },
        { emplacement: 'Taille', objet: "Ceinture d'Arugal — Donjon d'Ombrecroc: Archmage Arugal" },
        {
          emplacement: 'Jambes',
          objet: 'Pantalon du rêveur — Profondeurs de Brassenoire: Twilight Lord Kelris',
        },
        { emplacement: 'Pieds', objet: 'Glinteye Slippers — Excavation Site: Wetlands: Saltspine' },
        {
          emplacement: 'Doigt',
          objet: 'Ring of Power Regulation — Excavation Site: Wetlands: Relic Guardian',
        },
        {
          emplacement: 'Doigt',
          objet: 'Arceau du serpent — quête « Willix the Importer » (Kraal de Tranchebauge)',
        },
        {
          emplacement: 'Bijou',
          objet: "Worgenbane Talisman — Donjon d'Ombrecroc: Commander Springvale",
        },
        { emplacement: 'Bijou', objet: "Roogug's Severed Head — Kraal de Tranchebauge: Roogug" },
        {
          emplacement: 'Main droite',
          objet: 'Croc de swinetusk — Kraal de Tranchebauge: Agathelos the Raging',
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
          objet: 'Réactivateur de gigaflux électromagnétique — Gnomeregan: Mekgineer Thermaplugg',
        },
        {
          emplacement: 'Cou',
          objet: 'Insigne de sergent-chef — vendeur Officer Areyn (Cité de Stormwind)',
        },
        {
          emplacement: 'Épaules',
          objet: 'Mantelet de mage de sang — Monastère écarlate: Bloodmage Thalnos',
        },
        {
          emplacement: 'Dos',
          objet: "Brilliant Cloak — quête « Strahnbrad Mystery » (Montagnes d'Alterac)",
        },
        {
          emplacement: 'Torse',
          objet:
            "Robe Poussière-d'automne — quête « Hints of a New Plague? » (Contreforts d'Hillsbrad)",
        },
        {
          emplacement: 'Poignets',
          objet: 'Chiffon graisseux de mécano-tank — Gnomeregan: Electrocutioner 6000',
        },
        { emplacement: 'Mains', objet: 'Ephemeral Grips — City of Dalaran: Arcane Anomaly' },
        { emplacement: 'Taille', objet: "Ceinture d'Arugal — Donjon d'Ombrecroc: Archmage Arugal" },
        {
          emplacement: 'Jambes',
          objet: 'Pantalon du rêveur — Profondeurs de Brassenoire: Twilight Lord Kelris',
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
          objet: "Worgenbane Talisman — Donjon d'Ombrecroc: Commander Springvale",
        },
        { emplacement: 'Bijou', objet: "Roogug's Severed Head — Kraal de Tranchebauge: Roogug" },
        {
          emplacement: 'Main droite',
          objet: 'Lame hypnotique — Monastère écarlate: Arcanist Doan',
        },
        {
          emplacement: 'Main gauche',
          objet: 'Orb of the Forgotten Seer — Monastère écarlate: Bloodmage Thalnos',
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
          objet: 'Réactivateur de gigaflux électromagnétique — Gnomeregan: Mekgineer Thermaplugg',
        },
        {
          emplacement: 'Cou',
          objet: 'Amulette de Triune — Monastère écarlate: High Inquisitor Whitemane',
        },
        {
          emplacement: 'Épaules',
          objet: 'Mantelet de mage de sang — Monastère écarlate: Bloodmage Thalnos',
        },
        {
          emplacement: 'Dos',
          objet: "Brilliant Cloak — quête « Strahnbrad Mystery » (Montagnes d'Alterac)",
        },
        {
          emplacement: 'Torse',
          objet: 'Robes of the Lich — Souilles de Tranchebauge: Amnennar the Coldbringer',
        },
        {
          emplacement: 'Poignets',
          objet: 'Chiffon graisseux de mécano-tank — Gnomeregan: Electrocutioner 6000',
        },
        { emplacement: 'Mains', objet: 'Ephemeral Grips — City of Dalaran: Arcane Anomaly' },
        {
          emplacement: 'Taille',
          objet: 'Echarpe de mage mortel — Souilles de Tranchebauge: Mordresh Fire Eye',
        },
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
          objet: 'Purified Ring — quête « Bring the Light » (Souilles de Tranchebauge)',
        },
        {
          emplacement: 'Bijou',
          objet: "Worgenbane Talisman — Donjon d'Ombrecroc: Commander Springvale",
        },
        { emplacement: 'Bijou', objet: "Roogug's Severed Head — Kraal de Tranchebauge: Roogug" },
        {
          emplacement: 'Main droite',
          objet: "Shadowlight Athame — Krol'dok Stronghold: Twilight Commander Zarmok",
        },
        {
          emplacement: 'Main gauche',
          objet: 'Crâne sans vie de Mordresh — Souilles de Tranchebauge: Mordresh Fire Eye',
        },
        { emplacement: 'Baguette', objet: 'White Obsidian Wand — Uldaman: Obsidian Sentinel' },
      ],
    },
    {
      tranche: 'Niveau 45',
      pieces: [
        { emplacement: 'Tête', objet: "Masque du grand mojo — Zul'Farrak: Shadowpriest Sezz'ziz" },
        {
          emplacement: 'Cou',
          objet: "Collier d'amélioration de Talvash — quête « Restoring the Necklace » (Uldaman)",
        },
        {
          emplacement: 'Épaules',
          objet: 'Mantelet de mage de sang — Monastère écarlate: Bloodmage Thalnos',
        },
        {
          emplacement: 'Dos',
          objet: "Brilliant Cloak — quête « Strahnbrad Mystery » (Montagnes d'Alterac)",
        },
        { emplacement: 'Torse', objet: 'Robe de sagacité — quête « Twisted Evils » (Maraudon)' },
        {
          emplacement: 'Poignets',
          objet: 'Chiffon graisseux de mécano-tank — Gnomeregan: Electrocutioner 6000',
        },
        {
          emplacement: 'Mains',
          objet: 'Prisoner Handwraps — quête « Dunston Checks Out » (Riverglades)',
        },
        { emplacement: 'Taille', objet: 'Echarpe en crin de satyre — Maraudon: Lord Vyletongue' },
        {
          emplacement: 'Jambes',
          objet: "Shadecaster's Leggings — Krol'dok Stronghold: Twilight Commander Zarmok",
        },
        {
          emplacement: 'Pieds',
          objet: 'Bottes mojo des Mers du sud — quête « Southsea Shakedown » (Tanaris)',
        },
        { emplacement: 'Doigt', objet: "Brainlash — Zul'Farrak: Sergeant Bly" },
        {
          emplacement: 'Doigt',
          objet: "Philanthropist's Ring — quête « Greater Friend of the Library »",
        },
        { emplacement: 'Bijou', objet: "Theka's Last Breath — Zul'Farrak: Theka the Martyr" },
        {
          emplacement: 'Bijou',
          objet: "Flacon de botte de Thunderbrew — quête « Sweet Amber » (Marche de l'Ouest)",
        },
        {
          emplacement: 'Main droite',
          objet: "Shadowlight Athame — Krol'dok Stronghold: Twilight Commander Zarmok",
        },
        {
          emplacement: 'Main gauche',
          objet: 'Crâne sans vie de Mordresh — Souilles de Tranchebauge: Mordresh Fire Eye',
        },
        { emplacement: 'Baguette', objet: "Peacekeeper Wand — Zul'Farrak: Ruuzlu" },
      ],
    },
    {
      tranche: 'Niveau 50',
      pieces: [
        { emplacement: 'Tête', objet: "Masque du grand mojo — Zul'Farrak: Shadowpriest Sezz'ziz" },
        {
          emplacement: 'Cou',
          objet: "Collier d'amélioration de Talvash — quête « Restoring the Necklace » (Uldaman)",
        },
        {
          emplacement: 'Épaules',
          objet: "Amict d'illumination — Profondeurs de Blackrock: High Interrogator Gerstahn",
        },
        {
          emplacement: 'Dos',
          objet: "Cape de l'esprit follet — Profondeurs de Blackrock: Houndmaster Grebmar",
        },
        { emplacement: 'Torse', objet: 'Robe de servitude — quête « Trolls of a Feather »' },
        {
          emplacement: 'Poignets',
          objet: 'Chiffon graisseux de mécano-tank — Gnomeregan: Electrocutioner 6000',
        },
        {
          emplacement: 'Mains',
          objet: 'Prisoner Handwraps — quête « Dunston Checks Out » (Riverglades)',
        },
        {
          emplacement: 'Taille',
          objet: "Echarpe de Ban'thok — Profondeurs de Blackrock: Ok'thor the Breaker",
        },
        {
          emplacement: 'Jambes',
          objet: "Shadecaster's Leggings — Krol'dok Stronghold: Twilight Commander Zarmok",
        },
        {
          emplacement: 'Pieds',
          objet: 'Bottes mojo des Mers du sud — quête « Southsea Shakedown » (Tanaris)',
        },
        {
          emplacement: 'Doigt',
          objet: "Anneau des Cyclopes — Profondeurs de Blackrock: Ok'thor the Breaker",
        },
        { emplacement: 'Doigt', objet: "Brainlash — Zul'Farrak: Sergeant Bly" },
        { emplacement: 'Bijou', objet: 'Eclat abyssal — quête « Trolls of a Feather »' },
        { emplacement: 'Bijou', objet: "Zarla's Snack Pouch — Alcaz Prison: Blazeroar" },
        {
          emplacement: 'Main droite',
          objet: "Moissonneuse d'âmes — quête « Trolls of a Feather »",
        },
        { emplacement: 'Baguette', objet: "Tidesong Wand — Alcaz Prison: Tidemistress Ca'zass" },
      ],
    },
    {
      tranche: 'Niveau 55',
      pieces: [
        {
          emplacement: 'Tête',
          objet: 'Chapeau de feutre cramoisi — Stratholme: Magistrate Barthilas',
        },
        {
          emplacement: 'Cou',
          objet: "Collier d'amélioration de Talvash — quête « Restoring the Necklace » (Uldaman)",
        },
        {
          emplacement: 'Épaules',
          objet: "Amict d'illumination — Profondeurs de Blackrock: High Interrogator Gerstahn",
        },
        {
          emplacement: 'Dos',
          objet: "Cape de l'esprit follet — Profondeurs de Blackrock: Houndmaster Grebmar",
        },
        {
          emplacement: 'Torse',
          objet: 'Robes of Dark Summons — Blackmaw Hold: Impaan the Imprisoner',
        },
        {
          emplacement: 'Poignets',
          objet: 'Bracelets de prisonnier — quête « The Love Potion » (Profondeurs de Blackrock)',
        },
        {
          emplacement: 'Mains',
          objet: 'Gants de la brume ombreuse — Hache-tripes: Zevrim Thornhoof',
        },
        {
          emplacement: 'Taille',
          objet: "Echarpe de Ban'thok — Profondeurs de Blackrock: Ok'thor the Breaker",
        },
        {
          emplacement: 'Jambes',
          objet: "Shadecaster's Leggings — Krol'dok Stronghold: Twilight Commander Zarmok",
        },
        {
          emplacement: 'Pieds',
          objet: 'Bottes de concentration — Profondeurs de Blackrock: Golem Lord Argelmach',
        },
        {
          emplacement: 'Doigt',
          objet: 'Anneau de fourberie démoniaque — Hache-tripes: Alzzin the Wildshaper',
        },
        {
          emplacement: 'Doigt',
          objet: "Anneau des Cyclopes — Profondeurs de Blackrock: Ok'thor the Breaker",
        },
        { emplacement: 'Bijou', objet: 'Eclat abyssal — quête « Trolls of a Feather »' },
        {
          emplacement: 'Bijou',
          objet: 'Cleansed Vilebranch Icon — quête « Saving Sharpbeak » (Les Hinterlands)',
        },
        {
          emplacement: 'Main droite',
          objet: "Moissonneuse d'âmes — quête « Trolls of a Feather »",
        },
        { emplacement: 'Baguette', objet: 'Baguette de Lethtendris — Hache-tripes: Lethtendris' },
      ],
    },
  ],
  bis60: [
    { emplacement: 'Tête', objet: 'Turban de tisse-sort — Pic Blackrock : General Drakkisath' },
    {
      emplacement: 'Cou',
      objet: 'Orb of the Darkmoon — quête « 1200 Tickets - Orb of the Darkmoon »',
    },
    { emplacement: 'Épaules', objet: 'Spallières coeur-de-démon — Couture (300)' },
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
        'Gants en gangrétoffe — Couture (280) ; Démonologie : Demonheart Gloves ; Destruction : Mains de puissance',
    },
    { emplacement: 'Taille', objet: 'Belt of the Archmage — Couture (295)' },
    { emplacement: 'Jambes', objet: 'Demonheart Leggings — Couture (300)' },
    { emplacement: 'Pieds', objet: 'Demonheart Boots — Couture (300)' },
    {
      emplacement: 'Doigt',
      objet: 'Anneau runique de sorcellerie — Pic Blackrock : Lord Valthalak',
    },
    { emplacement: 'Doigt', objet: "Jereman's Bauble — quête « Return to Jereman » (Mount Hyjal)" },
    { emplacement: 'Bijou', objet: 'Eclat abyssal — quête « Trolls of a Feather »' },
    {
      emplacement: 'Bijou',
      objet:
        'Oeil de Couveuse — Pic Blackrock : Mother Smolderweb ; Démonologie et Destruction : Collier de Pimgib',
    },
    {
      emplacement: 'Main droite',
      objet: 'Lame feuille-de-saule — Forge (300, lié quand équipé : achète-la)',
    },
    {
      emplacement: 'Main gauche',
      objet:
        'Book of the Dead — Stratholme : Grand Crusader Dathrohan ; Démonologie et Destruction : Tome of the Lost',
    },
    { emplacement: 'Baguette', objet: 'Torch of Light — Enchantement (300)' },
    {
      emplacement: 'Attention',
      objet:
        "Les pièces Demonheart sont « Unique-Equipped: Artisan's Tier (1) » : une seule à la fois. Garde la meilleure, remplace les autres (ex. Mantle of the Timbermaw, Bottes de concentration). Patrons vendus par Aisarra Nightmeadow (Mount Hyjal).",
    },
  ],

  raid: [
    'Une malédiction et un Fléau par démoniste sur la même cible : Bane of Agony (ou Plaie funeste) ne chasse plus ta malédiction. Répartissez les malédictions de raid entre démonistes.',
    "Curse of the Elements augmente maintenant tous les dégâts magiques subis ; Malédiction de l'ombre n'existe plus dans Forever.",
    'Malédiction de témérité, Malédiction de faiblesse et Malédiction des langages restent des malédictions : un seul de ces choix par démoniste et par cible.',
    "Toucher d'abord : 12 % en équipement avec 5/5 Suppression (Affliction, Destruction), 16 % en Démonologie 2/31/18. Un DoT résisté ne fait rien.",
    "Les DoTs peuvent faire des critiques dans Forever : Pandémie augmente leur bonus de critique, d'où le critique juste après le toucher.",
    'Suppression réduit ta menace de 20 % à 5/5 ; le cap reste ton souci principal.',
    "Rituel d'invocation est la seule invocation du jeu (les Meeting Stones n'invoquent pas) : prévois des Eclats d'âme avant le raid.",
    'Healthstones et Soulstones pour le raid ; les Healthstones soignent 25 % de plus depuis le 8 décembre.',
    'Bannir sur les démons et élémentaires, Peur sur les cibles autorisées : repère Classic, à confirmer selon les boss de Barrow Deeps, Hyjal Summit et Onyxia.',
    'Démon : réinvoquer le démon sacrifié annule Sacrifice démoniaque, et ton démon actuel est étourdi pendant une invocation : prépare-toi avant le pull.',
  ],

  macros: [
    {
      titre: 'Corruption sur la souris',
      code: '#showtooltip Corruption\n/cast [@mouseover,harm,nodead] Corruption; Corruption',
      note: 'Copie-la pour Bane of Agony et Siphon de vie.',
    },
    {
      titre: 'Drain de vie sans se couper',
      code: '#showtooltip Drain de vie\n/cast [nochanneling:Drain de vie] Drain de vie',
      note: 'Tu peux spammer la touche sans interrompre la canalisation (method.gg).',
    },
    {
      titre: 'Malédiction amplifiée + Bane of Agony',
      code: '#showtooltip\n/cast Malédiction amplifiée\n/cast Bane of Agony',
      note: 'Pour l’ouverture ou dès qu’Amplify Curse est prêt (method.gg).',
    },
    {
      titre: "Siphon d'âme ou Brûlure de l'ombre",
      code: "#showtooltip\n/cast [mod:shift] Brûlure de l'ombre; Siphon d'âme",
      note: "Siphon d'âme pour un Fragment d'âme ; Maj pour Brûlure de l'ombre.",
    },
    {
      titre: "Trait de l'ombre ou Feu de l'âme",
      code: "#showtooltip\n/cast [mod:shift] Feu de l'âme; Trait de l'ombre",
    },
    {
      titre: 'Immolation ou Conflagration',
      code: '#showtooltip\n/cast [mod:shift] Immolation; Conflagration',
      note: 'Maj pose Immolation, sinon Conflagration.',
    },
    {
      titre: 'Connexion ou Captation de vie',
      code: '#showtooltip\n/cast [mod:shift] Captation de vie; Connexion',
    },
    {
      titre: 'Pierres',
      code: "#showtooltip\n/cast [mod:shift] Création de Pierre d'âme; [mod:ctrl] Création de Pierre de sort; [mod:alt] Création de Pierre de feu; Création de Pierre de soins",
      note: 'Pour utiliser une pierre, glisse la pierre elle-même du sac vers ta barre.',
    },
    {
      titre: 'Envoyer le démon et ouvrir',
      code: '#showtooltip Immolation\n/petattack\n/cast Immolation',
      note: 'En Affliction, remplace Immolation par Corruption ; avec Demonic Brand, par Douleur brûlante.',
    },
    {
      titre: 'Rappeler le démon',
      code: '/petpassive\n/petfollow',
      note: 'Il reste en passif : renvoie-le toi-même ou remets-le en défensif.',
    },
    {
      titre: 'Capacité du démon',
      code: '#showtooltip\n/cast [pet:Felhunter] Verrou magique; [pet:Marcheur du Vide] Sacrifice; [pet:Succubus/Incubus] Séduction',
    },
    {
      titre: 'Verrou magique sur le focus',
      code: '#showtooltip Verrou magique\n/cast [@focus,harm,nodead] Verrou magique; Verrou magique',
      note: 'Cible l’ennemi et tape /focus une fois.',
    },
    {
      titre: 'Peur sur le focus',
      code: '#showtooltip Peur\n/cast [@focus,harm,nodead] Peur; Peur',
    },
    {
      titre: 'Réinvocation rapide',
      code: "#showtooltip\n/cast Domination corrompue\n/cast Invocation d'un chasseur corrompu",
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
        "Fork de WeakAuras pour Forever : suivre tes DoTs, Transe de l'ombre et Eclats d'âme. Certaines conditions ne marchent plus comme avant.",
    },
    {
      addon: 'Forever Threat',
      pourquoi: 'Fenêtre de menace sur ta cible, utile en Affliction et Destruction.',
    },
    {
      addon: 'Auctionator',
      pourquoi: 'Vendre tissus et objets, acheter Lame feuille-de-saule et les pièces de Couture.',
    },
    { addon: 'Baganator', pourquoi: 'Sacs regroupés et cherchables (demande Syndicator).' },
    { addon: 'Leatrix Plus', pourquoi: 'Petites options de confort.' },
  ],
  metiers:
    "Couture + Enchantement pour monter et pour le raid. La Couture fait la plupart de ton pré-raid (Robe of the Void, Belt of the Archmage, pièces Demonheart, Fel Cape, Gants en gangrétoffe) ; Robe of the Void et Netherpearl Cuffs sont liées quand ramassées, donc à fabriquer toi-même. L'Enchantement fait tes baguettes à chaque palier, Torch of Light (meilleure baguette), Frozen Heart of the Mountain (bijou lié) et Huile de sorcier brillante. Au 60, Alchimie à la place de l'Enchantement pour tes Flacon de pouvoir suprême et élixirs. Ingénierie + Couture si tu fais du PvP. Herboristerie + Minage si tu veux juste de l'or. Achète Lame feuille-de-saule plutôt que monter la Forge. Prends Secourisme, Cuisine et Pêche : elles ne prennent pas de place.",

  sources: [
    {
      nom: 'Blizzard — WoW: Forever Hotfixes (18 décembre 2026)',
      url: 'https://news.blizzard.com/en-us/article/24315281/wow-forever-hotfixes-december-18-2026',
    },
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
      nom: 'timesaver.gg, Démonologie Warlock',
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
