#!/usr/bin/env bash
# Déploiement du portfolio : push GitHub → pull VPS → purge Cloudflare → vérification
set -euo pipefail

cd "$(dirname "$0")"

SERVER="root@173.212.248.140"
WEBROOT="/var/www/portfolio"
BRANCH="main"
URL="https://portfolio.adnovaapp.com"

# Cloudflare (optionnel) : credentials lus depuis deploy/.env.cloudflare ou l'environnement
if [ -f deploy/.env.cloudflare ]; then
  source deploy/.env.cloudflare
fi
CF_ZONE_ID="${CF_ZONE_ID:-}"
CF_API_TOKEN="${CF_API_TOKEN:-}"

echo "==> Vérification du dépôt local"
if [ -n "$(git status --porcelain)" ]; then
  echo "❌ Modifications non commitées :"
  git status --short
  echo "   Fais 'git add' + 'git commit' d'abord, puis relance ./deploy.sh"
  exit 1
fi

# Fichiers modifiés depuis le dernier push (pour les avertissements de cache)
changed=$(git diff --name-only "origin/${BRANCH}..HEAD" 2>/dev/null || true)

echo "==> Push vers GitHub"
git push origin "${BRANCH}"

echo "==> Mise à jour du serveur"
ssh -o BatchMode=yes "$SERVER" \
  "cd ${WEBROOT} && git pull --ff-only origin ${BRANCH} && chown -R www-data:www-data ${WEBROOT}"

if [ -n "$CF_ZONE_ID" ] && [ -n "$CF_API_TOKEN" ]; then
  echo "==> Purge du cache Cloudflare"
  if curl -s --max-time 20 \
      -X POST "https://api.cloudflare.com/client/v4/zones/${CF_ZONE_ID}/purge_cache" \
      -H "Authorization: Bearer ${CF_API_TOKEN}" \
      -H "Content-Type: application/json" \
      --data '{"purge_everything":true}' | grep -q '"success":true'; then
    echo "   Cache purgé."
  else
    echo "   ⚠️  Échec de la purge — vérifie CF_ZONE_ID / CF_API_TOKEN."
  fi
else
  echo "==> Cache Cloudflare : non purgé (credentials absents — optionnel)"
  echo "    Voir deploy/.env.cloudflare.example pour l'activer."
fi

# script.js/styles.css sont cachés 7 jours (config nginx "immutable") :
# si l'un change, la version '?v=' dans index.html doit changer aussi.
if echo "$changed" | grep -qE '^(script\.js|styles\.css)$'; then
  echo "⚠️  script.js ou styles.css a changé : mets à jour le '?v=...' dans index.html avant de communiquer le site."
fi

echo "==> Vérification"
status=$(curl -s -o /dev/null -w "%{http_code}" --max-time 15 "$URL")
if [ "$status" = "200" ]; then
  echo "✅ En ligne : $URL"
else
  echo "❌ $URL répond $status — vérifie le serveur."
  exit 1
fi
