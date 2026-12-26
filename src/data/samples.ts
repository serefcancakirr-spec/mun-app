/** Örnek yazılar. Olgular kaynaklı, öneriler yazım örneğidir. */
export interface PaperSample { id: string; country: string; topic: string; committee: string; tag: string; parts: { label: string; en: string; note: string }[]; refs: [string, string][]; real: string }
export const paperSamples: PaperSample[] = [
  {
    id: 'kenya', country: 'Kenya', topic: 'Denizlerde plastik kirliliği', committee: 'United Nations Environment Assembly', tag: 'Ülken konuda öncüyse',
    parts: [
      { label: 'Sorun', en: 'Every year an estimated 19 to 23 million tonnes of plastic waste leak into lakes, rivers and seas. Most of it starts on land, where waste is not collected or cannot be recycled. In March 2022, the UN Environment Assembly met in Nairobi and adopted resolution 5/14, which opened negotiations on a legally binding agreement covering the full life cycle of plastic. The Geneva round of August 2025 ended without a text. States still disagree on whether the treaty should limit production or only improve waste management.', note: 'İlk cümlede bir sayı var. Ardından nedeni, BM’nin yaptığı ve bugünkü tıkanıklık geliyor. Tarih dersi yok.' },
      { label: 'Ülkenin tutumu', en: 'Kenya regards plastic pollution as a threat to health, farming and tourism. In 2017 it banned the production, sale and use of plastic carrier bags, with some of the strictest penalties in the world. Kenya also hosts the headquarters of the UN Environment Programme and has joined the High Ambition Coalition to End Plastic Pollution. National bans, however, cannot stop waste that crosses borders. Kenya therefore supports binding global rules that cover plastic from production to disposal.', note: 'Tutum bir söz değil, yapılmış üç işle kanıtlanıyor. Son cümle ülkenin ne istediğini açıkça söylüyor.' },
      { label: 'Çözüm 1', en: 'First, Kenya proposes a common list of single-use products to be phased out within five years. The list would be reviewed every two years by an expert group under UNEP. Countries that need more time could apply for an extension and would receive technical support.', note: 'Kim: UNEP’e bağlı uzman grubu. Ne: ortak liste. Ne zaman: beş yıl. Zorlanan ülke için de bir yol var.' },
      { label: 'Çözüm 2', en: 'Second, Kenya calls for a fund to help developing countries build collection and recycling systems. It would be financed by voluntary contributions and by a small fee on plastic producers. Informal waste pickers, who already do much of this work, should be included in national plans.', note: 'Paranın nereden geleceği belli. Etkilenen insanlar da düşünülmüş.' },
      { label: 'Karşı görüş ve kapanış', en: 'Kenya expects opposition from states whose economies depend on oil and plastic production. It is ready to discuss longer timelines for them, but not a treaty that ignores production. Kenya looks forward to working with African, island and coastal states on a common text.', note: 'Harvard rehberi, önerine kimin karşı çıkacağını da sorar. Nerede esneyeceğini ve nerede esnemeyeceğini söylemek seni müzakereye hazırlar.' },
    ],
    refs: [['UNEP/EA.5/Res.14, End plastic pollution: towards an international legally binding instrument, 2022', ''], ['UNEP, Plastic Pollution', 'https://www.unep.org/plastic-pollution']],
    real: 'Sayı, 5/14 sayılı karar, Cenevre turu, 2017 yasağı ve koalisyon üyeliği gerçektir. Beş yıllık liste, fon ve üretici ücreti yazım örneğidir.',
  },
  {
    id: 'avusturya', country: 'Avusturya', topic: 'Otonom silahlar', committee: 'DISEC (GA1)', tag: 'Ülken bir karar sunmuşsa',
    parts: [
      { label: 'Sorun', en: 'Autonomous weapons systems can select and attack a target without further human action. This raises a simple question: who is responsible when the machine is wrong? International humanitarian law requires parties to distinguish between civilians and combatants. It is not clear that a machine can make that judgment. On 22 December 2023, the General Assembly adopted resolution 78/241, its first on this subject, by 152 votes to 4, with 11 abstentions.', note: 'Zor kavramı tek cümleyle tanımlıyor, sonra bir soruyla sorunu gösteriyor. Oy sonucu konunun ne kadar desteklendiğini anlatıyor.' },
      { label: 'Ülkenin tutumu', en: 'Austria put forward resolution 78/241. In April 2024 it hosted an international conference on autonomous weapons in Vienna, attended by representatives of 144 states and of international organizations, industry and civil society. Austria believes that decisions over life and death must stay under meaningful human control, and it supports negotiations on a legally binding instrument.', note: 'Küçük bir ülke de öncü olabilir. İki somut iş ve tek bir net ilke yeter.' },
      { label: 'Çözüm', en: 'Austria proposes a two-part approach. Systems that cannot be used under human control, or that are designed to target people, should be prohibited. All other systems should be regulated, with limits on where, when and how long they may operate. Each state would report every year on how it reviews new weapons under international law.', note: 'Çözüm ikiye ayrılıyor: yasaklanacaklar ve sınırlanacaklar. “Yasaklansın” demekten çok daha ikna edici.' },
      { label: 'Karşı görüş ve kapanış', en: 'Some states argue that existing law is enough and that new rules would slow civilian technology. Austria would answer that the proposal covers weapons only, and invites these states to help define the terms. Austria hopes to work with all delegations that want clear rules before these weapons spread.', note: 'Karşı görüş saygıyla aktarılıyor ve cevaplanıyor. Oturumda gelecek ilk soruya hazırsın.' },
    ],
    refs: [['A/RES/78/241, Lethal autonomous weapons systems, 2023', 'https://docs.un.org/en/A/RES/78/241'], ['Digital Library, 78/241 oylama kaydı', 'https://digitallibrary.un.org/record/4033027']],
    real: 'Karar, oy sayısı ve Viyana konferansı gerçektir. İki parçalı yaklaşım, bu konudaki tartışmada sık geçen bir öneridir. Yıllık rapor ise yazım örneğidir.',
  },
  {
    id: 'kolombiya', country: 'Kolombiya', topic: 'Mülteci krizi', committee: 'SOCHUM (GA3)', tag: 'Kısa bir örnek istersen',
    parts: [
      { label: 'Sorun', en: 'At the end of 2025, 117.8 million people were forcibly displaced worldwide. Most refugees live in countries near their own, and many of these hosts have limited resources. The Global Compact on Refugees, affirmed in resolution 73/151, calls for fairer sharing of responsibility, but it is not legally binding.', note: 'Üç cümlede sayı, asıl sorun ve var olan belge. Kısa yazıda bu yeter.' },
      { label: 'Ülkenin tutumu', en: 'Colombia speaks from experience. In 2021 it created a ten-year temporary protection status for Venezuelans, a measure expected to reach about 1.8 million people. Legal status allows people to work, study and see a doctor. Colombia believes that protection and development should go together, and that host countries cannot carry the cost alone.', note: 'Ülkenin en güçlü kanıtı ilk cümlelerde. Son cümle hem ilkeyi hem beklentiyi söylüyor.' },
      { label: 'Çözüm', en: 'Colombia proposes that states share their experience of temporary protection through a guide prepared by UNHCR. It also calls for multi-year funding, so that host communities can plan schools and clinics instead of waiting for yearly appeals. Priority should go to towns where arrivals have grown fastest.', note: 'Ülkenin kendi yaptığı iş komiteye öneriliyor. Bu, en güvenli çözüm bulma yoludur.' },
    ],
    refs: [['A/RES/73/151, 2018', 'https://docs.un.org/en/A/RES/73/151'], ['UNHCR ve IOM açıklaması, Şubat 2021', 'https://www.unhcr.org/news/unhcr-and-iom-welcome-colombias-decision-regularize-venezuelan-refugees-and-migrants'], ['UNHCR, Global Trends 2025', 'https://www.unhcr.org/global-trends']],
    real: 'Sayılar, karar ve on yıllık koruma statüsü gerçektir. UNHCR kılavuzu ve çok yıllı fon önerisi yazım örneğidir.',
  },
]

