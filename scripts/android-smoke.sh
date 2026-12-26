#!/usr/bin/env bash
# Sanal telefonda uygulamayı açar, sayfaları gezer. Sonuçlar GitHub'da not olarak görünür.
set -u
P=com.muncantasi.app; bad=0
ok() { echo "::notice::✓ $1"; }
no() { echo "::error::✗ $1"; bad=1; }
adb install -r android/app/build/outputs/apk/debug/app-debug.apk || { no "kurulum"; exit 1; }
adb logcat -c
adb shell am start -W -n $P/.MainActivity
node scripts/android-smoke.mjs || bad=1
adb exec-out screencap -p > ekran.png
adb logcat -d > gunluk.txt
grep -E "FATAL EXCEPTION|ANR in $P" gunluk.txt && no "uygulama çöktü"
adb shell pidof $P >/dev/null && ok "uygulama ayakta" || no "uygulama kapandı"
exit $bad
