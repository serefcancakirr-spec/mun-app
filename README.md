# MUN çantası

Model United Nations için araştırmadan oylamaya kadar hazırlık uygulaması. Arayüz Türkçe ve İngilizcedir. Dil, her sayfanın üstündeki TR ve EN düğmeleriyle değişir.

| Bölüm | Kim için | Ne yapar |
|---|---|---|
| Karşılama | Yeni başlayan | Üç kısa soru: deneyim, konferans tarihi, ülke ve konu |
| Bugün | Delege | Konferansa kalan güne bölünmüş plan, bugünün adımları, takılınan yere göre yönlendirme, ülke ve konu. Tarih yoksa beş adımlı öğrenme yolu |
| Point ve yield cümleleri | Delege | Usule göre hazır cümleler, başkanın cevabı, sık yanlış ve “Hangisini demeliyim?” (`src/data/points.ts`) |
| Caucus sohbeti | Delege | 22 kurmaca sohbet: tanışma, pazarlık, zor anlar, kriz ve özel komiteler. Birden çok iyi cevap vardır, karşı taraf seçime göre yanıt verir |
| Karakterim | Delege | Kriz, senato, meclis ve mahkemede ülke yerine karakter: 12 görev, yetkiler, karakter kartı ve göreve uygun örnek emir |
| Nasıl kullanılır | Herkes | Üç adımda başlangıç, on iki iş için sıralı sayfalar. Aramada bir iş yazılınca (“resolution”) aynı adımlar en üstte çıkar |
| Günün görevi | Delege | Her gün üç soru ve bir cümle, 21 rozet |
| Öğren | Yeni başlayan | Dört aşamada yedi temel ders, ayrıca Harvard ve THIMUN için üçer usul dersi. Her derste adımlar, hazır kalıplar ve sık sorulanlar |
| Alıştırma | Delege | Dokuz alıştırma: oturum durumları, sıralama, oy hesabı, cümle seçme, sesli konuşma, müzakere, kaynak, yetki ve karar maddesi |
| Oturum modu | Delege | Salonda tek elle: ihtiyaca göre cümle, konuşma sayacı, ülke tutumlu hızlı not, oylama yardımı |
| Kürsü provası | Yeni başlayan | Dört basamaklı konuşma provası, cihazda kalan ses kaydı, süre ve hız, tek maddelik öneri |
| Komite oyunu | Delege | Hayalî ülkelerle on aşamalı oyun. Görüşmeler, sözler ve seçilen maddeler oylamayı belirler |
| Kriz anı | Delege | Üç hayalî kriz. Yazarak (dosya, açık uçlu metin, backroom soruları, örnek metin; `src/data/crisisFile.ts`) ya da hızlı ve seçmeli oynanır |
| Yazma ve usul | Delege | İlk konferans günü (akış ve çanta listesi), study guide çalışma, QTBA cevaplama ve cevap defteri, araştırma yöntemi, position paper örnekleri, yapay zekâsız yazma, karar yazma, rules of procedure, code of conduct, opening speech, motion, GSL ve başkanlık rehberleri |
| Konu rehberi | Delege | 17 konu: nedenler, terimler, taraflar, gerçek örnek, öneriler, zor sorular ve komiteye göre bakış |
| Araştır | Delege | Ülke ve konuya göre hazır aramalar, kaynak notları |
| Metni anla | Delege | Diplomatik kalıpların Türkçe açıklaması |
| Çeviri | Delege | MUN terimleri, cümleler, ülkeler ve komiteler için iki dilli sözlük, hazır cümle çiftleri, sık çeviri hataları ve serbest metin çevirisi |
| Yaz | Delege | Position paper, konuşma provası, karar biçimi |
| Kurallar | Delege | Harvard, THIMUN ve UNA-USA. Kural başına ayrıntı, anlara göre süzme, örnek diyaloglar, oy hesabı, usulün özeti, cep kartı |
| Başkan masası | Chair | Yoklama, konuşmacı listesi, öneri denetimi, caucus sayacı, belge takibi, üç sayım yöntemi, veto, katılım kaydı, kürsü cümleleri |
| Takım | Danışman | Öğrencilerin ilerleme kodlarını toplama, ders ve alıştırma eksikleri |

## Çalıştırma

```sh
npm install
npm run dev      # geliştirme
npm test         # mantık testleri
npm run build    # dist/ klasörüne derleme
```

