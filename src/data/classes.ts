// Fiches courtes des classes jouables côté Alliance (le prêtre a son guide complet dans le reste du site).
// Une fiche = un objet ; les pages /classes/<slug>/ sont générées à partir d'ici.

export interface Source {
  nom: string;
  url: string;
}

export interface Classe {
  slug: string;
  nom: string;
  icone: string; // fichier de public/icons, sans .jpg
  roles: string; // ex. « Tank, DPS »
  resume: string; // une phrase : ce qu'il faut retenir
  leveling: { spe: string; talents: string }; // spé et talents clés pour monter
  a60: { role: string; spe: string; detail: string }[];
  stats: { leveling: string; a60: string };
  equipement: string;
  forever: string[]; // changements propres à Forever qui comptent
  conseils: string[];
  sources: Source[];
}

export const classes: Classe[] = [
  {
    slug: 'guerrier',
    nom: 'Guerrier',
    icone: 'classicon_warrior',
    roles: 'Tank, DPS mêlée',
    resume:
      "Monte en Protection jusqu'à 35-40 avec Ivresse de la victoire après chaque kill ; au 60, Fureur en DPS ou Protection en tank, tous deux bien classés en raid.",
    leveling: {
      spe: 'Protection (10/10/31)',
      talents:
        'Spécialisation Bouclier, Vengeance améliorée, Master of Defense, Vanguard, Bastion, Heurt de bouclier. Alternatives : Fureur 11/40/0 ou Armes 34/15/2.',
    },
    a60: [
      { role: 'DPS', spe: 'Fureur (11/40/0)', detail: 'Classé A en raid ; deux armes' },
      { role: 'DPS', spe: 'Armes (34/15/2)', detail: 'Classé C en raid ; arme à deux mains' },
      { role: 'Tank', spe: 'Protection (10/10/31)', detail: 'Classé A, parmi les meilleurs tanks' },
    ],
    stats: {
      leveling:
        "Repère Classic, à confirmer : Force, puis critique et toucher ; l'arme compte plus que tout.",
      a60: "Repère Classic, à confirmer : toucher jusqu'au plafond, Force, critique.",
    },
    equipement:
      "L'arme d'abord (« ton arme est tout »). Deux mains en Armes, deux armes en Fureur (possible dès 20), bouclier en Protection.",
    forever: [
      "Rage normalisée selon la vitesse de l'arme",
      'Ivresse de la victoire au niveau 20 (soigne 10 % de la vie)',
      'Maîtrise tactique de base au 14 ; Coup de tonnerre en posture défensive',
      "Pourfendre profite de la puissance d'attaque et peut faire des critiques",
      'Mur protecteur et Représailles : 15 min de recharge',
      'Rage berserker au niveau 30, Tourbillon avec deux armes sans talent',
    ],
    conseils: [
      'Ivresse de la victoire après chaque kill',
      'Ne pas enchaîner Frappe héroïque : il remplace le coup suivant',
      'Pourfendre sur tout ce qui vit longtemps',
      'Monte Secourisme (bandages) et groupe-toi avec un soigneur quand tu peux',
    ],
    sources: [
      { nom: 'Timesaver — guerrier', url: 'https://timesaver.gg/guides/wow-forever/warrior' },
      {
        nom: 'Timesaver — leveling guerrier',
        url: 'https://timesaver.gg/guides/wow-forever/warrior/leveling',
      },
      {
        nom: 'Timesaver — classement raid',
        url: 'https://timesaver.gg/guides/wow-forever/tier-list/raid',
      },
      {
        nom: 'Classic WoW Forever — changements',
        url: 'https://classicwowforever.com/class-changes/',
      },
    ],
  },
  {
    slug: 'paladin',
    nom: 'Paladin',
    icone: 'classicon_paladin',
    roles: 'Tank, soin, DPS mêlée',
    resume:
      "Monte en Vindicte avec une arme à deux mains lente et Sceau d'autorité ; montures de classe à 40 et 60 par quête.",
    leveling: {
      spe: 'Vindicte (12/8/31)',
      talents:
        "Bénédiction, Conviction, Sanctified Judgement, Sceau d'autorité (20), Spécialisation Arme 2M, Champion of the Light, Unsealed Wrath (40). Alternative tank : Protection 0/32/19.",
    },
    a60: [
      { role: 'DPS', spe: 'Vindicte (12/8/31)', detail: 'Classé A en raid' },
      {
        role: 'Tank',
        spe: 'Protection (0/32/19)',
        detail: 'Classé B ; Bouclier sacré à 30 % de blocage',
      },
      {
        role: 'Soin',
        spe: 'Sacré (31/8/12)',
        detail: "Classé C : le soigneur le plus faible en raid pour l'instant",
      },
    ],
    stats: {
      leveling: 'Repère Classic, à confirmer : Force, puis critique, Intelligence pour la mana.',
      a60: 'Repère Classic, à confirmer : Force et critique en Vindicte ; puissance de soins et Intelligence en Sacré.',
    },
    equipement: "Plaque. Arme à deux mains lente pour Sceau d'autorité.",
    forever: [
      'Frappe sacrée au niveau 6 pour toutes les spés',
      'Consécration et Bénédiction des rois chez le maître au niveau 20',
      "Jugement ne consomme plus le sceau ; bénédictions d'une heure",
      "Sceau de fureur (provocation) et Templar's Bulwark (bouclier égal à la vie max)",
      'Imposition des mains : 20 min de recharge ; Bouclier divin divise tes dégâts par deux',
      "Quêtes : Rédemption (12), arme Poing de Verigan (20), monture Invocation d'un cheval de guerre (40, The Tome of Nobility, Duthorian Rall), Invocation de destrier (60, Lord Grayson Shadowbreaker)",
    ],
    conseils: [
      "Sceau d'autorité sur une arme lente",
      'Marteau de la justice puis Jugement : Jugement fait double dégâts sur une cible étourdie',
      'Garde Imposition des mains et Bouclier divin pour les urgences',
      'Alterne Judgement et Frappe sacrée pour ne pas manquer de mana',
    ],
    sources: [
      { nom: 'Timesaver — paladin', url: 'https://timesaver.gg/guides/wow-forever/paladin' },
      {
        nom: 'Timesaver — leveling paladin',
        url: 'https://timesaver.gg/guides/wow-forever/paladin/leveling',
      },
      {
        nom: 'Timesaver — classement raid',
        url: 'https://timesaver.gg/guides/wow-forever/tier-list/raid',
      },
    ],
  },
  {
    slug: 'chasseur',
    nom: 'Chasseur',
    icone: 'classicon_hunter',
    roles: 'DPS à distance',
    resume:
      'Monte en Maîtrise des bêtes avec un félin rapide ; au 60, Survie (désormais au corps à corps) est le mieux classé en raid.',
    leveling: {
      spe: 'Maîtrise des bêtes (32/14/5)',
      talents:
        'Fureur libérée, Férocité, Summon Hawk, Courroux bestial (30), Frénésie. Alternatives : Précision 15/36/0, Survie 0/17/34.',
    },
    a60: [
      {
        role: 'DPS',
        spe: 'Survie (0/17/34)',
        detail: 'Classé S en raid ; passe au corps à corps (Strider Kick, Expose Prey)',
      },
      { role: 'DPS', spe: 'Précision (15/36/0)', detail: 'Classé A' },
      { role: 'DPS', spe: 'Maîtrise des bêtes (32/14/5)', detail: 'Classé A' },
    ],
    stats: {
      leveling: "Repère Classic, à confirmer : Agilité, puissance d'attaque à distance.",
      a60: 'Repère Classic, à confirmer : toucher, Agilité, critique.',
    },
    equipement: "Arc ou fusil avant tout : c'est lui qui fait tes dégâts à distance.",
    forever: [
      'Summon Hawk (Maîtrise des bêtes) : un faucon pendant 18 s, deux au plus',
      'Visée de base au 20 ; le tir automatique continue pendant les autres sorts',
      'Chaque famille de familier a une capacité propre (19 familles) ; Loup solitaire : +15 % sans familier',
      'Décembre : Tir des arcanes, Marque du chasseur et Aura de précision un peu affaiblis',
      'Premier familier au 10 : quête Taming the Beast, trois bêtes à apprivoiser',
    ],
    conseils: [
      'Prends un félin rapide : Moonstalker Runt au départ côté Alliance, Dent cassée (rare, niveau 37)',
      'Feindre la mort pour annuler un pull raté',
      'Flèches multiples dès deux monstres',
      'Nourris ton familier : malheureux, il fait 25 % de dégâts en moins',
    ],
    sources: [
      { nom: 'Timesaver — chasseur', url: 'https://timesaver.gg/guides/wow-forever/hunter' },
      { nom: 'Timesaver — familiers', url: 'https://timesaver.gg/guides/wow-forever/hunter/pets' },
      {
        nom: 'Timesaver — classement raid',
        url: 'https://timesaver.gg/guides/wow-forever/tier-list/raid',
      },
      {
        nom: 'Classic WoW Forever — changements',
        url: 'https://classicwowforever.com/class-changes/',
      },
    ],
  },
  {
    slug: 'voleur',
    nom: 'Voleur',
    icone: 'classicon_rogue',
    roles: 'DPS mêlée',
    resume:
      "Monte en Combat (Déluge de lames, Poussée d'adrénaline) ; au 60, les trois spés sont jouables en raid, Finesse en tête.",
    leveling: {
      spe: 'Combat (16/35/0)',
      talents:
        "Coup de Grace, Agressivité, Déluge de lames, Hack and Slash 5/5, L'éclat de l'acier, Poussée d'adrénaline. Alternatives : Assassinat 31/16/4, Finesse 9/21/21.",
    },
    a60: [
      {
        role: 'DPS',
        spe: 'Finesse (9/21/21)',
        detail: 'Classé S en raid sur une cible ; dagues (Frappe fantomatique, Hémorragie)',
      },
      { role: 'DPS', spe: 'Assassinat (31/16/4)', detail: "Classé A ; Estropier en fin d'arbre" },
      { role: 'DPS', spe: 'Combat (16/35/0)', detail: 'Classé A' },
    ],
    stats: {
      leveling: "Repère Classic, à confirmer : Agilité, puissance d'attaque.",
      a60: 'Repère Classic, à confirmer : toucher, Agilité, critique.',
    },
    equipement:
      "Épées ou haches (désormais utilisables) en Combat, dagues en Finesse ; Hack and Slash remplace les anciennes spécialisations d'arme.",
    forever: [
      "L'énergie se régénère en continu ; les points de combo restent sur une cible quand tu changes",
      "Shank au 24 pour toutes les spés (coup de main gauche qui rend de l'énergie)",
      'Feinte réduit fortement la menace ; Sap ne te fait pas sortir du camouflage',
      "Fin d'arbre : Estropier (Assassinat), Death Mark (Finesse)",
      'Décembre : les trois spés renforcées',
    ],
    conseils: [
      'Garde Débiter actif',
      "Shank dès qu'il revient, sans attendre d'être plein d'énergie",
      'Déluge de lames pour toucher un deuxième monstre',
      "Evasion ou Disparition pour sortir d'un mauvais pull",
    ],
    sources: [
      { nom: 'Timesaver — voleur', url: 'https://timesaver.gg/guides/wow-forever/rogue' },
      {
        nom: 'Timesaver — classement raid',
        url: 'https://timesaver.gg/guides/wow-forever/tier-list/raid',
      },
      {
        nom: 'Classic WoW Forever — changements',
        url: 'https://classicwowforever.com/class-changes/',
      },
    ],
  },
  {
    slug: 'mage',
    nom: 'Mage',
    icone: 'classicon_mage',
    roles: 'DPS à distance',
    resume:
      'Monte en Givre en ouvrant au Eclair de givre et en gardant ta baguette à jour ; au 60, Feu ou Arcanes en raid. Conjure ta nourriture et ton eau avant de partir.',
    leveling: {
      spe: 'Givre (18/0/33)',
      talents:
        'Eclair de givre amélioré 5/5, Eclats de glace 5/5, Morsure de givre 3/3, Javelot de glace, Doigts de givre 2/2, Barrière de glace. Alternatives : Feu 18/31/2 (Accelerant, Incinération, Explosion pyrotechnique, Enflammer) ou Arcanes 35/5/11.',
    },
    a60: [
      {
        role: 'DPS',
        spe: 'Feu (18/31/2)',
        detail: 'Classé A en raid : Incinération, Enflammer, Masse critique, Combustion',
      },
      {
        role: 'DPS',
        spe: 'Arcanes (35/5/11)',
        detail: 'Classé A : Déflagration des arcanes, Pouvoir des arcanes, Barrage de projectiles',
      },
      { role: 'DPS', spe: 'Givre (18/0/33)', detail: 'Classé C en raid, surtout pour le PvP' },
    ],
    stats: {
      leveling:
        'Repère Classic, à confirmer : puissance des sorts, Intelligence, Esprit pour boire moins.',
      a60: 'Repère Classic, à confirmer : toucher des sorts, puissance des sorts, critique.',
    },
    equipement:
      'Baguette tôt (Baguette magique inférieure au 5, Greater au 13 en Enchantement) ; quête de robe au 26, baguette de quête au 30, Orbe céleste au 35.',
    forever: [
      'Éclair de givrefeu au niveau 40 pour toutes les spés',
      'Javelot de glace : +300 % sur une cible gelée ; Doigts de givre',
      "Déflagration des arcanes : +12 % d'Intelligence par lancer, cumulable 4 fois",
      'Téléportations : deux capitales au 20, la troisième au 30, portails au 40',
    ],
    conseils: [
      'Ouvre au Eclair de givre pour ralentir le monstre',
      'Évocation dès que ta mana est basse',
      'Conjure nourriture et eau avant chaque séance',
      "Zones d'effet : Choc de flammes au 16, Blizzard au 20",
    ],
    sources: [
      { nom: 'Timesaver — mage', url: 'https://timesaver.gg/guides/wow-forever/mage' },
      {
        nom: 'Timesaver — leveling mage',
        url: 'https://timesaver.gg/guides/wow-forever/mage/leveling',
      },
      {
        nom: 'Timesaver — classement raid',
        url: 'https://timesaver.gg/guides/wow-forever/tier-list/raid',
      },
    ],
  },
  {
    slug: 'demoniste',
    nom: 'Démoniste',
    icone: 'classicon_warlock',
    roles: 'DPS à distance',
    resume:
      'Monte en Affliction avec le Marcheur du Vide puis Drain de vie ; au 60, Affliction ou Démonologie en raid. Monture de classe au 40 chez le maître.',
    leveling: {
      spe: 'Affliction (39/12/0)',
      talents:
        'Corruption améliorée 5/5, Suppression 5/5, Puissance impie 5/5, Improved Drains 3/3, Pandémie 3/3, Siphon de vie (40). Alternatives : Démonologie 15/36/0, Destruction 10/7/34.',
    },
    a60: [
      {
        role: 'DPS',
        spe: 'Affliction (39/12/0)',
        detail: "Classé A en raid : Calvaire, Siphon de vie, Pandémie, Maîtrise de l'ombre",
      },
      {
        role: 'DPS',
        spe: 'Démonologie (15/36/0)',
        detail: 'Classé A : Lien spirituel, Pacte démoniaque, Maître démonologue',
      },
      { role: 'DPS', spe: 'Destruction (10/7/34)', detail: 'Classé B : Ruine, Incinérer' },
    ],
    stats: {
      leveling: 'Repère Classic, à confirmer : puissance des sorts, Endurance (Connexion), Esprit.',
      a60: 'Repère Classic, à confirmer : toucher des sorts, puissance des sorts, critique.',
    },
    equipement:
      "Baguette jusqu'au 30 (à fabriquer en Enchantement), puis Drain de vie ; Création de Pierre de sort au 36 pour l'arme.",
    forever: [
      'Les sorts sur la durée peuvent faire des critiques',
      'Les malédictions de dégâts deviennent des « Banes » cumulables avec les autres malédictions',
      "Connexion dépend de l'Esprit ; les démons profitent de tes statistiques",
      "Démons : Imp (1), Marcheur du Vide (10), Sayaad, l'ancienne Succube (20), Felhunter par quête (30), Infernal (50)",
      'Monture Palefroi corrompu au 40 chez le maître de classe',
    ],
    conseils: [
      'Sorts sur la durée et Peur sur un monstre, le démon sur le deuxième',
      'Connexion quand ta vie est haute',
      "Siphon d'âme rang 1 pour achever un monstre et gagner une pierre d'âme",
      "Marcheur du Vide pour tenir les pulls doubles jusqu'au niveau 20",
    ],
    sources: [
      { nom: 'Timesaver — démoniste', url: 'https://timesaver.gg/guides/wow-forever/warlock' },
      {
        nom: 'Timesaver — leveling démoniste',
        url: 'https://timesaver.gg/guides/wow-forever/warlock/leveling',
      },
      {
        nom: 'Timesaver — classement raid',
        url: 'https://timesaver.gg/guides/wow-forever/tier-list/raid',
      },
      {
        nom: 'Classic WoW Forever — changements',
        url: 'https://classicwowforever.com/class-changes/',
      },
    ],
  },
  {
    slug: 'druide',
    nom: 'Druide',
    icone: 'classicon_druid',
    roles: 'Tank, soin, DPS',
    resume:
      'Monte en Farouche (ours au 10, félin au 20) ; au 60, Farouche en tank ou en DPS et Restauration en soin sont tous bien classés.',
    leveling: {
      spe: 'Farouche (7/34/10)',
      talents:
        'Fureur 5/5, Feral Swiftness 2/2, Instinct farouche 3/3, Frappes de prédateur 3/3, Leader of the Pack (30), Rend and Tear 5/5, Shifting Power (40).',
    },
    a60: [
      { role: 'Tank / DPS', spe: 'Farouche (7/34/10)', detail: 'Classé A en tank comme en DPS' },
      {
        role: 'Soin',
        spe: 'Restauration (11/0/40)',
        detail: 'Classé A : Croissance sauvage, Bloom, Living Spirit',
      },
      {
        role: 'DPS',
        spe: 'Équilibre (31/0/13)',
        detail: 'Classé C en raid ; Forme de sélénien, Éclipse (refondu le 25 novembre)',
      },
    ],
    stats: {
      leveling:
        'Repère Classic, à confirmer : Force et Agilité en Farouche ; puissance des sorts avant le niveau 20.',
      a60: 'Repère Classic, à confirmer : Endurance et armure en ours, Agilité en félin, puissance de soins en Restauration.',
    },
    equipement: "Cuir ; équipement de sorts jusqu'au félin (20), puis Force et Agilité.",
    forever: [
      'Formes : ours au 10 (quête), aquatique au 16, félin au 20 (quête Great Cat Spirit), voyage au 30, ours redoutable au 40',
      "Shifting Power : passer en forme à court de mana rend 40 d'énergie",
      'Charge farouche fait bondir en forme de félin ; Improved Mark of the Wild de base',
      'Revive au 12, Renaissance au 20, Innervation au 40',
    ],
    conseils: [
      "Forme d'ours dès le 10 pour tanker les donjons",
      "Entre 10 et 19 le Farouche est lent : patience jusqu'au félin",
      'Sarments ou Emprise de la nature sur le monstre en trop',
    ],
    sources: [
      { nom: 'Timesaver — druide', url: 'https://timesaver.gg/guides/wow-forever/druid' },
      {
        nom: 'Timesaver — leveling druide',
        url: 'https://timesaver.gg/guides/wow-forever/druid/leveling',
      },
      {
        nom: 'Timesaver — classement raid',
        url: 'https://timesaver.gg/guides/wow-forever/tier-list/raid',
      },
      {
        nom: 'Classic WoW Forever — changements',
        url: 'https://classicwowforever.com/class-changes/',
      },
    ],
  },
  {
    slug: 'chaman',
    nom: 'Chaman',
    icone: 'classicon_shaman',
    roles: 'Soin, DPS',
    resume:
      "Nouveau pour l'Alliance dans Forever, en Nain seulement. Monte en Amélioration ; au 60, la Restauration est le meilleur soigneur de raid du moment.",
    leveling: {
      spe: 'Amélioration (18/25/8)',
      talents:
        'Frappe foudroyante 5/5, Dextérité mentale 3/3, Armes élémentaires 3/3, Courroux naturel (25), Improved Stormstrike 2/2.',
    },
    a60: [
      {
        role: 'Soin',
        spe: 'Restauration (0/10/41)',
        detail: 'Classé S, en tête des soigneurs : Remous, Flots de soins, Totems de restauration',
      },
      {
        role: 'DPS',
        spe: 'Amélioration (18/25/8)',
        detail: 'Classé A ; peut tanker ou soigner les premiers donjons',
      },
      {
        role: 'DPS',
        spe: 'Élémentaire (33/7/11)',
        detail: 'Classé C : Appel de la foudre, Lightning Overload',
      },
    ],
    stats: {
      leveling:
        "Repère Classic, à confirmer : Force et Agilité en Amélioration ; Intelligence (Dextérité mentale convertit l'Intelligence en puissance d'attaque).",
      a60: 'Repère Classic, à confirmer : puissance de soins et MP5 en Restauration.',
    },
    equipement:
      'Haches et masses à deux mains ; cuir (Totemic Leather Hood au 20 en Travail du cuir).',
    forever: [
      'Arme Furie-des-vents et Totem Furie-des-vents fusionnés ; Arme du Maelström rend Eclair moins cher après la mêlée',
      "Remous remplace l'ancien Vague de mana ; Bouclier d'eau",
      "Appel de la foudre remplace Explosion de lave ; Eclair et Chaîne d'éclairs coûtent moitié moins de mana",
      'Totems par quêtes : Terre au 4 (Teo Hammerstorm, Anvilmar), Feu au 10 (Kharanos ou Forgefer), Eau au 20 et Air au 30 (Eldrun Stormbreaker, Forgefer)',
    ],
    conseils: [
      'Ne rate aucune des quatre quêtes de totem',
      'Courroux naturel au 25, Arme Furie-des-vents au 30',
      "En Restauration, Remous sur le tank dès qu'il revient",
    ],
    sources: [
      { nom: 'Timesaver — chaman', url: 'https://timesaver.gg/guides/wow-forever/shaman' },
      {
        nom: 'Timesaver — leveling chaman',
        url: 'https://timesaver.gg/guides/wow-forever/shaman/leveling',
      },
      {
        nom: 'Timesaver — classement raid',
        url: 'https://timesaver.gg/guides/wow-forever/tier-list/raid',
      },
      {
        nom: 'Classic WoW Forever — changements',
        url: 'https://classicwowforever.com/class-changes/',
      },
    ],
  },
];
