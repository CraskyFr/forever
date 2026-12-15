# Forever — guides de classe pour WoW Forever (Alliance)

Site statique (Astro 7 + Tailwind CSS 4 + MDX), en français, même stack que le portfolio (`CraskyFr/portfolio`). Destiné à Vercel.
Contenu repris du guide Claude Docs « Guide Prêtre WoW Forever : du niveau 1 au heal 60 » (https://claude.ai/artifact/SnkVHyfobUadK6nbr7ofp4) le 09/12/2026 ; **le site fait foi depuis** (modifier les pages, plus le document).

## Commandes

```bash
npm run dev      # serveur de dev
npm run build    # build statique dans dist/
npm run check    # vérification TypeScript / Astro
npm run format   # Prettier (100 caractères, quotes simples) ; format:check pour la CI
```

Sur aubrais, pas de Node installé : `docker run --rm -u 1000:1000 -v "$PWD":/app -w /app node:22-alpine npm run build`.

En ligne sur https://forever.paulbodin.fr (CNAME `forever` chez OVH vers Vercel ; adresse Vercel `forever-six-ochre.vercel.app`). Dépôt https://github.com/CraskyFr/forever, projet Vercel `forever` (équipe Salamander, production = `main`). Push depuis aubrais : jeton GitHub limité à ce dépôt (Contents, Pull requests, Workflows) dans `~/.config/forever/github-token` (600, ne jamais l'afficher), lu par le `credential.helper` du dépôt ; pas de `gh` : PR par l'API (`curl` avec ce jeton).

## Structure

- `src/pages/index.astro` : accueil, choix de la classe (retenu dans le navigateur). Guide complet du prêtre écrit à la main dans `src/pages/pretre/*.mdx` ; les 8 autres classes sont des données `src/data/guides/<classe>.ts` (format `types.ts`, contrôle `node --experimental-strip-types scripts/verifier-guide.ts <classe>`) rendues par `src/pages/[classe]/*.astro`. Parties communes : `src/components/RxpCommun.astro` (RestedXP), `ReglesDonjons.mdx`, `RaidCommun.mdx`. Gabarit `src/layouts/GuideLayout.astro` (frontmatter `title`, `lead`). Anciennes adresses du prêtre (`/stuff/`…) redirigées dans `astro.config.mjs`
- `src/data/site.ts` : nom, description, date de mise à jour (`asOf`), `guides` (classes qui ont un guide complet et pages de leur menu), menu général ; l'en-tête choisit le menu selon le premier segment de l'adresse
- `src/data/classes.ts` et `src/data/races.ts` : fiches courtes des autres classes et des races de l'Alliance (Alliance seulement), pages `/classes/<slug>/` et `/races/<slug>/` générées ; en attendant le guide complet de la classe (ajouter alors la classe à `guides` et créer `src/pages/<slug>/`). Statistiques des autres classes = repères Classic marqués « à confirmer » tant qu'aucune source Forever ne les publie
- `src/styles/global.css` : palette (accent or), thème clair/sombre, styles du texte

## Conventions

- **Tout en français, noms compris** (demande de Paul, 15/12/2026) : sorts, talents, objets, zones et donjons sous leur nom du client français. Source : les tables du client sur wago.tools (`https://wago.tools/db2/<Table>/csv?locale=frFR|enUS&product=wow_classic_era`, tables SpellName, ItemSparse (Display_lang), AreaTable, Map, Talent ; jointure par ID). Talents du prêtre : champ `fr` de `src/data/talents.ts`. Ce qui n'existe pas dans le client Classic (ajouts de Forever : Hall of Thanes, Barrow Deeps, Bane of Agony, objets et quêtes nouveaux…) reste en anglais, jamais traduit à la main. Restent aussi en anglais : noms des guides et menus RestedXP, addons, noms de sites. Macros : noms français (client français), « (Rang n) ».
- En MDX, pas de `<` ni d'accolades dans le texte (interprétés comme du code).
- Infos Forever incertaines : le dire dans la page (« à confirmer en jeu »), jamais de chiffre inventé ; mettre `asOf` à jour à chaque révision du contenu.
- Git : comme le portfolio, branche de feature, fusion dans `main` par PR une fois la CI verte. Paul apparaît seul sur GitHub : son identité Git, aucune ligne `Co-Authored-By` ni mention de Claude dans les commits et les PR.

## Veille des hotfixes (automatique)

Chaque mercredi, `/usr/local/bin/forever-veille.sh` (crontab paul sur aubrais) lance Claude Code sans interaction avec `scripts/veille-hotfix.md` : lecture des hotfixes des classes Alliance depuis la dernière veille, correction du site sur une branche `veille/AAAA-MM-JJ`, puis `scripts/livrer.sh` pousse, ouvre la PR, attend la CI et fusionne si elle est verte ; Paul est prévenu par ntfy (rien les semaines sans changement). `-n` = simulation. Log `~/logs/forever-veille.log`, date de la dernière veille dans `~/.local/state/aubrais/forever-veille`.

## Version de RXPGuides

Paul utilise la version **payante** de RXPGuides, téléchargée depuis son compte RestedXP (la version gratuite de GitHub/CurseForge n'a pas les routes 20-60, ne pas la recommander). Les chapitres du site viennent de son archive 4.11.36 ; on n'en publie que la structure (noms, niveaux, donjons), jamais le contenu des étapes. Pour mettre à jour, Paul envoie la nouvelle archive.

