#!/usr/bin/env bash
# Installe l'APK sur l'émulateur Android de GitHub Actions, lance le jeu, ouvre la
# mission 1 et capture l'écran. Résultats dans captures-apk/ (artefact du workflow).
set -uo pipefail
# shellcheck source=/dev/null
source apk/app.env
OUT=captures-apk
mkdir -p "$OUT"
adb install -r "$NOM.apk"
adb shell pm list packages | grep -q "$APP_ID" || { echo "ECHEC : APK non installée"; exit 1; }
adb logcat -c
adb shell am start -W -n "$APP_ID/.MainActivity"
sleep 25
adb exec-out screencap -p > "$OUT/01-lancement.png"
# Taille de l'écran.
read -r W H < <(adb shell wm size | sed -n 's/.*: \([0-9]*\)x\([0-9]*\).*/\1 \2/p' | tail -1)
# Bandes dessinées : toucher « Télécharger le PDF » doit déposer le fichier dans Téléchargements.
# Les éléments sont cherchés par leur texte dans l'arbre d'accessibilité de la WebView.
position() { # position « texte » : écrit « x1 y1 x2 y2 » du premier élément qui le porte
  adb shell uiautomator dump /sdcard/ui.xml >/dev/null 2>&1
  adb exec-out cat /sdcard/ui.xml | tr '>' '\n' | grep -F "$1" | head -1 |
    sed -n 's/.*bounds="\[\([0-9]*\),\([0-9]*\)\]\[\([0-9]*\),\([0-9]*\)\]".*/\1 \2 \3 \4/p'
}
echec() {
  echo "ECHEC : $1"
  adb exec-out screencap -p > "$OUT/erreur.png"
  adb exec-out cat /sdcard/ui.xml > "$OUT/ui.xml"
  adb shell dumpsys activity activities | grep -i -E "ResumedActivity" | tee "$OUT/activite.txt"
  adb logcat -d | grep -E "FATAL|AndroidRuntime|ActivityManager|ActivityTaskManager|Capacitor|chromium" | tail -300 > "$OUT/logcat.txt"
  exit 1
}
toucher() { # toucher « texte » : fait défiler vers le bas jusqu'à le voir, puis le touche
  local x1 y1 x2 y2
  for _ in 1 2 3 4 5 6 7 8; do
    read -r x1 y1 x2 y2 < <(position "$1")
    if [ -n "${y2:-}" ] && [ "$y2" -gt "$y1" ] && [ "$x2" -gt "$x1" ] && [ $(((x1 + x2) / 2)) -lt "$W" ] && [ "$y2" -lt $((H * 95 / 100)) ]; then
      adb shell input tap $(((x1 + x2) / 2)) $(((y1 + y2) / 2)); sleep 3; return 0
    fi
    adb shell input swipe $((W / 2)) $((H * 75 / 100)) $((W / 2)) $((H * 45 / 100)) 600; sleep 2
  done
  echec "« $1 » introuvable à l'écran"
}
if [ -d bd ]; then
  # Sur un petit écran, l'onglet des bandes dessinées est à droite : faire glisser la rangée d'onglets.
  read -r x1 y1 x2 y2 < <(position "Mon entra")
  [ -n "${y2:-}" ] || echec "les onglets du jeu ne sont pas à l'écran"
  for _ in 1 2; do adb shell input swipe $((W * 90 / 100)) $(((y1 + y2) / 2)) $((W * 10 / 100)) $(((y1 + y2) / 2)) 400; sleep 2; done
  toucher "Mes bandes"
  adb exec-out screencap -p > "$OUT/02-bandes-dessinees.png"
  toucher "le PDF"
  adb exec-out screencap -p > "$OUT/03-pdf.png"
  adb shell 'ls -l /sdcard/Download/' | tee "$OUT/telechargements.txt"
  grep -q "\.pdf" "$OUT/telechargements.txt" || echec "aucun PDF dans Téléchargements"
  echo "OK : PDF d'une bande dessinée enregistré dans Téléchargements"
fi
adb shell dumpsys package "$APP_ID" | grep -E "versionName|permission" > "$OUT/paquet.txt"
adb logcat -d | grep -i -E "Capacitor|chromium|Console|AndroidRuntime|FATAL" | tail -200 > "$OUT/logcat.txt"
# Le processus doit être vivant (pas de plantage au démarrage).
adb shell pidof "$APP_ID" > "$OUT/pid.txt" || { echo "ECHEC : l'application s'est arrêtée"; cat "$OUT/logcat.txt"; exit 1; }
echo "OK : application lancée (pid $(cat "$OUT/pid.txt"))"
