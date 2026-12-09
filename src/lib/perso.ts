// Calculs de « Ton perso » (accueil) : palier de métier, recette suivante, or à mettre de côté.

// Paliers de métier : plafond de compétence, et compétence à partir de laquelle on peut l'apprendre.
const paliersMetier = [
  { nom: 'Apprenti', plafond: 75, des: 1 },
  { nom: 'Compagnon', plafond: 150, des: 50 },
  { nom: 'Expert', plafond: 225, des: 125 },
  { nom: 'Artisan', plafond: 300, des: 200 },
];

// Route de Couture de la page Métiers (Realm First, indicative) : recette à faire jusqu'à « jusqua ».
const routeCouture = [
  { jusqua: 28, recette: 'rouleaux de lin' },
  { jusqua: 75, recette: 'ceinture de lin' },
  { jusqua: 110, recette: 'Woolen Cape' },
  { jusqua: 130, recette: 'épaulières en laine' },
  { jusqua: 150, recette: "Lesser Wizard's Robe" },
  { jusqua: 170, recette: 'Small Silk Pack' },
  { jusqua: 215, recette: 'Robe of Power, puis tisse-mage noir' },
];

// shortcut: aucune source ne donne la compétence attendue par niveau ; rythme régulier de 5 points
// par niveau pour finir à 300 au niveau 60. À remplacer si un guide Forever publie des jalons.
export const competenceVisee = (niveau: number) => Math.min(300, niveau * 5);

export function metier(competence: number) {
  if (competence <= 0) return { appris: false as const };
  // Palier actuel : le premier dont le plafond n'est pas dépassé.
  const i = paliersMetier.findIndex((p) => competence <= p.plafond);
  const actuel = paliersMetier[i === -1 ? 3 : i];
  const suivant = paliersMetier[paliersMetier.indexOf(actuel) + 1];
  return {
    appris: true as const,
    palier: actuel.nom,
    plafond: actuel.plafond,
    suivant: suivant && { nom: suivant.nom, des: suivant.des, possible: competence >= suivant.des },
  };
}

export const recetteCouture = (competence: number) =>
  routeCouture.find((r) => competence < r.jusqua)?.recette ?? null;

// Prochaine grosse dépense et ce qui manque, d'après l'or dans les sacs.
export function budget(niveau: number, or: number) {
  const objectif =
    niveau < 40
      ? { quoi: 'monture et double spé au niveau 40', montant: 150, niveau: 40 }
      : { quoi: 'monture rapide au niveau 60', montant: 1000, niveau: 60 };
  return {
    ...objectif,
    manque: Math.max(0, objectif.montant - or),
    niveauxRestants: Math.max(0, objectif.niveau - niveau),
  };
}
