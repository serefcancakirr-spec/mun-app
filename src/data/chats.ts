/** Kurmaca caucus sohbetleri. re olan cevap işe yarar ve karşı taraf ona göre yanıt verir, bir soruda birden çok olabilir.
 * {me} öğrencinin ülkesi, {a} {b} {c} {d} konuşan ülkelerdir. */
export type Who = 'a' | 'b' | 'c' | 'd'
export type Line = [who: Who, text: string]
export interface Option { en: string; why: string; re?: Line }
export interface Talk { id: string; group: 'tanis' | 'pazarlik' | 'zor' | 'ozel'; title: string; about: string; /** Ülke kodları. Fazlası, öğrencinin ülkesi listedeyse yerine geçer. */ cast: string[]; /** cast ülke değil, görev adlarıdır */ roles?: boolean; end: string; start: Line[]; turns: { ask: string; options: Option[] }[] }
export const talkGroups: [Talk['group'], string][] = [['tanis', 'Tanışma'], ['pazarlik', 'Pazarlık'], ['zor', 'Zor anlar'], ['ozel', 'Kriz ve özel komiteler']]
export const chats: Talk[] = [
  { id: 'grup', group: 'tanis', title: 'Bir gruba katıl', about: 'Konu: denizlerde kirlilik. İki ülke liman temizliği üzerine konuşuyor.',
    cast: ['NO', 'BR', 'GH'], end: 'Tanıştın, bir iş aldın, itirazı çözdün ve söz verdin.',
    start: [['a', 'We need a fund for port cleaning. Who’s in?'], ['b', 'Only if it covers rivers too.']],
    turns: [
    { ask: 'Gruba nasıl girersin?', options: [
      { en: 'Can I copy your paper?', why: 'Grup, yazıyı paylaşacak birini arıyor. Hazır metin istemek güven kırar.' },
      { en: 'I represent {me}. May I join your group and help with a clause?', why: 'Ülkeni söyledin ve iş önerdin. Kapı en kolay böyle açılır.', re: ['a', 'Sure. What can your country bring?'] },
      { en: 'Your idea will never work.', why: 'Haklı olsan bile önce tanış. İtirazını sonra, bir öneriyle birlikte söyle.' },
    ] },
    { ask: 'Senden katkı bekliyorlar. Ne önerirsin?', options: [
      { en: 'We can write the clause on reporting. Each country shares its data once a year.', why: 'Tek, somut ve hemen yazılabilecek bir iş aldın.', re: ['b', 'Reporting is fine, but every year is too much for small states.'] },
      { en: 'Nothing. I just want my name on it.', why: 'Adın yazılsa da kimse seni dinlemez. Küçük bir madde bile yeter.' },
      { en: 'We know rivers well. We can add river mouths to the plan.', why: 'İki tarafın isteğini birleştiren bir konu seçtin.', re: ['b', 'I like that. But checking every river each year is too much for small states.'] },
    ] },
    { ask: 'İtiraz geldi. Ortak yolu nasıl bulursun?', options: [
      { en: 'Then we will delete the whole clause.', why: 'Hemen vazgeçme. Karşındaki maddeye değil, yalnızca süreye itiraz etti.' },
      { en: 'Then please find another group.', why: 'Destekçi kaybettin. Oylamada her ülkeye ihtiyacın var.' },
      { en: 'How about every two years, with training for small states?', why: 'İtirazı duydun, süreyi değiştirdin ve bir destek ekledin. Müzakere budur.', re: ['a', 'That works for us. Do we have your support?'] },
    ] },
    { ask: 'Son adım. Sözünü nasıl netleştirirsin?', options: [
      { en: 'Maybe. Let us talk later.', why: 'Süre biter ve taslak sensiz yazılır. Şimdi karar ver.' },
      { en: 'Yes, you have our support. I will write our clause now.', why: 'Desteğini söyledin ve işi üstlendin. Artık grubun parçasısın.', re: ['b', 'Great. Let’s write it down before time runs out.'] },
    ] },
    ] },
  { id: 'yalniz', group: 'tanis', title: 'Yalnız duran delege', about: 'Konu: kız çocuklarının eğitimi. Serbest ara başladı, köşede biri tek başına duruyor.',
    cast: ['PE', 'FI', 'KE'], end: 'İki kişi bir grubun başlangıcıdır. Artık üçüncüyü birlikte arıyorsunuz.',
    start: [['a', 'Hi. This is my first conference. I don’t know where to go.']],
    turns: [
    { ask: 'Sen de heyecanlısın. Ne dersin?', options: [
      { en: 'It’s my first one too. I represent {me}. Shall we start together?', why: 'Dürüst olmak karşındakini rahatlatır. İki yeni delege iyi bir ekip olur.', re: ['a', 'Yes, please! I was afraid to talk to the big group.'] },
      { en: 'Then you should stand somewhere else.', why: 'Belki de ilk destekçini geri çevirdin.' },
      { en: 'What does your country want on this topic?', why: 'Kolay bir soru sordun. İnsanlar bildikleri şeyi anlatırken rahatlar.', re: ['a', 'We want safe roads to schools. Many girls walk for two hours.'] },
    ] },
    { ask: 'Ortak bir nokta arıyorsun. Hangisi işe yarar?', options: [
      { en: 'I don’t have a position.', why: 'Ülkenin tutumunu hatırlamıyorsan notuna bak. “Yok” dersen konuşma biter.' },
      { en: 'We both care about getting to school. We could ask for free school buses.', why: 'İki isteği tek öneride birleştirdin.', re: ['a', 'Good idea! But who would pay?'] },
      { en: 'Transport is important for us too. What would help most in your country?', why: 'Önce dinledin, öneriyi ona buldurdun. Sahiplenmesi kolaylaşır.', re: ['a', 'School buses would help most. But who would pay?'] },
    ] },
    { ask: 'Cevabı bilmiyorsun. Ne yaparsın?', options: [
      { en: 'Forget it, the idea is bad.', why: 'Cevabı olmayan soru fikrin kötü olduğunu göstermez.' },
      { en: 'I don’t know yet. Let’s ask the group near the board. They are talking about funding.', why: 'Bilmediğini söyledin ve birlikte sorulacak birini buldun.', re: ['a', 'Great, we’ll go together. That is much easier.'] },
      { en: 'The United Nations will pay for everything.', why: 'Kaynağı olmayan bir söz verme. İlk soruda zor durumda kalırsın.' },
    ] },
    ] },
  { id: 'not', group: 'tanis', title: 'Not kâğıdıyla yazış', about: 'Konu: tatlı su. Moderated caucus sürüyor, konuşmak yasak. Not gönderebilirsin.',
    cast: ['JO', 'NL', 'MA'], end: 'Kısa ve net notlarla arada buluşacak bir grubun oldu.',
    start: [['a', 'To: {me}. We liked your speech on wells. Any plans for a draft?']],
    turns: [
    { ask: 'Kısa bir cevap yaz. Hangisi en iyi not?', options: [
      { en: 'Thank you! Yes, on shared wells. Meet by the window in the next unmod?', why: 'Teşekkür, konu ve buluşma yeri var. Bir not bundan uzun olmasın.', re: ['a', 'Yes. We will bring a friend too.'] },
      { en: 'yes', why: 'Karşındaki şimdi ne yapacağını bilmiyor.' },
      { en: 'Our nation, which has a long and proud history of water management, would like to express…', why: 'Uzun notu okuyacak vakit yok. Konuşma sürüyor.' },
    ] },
    { ask: 'Başkan notları da okuyabilir. Yeni bir ülkeye ne yazarsın?', options: [
      { en: 'To: {b}. You spoke about floods. We want early warnings. Could we work together?', why: 'Dinlediğini gösterdin, isteğini söyledin ve soru sordun.', re: ['b', 'Yes, warnings are our priority. Do you have a clause?'] },
      { en: 'This speaker is so boring.', why: 'Notlar resmîdir ve okunabilir. Kimse hakkında kötü yazma.' },
      { en: 'Vote for us and we will vote for you.', why: 'Metni görmeden söz istemek güven vermez. Önce ne istediğini anlat.' },
    ] },
    { ask: 'Maddeyi istiyorlar. Ne yazarsın?', options: [
      { en: 'Draft: “Requests WMO to share flood warnings within one hour.” Changes welcome.', why: 'Kısa bir madde gönderdin ve değişikliğe açık olduğunu söyledin.', re: ['b', 'Clear and short. We will sponsor it with you.'] },
      { en: 'Not yet. Can you list the two points you need? I will write it before the break.', why: 'Dürüst oldun ve işi üstlendin. Onların isteğiyle başlayan metni savunurlar.', re: ['b', 'One hour warnings and training. Thank you for writing it!'] },
      { en: 'You will see it later.', why: 'Merakı değil şüpheyi büyütür. Bir cümle bile yeter.' },
    ] },
    ] },
  { id: 'mola', group: 'tanis', title: 'Kahve molası', about: 'Mola başladı. Kimse konu hakkında konuşmuyor, sen de sırada bekliyorsun.',
    cast: ['IT', 'MX', 'SN'], end: 'Önce insanla tanıştın. Oturumda ilk bakacağın yüz hazır.',
    start: [['a', 'This line is so long. I think I will miss the next session.']],
    turns: [
    { ask: 'Nasıl karşılık verirsin?', options: [
      { en: 'Ha, me too. I’m representing {me}. Which committee are you in?', why: 'Gülümseten bir cümle ve kolay bir soru yeter.', re: ['a', 'The same one as you! You spoke just before the break, right?'] },
      { en: 'What is your country’s position on clause four?', why: 'Molada herkes nefes almak ister. Önce tanış, konu kendiliğinden gelir.' },
      { en: '…', why: 'Sessiz kalmak ayıp değil, ama tanışmanın en kolay yeri burası.' },
    ] },
    { ask: 'Seni hatırladı. Sohbet nasıl sürer?', options: [
      { en: 'Yes! I was so nervous. How was your first speech?', why: 'Hissini paylaştın ve sözü ona verdin.', re: ['a', 'Terrible, I forgot my last sentence! But nobody noticed.'] },
      { en: 'Yes. It was the best speech, I think.', why: 'Övünmek konuşmayı kapatır. Soru sor.' },
      { en: 'Yes, that was me. I liked your point about schools.', why: 'Gerçek bir ayrıntıyla övmek dinlediğini gösterir.', re: ['a', 'Thank you! I was not sure anyone heard it.'] },
    ] },
    { ask: 'Mola bitiyor. Nasıl ayrılırsın?', options: [
      { en: 'Give me your phone number.', why: 'Baskı gibi duyulur. Komitede yeniden buluşmayı öner, bu yeter.' },
      { en: 'Let’s find each other in the next unmod. Our countries may agree on schools.', why: 'Net bir sonraki adım bıraktın.', re: ['a', 'Deal. I’ll look for your placard.'] },
      { en: 'Bye.', why: 'Güzel bir başlangıçtı. Bir buluşma sözüyle bitir.' },
    ] },
    ] },
  { id: 'yavas', group: 'tanis', title: 'İngilizcesini anlamadım', about: 'Konu: yapay zekâ. Karşındaki çok hızlı konuşuyor, yarısını kaçırdın.',
    cast: ['IE', 'KR', 'EE'], end: 'Anlamadığını söyledin, özetledin ve konuşmada kaldın.',
    start: [['a', 'So basically we’re pushing for binding oversight with a sunset clause, you know?']],
    turns: [
    { ask: '“Sunset clause” ne, bilmiyorsun. Ne dersin?', options: [
      { en: 'Yes, yes, of course.', why: 'Anlamadığın şeye evet dedin. Belki de istemediğin bir maddeyi kabul ettin.' },
      { en: 'Sorry, could you say that more slowly? What is a sunset clause?', why: 'Kimse buna kızmaz. Sormak, yanlış anlamaktan iyidir.', re: ['a', 'Of course! It means the rule ends after some years, unless we renew it.'] },
      { en: 'I got “binding oversight”. Could you explain the second part?', why: 'Anladığın yeri söyledin, yalnızca eksik parçayı sordun.', re: ['a', 'Sure. The rule stops after five years, unless we vote again.'] },
    ] },
    { ask: 'Doğru anladığını nasıl kontrol edersin?', options: [
      { en: 'So the rule lasts five years, then we vote again. Is that right?', why: 'Kendi cümlenle özetledin. Yanlışın varsa hemen düzelir.', re: ['b', 'Exactly. Would your country support that?'] },
      { en: 'OK.', why: 'Anladın mı, anlamadın mı belli değil.' },
      { en: 'Can we speak Turkish?', why: 'Karşındaki bilmiyor olabilir, birçok komite de İngilizce konuşulmasını ister.' },
    ] },
    { ask: 'Düşünmek için vakte ihtiyacın var. Nasıl istersin?', options: [
      { en: 'I like the idea. Give me two minutes to check my notes.', why: 'Olumlu başladın ve süreyi söyledin. Kimse ortada kalmaz.', re: ['a', 'Take your time. We are right here.'] },
      { en: 'I am not good at English. I should leave.', why: 'Kusursuz İngilizce gerekmiyor. Kısa ve net cümle yeter.' },
      { en: 'Could you write the sentence down for me? Then I can answer.', why: 'Yazılı görmek kolaylaştırır, madde de yazılmış olur.', re: ['a', 'Good idea. Here it is on paper.'] },
    ] },
    ] },
  { id: 'birlestir', group: 'pazarlik', title: 'İki taslağı birleştir', about: 'Konu: mülteciler. Senin grubunun taslağı var, onların da. İkisi birbirine çok benziyor.',
    cast: ['CA', 'UG', 'CL'], end: 'İki taslaktan ortak bir metin çıktı. Destekçi sayın da büyüdü.',
    start: [['a', 'The chair says there are too many papers on the floor.'], ['b', 'But we worked for an hour on ours.']],
    turns: [
    { ask: 'Birleştirmeyi nasıl önerirsin?', options: [
      { en: 'Delete yours and sign ours.', why: 'Onların emeğini yok saydın. Kapı kapanır.' },
      { en: 'Six of our clauses are almost the same. Shall we compare them side by side?', why: 'Emeklerine saygı gösterdin ve işi kolay bir adımla başlattın.', re: ['a', 'True. Clauses two to seven are nearly the same.'] },
      { en: 'Together we would have more than half of the room.', why: 'Birleşmenin kazancını söyledin. Sayı, iyi bir nedendir.', re: ['b', 'That is a good point. But whose text do we use?'] },
    ] },
    { ask: 'İki taraf da kendi metnini istiyor. Ne yaparsın?', options: [
      { en: 'Let’s take the clearer version of each clause, one by one.', why: 'Kişiye değil metne bakan bir kural koydun.', re: ['b', 'Fair. Yours is better on schools, ours on health.'] },
      { en: 'Let’s flip a coin.', why: 'Metnin iyi olması şansa kalır, kaybeden taraf da kırgın olur.' },
      { en: 'Let’s put both versions in.', why: 'Aynı işi iki kez söyleyen karar karışır.' },
    ] },
    { ask: 'Bir madde uymuyor: onlar kota, siz gönüllü destek istiyorsunuz.', options: [
      { en: 'We will never accept quotas. The end.', why: 'Kapıyı kapattın. Neyi kabul edebileceğini söyle.' },
      { en: 'What if countries choose: host people, send money or send experts?', why: 'Üç yol sundun. Herkes kendine uyanı seçebilir.', re: ['a', 'That covers everyone. Let’s merge.'] },
      { en: 'Can we keep that clause out and bring it as an amendment later?', why: 'Anlaşılan kısmı kurtardın, zor maddeyi sonraya bıraktın.', re: ['a', 'Smart. Then the vote decides, and we keep the rest.'] },
    ] },
    ] },
  { id: 'para', group: 'pazarlik', title: '“Kim ödeyecek?”', about: 'Konu: temiz enerji. Maddeni beğendiler, ama en zor soruyu sordular.',
    cast: ['DE', 'BD', 'FJ'], end: 'Parayı kim, nereden ve ne zaman verecek, artık yazılı.',
    start: [['b', 'Solar panels for ten thousand schools. Wonderful! Who will pay?']],
    turns: [
    { ask: 'Hazırlıksız yakalandın. Ne dersin?', options: [
      { en: 'Rich countries, of course.', why: 'Yanındaki ülke o “zengin ülke” olabilir. Suçlamadan konuş.' },
      { en: 'Three sources: a voluntary fund, development banks and local savings on energy.', why: 'Tek kapıya bağlı kalmadın. Biri olmazsa diğeri var.', re: ['a', 'Voluntary is fine for us. How much would you ask for?'] },
      { en: 'Fair question. Could we start small, with one hundred schools?', why: 'Ölçeği küçülttün. Deneme projesi daha kolay kabul edilir.', re: ['a', 'A pilot sounds realistic. How would it grow?'] },
    ] },
    { ask: 'Rakam istiyorlar, ama elinde kesin sayı yok.', options: [
      { en: 'Exactly 4.7 billion dollars.', why: 'Uydurma sayı ilk soruda çöker. Kaynağın yoksa rakam verme.' },
      { en: 'I don’t have a checked figure. The clause can ask experts to report the cost in six months.', why: 'Dürüst oldun ve sayıyı bulacak kişiyi maddeye yazdın.', re: ['a', 'Good. We can support a cost report.'] },
      { en: 'Money is not important.', why: 'Para çoğu ülke için ilk sorudur. Geçiştirme.' },
    ] },
    { ask: 'Küçük ülke endişeli: “Ya fon bir yıl sonra biterse?”', options: [
      { en: 'Then let’s add training, so local teams can repair the panels themselves.', why: 'Para bitse de kalacak bir şey ekledin.', re: ['b', 'Now I can defend this at home. We are in.'] },
      { en: 'We could plan it for five years and review it every year.', why: 'Süreyi ve kontrolü yazdın. Belirsizlik azalır.', re: ['b', 'A yearly review helps. You have our vote.'] },
      { en: 'That will not happen.', why: 'Endişeyi yok saydın. Güvence iste ya da ver.' },
    ] },
    ] },
  { id: 'kararsiz', group: 'pazarlik', title: 'Kararsız ülkeyi kazan', about: 'Konu: çocuk işçiliği. Oylamaya az kaldı, bir ülke hâlâ karar vermedi.',
    cast: ['VN', 'PT', 'GH'], end: 'Önce dinledin, sonra küçük bir değişiklikle oyu kazandın.',
    start: [['a', 'We are not sure about your draft. We may abstain.']],
    turns: [
    { ask: 'İlk cümlen ne olur?', options: [
      { en: 'If you abstain, everyone will know you support child labour.', why: 'Bu bir tehdit. Oyu değil, tepkiyi kazanırsın.' },
      { en: 'Thank you for telling me. Which part worries you?', why: 'Sorunun yerini öğrenmeden çözüm öneremezsin.', re: ['a', 'Clause five. It says families must pay fines.'] },
      { en: 'Please, please vote for us!', why: 'Yalvarmak neden vermez. Neyi değiştirebileceğini sor.' },
    ] },
    { ask: 'Ceza maddesinden rahatsızlar. Ne önerirsin?', options: [
      { en: 'What if families get support when their children go to school?', why: 'Cezayı desteğe çevirdin. Amaç aynı kaldı.', re: ['a', 'That is much better. Our families are poor, not cruel.'] },
      { en: 'It is only one clause. Ignore it.', why: 'Senin için küçük, onlar için oy sebebi.' },
      { en: 'Would you accept fines for companies, not families?', why: 'Yükü daha güçlü olana taşıdın.', re: ['a', 'Yes. Companies make the profit, so they should pay.'] },
    ] },
    { ask: 'Söz almak istiyorsun, baskı yapmadan.', options: [
      { en: 'So you will vote yes. You promised.', why: 'Henüz söz vermedi. Sıkıştırırsan geri çekilir.' },
      { en: 'If we change clause five now, can we count on your vote?', why: 'Ne yapacağını ve ne beklediğini açıkça söyledin.', re: ['a', 'Show me the new text, and yes.'] },
      { en: 'I’ll write it and bring it back in five minutes. Then please tell me what you think.', why: 'Önce işi yaptın, kararı ona bıraktın.', re: ['a', 'I appreciate that. I think we will vote yes.'] },
    ] },
    ] },
  { id: 'imza', group: 'pazarlik', title: 'İmza topla', about: 'Harvard usulü. Taslağın hazır, ama yeterli sponsor ve signatory yok.',
    cast: ['EG', 'SE', 'UY'], end: 'Sponsor ile signatory farkını anlatarak imzaları tamamladın.',
    start: [['a', 'I can’t sign. I don’t agree with everything in your paper.']],
    turns: [
    { ask: 'Neyi açıklarsın?', options: [
      { en: 'A signatory only wants to see it debated. You can still vote no.', why: 'Harvard usulünde imzacı yalnızca tartışılmasını ister.', re: ['a', 'Oh, I didn’t know that. Then I can sign.'] },
      { en: 'Sign first, read later.', why: 'Okumadan imza istemek güven kırar.' },
      { en: 'If you sign, you must vote for it.', why: 'Bu yanlış. Oy vermek zorunda olan yok.' },
    ] },
    { ask: 'Bir başkası daha çok katkı vermek istiyor.', options: [
      { en: 'No, there are enough of us.', why: 'Yazmak isteyen destekçi nadirdir, geri çevirme.' },
      { en: 'Would you like to be a sponsor and write clause eight with us?', why: 'Sponsor metni yazan ve savunandır. Ona bir iş verdin.', re: ['b', 'Yes! I know a lot about hospitals.'] },
      { en: 'What would you add to the draft?', why: 'Önce fikrini sordun. Kendi cümlesi olan metni savunur.', re: ['b', 'A line on hospitals. Then I’ll be a sponsor.'] },
    ] },
    { ask: 'Kaç imza gerekiyor, emin değilsin.', options: [
      { en: 'Ten is always enough.', why: 'Sayı konferansa göre değişir. Tahmin etme.' },
      { en: 'Let me check the number with the chair before we submit.', why: 'En güvenli yol başkana ya da kural kitabına bakmak.', re: ['a', 'Good. I’ll keep collecting while you ask.'] },
    ] },
    ] },
  { id: 'degistir', group: 'pazarlik', title: 'Değişiklik iste', about: 'Konu: siber güvenlik. Başkalarının taslağını beğendin, ama bir kelime seni durduruyor.',
    cast: ['SG', 'AR', 'CZ'], end: 'Tek kelimeyi değiştirterek hem ilkeni hem ilişkini korudun.',
    start: [['a', 'We’d love your vote. Any problems with the text?']],
    turns: [
    { ask: 'Sorunun “must” kelimesi. Nasıl söylersin?', options: [
      { en: 'We like the plan. Could “must” become “is encouraged to” in clause three?', why: 'Önce olumlu başladın, sonra tam yeri ve yeni kelimeyi verdin.', re: ['a', 'Hmm. We wanted it to be strong.'] },
      { en: 'The whole text is too strong.', why: 'Hangi kelime? Yeri belli olmayan itiraz düzeltilemez.' },
      { en: 'I will write my own resolution then.', why: 'Tek kelime için bütün işi yeniden yapmak gerekmez.' },
    ] },
    { ask: 'Güçlü kalmasını istiyorlar. Orta yol?', options: [
      { en: 'Keep it strong, but give states three years to prepare.', why: 'Kelimeyi değil zamanı yumuşattın.', re: ['a', 'Three years is fine. That is not weak.'] },
      { en: 'Then what about “should”? It is stronger than “encouraged”.', why: 'İki kelimenin arasında bir basamak buldun.', re: ['a', '“Should” works for us.'] },
      { en: 'Fine, forget it.', why: 'Bir adım daha at. Çoğu anlaşma ikinci öneride olur.' },
    ] },
    { ask: 'Şimdi değişiklik resmî olmalı.', options: [
      { en: 'They will remember it.', why: 'Yazılmayan söz kaybolur.' },
      { en: 'If all sponsors agree, we can send it as a friendly amendment.', why: 'Bütün sponsorlar kabul ederse çoğu Harvard komitesinde oylama gerekmez.', re: ['a', 'I’ll ask the other sponsors right now.'] },
    ] },
    ] },
  { id: 'sayim', group: 'pazarlik', title: 'İki oy eksik', about: 'Konu: aşılara erişim. On dakika sonra oylama var, saydın: iki oy eksik.',
    cast: ['NZ', 'DK', 'PE', 'FJ', 'RW'], end: 'Listeyi böldünüz, doğru kişilere doğru soruyla gittiniz.',
    start: [['a', 'We have 18 yes votes. We need 20.'], ['b', 'And we only have ten minutes!']],
    turns: [
    { ask: 'Nereden başlarsınız?', options: [
      { en: 'Let’s talk to the countries that will say no.', why: 'On dakikada en zor kapıyı çalma. Önce kararsızlar.' },
      { en: 'Who is undecided? Let’s split them between us.', why: 'Kararsızları bölüşmek en hızlı yoldur.', re: ['a', 'There are three. You take {c} and {d}, we take the other one.'] },
      { en: 'Let’s hope for the best.', why: 'Umut plan değildir. İki oy bulunabilir.' },
    ] },
    { ask: '{c} “İlaç şirketleri karşı çıkar” diyor.', options: [
      { en: 'They are not forced. Clause four asks them to share, and pays for it.', why: 'Korkunun cevabı metinde varsa göster.', re: ['c', 'Ah, I missed that part. Then we can say yes.'] },
      { en: 'Drug companies are evil.', why: 'Slogan oy getirmez. Maddeyi göster.' },
      { en: 'What would make you comfortable? One extra line?', why: 'Çözümü ona sordun. Vakit azken en hızlı yol bu olabilir.', re: ['c', 'Just add “with fair payment”. Then yes.'] },
    ] },
    { ask: 'Bir oy daha var. {d} çekimser kalacak.', options: [
      { en: 'Abstaining is cowardly.', why: 'Çekimser kalmak bir haktır. Suçlama.' },
      { en: 'I understand. Is there one thing small islands need in this text?', why: 'Saygı gösterdin ve onlara özel bir soru sordun.', re: ['d', 'Cold storage for islands. Add that and we vote yes.'] },
    ] },
    ] },
  { id: 'lobi', group: 'pazarlik', title: 'THIMUN lobbying', about: 'THIMUN usulü. Lobbying saati, herkesin elinde kendi maddeleri var.',
    cast: ['IS', 'ZA', 'PH'], end: 'Maddeler birleşti, ana sunucu ve destekçiler belli oldu.',
    start: [['a', 'I have four clauses on fishing. Does anyone have something on coral reefs?']],
    turns: [
    { ask: 'Elinde iki mercan maddesi var.', options: [
      { en: 'I do! I represent {me}. Could we merge them into one resolution?', why: 'Lobbying’in amacı tam olarak bu: maddeleri birleştirmek.', re: ['a', 'Perfect, we needed that part.'] },
      { en: 'Yes, but I won’t show them.', why: 'Göstermediğin madde metne giremez.' },
      { en: 'I have two. Would you read them and tell me what you would change?', why: 'Metnini açtın ve fikir istedin.', re: ['a', 'They are good. Just make the second one shorter.'] },
    ] },
    { ask: 'Ana sunucu kim olacak?', options: [
      { en: 'Me, or I leave.', why: 'Şart koşma. Kürsüye kimin çıkacağını birlikte seçin.' },
      { en: 'You wrote most of it, so you could present. I’ll speak for it in debate.', why: 'Emeğe göre öneri yaptın, kendine de rol buldun.', re: ['a', 'Thank you. Please speak about the reefs.'] },
      { en: 'I’m happy to present it if you help me with the questions.', why: 'Görevi aldın ve destek istedin.', re: ['a', 'Deal. I know the numbers on fishing.'] },
    ] },
    { ask: 'Destekçi imzası gerekiyor. Yeni birine ne dersin?', options: [
      { en: 'Sign here, quickly.', why: 'Neye imza attığını bilmeyen kişi oylamada seni desteklemeyebilir.' },
      { en: 'This protects reefs and small fishers. Would you co-submit it with us?', why: 'Kararı bir cümlede anlattın, sonra sordun.', re: ['b', 'Small fishers? Yes, that is us. Where do I sign?'] },
    ] },
    ] },
  { id: 'baskin', group: 'zor', title: 'Sözünü kesen delege', about: 'Konu: gıda krizi. Grupta biri sürekli konuşuyor ve sözünü kesiyor.',
    cast: ['AU', 'TZ', 'LU'], end: 'Sesini yükseltmeden yerini aldın, başkasına da yer açtın.',
    start: [['a', 'OK, so I’ve decided. We’ll do it my way.']],
    turns: [
    { ask: 'Bir cümlen vardı, bölündü.', options: [
      { en: 'Fine, do what you want.', why: 'Geri çekildin. Grubun senin fikrine ihtiyacı var.' },
      { en: 'I’d like to finish my point. It takes ten seconds.', why: 'Sakin, kısa ve net. Süre vermek karşındakini rahatlatır.', re: ['a', 'Oh, sorry. Go ahead.'] },
      { en: 'You are so rude!', why: 'Kişiye değil duruma konuş. Tartışma kavgaya dönmesin.' },
    ] },
    { ask: 'Söz sende. Nasıl kullanırsın?', options: [
      { en: 'Your plan is fast. Mine adds seeds for next year. Can we use both?', why: 'Onun fikrini de değerli buldun, sonra kendi parçanı ekledin.', re: ['a', 'Actually, yes. That makes it stronger.'] },
      { en: 'As I was saying before you cut me off again…', why: 'Eski kırgınlığı açtın, on saniyen gitti.' },
    ] },
    { ask: 'Başka bir delege hâlâ susuyor.', options: [
      { en: '{b}, you worked on farming. What do you think?', why: 'Birine söz vermek gerçek liderliktir.', re: ['b', 'Thank you. I think storage is the missing part.'] },
      { en: 'Could we go around the group, one minute each?', why: 'Herkese eşit süre veren bir kural koydun.', re: ['b', 'Good idea. I have a point about storage.'] },
      { en: 'Nobody else has an idea, let’s write.', why: 'Susan kişinin fikri olmadığını düşünme.' },
    ] },
    ] },
  { id: 'hata', group: 'zor', title: 'Yanlış bilgi verdin', about: 'Konu: iklim göçü. Grupta söylediğin sayı yanlışmış, şimdi fark ettin.',
    cast: ['ES', 'NP', 'ML'], end: 'Hatanı düzelttin, güven arttı. Metindeki sayı da artık doğru.',
    start: [['a', 'We put your number in the draft: 200 million people last year.']],
    turns: [
    { ask: 'Notuna baktın: o sayı bir tahminmiş, 2050 için.', options: [
      { en: 'Say nothing and hope nobody checks.', why: 'Biri kürsüde sorarsa bütün grup zor durumda kalır.' },
      { en: 'I made a mistake. That is an estimate for 2050, not last year.', why: 'Kısa, açık ve bahanesiz.', re: ['a', 'Thank you for saying it now. What should we write?'] },
      { en: 'Someone gave me the wrong paper.', why: 'Suçu başkasına atmak güveni azaltır.' },
    ] },
    { ask: 'Doğrusunu nasıl yazarsınız?', options: [
      { en: 'Let’s write “could move by 2050” and name the source.', why: 'Tahmini tahmin gibi yazdın, kaynağını da ekledin.', re: ['b', 'That is honest, and still strong.'] },
      { en: 'Let’s write “very many people”.', why: 'Belirsiz cümle kimseyi ikna etmez. Doğru sayıyı kaynağıyla yaz.' },
      { en: 'Let me check the report first. Two minutes.', why: 'Emin olmadan yazmadın. İki dakika, yanlış karardan ucuzdur.', re: ['b', 'Good. I’ll leave a gap in the text.'] },
    ] },
    { ask: 'Az önce kürsüde de söylemiştin.', options: [
      { en: 'It was a long time ago.', why: 'Not alan biri mutlaka vardır.' },
      { en: 'I’ll correct it in my next speech in one sentence.', why: 'Bir cümlelik düzeltme seni zayıf değil, güvenilir gösterir.', re: ['a', 'Respect. That takes courage.'] },
    ] },
    ] },
  { id: 'calinti', group: 'zor', title: 'Fikrin başkasında', about: 'Konu: uzay çöpü. Sana ait fikri bir başkası kendi adıyla anlatıyor.',
    cast: ['BE', 'TH', 'HR'], end: 'Kimseyi utandırmadan emeğini görünür yaptın.',
    start: [['a', 'Our idea of a shared satellite map is getting a lot of support!']],
    turns: [
    { ask: 'Bu fikir senindi. İlk tepkin?', options: [
      { en: 'Thief! That was mine!', why: 'Belki kötü niyet yok. Herkesin önünde suçlamak kapıları kapatır.' },
      { en: 'I’m glad you like the map I shared this morning. Shall we write it together?', why: 'Nazikçe hatırlattın ve ortaklık önerdin.', re: ['a', 'Oh right, it was you! Of course, let’s do it.'] },
      { en: 'Can we talk for a minute, just the two of us?', why: 'Zor konuyu kalabalıktan uzağa taşıdın.', re: ['a', 'Sure. Is something wrong?'] },
    ] },
    { ask: 'Emeğinin görünmesini istiyorsun.', options: [
      { en: 'I’d like to be a sponsor, because I wrote the first version.', why: 'Ne istediğini ve nedenini söyledin.', re: ['a', 'That is fair. I’ll put you first on the list.'] },
      { en: 'You must tell everyone it was my idea.', why: 'Özür istemek yerine bir rol iste. İkiniz de kazanırsınız.' },
      { en: 'It doesn’t matter.', why: 'Önemli olduğunu biliyorsun. Kısa ve sakin söyle.' },
    ] },
    { ask: 'Bir dahaki sefere nasıl önlersin?', options: [
      { en: 'Let’s write names next to clauses from now on.', why: 'Herkesin işine yarayan bir kural oldu.', re: ['b', 'Great, then the chair can see who wrote what.'] },
      { en: 'I will never share my ideas again.', why: 'Paylaşılmayan fikir oy alamaz. Adını yazarak paylaş.' },
    ] },
    ] },
  { id: 'blok', group: 'zor', title: 'Başka blok çağırıyor', about: 'Konu: nükleer silahsızlanma. Karşı blok seni kendi tarafına çekmek istiyor.',
    cast: ['CH', 'MN', 'AT'], end: 'Sözünü tuttun ve iki blok arasında köprü oldun.',
    start: [['a', 'Leave them and join us. We’ll make you a sponsor.']],
    turns: [
    { ask: 'Kendi grubuna söz vermiştin.', options: [
      { en: 'Great, bye to my old group!', why: 'Bir kez söz bozan delegeye ikinci grup da güvenmez.' },
      { en: 'Thank you, but I gave them my word. Can the two groups talk?', why: 'Sözünü tuttun ve daha büyük bir kapı açtın.', re: ['a', 'Hmm. What would we talk about?'] },
      { en: 'What does your draft say about inspections?', why: 'Söz vermeden bilgi aldın. Bu, grubunun da işine yarar.', re: ['a', 'Yearly visits by experts. And yours?'] },
    ] },
    { ask: 'Ortak nokta arıyorsun.', options: [
      { en: 'We both want inspections. That could be one shared clause.', why: 'Anlaşmayı en kolay yerden başlattın.', re: ['b', 'That could work. Let me tell my group.'] },
      { en: 'Our draft is better than yours.', why: 'Yarışma değil bu. Hangi madde ikisinde de var?' },
    ] },
    { ask: 'Kendi grubun “Neden onlarla konuştun?” diyor.', options: [
      { en: 'It is a secret.', why: 'Gizlemek şüphe doğurur.' },
      { en: 'They want inspections too. If we share one clause, we gain eight votes.', why: 'Açık oldun ve kazancı sayıyla gösterdin.', re: ['b', 'Eight votes? OK, bring them over.'] },
      { en: 'I told them I’m staying with you. Here is what I learned.', why: 'Önce bağlılığını, sonra bilgiyi verdin.', re: ['b', 'Good to know. Thank you for telling us.'] },
    ] },
    ] },
  { id: 'kaybettik', group: 'zor', title: 'Kararın geçmedi', about: 'Oylama bitti, taslağınız düştü. Grubunun morali bozuk.',
    cast: ['GR', 'CO', 'KH'], end: 'Bir oylama bitti, konferans bitmedi. Emeğin başka metinde yaşıyor.',
    start: [['a', 'We lost by three votes. All that work for nothing.']],
    turns: [
    { ask: 'Grubuna ne dersin?', options: [
      { en: 'It is your fault. You gave a bad speech.', why: 'Suçlu aramak kimseyi ayağa kaldırmaz.' },
      { en: 'Three votes is very close. I’m proud of our clause on schools.', why: 'Gerçeği söyledin ve iyi giden parçayı gösterdin.', re: ['a', 'Yes, that one was good.'] },
      { en: 'I’m sad too. Shall we take two minutes and then look at what is next?', why: 'Duyguyu saydın, sonra yolu gösterdin.', re: ['a', 'OK. Two minutes. Then we go on.'] },
    ] },
    { ask: 'Rakip taslak hâlâ masada.', options: [
      { en: 'Let’s offer our schools clause to them as an amendment.', why: 'En iyi maddeniz yaşamaya devam eder.', re: ['b', 'They might say yes. It fits their text.'] },
      { en: 'Let’s vote no on everything now.', why: 'Kızgınlıkla verilen oy ülkeni temsil etmez.' },
    ] },
    { ask: 'Kazanan grubun yanına gidiyorsun.', options: [
      { en: 'You were just lucky.', why: 'Kapı böyle açılmaz.' },
      { en: 'Congratulations. We have one clause that could make your draft stronger.', why: 'Önce kutladın, sonra işe yarar bir şey sundun.', re: ['a', 'Thank you! Let’s see it.'] },
    ] },
    ] },
  { id: 'kriz-para', group: 'ozel', title: 'Kriz: bakandan para iste', about: 'Kriz komitesi. Sağlık bakanısın, şehirde salgın var. Maliye bakanı cüzdanı tutuyor.',
    cast: ['Maliye bakanı', 'General'], roles: true, end: 'Yetkiniz birleşti: ortak directive backroom’a gitti.',
    start: [['a', 'The hospitals want money again. The budget is almost empty.']],
    turns: [
    { ask: 'Yardımına ihtiyacın var. Nasıl başlarsın?', options: [
      { en: 'Give me the money or people will die, and it will be your fault.', why: 'Köşeye sıkışan bakan savunmaya geçer.' },
      { en: 'I need money for one week only. If the sick can’t work, taxes stop too.', why: 'Kendi derdini onun diliyle anlattın.', re: ['a', 'Hmm. One week. How much are we talking about?'] },
      { en: 'What do you need from me, so you can say yes?', why: 'Karşılıklı bir alışveriş başlattın.', re: ['a', 'A clear list, and no surprises. How much is it?'] },
    ] },
    { ask: 'Net bir istek duymak istiyor.', options: [
      { en: 'Money for two field clinics. I will send you a list of all spending every evening.', why: 'Sınırlı bir istek ve kontrol önerdin.', re: ['a', 'That I can defend. But the roads are closed.'] },
      { en: 'As much as possible.', why: 'Sınırsız istek reddedilir.' },
      { en: 'It is secret. I can’t tell you.', why: 'Gizli harcama isteyen birine para verilmez.' },
    ] },
    { ask: 'General yanınızda duruyor.', options: [
      { en: 'General, can your trucks take my doctors to the clinics tonight?', why: 'Üç yetkiyi tek planda topladın: sağlık, para, yol.', re: ['b', 'My trucks are ready at 20:00.'] },
      { en: 'General, stay out of this.', why: 'Yolu açabilecek tek kişiyi dışladın.' },
    ] },
    { ask: 'Şimdi bu sözü işe çevir.', options: [
      { en: 'Let’s sign a joint directive: who, what, where and when.', why: 'Ortak directive’de herkes kendi yetkisini koyar ve çoğu komitede oylanmaz.', re: ['a', 'Give me the pen.'] },
      { en: 'Good, we are done.', why: 'Yazmadan backroom’a ulaşmaz, hiçbir şey olmaz.' },
    ] },
    ] },
  { id: 'kriz-sir', group: 'ozel', title: 'Kriz: gizli teklif', about: 'Kriz komitesi. Bir danışman seni koridora çekiyor ve gizli bir teklif yapıyor.',
    cast: ['Saray danışmanı', 'Amiral'], roles: true, end: 'Söz vermeden bilgi aldın ve seçeneklerini açık tuttun.',
    start: [['a', 'Between us: the King is weak. Some of us are making a new plan.']],
    turns: [
    { ask: 'Bu bir tuzak da olabilir.', options: [
      { en: 'I’m in! Let’s do it tonight!', why: 'Neye evet dediğini bilmiyorsun. Teklif bir sınav olabilir.' },
      { en: 'Interesting. Who else knows about this?', why: 'Söz vermeden önce bilgi topladın.', re: ['a', 'The Admiral, and maybe the banker.'] },
      { en: 'Guards!', why: 'Kanıtın yok ve bir bilgi kaynağını kaybettin.' },
    ] },
    { ask: 'Karakterinin çıkarını düşün.', options: [
      { en: 'What would my ministry gain if this plan works?', why: 'Karakterin gibi pazarlık ettin.', re: ['a', 'You would lead the peace talks. Alone.'] },
      { en: 'I need time. Can you show me something in writing?', why: 'Yazılı bir şey istedin. Bu, ileride kanıt da olur.', re: ['a', 'In writing? You are careful. I like that.'] },
      { en: 'My country condemns this resolution.', why: 'Burada ülke değil, bir kişisin. Kriz komitesinde karakterin gibi konuş.' },
    ] },
    { ask: 'Amiral yaklaşıyor, konuşma bitmeli.', options: [
      { en: 'We were just talking about the harbour. Admiral, is it safe?', why: 'Sırrı korudun, üstüne işe yarar bir soru sordun.', re: ['b', 'For now. Why do you ask?'] },
      { en: 'We were planning something secret!', why: 'Kartlarını herkese gösterdin.' },
    ] },
    { ask: 'Sırada ne var?', options: [
      { en: 'I’ll send the backroom a crisis note and check if the Admiral is really involved.', why: 'Önce doğrula, sonra taraf seç. Kriz notu bunun için var.', re: ['a', 'I’ll wait for your answer. Not for long.'] },
      { en: 'I’ll do nothing.', why: 'Kriz komitesinde boş geçen her saat başkasının planına yarar.' },
    ] },
    ] },
  { id: 'senato', group: 'ozel', title: 'Senato: karşı partiye git', about: 'Senato. Tasarın için karşı partiden bir senatörün oyuna ihtiyacın var.',
    cast: ['Iowa senatörü', 'Parti whip’i'], roles: true, end: 'Tasarın artık iki partili. Karşı taraf da onu kendi başarısı sayıyor.',
    start: [['a', 'A bridge bill from your party? My voters hate new spending.']],
    turns: [
    { ask: 'Nasıl açarsın?', options: [
      { en: 'Your party always blocks everything.', why: 'Partiyi suçlarsan senatörü de kaybedersin.' },
      { en: 'How do farmers in your state get their corn to the port?', why: 'Konuyu onun seçmenine getirdin.', re: ['a', 'Over a very old bridge. It is a problem.'] },
      { en: 'What would your voters accept?', why: 'İtirazı bir şarta çevirdin.', re: ['a', 'No new taxes, and a clear end date.'] },
    ] },
    { ask: 'Kapı aralandı. Ne sunarsın?', options: [
      { en: 'We could put rural bridges first and end the program after five years.', why: 'Seçmenine fayda, bütçeye sınır verdin.', re: ['a', 'Five years, rural first. I can sell that at home.'] },
      { en: 'Support me and I’ll do whatever you want.', why: 'Sınırsız söz verme, tutamazsın.' },
    ] },
    { ask: 'Kendi partinin whip’i memnun değil.', options: [
      { en: 'I don’t care what the party says.', why: 'Kendi oylarını kaybetmek de istemezsin.' },
      { en: 'With one of them on board, we pass it. Without them, we have nothing.', why: 'Oy hesabıyla konuştun. Whip bunu anlar.', re: ['b', 'Fine. But their name goes on it too.'] },
      { en: 'We keep our main goal. We only changed the order and the time.', why: 'Neyin değişmediğini de söyledin.', re: ['b', 'OK. I can explain that to the others.'] },
    ] },
    ] },
  { id: 'yargic', group: 'ozel', title: 'Mahkeme: yargıçlar odası', about: 'Mahkeme. Yargıçsın, nehir üzerindeki baraj davasını konuşuyorsunuz.',
    cast: ['Yargıç Okoro', 'Yargıç Lind'], roles: true, end: 'Duyguyla değil kuralla konuştun, karşı görüşe de yer verdin.',
    start: [['a', 'I feel sorry for the farmers. We should decide for them.']],
    turns: [
    { ask: 'Bir yargıç gibi nasıl cevap verirsin?', options: [
      { en: 'Me too. Case closed.', why: 'Karar duyguya değil, kurala ve kanıta dayanır.' },
      { en: 'I understand. Which article did the other state break?', why: 'Duyguyu saydın, sonra kurala döndün.', re: ['a', 'Article 5, I think. They had to give notice before building.'] },
      { en: 'I vote for my own country.', why: 'Yargıç tarafsızdır, bir devleti savunmaz.' },
    ] },
    { ask: 'Kanıta bakıyorsunuz.', options: [
      { en: 'Document three shows that work began before the letter was sent.', why: 'İddiayı belli bir belgeye bağladın.', re: ['b', 'True. But the drought was also real.'] },
      { en: 'Is there any proof that they gave notice in time?', why: 'Eksik kanıtı sordun. Yargıcın işi budur.', re: ['b', 'No. But they say the drought was an emergency.'] },
      { en: 'Everybody knows they did it.', why: '“Herkes biliyor” kanıt değildir.' },
    ] },
    { ask: 'Bir yargıç hâlâ aynı fikirde değil.', options: [
      { en: 'Then you must change your mind.', why: 'Kimse fikrini değiştirmek zorunda değil.' },
      { en: 'You can write a dissenting opinion. Which part do we all agree on?', why: 'Karşı görüşe yer açtın ve ortak kısmı aradın.', re: ['b', 'We all agree on notice. I’ll write separately on the damage.'] },
    ] },
    ] },
  { id: 'uzlasi', group: 'ozel', title: 'WTO: son itiraz', about: 'Uzlaşıyla karar alan bir komite. Herkes hazır, yalnızca bir üye itiraz ediyor.',
    cast: ['MU', 'PA', 'NO'], end: 'Kimse oy vermedi, ama herkes kabul edebildi.',
    start: [['a', 'We can’t join the consensus. The text hurts small exporters.']],
    turns: [
    { ask: 'Oylama yok. Ne yaparsın?', options: [
      { en: 'You are only one. We will pass it anyway.', why: 'Uzlaşıda tek açık itiraz kararı durdurur.' },
      { en: 'Which sentence hurts most? Let’s look at that one only.', why: 'Bütün metni açmadan sorunun yerini buldun.', re: ['a', 'Paragraph six. The new form costs too much.'] },
    ] },
    { ask: 'Formun masrafından söz ediyorlar.', options: [
      { en: 'Small exporters could get two extra years and a free online form.', why: 'Uzatma ve kolaylık verdin, kural yerinde kaldı.', re: ['a', 'That would solve most of it.'] },
      { en: 'Could we say “no form for exports under a certain amount”?', why: 'Küçükleri kuralın dışında bıraktın.', re: ['a', 'Yes. That protects our farmers.'] },
      { en: 'It is only a form.', why: 'Senin için küçük olan, onun için masraf.' },
    ] },
    { ask: 'Üye hâlâ tam sevmiyor. Ne sorarsın?', options: [
      { en: 'Do you love it now?', why: 'Sevmesi gerekmiyor, kabul edebilmesi yeter.' },
      { en: 'Can you live with this text, even if it is not perfect?', why: 'Uzlaşının asıl sorusu budur.', re: ['b', 'We can live with it. Thank you for listening.'] },
    ] },
    ] },
]
