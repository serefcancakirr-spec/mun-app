export interface Committee { id: string; name: string; short: string; site: string; organ: string }

export const committees: Committee[] = [
  {"id":"GA1","name":"Genel Kurul 1. Komite (DISEC)","short":"DISEC","site":"disarmament.unoda.org","organ":"General Assembly"},
  {"id":"GA2","name":"Genel Kurul 2. Komite (ECOFIN)","short":"ECOFIN","site":"un.org/en/ga/second","organ":"General Assembly"},
  {"id":"GA3","name":"Genel Kurul 3. Komite (SOCHUM)","short":"SOCHUM","site":"un.org/en/ga/third","organ":"General Assembly"},
  {"id":"GA4","name":"Genel Kurul 4. Komite (SPECPOL)","short":"SPECPOL","site":"un.org/en/ga/fourth","organ":"General Assembly"},
  {"id":"GA6","name":"Genel Kurul 6. Komite (Hukuk)","short":"Hukuk","site":"un.org/en/ga/sixth","organ":"General Assembly"},
  {"id":"SC","name":"Güvenlik Konseyi (UNSC)","short":"UNSC","site":"securitycouncilreport.org","organ":"Security Council"},
  {"id":"HRC","name":"İnsan Hakları Konseyi (UNHRC)","short":"UNHRC","site":"ohchr.org","organ":"Human Rights Council"},
  {"id":"ECOSOC","name":"ECOSOC","short":"ECOSOC","site":"ecosoc.un.org","organ":"Economic and Social Council"},
  {"id":"WHO","name":"Dünya Sağlık Örgütü (WHO)","short":"WHO","site":"who.int","organ":"World Health Assembly"},
  {"id":"UNHCR","name":"Mülteciler (UNHCR)","short":"UNHCR","site":"unhcr.org","organ":"Executive Committee of the High Commissioner’s Programme"},
  {"id":"UNICEF","name":"UNICEF","short":"UNICEF","site":"unicef.org","organ":"Executive Board of UNICEF"},
  {"id":"WOMEN","name":"UN Women","short":"UN Women","site":"unwomen.org","organ":"Commission on the Status of Women"},
  {"id":"UNEP","name":"Çevre Programı (UNEP)","short":"UNEP","site":"unep.org","organ":"United Nations Environment Assembly"},
  {"id":"UNESCO","name":"UNESCO","short":"UNESCO","site":"unesco.org","organ":"General Conference of UNESCO"},
  {"id":"UNODC","name":"Uyuşturucu ve Suç (UNODC)","short":"UNODC","site":"unodc.org","organ":"Commission on Narcotic Drugs"},
  {"id":"NATO","name":"NATO","short":"NATO","site":"nato.int","organ":"North Atlantic Council"},
  {"id":"EU","name":"Avrupa Birliği","short":"Avrupa Birliği","site":"europa.eu","organ":"Council of the European Union"},
  {"id":"X","name":"Başka bir komite","short":"Başka bir komite","site":"un.org","organ":"Committee"},
]
