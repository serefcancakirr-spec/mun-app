/** Açıklamalı örnek kararlar */
export interface ResolutionSample {
  id: string; tab: string; style: 'hmun' | 'thimun'; about: string; head: [string, string][]; organ: string
  pre: { phrase: string; text: string; note: string }[]
  op: { phrase: string; text: string; subs?: string[]; note: string }[]
  real: string
}
export const resolutionSamples: ResolutionSample[] = [
  {
    id: 'harvard', tab: 'Harvard biçimi', style: 'hmun', about: 'Genel Kurul 3. Komite için, mültecilere ev sahipliği yapan kasabalar hakkında.',
    head: [['Committee', 'Social, Humanitarian and Cultural Committee'], ['Topic', 'Refugee Protection'], ['Sponsors', 'Colombia, Germany, Jordan, Uganda'], ['Signatories', 'Brazil, Canada, Kenya, Norway, Türkiye']], organ: 'The General Assembly,',
    pre: [
      { phrase: 'Recalling', text: 'its resolution 73/151 of 2018, in which it affirmed the Global Compact on Refugees', note: 'Var olan bir karara dayanıyor. Komite “Bu işe yeni başlamıyoruz” diyor.' },
      { phrase: 'Deeply concerned', text: 'that 117.8 million people were forcibly displaced worldwide at the end of 2025', note: 'Sorunun büyüklüğü tek sayıyla anlatılıyor.' },
      { phrase: 'Recognizing', text: 'that towns near borders often receive many new residents before they receive additional schools, clinics or teachers', note: '1. ve 2. karar maddelerinin nedeni bu. Her karar maddesinin arkasında bir giriş maddesi olsun.' },
      { phrase: 'Noting with approval', text: 'the efforts of host countries that have given displaced people the right to work and study', note: 'Ev sahibi ülkelerin emeğini tanıyor. Bu cümle oy kazandırır.' },
    ],
    op: [
      { phrase: 'Encourages', text: 'Member States to include refugee children in national schools within three months of their arrival;', note: 'Kim, ne ve ne zaman belli. Fiil yumuşak, çünkü eğitim ülkelerin kendi yetkisinde.' },
      { phrase: 'Requests', text: 'the United Nations High Commissioner for Refugees (UNHCR) to create a Host Community Programme that will:', subs: ['help towns that receive the most new arrivals to build classrooms and clinics', 'train local teachers and health workers together with refugee professionals', 'publish a short report every year on how the funds were used'], note: 'Ana madde işi söylüyor, alt maddeler ayrıntısını. Üçüncü alt madde hesap vermeyi sağlıyor.' },
      { phrase: 'Recommends', text: 'that the programme be financed through voluntary contributions from Member States, development banks and private donors;', note: '“Parayı kim verecek?” sorusunun cevabı. Bu madde olmazsa ilk soru bu olur.' },
      { phrase: 'Calls upon', text: 'Member States that host few refugees to increase resettlement places or financial support, according to their capacity;', note: '“According to their capacity” küçük ülkelerin de evet demesini kolaylaştırır.' },
      { phrase: 'Further requests', text: 'the Secretary-General to report to the General Assembly on the implementation of this resolution at its next session.', note: 'Takip maddesi. Son madde olduğu için noktayla bitiyor.' },
    ],
    real: '73/151 sayılı karar ve yerinden edilme sayısı gerçektir. Program, süreler ve ülke listeleri yazım örneğidir.',
  },
  {
    id: 'thimun', tab: 'THIMUN biçimi', style: 'thimun', about: 'Environment Commission için, denizlerdeki plastik hakkında. Alt maddelerin noktalamasına ve hiçbir kalıbın tekrar etmediğine dikkat et.',
    head: [['FORUM', 'Environment Commission'], ['QUESTION OF', 'Reducing plastic pollution in the oceans'], ['MAIN SUBMITTER', 'Kenya'], ['CO-SUBMITTERS', 'Chile, Fiji, France, Indonesia, Norway, Rwanda']], organ: 'THE ENVIRONMENT COMMISSION,',
    pre: [
      { phrase: 'Alarmed by', text: 'the estimated 19 to 23 million tonnes of plastic waste that leak into lakes, rivers and seas every year', note: 'Sorun ilk maddede, sayısıyla birlikte.' },
      { phrase: 'Recalling', text: 'resolution 5/14 of the United Nations Environment Assembly, which opened negotiations on a legally binding agreement on plastic pollution', note: 'Var olan süreç hatırlatılıyor. Komite bu sürecin yerine geçmiyor, onu destekliyor.' },
      { phrase: 'Bearing in mind', text: 'that many small island states receive waste they did not produce', note: 'Adalet duygusuna sesleniyor ve 3. maddenin nedenini veriyor.' },
    ],
    op: [
      { phrase: 'Calls for', text: 'the creation of a common list of single-use plastic products to be phased out within five years, which will be:', subs: ['prepared by experts chosen by the United Nations Environment Programme (UNEP)', 'reviewed every two years', 'adapted for medical products that have no safe alternative'], note: 'Son alt madde, gelebilecek itirazı önceden karşılıyor.' },
      { phrase: 'Suggests', text: 'that Member States ask plastic producers to pay a small fee, which will be used for:', subs: ['waste collection in coastal cities', 'research on reusable packaging'], note: 'Para kaynağı ve nereye gideceği belli. “Suggests” yumuşak bir fiil, çünkü vergi ülkelerin yetkisindedir.' },
      { phrase: 'Invites', text: 'coastal states to share collection boats, equipment and training with small island developing states;', note: 'Küçük ve uygulanabilir bir iş. Kolay kabul edilir.' },
      { phrase: 'Encourages', text: 'schools and local communities to take part in yearly coastal clean-ups organized with UNEP.', note: 'Kısaltma ikinci kullanımda açılmadan yazılabilir, çünkü ilk maddede açılmıştı.' },
    ],
    real: 'Plastik miktarı ve 5/14 sayılı karar gerçektir. Öneriler ve co-submitter listesi yazım örneğidir. Gerçek bir THIMUN kararında çok daha fazla co-submitter gerekir.',
  },
  {
    id: 'konsey', tab: 'Güvenlik Konseyi', style: 'hmun', about: 'Hayalî iki ülke arasındaki sınır çatışması için kısa bir karar. Fiillerin ne kadar sertleştiğine bak.',
    head: [['Committee', 'Security Council'], ['Topic', 'The Situation between Corvia and Merova'], ['Sponsors', 'France, Kenya'], ['Signatories', 'Brazil, Japan, Malta']], organ: 'The Security Council,',
    pre: [
      { phrase: 'Reaffirming', text: 'the sovereignty and territorial integrity of Corvia and Merova', note: 'İki tarafı da rahatlatan standart bir başlangıç.' },
      { phrase: 'Deeply disturbed', text: 'by attacks on civilians along the border between the two states', note: 'Konseyin neden harekete geçtiğini söylüyor.' },
    ],
    op: [
      { phrase: 'Demands', text: 'that both parties stop all military operations immediately;', note: '“Demands” yalnızca Güvenlik Konseyi’nin fiilidir. Genel Kurul bunu diyemez.' },
      { phrase: 'Decides', text: 'to send an observer mission of up to 300 unarmed monitors to the border for six months;', note: 'Sayı, görev ve süre belli. Süre bitince Konsey durumu yeniden değerlendirir.' },
      { phrase: 'Calls upon', text: 'both parties to open two safe roads for food and medical aid within 48 hours;', note: 'İnsani yardım için ölçülebilir bir istek.' },
      { phrase: 'Requests', text: 'the Secretary-General to report to the Council every 30 days on the implementation of this resolution.', note: 'Düzenli rapor, verilen sözlerin takip edilmesini sağlar.' },
    ],
    real: 'Ülkeler ve olay hayalîdir. Biçim, Güvenlik Konseyi kararlarının diline göre yazıldı.',
  },
]
