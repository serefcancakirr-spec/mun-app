/** Ülke yerine bir kişinin temsil edildiği komiteler. temsil: ABD Temsilciler Meclisi ve parlamentolar */
export type Special = 'kriz' | 'senato' | 'roma' | 'temsil' | 'mahkeme'
export type CommitteeGroup = 'bm' | 'para' | 'bolge' | 'meclis' | 'mahkeme' | 'kriz' | 'diger'
export interface Committee { id: string; name: string; short: string; site: string; organ: string; group: CommitteeGroup; special?: Special }

export const committeeGroups: [CommitteeGroup, string][] = [['bm', 'Birleşmiş Milletler'], ['para', 'Ticaret, para ve güvenlik'], ['bolge', 'Bölge kuruluşları'], ['meclis', 'Meclisler'], ['mahkeme', 'Mahkemeler'], ['kriz', 'Kriz komiteleri'], ['diger', 'Diğer']]
export const committees: Committee[] = [
  {"id":"GA1","name":"Genel Kurul 1. Komite (DISEC)","short":"DISEC","site":"disarmament.unoda.org","organ":"General Assembly","group":"bm"},
  {"id":"GA2","name":"Genel Kurul 2. Komite (ECOFIN)","short":"ECOFIN","site":"un.org/en/ga/second","organ":"General Assembly","group":"bm"},
  {"id":"GA3","name":"Genel Kurul 3. Komite (SOCHUM)","short":"SOCHUM","site":"un.org/en/ga/third","organ":"General Assembly","group":"bm"},
  {"id":"GA4","name":"Genel Kurul 4. Komite (SPECPOL)","short":"SPECPOL","site":"un.org/en/ga/fourth","organ":"General Assembly","group":"bm"},
  {"id":"GA5","name":"Genel Kurul 5. Komite (Bütçe)","short":"5. Komite","site":"un.org/en/ga/fifth","organ":"General Assembly","group":"bm"},
  {"id":"GA6","name":"Genel Kurul 6. Komite (Hukuk)","short":"Hukuk","site":"un.org/en/ga/sixth","organ":"General Assembly","group":"bm"},
  {"id":"SC","name":"Güvenlik Konseyi (UNSC)","short":"UNSC","site":"securitycouncilreport.org","organ":"Security Council","group":"bm"},
  {"id":"HSC","name":"Tarihî Güvenlik Konseyi (HSC)","short":"HSC","site":"digitallibrary.un.org","organ":"Security Council","group":"bm"},
  {"id":"HRC","name":"İnsan Hakları Konseyi (UNHRC)","short":"UNHRC","site":"ohchr.org","organ":"Human Rights Council","group":"bm"},
  {"id":"ECOSOC","name":"ECOSOC","short":"ECOSOC","site":"ecosoc.un.org","organ":"Economic and Social Council","group":"bm"},
  {"id":"WHO","name":"Dünya Sağlık Örgütü (WHO)","short":"WHO","site":"who.int","organ":"World Health Assembly","group":"bm"},
  {"id":"UNHCR","name":"Mülteciler (UNHCR)","short":"UNHCR","site":"unhcr.org","organ":"Executive Committee of the High Commissioner’s Programme","group":"bm"},
  {"id":"UNICEF","name":"UNICEF","short":"UNICEF","site":"unicef.org","organ":"Executive Board of UNICEF","group":"bm"},
  {"id":"WOMEN","name":"UN Women","short":"UN Women","site":"unwomen.org","organ":"Commission on the Status of Women","group":"bm"},
  {"id":"UNEP","name":"Çevre Programı (UNEP)","short":"UNEP","site":"unep.org","organ":"United Nations Environment Assembly","group":"bm"},
  {"id":"UNESCO","name":"UNESCO","short":"UNESCO","site":"unesco.org","organ":"General Conference of UNESCO","group":"bm"},
  {"id":"UNODC","name":"Uyuşturucu ve Suç (UNODC)","short":"UNODC","site":"unodc.org","organ":"Commission on Narcotic Drugs","group":"bm"},
  {"id":"UNDP","name":"Kalkınma Programı (UNDP)","short":"UNDP","site":"undp.org","organ":"Executive Board of UNDP","group":"bm"},
  {"id":"HABITAT","name":"Yerleşim Programı (UN-Habitat)","short":"UN-Habitat","site":"unhabitat.org","organ":"United Nations Habitat Assembly","group":"bm"},
  {"id":"IOM","name":"Göç Örgütü (IOM)","short":"IOM","site":"iom.int","organ":"Council of the International Organization for Migration","group":"bm"},
  {"id":"FAO","name":"Gıda ve Tarım Örgütü (FAO)","short":"FAO","site":"fao.org","organ":"Conference of the FAO","group":"bm"},
  {"id":"ILO","name":"Çalışma Örgütü (ILO)","short":"ILO","site":"ilo.org","organ":"International Labour Conference","group":"bm"},
  {"id":"IAEA","name":"Atom Enerjisi Ajansı (IAEA)","short":"IAEA","site":"iaea.org","organ":"General Conference of the IAEA","group":"bm"},
  {"id":"COP","name":"İklim konferansı (COP)","short":"COP","site":"unfccc.int","organ":"Conference of the Parties to the UNFCCC","group":"bm"},
  {"id":"WTO","name":"Dünya Ticaret Örgütü (WTO)","short":"WTO","site":"wto.org","organ":"Ministerial Conference of the World Trade Organization","group":"para"},
  {"id":"IMF","name":"Uluslararası Para Fonu (IMF)","short":"IMF","site":"imf.org","organ":"Board of Governors of the International Monetary Fund","group":"para"},
  {"id":"WB","name":"Dünya Bankası","short":"Dünya Bankası","site":"worldbank.org","organ":"Board of Governors of the World Bank","group":"para"},
  {"id":"UNCTAD","name":"Ticaret ve Kalkınma (UNCTAD)","short":"UNCTAD","site":"unctad.org","organ":"Trade and Development Board","group":"para"},
  {"id":"G20","name":"G20","short":"G20","site":"g20.org","organ":"Group of Twenty","group":"para"},
  {"id":"OPEC","name":"OPEC","short":"OPEC","site":"opec.org","organ":"Conference of OPEC","group":"para"},
  {"id":"NATO","name":"NATO","short":"NATO","site":"nato.int","organ":"North Atlantic Council","group":"para"},
  {"id":"INTERPOL","name":"INTERPOL","short":"INTERPOL","site":"interpol.int","organ":"General Assembly of INTERPOL","group":"para"},
  {"id":"EU","name":"Avrupa Birliği Konseyi","short":"AB Konseyi","site":"europa.eu","organ":"Council of the European Union","group":"bolge"},
  {"id":"EUCO","name":"Avrupa Birliği Zirvesi (European Council)","short":"AB Zirvesi","site":"consilium.europa.eu","organ":"European Council","group":"bolge"},
  {"id":"COE","name":"Avrupa Konseyi (Council of Europe)","short":"Avrupa Konseyi","site":"coe.int","organ":"Committee of Ministers of the Council of Europe","group":"bolge"},
  {"id":"OSCE","name":"AGİT (OSCE)","short":"AGİT","site":"osce.org","organ":"Ministerial Council of the OSCE","group":"bolge"},
  {"id":"AU","name":"Afrika Birliği (AU)","short":"Afrika Birliği","site":"au.int","organ":"Assembly of the African Union","group":"bolge"},
  {"id":"LAS","name":"Arap Birliği","short":"Arap Birliği","site":"lasportal.org","organ":"Council of the League of Arab States","group":"bolge"},
  {"id":"OIC","name":"İslam İşbirliği Teşkilatı (OIC)","short":"İİT","site":"oic-oci.org","organ":"Council of Foreign Ministers of the OIC","group":"bolge"},
  {"id":"ASEAN","name":"ASEAN","short":"ASEAN","site":"asean.org","organ":"ASEAN Summit","group":"bolge"},
  {"id":"OTS","name":"Türk Devletleri Teşkilatı (OTS)","short":"TDT","site":"turkicstates.org","organ":"Council of Heads of State of the OTS","group":"bolge"},
  {"id":"HOUSE","name":"Temsilciler Meclisi (House of Representatives)","short":"Temsilciler Meclisi","site":"congress.gov","organ":"United States House of Representatives","group":"meclis","special":"temsil"},
  {"id":"SENATE","name":"Senato (ABD)","short":"ABD Senatosu","site":"congress.gov","organ":"United States Senate","group":"meclis","special":"senato"},
  {"id":"EP","name":"Avrupa Parlamentosu","short":"Avrupa Parlamentosu","site":"europarl.europa.eu","organ":"European Parliament","group":"meclis","special":"temsil"},
  {"id":"COMMONS","name":"Avam Kamarası (House of Commons)","short":"Avam Kamarası","site":"parliament.uk","organ":"House of Commons of the United Kingdom","group":"meclis","special":"temsil"},
  {"id":"TBMM","name":"Türkiye Büyük Millet Meclisi","short":"TBMM","site":"tbmm.gov.tr","organ":"Grand National Assembly of Türkiye","group":"meclis","special":"temsil"},
  {"id":"ROMA","name":"Senato (Roma)","short":"Roma Senatosu","site":"britannica.com","organ":"Senate of Rome","group":"meclis","special":"roma"},
  {"id":"PARL","name":"Başka bir parlamento","short":"Parlamento","site":"ipu.org","organ":"Parliament","group":"meclis","special":"temsil"},
  {"id":"ICJ","name":"Uluslararası Adalet Divanı (ICJ)","short":"ICJ","site":"icj-cij.org","organ":"International Court of Justice","group":"mahkeme","special":"mahkeme"},
  {"id":"ICC","name":"Uluslararası Ceza Mahkemesi (ICC)","short":"ICC","site":"icc-cpi.int","organ":"International Criminal Court","group":"mahkeme","special":"mahkeme"},
  {"id":"ECHR","name":"Avrupa İnsan Hakları Mahkemesi (ECtHR)","short":"AİHM","site":"hudoc.echr.coe.int","organ":"European Court of Human Rights","group":"mahkeme","special":"mahkeme"},
  {"id":"SCOTUS","name":"ABD Yüksek Mahkemesi (USSC)","short":"ABD Yüksek Mahkemesi","site":"supremecourt.gov","organ":"Supreme Court of the United States","group":"mahkeme","special":"mahkeme"},
  {"id":"COURT","name":"Başka bir mahkeme","short":"Mahkeme","site":"un.org","organ":"Court","group":"mahkeme","special":"mahkeme"},
  {"id":"CRISIS","name":"Kriz komitesi","short":"Kriz komitesi","site":"britannica.com","organ":"Crisis Committee","group":"kriz","special":"kriz"},
  {"id":"SCC","name":"Tek kabine krizi (SCC)","short":"SCC","site":"britannica.com","organ":"Single Crisis Cabinet","group":"kriz","special":"kriz"},
  {"id":"JCC","name":"Ortak kriz komitesi (JCC)","short":"JCC","site":"britannica.com","organ":"Joint Crisis Committee","group":"kriz","special":"kriz"},
  {"id":"HCC","name":"Tarihî kriz kabinesi (HCC)","short":"HCC","site":"britannica.com","organ":"Historical Crisis Cabinet","group":"kriz","special":"kriz"},
  {"id":"FCC","name":"Kurgu ya da gelecek krizi (FCC)","short":"FCC","site":"britannica.com","organ":"Fictional Crisis Cabinet","group":"kriz","special":"kriz"},
  {"id":"PCC","name":"Parlamento krizi (PCC)","short":"PCC","site":"britannica.com","organ":"Parliamentary Crisis Cabinet","group":"kriz","special":"kriz"},
  {"id":"X","name":"Başka bir komite","short":"Başka bir komite","site":"un.org","organ":"Committee","group":"diger"},
]
const turkishShort = 'WB EU EUCO COE OSCE AU LAS OIC OTS HOUSE SENATE EP COMMONS TBMM ROMA PARL ECHR SCOTUS COURT CRISIS X'.split(' ')
/** İngilizce belgelere yazılacak kısa ad */
export const paperName = (c?: Committee) => (!c || c.id === 'X' ? '' : c.id === 'GA5' ? 'Fifth Committee' : c.id === 'GA6' ? 'Sixth Committee (Legal)' : turkishShort.includes(c.id) ? c.organ : c.short)
/** Seçim kutusu için: [numara, ad, bölüm] */
export const committeeOptions = (key: 'id' | 'short' = 'id', only: (c: Committee) => boolean = () => true): [string, string, string][] =>
  committees.filter(only).map(c => [c[key], c.name, committeeGroups.find(g => g[0] === c.group)![1]])
