# MUN çantası

Model United Nations için araştırmadan oylamaya kadar hazırlık uygulaması. Arayüz Türkçedir.

| Bölüm | Kim için | Ne yapar |
|---|---|---|
| Panel | Delege | Konferans, geri sayım, hazırlık listesi, yedekleme |
| Öğren | Yeni başlayan | Sekiz kısa ders ve soru |
| Araştır | Delege | Ülke ve konuya göre hazır aramalar, kaynak notları |
| Metni anla | Delege | Diplomatik kalıpların Türkçe açıklaması |
| Yaz | Delege | Position paper, konuşma provası, karar biçimi |
| Kurallar | Delege | HMUN, UNA-USA ve THIMUN usulü |
| Başkan masası | Chair | Yoklama, konuşmacı listesi, öneriler, oylama |
| Takım | Danışman | Öğrencilerin ilerleme kodlarını toplama |

## Çalıştırma

```sh
npm install
npm run dev      # geliştirme
npm test         # mantık testleri
npm run build    # dist/ klasörüne derleme
```

`dist/` herhangi bir statik sunucuda çalışır.

## Bilinmesi gerekenler

- Sunucu ve hesap yoktur. Veriler kullanıcının tarayıcısında durur.
- İlerleme kodu şifreli değildir. Ad, ülke, komite ve sayıları taşır, not içeriği taşımaz.
- HMUN kuralları *HMUN 2027 Guide to Delegate Preparation* belgesine dayanır. UNA-USA ve THIMUN listeleri yaygın uygulamayı anlatır, resmî kaynaktan doğrulanmamıştır.
- HMUN hazırlıkta da yapay zekâyı yasaklar. Uygulamanın içinde yapay zekâ özelliği yoktur.
- Bu proje Harvard MUN, UNA-USA ya da THIMUN ile bağlantılı değildir.
