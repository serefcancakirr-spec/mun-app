/** Gerçek belgelerle doldurulmuş örnek araştırma dosyası: Avusturya, otonom silahlar */
export interface Finding { q: string; search: string; path: string; note: string; source: [string, string]; lesson: string }
export const dossier: Finding[] = [
  { q: 'Sorun tam olarak ne?', search: 'site:icrc.org autonomous weapon systems position', path: 'Tanımı, savaş hukuku konusunda uzman bir kurumda aradım: Kızılhaç (ICRC).',
    note: 'Otonom silah, hedefi insan müdahalesi olmadan seçip ona güç uygulayan silahtır. Asıl kaygı, kararın sonucundan kimin sorumlu olacağı.', source: ['ICRC, otonom silahlar hakkındaki tutumu, 2021', 'https://www.icrc.org/en/document/icrc-position-autonomous-weapon-systems'],
    lesson: 'Tanım iki cümleyi geçmiyor. Daha uzunsa konuyu henüz anlamamışsındır.' },
  { q: 'BM bugüne kadar ne yaptı?', search: '"lethal autonomous weapons systems" resolution General Assembly', path: 'Bir haberde ilk kararın numarasını gördüm. Sonra kararın adıyla arayıp sonraki yılları buldum.',
    note: 'Genel Kurul üç yıl üst üste karar aldı: 78/241 (2023), 79/62 (2024), 80/57 (2025).', source: ['A/RES/80/57, 1 Aralık 2025', 'https://digitallibrary.un.org/record/4095989'],
    lesson: 'Bir karar bulunca adını ara. Aynı konuda her yıl yeni bir karar çıkabilir, en yenisini kullan.' },
  { q: 'Ülken bu konuda ne diyor?', search: 'site:bmeia.gv.at autonomous weapons', path: 'Avusturya Dışişleri Bakanlığı’nın sitesinde konuyu aradım.',
    note: 'Avusturya, otonom silahlar için yasal olarak bağlayıcı bir belge istiyor ve silah üzerinde anlamlı insan kontrolünü şart görüyor.', source: ['Avusturya Dışişleri Bakanlığı, Autonomous Weapons Systems sayfası', 'https://www.bmeia.gv.at/en/european-foreign-policy/disarmament/conventional-arms/autonomous-weapons-systems'],
    lesson: 'Bu, bütün yazının ana cümlesi olur: “Austria supports a legally binding instrument…”' },
  { q: 'Ülken nasıl davrandı?', search: 'A/RES/79/62 Austria', path: 'Kararın UN Digital Library sayfasını açtım, “sponsors” bölümünde Avusturya’yı aradım.',
    note: 'Avusturya, 79/62 sayılı kararın taslağını sunan ülkelerden biriydi. Yani yalnızca desteklemedi, işi başlatanlar arasındaydı.', source: ['A/RES/79/62 kaydı, 2 Aralık 2024', 'https://digitallibrary.un.org/record/4071100'],
    lesson: 'Taslağı sunmak, evet oyundan daha güçlü bir kanıttır.' },
  { q: 'Hangi sayılar bunu kanıtlıyor?', search: 'lethal autonomous weapons systems resolution vote 2023 2024 2025', path: 'Üç kararın oy sonucunu yan yana yazdım.',
    note: 'Evet, hayır, çekimser: 2023’te 152-4-11, 2024’te 166-3-15, 2025’te 164-6-7. Destek yüksek, ama hayır diyen de arttı.', source: ['UN Digital Library, 78/241, 79/62 ve 80/57 oy sonuçları', 'https://digitallibrary.un.org/record/4095989'],
    lesson: 'Tek sayı bir andır. Aynı şeyin üç yıllık hâli ise bir hikâye anlatır.' },
  { q: 'Kim karşı çıkıyor, çözüm ne?', search: 'autonomous weapons resolution voted against 2025', path: 'Hayır oylarına baktım, sonra bu ülkelerin gerekçesini aradım.',
    note: '2025’te hayır diyenler: ABD, Belarus, Burundi, İsrail, Kuzey Kore, Rusya. Masadaki çözüm iki parçalı: bazı silahları yasaklamak, kalanına kural koymak.', source: ['A/RES/80/57 oy kaydı, 1 Aralık 2025', 'https://digitallibrary.un.org/record/4095989'],
    lesson: 'Sıradaki iş: Bu ülkelerden biri seninle aynı komitedeyse gerekçesini de bul.' },
]
