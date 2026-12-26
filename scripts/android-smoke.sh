#!/usr/bin/env bash
# Sanal telefonda uygulamayı açar, sayfaları gezer. Sonuçlar GitHub'da not olarak görünür.
set -u
P=com.muncantasi.app; bad=0
ok() { echo "::notice::✓ $1"; }
no() { echo "::error::✗ $1"; bad=1; }
adb uninstall $P >/dev/null 2>&1
echo "::group::$1"
adb install -r "$1" || { no "kurulum"; exit 1; }
adb logcat -c
adb shell am start -W -n $P/.MainActivity
sleep 12
adb exec-out screencap -p > ekran.png
node scripts/android-smoke.mjs || bad=1
# Herkese açık günlükte görülebilsin diye küçük bir ekran görüntüsü
ffmpeg -v error -i ekran.png -vf scale=300:-1 -q:v 9 -f mjpeg - | base64 -w4000 | head -7 | nl -w1 -s' ' | while read -r n x; do echo "::notice title=ekran$n::$x"; done
adb logcat -d > gunluk.txt
grep -E "FATAL EXCEPTION|ANR in $P" gunluk.txt && no "uygulama çöktü"
[ $bad = 1 ] && grep -E 'Capacitor/Console|chromium' gunluk.txt | grep -iE 'error|uncaught' | tail -5 | cut -c1-400 | while read -r x; do echo "::notice::günlük $x"; done
adb shell pidof $P >/dev/null && ok "uygulama ayakta" || no "uygulama kapandı"
exit $bad
