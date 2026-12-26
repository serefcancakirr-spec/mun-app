/** Örnek study guide sayfası. Bu site için yazıldı, gerçek bir konferansa ait değildir. */
export const guideSample: { h: string; en: string; mark: string; note: string }[] = [
  { h: 'Introduction', en: 'Most plastic waste in the ocean starts its journey on land. Where waste is not collected, rain and rivers carry it to the sea. The problem therefore begins long before the coast.', mark: 'Ana fikir', note: 'Tek cümle yaz: “Sorun kıyıda değil, karada başlıyor.” Sayı arama, konuyu anla.' },
  { h: 'Key terms', en: 'Single-use plastics: products made to be used once and thrown away. Life cycle: every stage of a product, from raw material to disposal.', mark: 'Terim', note: 'Bu iki terim tartışmanın düğümü. “Life cycle” diyen ülke üretimi de sınırlamak istiyor demektir. Sözlüğüne İngilizcesiyle yaz.' },
  { h: 'Past UN action', en: 'In March 2022 the UN Environment Assembly adopted resolution 5/14 and opened negotiations on a legally binding agreement. The session held in Geneva in August 2025 ended without an agreed text.', mark: 'Belge ve tarih', note: 'Karar numarasını al, aslını aç. Ayrıca guide’ın yazıldığı günden sonra ne olduğunu ara. Study guide aylar önce yazılmış olabilir.' },
  { h: 'Major positions', en: 'Some states want the agreement to limit the production of new plastic. Others, including several oil producers, prefer to focus on recycling and waste management.', mark: 'Taraflar', note: 'Ülkenin adı geçmiyorsa sor: Ülkem plastik mi üretiyor, kirlilikten mi zarar görüyor? Sonra ülkenin kendi sözünü ara.' },
  { h: 'Questions to be addressed', en: '1. Should the agreement limit plastic production? 2. How can waste collection be financed in developing countries? 3. How can compliance be monitored without harming small economies?', mark: 'QTBA', note: 'Komitenin yol haritası. Kararın bu üç soruya cevap vermeli. Her birinin türü farklı: karar, yöntem, denge.' },
  { h: 'Further reading', en: 'UNEP, Plastic Pollution. UNEP/EA.5/Res.14, End plastic pollution.', mark: 'Kaynak', note: 'Araştırmana buradan başla. Yazar bu kaynaklara güvenmiş demektir. İkisini aç, ülkenin adını ara.' },
]
/** Çözülmüş örnek: Kenya, denizlerde plastik */
export const qtbaSample = {
  q: 'How can waste collection be financed in developing countries?',
  steps: [['Tür', 'Yöntem sorusu. Para kaynağını ve yöneteni istiyor.'], ['Kendi cümlenle', 'Çöp toplamak pahalı. Yoksul ülkelerde bunun parası nereden gelecek?'], ['Ülkenin gerçeği', 'Kenya 2017’de plastik poşeti yasakladı. UNEP’in merkezi Nairobi’de. Yani hem kendisi adım attı hem de bu kuruma yakın.'], ['Tek cümlelik cevap', 'Üreticiden alınan küçük bir ücret ve gönüllü katkılarla ortak bir fon kurulmalı.'], ['Olası itiraz', '“Yeni fon istemiyoruz.” Hazır cevap: Fon, var olan bir UNEP programının içinde açılabilir.']] as [string, string][],
  uses: [
    ['Position paper', 'Kenya calls for a fund to help developing countries build collection systems. It would be financed by voluntary contributions and by a small fee on plastic producers.'],
    ['Konuşma', 'Kenya banned plastic bags in 2017. But a ban cannot collect the waste that is already there. Who pays for that? Kenya has a proposal.'],
    ['Karar maddesi', 'Requests the UN Environment Programme to prepare options for a voluntary fund supporting waste collection in developing countries;'],
    ['Soruya cevap', 'The fee would be small, and developing states would have an equal voice in how the fund is used.'],
  ] as [string, string][],
}
