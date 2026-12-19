#!/data/data/com.termux/files/usr/bin/bash
# Lance le portfolio sur le réseau local (Termux ou Linux). Usage : bash serve.sh [port]
cd "$(dirname "$0")" || exit 1
PORT="${1:-8080}"

# Garde le téléphone éveillé (nécessite l'app Termux:API, sinon ignoré)
command -v termux-wake-lock >/dev/null 2>&1 && termux-wake-lock

# Adresse IP Wi-Fi du téléphone
IP="$(ip -4 addr show wlan0 2>/dev/null | grep -oE 'inet [0-9.]+' | cut -d' ' -f2)"
[ -z "$IP" ] && IP="$(ifconfig 2>/dev/null | grep -oE 'inet (addr:)?192\.168\.[0-9.]+|inet (addr:)?10\.[0-9.]+' | grep -oE '[0-9.]+$' | head -n1)"

echo "-------------------------------------------"
echo " Portfolio en ligne sur le réseau local"
echo "   Sur ce téléphone : http://localhost:$PORT"
[ -n "$IP" ] && echo "   Autres appareils  : http://$IP:$PORT"
echo " Arrêter : Ctrl + C"
echo "-------------------------------------------"

if command -v python3 >/dev/null 2>&1; then
  exec python3 -m http.server "$PORT" --bind 0.0.0.0
elif command -v python >/dev/null 2>&1; then
  exec python -m http.server "$PORT" --bind 0.0.0.0
elif command -v node >/dev/null 2>&1; then
  exec node serve.js "$PORT"
else
  echo "Installez Python :  pkg install python"
  exit 1
fi
