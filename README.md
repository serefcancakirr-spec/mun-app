# MUN çantası

Model United Nations için araştırmadan oylamaya kadar hazırlık uygulaması. Arayüz Türkçedir.

| Bölüm | Kim için | Ne yapar |
|---|---|---|
| Panel | Delege | Günün önerisi, beş adımlı öğrenme yolu, takılınan yere göre yönlendirme, ülke ve konu |
| Günün görevi | Delege | Her gün üç soru ve bir cümle, 20 rozet |
| Öğren | Yeni başlayan | Dört aşamada yedi temel ders, ayrıca Harvard ve THIMUN için üçer usul dersi. Her derste adımlar, hazır kalıplar ve sık sorulanlar |
| Alıştırma | Delege | Dokuz alıştırma: oturum durumları, sıralama, oy hesabı, cümle seçme, sesli konuşma, müzakere, kaynak, yetki ve karar maddesi |
| Komite oyunu | Delege | Hayalî ülkelerle on aşamalı oyun. Görüşmeler, sözler ve seçilen maddeler oylamayı belirler |
| Kriz anı | Delege | Süreli üç hayalî kriz. Haberler, directive yazma ve üç göstergeyi ayakta tutma |
| Yazma ve usul | Delege | Study guide çalışma, QTBA cevaplama ve cevap defteri, araştırma yöntemi, position paper örnekleri, yapay zekâsız yazma, karar yazma, rules of procedure, code of conduct, opening speech, motion, GSL ve başkanlık rehberleri |
| Konu rehberi | Delege | 17 konu: nedenler, terimler, taraflar, gerçek örnek, öneriler, zor sorular ve komiteye göre bakış |
| Araştır | Delege | Ülke ve konuya göre hazır aramalar, kaynak notları |
| Metni anla | Delege | Diplomatik kalıpların Türkçe açıklaması |
| Yaz | Delege | Position paper, konuşma provası, karar biçimi |
| Kurallar | Delege | Harvard, THIMUN ve UNA-USA. Kural başına ayrıntı, anlara göre süzme, örnek diyaloglar, oy hesabı, kural kitabı özeti, cep kartı |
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

## Bilinmesi gerekenler

- Konu rehberlerindeki sayılar `checkedAt` tarihinde kontrol edildi (`src/data/guides.ts`). Yeni sezonda güncellenmeli.
- Sunucu ve hesap yoktur. Veriler kullanıcının tarayıcısında durur.
- İlerleme kodu şifreli değildir. Ad, ülke, komite, sayılar, biten dersler ve alıştırma sonuçlarını taşır, not içeriği taşımaz.
- Uygulama tek bir konferansa bağlı değildir. Harvard usulü *HMUN 2027 Guide to Delegate Preparation* belgesine dayanır. UNA-USA listesi yaygın uygulamayı anlatır, resmî kaynaktan doğrulanmamıştır. THIMUN usulü *THIMUN The Hague Student Officer Manual 2026* ile THIMUN Vakfı’nın *General Rules of Procedure* kitapçığına dayanır.
- Bu proje Harvard MUN, UNA-USA ya da THIMUN ile bağlantılı değildir.
