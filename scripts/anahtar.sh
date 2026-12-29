#!/usr/bin/env bash
# Mağaza dosyasını imzalayan anahtarı üretir ve GitHub'ın gizli değerlerine ekler.
# Kullanıcının kendi Google Cloud Shell'inde bir kez çalıştırılır. Anahtar ve parola başka yere gönderilmez.
set -euo pipefail
umask 077
R=serefcancakirr-spec/mun-app K="$HOME/mun-anahtar"
command -v gh >/dev/null || { echo "gh bulunamadı. Bu yazıyı Claude'a gönder."; exit 1; }
gh auth status >/dev/null 2>&1 || gh auth login --hostname github.com --git-protocol https --web
# Önce yetki denenir, yoksa anahtar üretilip yarıda kalmasın.
eski=$(gh secret list -R "$R" --json name --jq '.[].name') || { echo "Bu GitHub hesabı depoya gizli değer ekleyemiyor. Depo sahibi hesapla gir."; exit 1; }
if [ ! -s "$K/mun.p12" ]; then
  if grep -q '^ANAHTAR_' <<<"$eski"; then echo "GitHub'da zaten bir anahtar var, üzerine yazılmadı. Bu yazıyı Claude'a gönder."; exit 1; fi
  mkdir -p "$K"
  openssl rand -hex 16 > "$K/parola.txt"
  export PAROLA; PAROLA=$(cat "$K/parola.txt")
  openssl req -x509 -newkey rsa:4096 -sha256 -days 10950 -subj "/CN=MUN cantasi" -keyout "$K/ozel.pem" -out "$K/sertifika.pem" -passout env:PAROLA 2>/dev/null
  openssl pkcs12 -export -name mun -inkey "$K/ozel.pem" -in "$K/sertifika.pem" -passin env:PAROLA -passout env:PAROLA -out "$K/yeni.p12"
  mv "$K/yeni.p12" "$K/mun.p12"; rm "$K/ozel.pem"
fi
base64 -w0 "$K/mun.p12" | gh secret set ANAHTAR_B64 -R "$R"
tr -d '\n' < "$K/parola.txt" | gh secret set ANAHTAR_PAROLASI -R "$R"
echo; echo "TAMAM. Anahtar hazır ve GitHub'a eklendi."
echo "Yedek için iki dosya indirilecek: mun.p12 ve parola.txt. İkisini de kimseye gönderme."
if command -v cloudshell >/dev/null; then cloudshell download "$K/mun.p12" || true; cloudshell download "$K/parola.txt" || true; else echo "Dosyalar: $K"; fi
