// Vérifie un guide de classe : node --experimental-strip-types scripts/verifier-guide.ts <slug>
// Talents existants, paliers (5 points par rangée dans l'arbre), rangs max, totaux ≤ 51, champs remplis.
const slug = process.argv[2];
const { guide } = await import(`../src/data/guides/${slug}.ts`);
const erreurs: string[] = [];
const vide = (nom: string, v: unknown) =>
  (!v || (Array.isArray(v) && !v.length)) && erreurs.push(`champ vide : ${nom}`);
for (const k of [
  'slug',
  'nom',
  'icone',
  'roles',
  'resume',
  'maj',
  'plan',
  'conseilsRace',
  'arbres',
  'builds',
  'paliers',
  'quetes',
  'rotations',
  'stats',
  'stuff',
  'bis60',
  'raid',
  'macros',
  'addons',
  'metiers',
  'sources',
])
  vide(k, guide[k]);
if (guide.slug !== slug) erreurs.push(`slug « ${guide.slug} » ≠ nom du fichier « ${slug} »`);
if (guide.arbres?.length !== 3) erreurs.push(`il faut 3 arbres (${guide.arbres?.length})`);
const ou = new Map<string, { arbre: string; palier: number; max: number }>();
for (const a of guide.arbres ?? []) {
  if (a.tiers.length > 7) erreurs.push(`${a.name} : ${a.tiers.length} rangées (7 au plus)`);
  a.tiers.forEach((rangee: { name: string; max: number; icon: string }[], i: number) =>
    rangee.forEach((t) => {
      if (ou.has(t.name)) erreurs.push(`talent en double : ${t.name}`);
      if (!/^[a-z0-9_]+$/.test(t.icon))
        erreurs.push(`icône invalide pour ${t.name} : « ${t.icon} »`);
      ou.set(t.name, { arbre: a.id, palier: i + 1, max: t.max });
    }),
  );
}
for (const b of guide.builds ?? []) {
  const rangs = new Map<string, number>(),
    depense: Record<string, number> = {};
  let total = 0;
  for (const e of b.etapes)
    for (const p of e.picks) {
      const t = ou.get(p.talent);
      if (!t) {
        erreurs.push(`${b.titre} : talent inconnu « ${p.talent} »`);
        continue;
      }
      const besoin = 5 * (t.palier - 1);
      if ((depense[t.arbre] ?? 0) < besoin)
        erreurs.push(
          `${b.titre} : ${p.talent} (palier ${t.palier}) demande ${besoin} points, ${depense[t.arbre] ?? 0} dépensés`,
        );
      const r = (rangs.get(p.talent) ?? 0) + p.points;
      if (r > t.max) erreurs.push(`${b.titre} : ${p.talent} ${r}/${t.max}`);
      rangs.set(p.talent, r);
      depense[t.arbre] = (depense[t.arbre] ?? 0) + p.points;
      total += p.points;
    }
  if (total > 51) erreurs.push(`${b.titre} : ${total} points (51 au plus)`);
  console.log(
    `${b.titre} : ${Object.entries(depense)
      .map(([k, v]) => `${k} ${v}`)
      .join(' / ')} (total ${total})`,
  );
}
if (erreurs.length) {
  console.error('ERREURS :\n- ' + erreurs.join('\n- '));
  process.exit(1);
}
console.log(`OK : ${guide.nom}`);
