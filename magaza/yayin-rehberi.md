# Google Play yayın rehberi

Google Play yardım sayfalarından 26 Aralık 2026’da kontrol edildi. Ekranlardaki adlar değişebilir.

## 1. Hesap aç

1. play.google.com/console adresinde **kişisel** hesap aç. 18 yaşından büyük olmalısın. Bir kerelik kayıt ücreti 25 dolar.
2. Google yasal adını, adresini, e-postanı ve telefonunu ister, kimliğini doğrular.
3. **Mağazada herkese görünenler:** geliştirici adın, yasal adın, ülken ve geliştirici e-postan. Bazı ülkelerin kuralları telefon ya da açık adresin de görünmesini isteyebilir. Kişisel e-postan yerine bu iş için yeni bir e-posta açman iyi olur.

## 2. Uygulamayı oluştur

| Alan | Cevap |
|---|---|
| Uygulama adı | `tanitim.tr.md` içinde |
| Varsayılan dil | Türkçe. Sonra İngilizceyi çeviri olarak ekle |
| Uygulama mı, oyun mu? | Uygulama |
| Ücretsiz mi? | Ücretsiz |
| Kategori | Eğitim |

## 3. Mağaza sayfası

- Metinler: `tanitim.tr.md` ve `tanitim.en.md`
- Simge: `public/icon-512.png`
- Tanıtım görseli: `gorseller/tr-tanitim.jpg` ve `en-tanitim.jpg`
- Telefon görüntüleri: `gorseller/tr-1.jpg` … `tr-8.jpg`, İngilizcesi `en-1.jpg` … `en-8.jpg`

## 4. “Uygulama içeriği” soruları

| Soru | Cevap |
|---|---|
| Gizlilik politikası | https://serefcancakirr-spec.github.io/mun-app/gizlilik.html |
| Reklam var mı? | Hayır |
| Giriş gerekiyor mu? | Hayır, her yer hesapsız açılır |
| Hedef yaş | 13–15, 16–17 ve 18 üstü. 13 yaş altını seçme, seçersen çocuk uygulaması kuralları başlar |
| Veri güvenliği: veri topluyor ya da paylaşıyor mu? | Hayır. Google “toplama”yı verinin cihazdan çıkması olarak tanımlıyor. Yazılanlar ve ses kaydı cihazda kalıyor. Paylaşma ancak kullanıcı isteyince oluyor. Uygulama yalnızca konferans listesini siteden indirir, kullanıcı hakkında bilgi göndermez |
| Haber, sağlık, finans, devlet uygulaması mı? | Hayır |

**İçerik derecelendirme anketi:** Kategori olarak oyun ya da sosyal ağ dışındaki seçeneği seç. Soruları okuyup doğru cevapla. Bilmen gerekenler:

- Şiddet görüntüsü, cinsellik, küfür, kumar, madde özendirme ve satın alma yoktur.
- Konu rehberlerinde terör, silah, insan ticareti ve kadına yönelik şiddet gibi konular ders olarak, yazıyla anlatılır. Bunu soran bir madde çıkarsa gizleme.
- Kullanıcılar uygulama içinde birbiriyle konuşamaz. Konum paylaşılmaz.

## 5. İmzalı dosya

Mağaza `.aab` dosyası ister. Dosyanın bir anahtarla imzalanması gerekir ve sonraki her güncelleme aynı anahtarı ister. İlk yüklemede **Play App Signing** açık kalsın. Böylece yükleme anahtarı kaybolursa Google’dan yenisini isteyebilirsin.

Anahtar depoya **konmaz**. GitHub’da *Settings > Secrets and variables > Actions* altında iki gizli değer olarak durur:

- `ANAHTAR_B64`: anahtar dosyasının base64 hâli
- `ANAHTAR_PAROLASI`: parolası

Sonra *Actions > Mağaza sürümü > Run workflow* ile sürüm numarasını yazıp dosyayı üretirsin. Sürüm numarası her yüklemede bir artmalı.

## 6. Kapalı test: 12 kişi, 14 gün

Yeni kişisel hesaplarda uygulama doğrudan yayınlanamaz. En az 12 kişinin kapalı teste katılıp **14 gün boyunca ayrılmadan** kalması gerekir.

- 15–16 kişi çağır, biri çıkarsa süre bozulmasın.
- Android telefonu ve Google hesabı olan kişiler gerekir. Öğrencileri çağıracaksan velilerin haberi olsun.
- Testçilerden uygulamayı gerçekten kullanmalarını iste. Google sonunda ne öğrendiğini ve neyi düzelttiğini soruyor, cevapları bir yere yaz.

Gönderebileceğin mesaj:

> Merhaba! MUN’a hazırlananlar için bir uygulama hazırladık ve mağazaya çıkmadan önce denemene ihtiyacımız var. Şu bağlantıya Android telefonundan gir, teste katıl ve uygulamayı kur: [bağlantı]
> Senden iki ricam var: 14 gün boyunca testten çıkma ve en az üç farklı günde kullan. Anlamadığın, bozuk ya da eksik bulduğun her şeyi bana yaz. Teşekkürler!

Geri bildirim için üç soru:

1. Uygulamayı açınca ilk ne yapacağını anladın mı?
2. En çok hangi bölümü kullandın, hangisini hiç açmadın?
3. Takıldığın ya da çalışmayan bir yer oldu mu? Telefonun hangi model?

## 7. Yayına başvur

14 gün dolunca Play Console’da **Apply for production** düğmesi açılır. Test, uygulama ve hazırlık hakkında sorular sorulur. Onaydan sonra yayınlarsın.

## 8. Yayından sonra: davet bağlantısı doğrudan uygulamayı açsın

Uygulama davet bağlantısını tanır, ama Android bağlantıyı kendiliğinden uygulamada açmak için sitenin kök adresinde bir onay dosyası arar. Bu dosya Google’ın verdiği imzayı içerir, bu yüzden ancak Play hesabı açılınca hazırlanabilir.

1. Play Console’da uygulama imzalama sayfasını aç, **App signing key** için yazan SHA-256 değerini al. Bu değer gizli değildir.
2. GitHub’da `serefcancakirr-spec.github.io` adında herkese açık bir depo aç. İçine boş bir `.nojekyll` dosyası ve `.well-known/assetlinks.json` koy:

```json
[{ "relation": ["delegate_permission/common.handle_all_urls"],
   "target": { "namespace": "android_app", "package_name": "com.muncantasi.app", "sha256_cert_fingerprints": ["SHA-256 DEĞERİ"] } }]
```

O zamana kadar bağlantı tarayıcıda açılır. Uygulamayı kullanan öğrenci mesajı ilk sorunun altındaki “Danışmanın bağlantı mı gönderdi?” kutusuna yapıştırabilir.