export interface SpeechSample { id: string; title: string; about: string; lines: [string, string][] }
export const speechSamples: SpeechSample[] = [
  { id: 'sayi', title: 'Sayıyla açılış: Kenya, plastik kirliliği', about: 'Harvard usulünde konuşmacı listesindeki ilk konuşma.', lines: [
    ['Dikkat çek', 'Honorable Chair, distinguished delegates, by the time this committee session ends, thousands of tonnes of plastic will have entered our rivers and seas.'],
    ['Tutumunu söyle', 'Kenya decided not to wait. In 2017 we banned plastic carrier bags. Our streets changed. But plastic does not stop at a border, and no country can solve this alone.'],
    ['Öner', 'Kenya therefore proposes two steps: one global list of single-use products to phase out, and one fund to help developing countries collect and recycle their waste.'],
    ['Çağır', 'To the coastal and island states in this room: we share the same water. Let us write this text together. Kenya yields its remaining time to questions.']] },
  { id: 'soru', title: 'Soruyla açılış: Kolombiya, mülteciler', about: 'Dinleyeni düşünmeye çağırır. Soruyu sorduktan sonra iki saniye bekle.', lines: [
    ['Dikkat çek', 'Honorable Chair, fellow delegates, what would you take with you if you had ten minutes to leave your home?'],
    ['Tutumunu söyle', 'At the end of 2025, 117.8 million people had been forced to flee. Colombia knows what it means to open the door. In 2021 we offered Venezuelans ten years of legal protection, because a person with papers can work, study and see a doctor.'],
    ['Öner', 'We ask this committee for two things: shared experience, through a UNHCR guide on temporary protection, and funding that lasts for years, not months.'],
    ['Çağır', 'If your country hosts refugees, or wants to help those who do, please find Colombia in the first unmoderated caucus. Thank you.']] },
  { id: 'thimun', title: 'THIMUN tarzı: Avusturya, otonom silahlar', about: 'THIMUN’da delege kendinden “I” diye söz etmez, ülkesini üçüncü kişiyle anlatır.', lines: [
    ['Dikkat çek', 'Honourable Chair, fellow delegates, a machine cannot stand trial. It cannot explain its choice, and it cannot regret it.'],
    ['Tutumunu söyle', 'The delegation of Austria believes that decisions over life and death belong to human beings. For this reason Austria put forward the first General Assembly resolution on autonomous weapons, which 152 states supported.'],
    ['Öner', 'This week, Austria will support resolutions that prohibit weapons without human control and set clear limits for all others.'],
    ['Çağır', 'The delegation of Austria looks forward to working with every member of this house that prefers rules today to regret tomorrow. Thank you.']] },
]
