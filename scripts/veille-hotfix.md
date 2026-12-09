Tu fais la veille hebdomadaire des hotfixes de WoW Forever pour le site de ce dépôt (guide du prêtre Humain Alliance, voir CLAUDE.md). Tu tournes sans personne pour répondre : ne pose aucune question, n'attends aucune confirmation.

Dernière veille : {{DEPUIS}}. Aujourd'hui : {{AUJOURDHUI}}.

1. Cherche les notes de patch et hotfixes de WoW Forever publiés depuis la dernière veille (Blizzard en priorité : forums et news officiels ; sinon classicwowforever.com/class-changes/priest/, wofwforever.com, timesaver.gg, wowforeverguides.com). Ouvre les pages, ne te fie pas aux extraits de recherche.
2. Garde seulement ce qui change une information écrite sur le site : sorts du prêtre (niveau, effet, recharge), talents du prêtre (palier, rangs, ajout, retrait), builds (src/data/talents.ts), donjons (niveaux, statut dans RestedXP, quêtes, loot prêtre), routes RestedXP, coûts (monture, double spé), règles d'XP. Ignore le reste (autres classes, PvP, bugs sans effet sur le guide).
3. Si rien ne touche le site : ne modifie aucun fichier, et termine ta réponse par exactement deux lignes :
   STATUT: RIEN
   RESUME: <une phrase : ce que tu as lu et pourquoi rien ne change>
4. Si quelque chose touche le site :
   - crée la branche `veille/{{AUJOURDHUI}}` depuis main ;
   - corrige les pages et données concernées, en citant la source (lien) et la date dans la page ; mets `asOf` de src/data/site.ts à la date du jour ;
   - un build de talents qui ne respecte plus les paliers fait échouer le build : corrige alors le build ou signale-le dans le texte de la page ;
   - vérifie : `docker run --rm -u 1000:1000 -e HOME=/tmp -v "$PWD":/app -w /app node:22-alpine sh -c 'npm run format && npm run check && npm run build'` doit réussir ;
   - fais un seul commit avec l'identité Git du dépôt (déjà configurée), message en français, sans aucune mention de Claude ni ligne Co-Authored-By ;
   - ne pousse pas, n'ouvre pas de PR : le script qui t'a lancé s'en charge ;
   - termine ta réponse par exactement trois lignes :
     STATUT: MODIFIE
     BRANCHE: veille/{{AUJOURDHUI}}
     RESUME: <une phrase pour la notification iPhone : ce qui a changé dans le jeu et sur le site>
5. En cas de doute sur une information (sources qui se contredisent), écris ce que dit chaque source dans la page plutôt que de trancher, et dis-le dans RESUME.
