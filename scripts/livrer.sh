#!/bin/bash
# livrer.sh BRANCHE "titre" "description" : la branche est déjà commitée ; pousse, ouvre la PR,
# attend la CI et fusionne seulement si le job « build » est vert. Jeton : ~/.config/forever/github-token.
set -euo pipefail
cd "$(dirname "$0")/.."
B=$1
T=$(cat ~/.config/forever/github-token)
API=https://api.github.com/repos/CraskyFr/forever
H=(-H "Authorization: Bearer $T" -H "Accept: application/vnd.github+json")

git push -q -u origin "$B" 2>&1 | grep -v '^remote:' || true
# Ouverture de la PR : GitHub renvoie parfois une réponse vide, on réessaie (3 fois, 15 s d'écart).
CORPS=$(python3 -c 'import json,sys; print(json.dumps({"title":sys.argv[1],"head":sys.argv[2],"base":"main","body":sys.argv[3]}))' "$2" "$B" "$3")
N=""
for _ in 1 2 3; do
  N=$(curl -s -X POST "${H[@]}" "$API/pulls" -d "$CORPS" | python3 -c 'import sys,json; print(json.load(sys.stdin)["number"])' 2>/dev/null) && break
  # La PR a pu être créée malgré la réponse vide : on la cherche avant de réessayer.
  N=$(curl -s "${H[@]}" "$API/pulls?head=CraskyFr:$B" | python3 -c 'import sys,json; l=json.load(sys.stdin); print(l[0]["number"]) if l else sys.exit(1)' 2>/dev/null) && break
  sleep 15
done
[ -n "$N" ] || { echo "PR impossible à ouvrir"; exit 1; }
echo "PR #$N"

# État des checks du dernier commit : « build=completed/success … FIN » quand tout est terminé.
etat() {
  curl -s "${H[@]}" "$API/commits/$1/check-runs" | python3 -c '
import sys, json
runs = json.load(sys.stdin).get("check_runs", [])
print(" ".join(c["name"] + "=" + c["status"] + "/" + str(c["conclusion"]) for c in runs) or "aucun",
      "FIN" if runs and all(c["status"] == "completed" for c in runs) else "")' 2>/dev/null || true
}
SHA=$(git rev-parse HEAD); r=""
for _ in $(seq 1 60); do
  r=$(etat "$SHA")
  case "$r" in *build=*FIN*) break ;; esac
  sleep 10
done
echo "CI : $r"
case "$r" in
  *build=completed/success*)
    curl -s -X PUT "${H[@]}" "$API/pulls/$N/merge" -d '{"merge_method":"merge"}' |
      python3 -c 'import sys,json; d=json.load(sys.stdin); print("fusion :", d.get("merged")); sys.exit(0 if d.get("merged") else 1)' ;;
  *) echo "PAS DE FUSION : CI pas verte"; exit 1 ;;
esac
git checkout -q main && git pull -q