`main` dalına gönderilen her değişiklik test edilir ve GitHub Pages’te yayınlanır: https://serefcancakirr-spec.github.io/mun-app/

## Android uygulaması

Uygulama, `dist/` klasörünü Capacitor ile telefona taşır. Bütün sayfalar cihazdadır, internet yalnızca dış bağlantılar için gerekir. Node 24, Java 21 ve Android SDK 37 ister.

```sh
npm run android                       # siteyi derler ve Android projesine kopyalar
cd android && ./gradlew assembleDebug # deneme APK’sı
```

- Tarayıcıda olmayan işler (yazdırma, sesli okuma, ekranı açık tutma, dosya paylaşma, kaydın ikinci kopyası) `src/lib/native.ts` içindedir. Sitede tarayıcı karşılıkları kullanılır.
- Hatırlatmaları `src/lib/reminders.ts` hesaplar, telefon kendisi kurar. Günde en çok bir tanedir.
- `android/` değişince GitHub Actions da deneme APK’sı derler.
- Uygulama kimliği `com.muncantasi.app`. Mağazada ilk yayından sonra değiştirilemez.
- Mağaza metinleri, görselleri ve adım adım yayın rehberi `magaza/` klasöründedir. İmzalı dosyayı “Mağaza sürümü” iş akışı üretir.
- Gizlilik metni `src/data/privacy.ts` içindedir, uygulamada ve `gizlilik.html` sayfasında aynı metin görünür.
- Logo `public/icon.svg`. Değişirse `mipmap-*`, `icon-192.png`, `icon-512.png`, `icon-maskable.png`, `ic_stat_mun.xml` ve `App.tsx` içindeki `Logo` da yenilenmeli.

## Metin ekleme ve İngilizcesi

Metinler kodda Türkçe yazılır. İngilizcesi `src/i18n/en.json` içindedir, anahtarı Türkçe metnin kendisidir. Yeni bir metin ekleyip İngilizcesini yazmazsan `npm test` hangisinin eksik olduğunu söyler. İki dilde aynı kalan metinler `scripts/same.json` listesindedir. `lang="tr"` yazan öğeler çevrilmez.

## Bilinmesi gerekenler

- Plan `src/lib/plan.ts` içinde hesaplanır. 2 gün ve daha az, 7 gün ve daha az, daha uzun süre için ayrı adım listesi vardır. Position paper son günü yazılmışsa yazma adımları o günü geçmez. Bugünün listesi gün içinde sabit kalır, kalan adımlar ertesi gün yeniden bölünür.

- Konu rehberlerindeki sayılar `checkedAt` tarihinde kontrol edildi (`src/data/guides.ts`). Yeni sezonda güncellenmeli.
- Prova kayıtları yalnızca sayfa açıkken bellekte durur, kaydedilmez ve gönderilmez. Cihazda yalnızca süre, kelime sayısı ve basamak saklanır.
- Yaklaşan konferanslar `src/data/conferences.json` içindedir. Derleme bunu `konferanslar.json` olarak da yayınlar, telefon uygulaması açılışta oradan yeniler.
- `node scripts/links.mjs` dış bağlantıları dener. GitHub Actions bunu her ay yapar.
- Sunucu ve hesap yoktur. Veriler kullanıcının cihazında durur. Android’in bulut yedeği kapalıdır, telefondan telefona doğrudan aktarım açıktır.
- İlerleme kodu şifreli değildir. Ad, ülke, komite, sayılar, biten dersler ve alıştırma sonuçlarını taşır, not içeriği taşımaz.
- Uygulama tek bir konferansa bağlı değildir. Harvard usulü *HMUN 2027 Guide to Delegate Preparation* belgesine dayanır. UNA-USA listesi yaygın uygulamayı anlatır, resmî kaynaktan doğrulanmamıştır. THIMUN usulü *THIMUN The Hague Student Officer Manual 2026* ile THIMUN Vakfı’nın *General Rules of Procedure* kitapçığına dayanır.
- Kaynak belgelerin metni kopyalanmaz: bilgi kendi cümlelerimizle ve kendi sıramızla yazılır, belgeye bağlantı verilir. Kaynaklar, bağlantısızlık notu ve açık kaynak lisansları `#kaynaklar` sayfasındadır. Yeni bir kütüphane ya da yazı tipi eklenirse lisansı `src/lib/licenses.ts` içine de eklenmeli.
- Bu proje Harvard MUN, UNA-USA ya da THIMUN ile bağlantılı değildir.
