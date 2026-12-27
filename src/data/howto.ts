/** “Nasıl kullanılır” sayfasının ve aramada en üstte çıkan adımların ortak listesi. Aranan kelimeleri searchWords.ts içindedir. */
export interface Task { id: string; title: string; steps: [href: string, name: string, what: string][] }
export const tasks: Task[] = [
  { id: 'ilk', title: 'İlk kez MUN’a gidiyorum', steps: [
    ['#baslangic', 'Konferans tarihini gir', 'Kalan günlerine bölünmüş bir plan çıkar.'],
    ['#ogren/nedir', '“MUN nedir?” dersini oku', 'İki dakikada temel kelimeleri öğren.'],
    ['#rehber/ilkgun', 'İlk gününde ne olacağına bak', 'Gün akışı ve çanta listesi.']] },
  { id: 'karar', title: 'Karar (resolution) yazacağım', steps: [
    ['#ogren/karar', 'Dersi oku', 'Kararın bölümlerini üç dakikada öğren.'],
    ['#rehber/karar', 'Örneklere bak', 'Üç örnek karar, hazır kalıplar ve amendment yazmak.'],
    ['#yaz/karar', 'Kendi kararını yaz', 'Kalıbı seç, noktalama ve numaralar kendiliğinden gelsin.'],
    ['#alistirma/madde', 'Madde atölyesinde dene', 'Bir maddedeki hatayı bul ve düzelt.']] },
  { id: 'paper', title: 'Position paper yazacağım', steps: [
    ['#ogren/paper', 'Dersi oku', 'Bir sayfalık yazının üç bölümünü öğren.'],
    ['#rehber/paper', 'Örneklere bak', 'Üç örnek yazı, paragraf paragraf açıklamasıyla.'],
    ['#arastir', 'Kaynak bul ve not al', 'Notların yazarken yanında durur.'],
    ['#yaz/paper', 'Kendi yazını yaz', 'Üç kutuyu doldur, sonunda kopyala.']] },
  { id: 'konusma', title: 'Konuşma hazırlayacağım', steps: [
    ['#rehber/acilis', 'Örnek konuşmaları oku', 'Bir dakikanın planı ve üç örnek.'],
    ['#yaz/konusma', 'Kendi konuşmanı yaz', 'Kelimeleri ve süreni hesaplar.'],
    ['#prova', 'Sesli prova yap', 'Sesini kaydet, dinle, yeniden dene.']] },
  { id: 'arastirma', title: 'Konumu ve ülkemi araştıracağım', steps: [
    ['#konular', 'Konunu seç', 'Sorunu, tarafları ve çözüm fikirlerini oku.'],
    ['#arastir', 'Hazır aramaları aç', 'Ülkene ve konuna göre hazırlanmış bağlantılar.'],
    ['#rehber/arastirma', 'Nasıl araştırılır, öğren', 'Nereden başlanır, kaynak nasıl tartılır?'],
    ['#anla', 'Zor metni anla', 'İngilizce BM metnini yapıştır, kalıpların Türkçesini gör.']] },
  { id: 'guide', title: 'Study guide ve QTBA çalışacağım', steps: [
    ['#rehber/guide', 'Study guide’ı üç okumada bitir', 'Neyin altını çizeceğini gör.'],
    ['#rehber/qtba', 'QTBA sorularını cevapla', 'Soru çözücü ve cevap defteri.']] },
  { id: 'kural', title: 'Kuralları ve motion vermeyi öğreneceğim', steps: [
    ['#rehber/usul', 'Mantığını oku', 'Oturum nasıl akar, kim ne zaman konuşur?'],
    ['#kurallar', 'Yapmak istediğini bul', 'Karta dokun, söyleyeceğin cümle ve gereken oy açılsın.'],
    ['#rehber/motion', 'Motion cümleni kur', 'Konuyu ve süreyi seç, cümle hazır gelsin.'],
    ['#alistirma/durum', 'Oturum durumlarında dene', 'Sıra sende olunca ne yapacağını seç.']] },
  { id: 'komite', title: 'Komitemi tanımak istiyorum', steps: [
    ['#komiteler', 'Komiteni bul', 'Kimi temsil edersin, ne yazarsın, nasıl oylanır?'],
    ['#ogren/komite', 'Komitelerin yetkisini öğren', 'Neye karar verebilir, neye veremez?']] },
  { id: 'kriz', title: 'Kriz komitesindeyim', steps: [
    ['#karakter', 'Karakterini seç ve kartını doldur', 'Görevin, isteğin, yetkilerin ve gizli planın.'],
    ['#ogren/kriz', 'Kriz komitesi nasıl işler, oku', 'Haberler, gizli notlar ve kararlar.'],
    ['#ogren/directive', 'Directive yazmayı öğren', 'Backroom’un soru sormadan uygulayacağı emir.'],
    ['#oyun/kriz', 'Kriz oyununda dene', 'Haberler gelirken hızlı karar ver.']] },
  { id: 'salon', title: 'Şu an oturumdayım', steps: [
    ['#salon', 'Oturum modunu aç', 'Ne istediğine dokun, söyleyeceğin İngilizce cümle çıksın.'],
    ['#ceviri', 'Bir kelimeye bak', 'MUN sözlüğü ve hazır cümleler.'],
    ['#rehber/gunluk', 'Küçük bir sorun mu var?', 'Tuvalet, yemek, geç kalmak ve kaybolan eşyalar.']] },
  { id: 'baskan', title: 'Başkanlık yapacağım', steps: [
    ['#rehber/baskanlik', 'Başkanlık rehberini oku', 'Hazırlık, ilk oturum ve zor anlar.'],
    ['#baskan', 'Başkan masasını aç', 'Yoklama, konuşmacı listesi ve oylama.']] },
  { id: 'danisman', title: 'Danışmanım', steps: [
    ['#takim', 'Takım sayfasını aç', 'Konferansı yaz, öğrencilerine giriş bağlantısı gönder.'],
    ['#rehber', 'Rehberleri birlikte okuyun', 'Örnek yazılar ve sınıfta canlandırılacak konuşmalar.']] },
]
/** Alttaki beş düğme */
export const buttons: [href: string, name: string, what: string][] = [
  ['#panel', 'Bugün', 'Konferansa kalan gün ve bugün yapacağın adımlar.'],
  ['#ogren', 'Öğren', 'Sıfırdan başlayan kısa dersler.'],
  ['#hazirlan', 'Hazırlan', 'Konunu anla, araştır, yazını ve konuşmanı yaz.'],
  ['#oturum', 'Oturum', 'Salonda ne diyeceğin, kurallar, alıştırmalar ve oyunlar.'],
  ['#daha', 'Daha fazla', 'Başkan ve danışman sayfaları, yedek ve geri bildirim.'],
]
