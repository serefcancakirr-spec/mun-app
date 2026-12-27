import { useState } from 'react'
import { jobOf } from '../data/characters'
import { specialOf } from '../data/special'
import { t } from '../i18n'
import { uid } from '../lib/logic'
import { billGaps, billText, briefGaps, briefText, isOrder, newBill, newBrief, newOrder, orderGaps, orderKinds, orderText } from '../lib/special'
import { useStore } from '../lib/store'
import type { Bill, Brief, Conference, Order } from '../lib/types'
import { Area, Copy, Select, Text } from '../ui'

const Gaps = ({ list, ok }: { list: string[]; ok: string }) => <div role="status">{list.length ? <><h3>Eksik kalanlar</h3><ul className="hints">{list.map(x => <li key={x}>{x}</li>)}</ul></> : <p className="ok">{ok}</p>}</div>

/** Soruları cevaplayarak directive, not ya da mesaj kurma */
export function Orders({ c }: { c: Conference }) {
  const { setConf, remove } = useStore(), list = c.orders ?? [], [id, setId] = useState(list[list.length - 1]?.id ?? '')
  const o = list.find(x => x.id === id), order = !o || isOrder(o.kind)
  const add = () => { const n = newOrder(uid()); setConf({ orders: [...list, n] }); setId(n.id) }
  const set = (p: Partial<Order>) => setConf({ orders: list.map(x => (x.id === id ? { ...x, ...p } : x)) })
  const name = (x: Order, i: number) => x.title.trim() || `${i + 1}. metin`
  const job = jobOf(c.role), me = [c.country, c.role?.title !== c.country && c.role?.title].filter(Boolean).join(', ')
  const sample = () => { const n = { ...newOrder(uid()), ...job!.order }; setConf({ orders: [...list, n] }); setId(n.id) }
  const powers = <p><b>Yetkilerin:</b> {c.role?.powers?.trim() || (job ? job.can.map(x => t(x)).join('; ') : 'Henüz yazmadın')}. <a href="#karakter">Karakter kartını aç</a></p>
  if (!o) return <div className="panel"><h2>İlk emrini yaz</h2>{powers}<p>Altı kısa soruyu İngilizce cevapla. Cümle kendiliğinden kurulur, eksik kalanı sana söyleriz.</p><div className="row"><button className="main" onClick={add}>Yeni metin başlat</button>{job && <button onClick={sample}>Görevime uygun örnekle başla</button>}</div></div>
  return <>{list.length > 1 && <div className="tabs">{list.map((x, i) => <button key={x.id} aria-pressed={x.id === id} onClick={() => setId(x.id)}>{name(x, i)}</button>)}</div>}
    <div className="cols"><section>
      <Select label="Ne yazıyorsun?" value={o.kind} onChange={v => set({ kind: v as Order['kind'] })} options={orderKinds.map(([k, n]) => [k, n])} /><p>{orderKinds.find(k => k[0] === o.kind)![2]}</p>{powers}
      <Text label="Başlık (İngilizce)" hint="Örnek: Open Harbor" value={o.title} onChange={title => set({ title })} />
      {(o.kind === 'ortak' || o.kind === 'komite') && <Text label="Diğer imzalar" hint="Virgülle ayır." value={o.from} onChange={from => set({ from })} />}
      {order ? <><Text label="Kim yapacak?" hint="Örnek: the Coast Guard" value={o.who} onChange={who => set({ who })} />
        <Area label="Ne yapacak?" hint="Fiille başla. Örnek: move four rescue boats to the port" rows={2} value={o.what} onChange={what => set({ what })} />
        <Text label="Ne zaman?" hint="Örnek: by 18:00 tonight" value={o.when} onChange={when => set({ when })} />
        <Area label="Nasıl, hangi araçla?" hint="Örnek: The boats will carry medical teams from the northern base." rows={2} value={o.how} onChange={how => set({ how })} />
        <Area label="Neden?" hint="Örnek: To save the people trapped at the harbour." rows={2} value={o.goal} onChange={goal => set({ goal })} />
        <Area label="Ters giderse?" hint="Örnek: They will land at the fishing pier." rows={2} value={o.backup} onChange={backup => set({ backup })} /></>
        : <>{o.kind === 'mesaj' && <Text label="Kime gidiyor?" hint="Örnek: the Government of France" value={o.who} onChange={who => set({ who })} />}
          <Area label="Ne oldu, ne yapıyorsunuz?" hint="İki üç kısa cümle yaz." rows={4} value={o.what} onChange={what => set({ what })} />
          <Area label="Karşındakinden ne istiyorsun?" hint="Örnek: We ask all citizens to stay at home tonight." rows={2} value={o.goal} onChange={goal => set({ goal })} /></>}
      <div className="row"><button onClick={add}>Yeni metin başlat</button>{job && <button onClick={sample}>Görevime uygun örnek ekle</button>}<button onClick={() => { remove('Metin silindi.', d => ({ ...d, conferences: d.conferences.map(x => (x.id === c.id ? { ...x, orders: x.orders?.filter(y => y.id !== o.id) } : x)) })); setId(list.find(x => x.id !== o.id)?.id ?? '') }}>Bu metni sil</button></div></section>
      <section><h2>Metnin</h2><div className="paper plain-paper" lang="en">{orderText(o, me)}</div><div className="row"><Copy main text={orderText(o, me)}>Metni kopyala</Copy></div>
        <Gaps list={orderGaps(o)} ok="✓ Soruların hepsi cevaplı. Yetkine uyduğundan emin ol ve gönder." />
        <p><small>Konferansın bir form verdiyse bu cümleleri o forma taşı.</small></p></section></div></>
}

/** Yasa tasarısı ya da Roma Senatosu kararı */
export function BillWrite({ c }: { c: Conference }) {
  const { setConf } = useStore(), b = c.bill ?? newBill(), roma = specialOf(c.committee) === 'roma', us = c.committee === 'HOUSE' || c.committee === 'SENATE', set = (p: Partial<Bill>) => setConf({ bill: { ...b, ...p } })
  const part = (id: string, p: Partial<Bill['sections'][number]>) => set({ sections: b.sections.map(s => (s.id === id ? { ...s, ...p } : s)) }), text = billText(b, roma, us)
  return <div className="cols"><section>
    <Text label={roma ? 'Kararın konusu (İngilizce)' : 'Kısa adı (İngilizce)'} hint={roma ? 'Örnek: the grain supply of the city' : 'Örnek: Safe School Water Act'} value={b.title} onChange={title => set({ title })} />
    {!roma && <Text label="Amacı" hint="Fiille başla. Örnek: protect drinking water in rural schools" value={b.purpose} onChange={purpose => set({ purpose })} />}
    <Text label={roma ? 'Öneren senatörler' : 'Sponsorlar'} value={b.sponsors} onChange={sponsors => set({ sponsors })} />
    <h3 className="bg">Neden gerekli?</h3>{b.findings.map((x, i) => <Text key={i} label={`${i + 1}. gerçek`} hint={i ? undefined : roma ? 'Örnek: the grain ships are late' : 'Örnek: In 2024, many rural schools did not test their water'} value={x} onChange={v => set({ findings: b.findings.map((y, n) => (n === i ? v : y)) })} />)}
    <button onClick={() => set({ findings: [...b.findings, ''] })}>Gerçek ekle</button>
    <h3 className="bg">Ne yapılacak?</h3>{b.sections.map((s, i) => <div className="clause" key={s.id}><Text label={`${i + 1}. bölümün başlığı`} hint={i ? undefined : roma ? 'Örnek: Public stores' : 'Örnek: Annual testing'} value={s.head} onChange={head => part(s.id, { head })} />
      <Area label="Bölümün metni" hint={i ? undefined : roma ? 'Örnek: The aediles shall open the public stores within three days.' : 'Örnek: The Secretary shall test the water of every rural public school once a year.'} rows={3} value={s.text} onChange={v => part(s.id, { text: v })} />
      {b.sections.length > 1 && <div className="row"><button onClick={() => set({ sections: b.sections.filter(x => x.id !== s.id) })}>Bölümü sil</button></div>}</div>)}
    <button onClick={() => set({ sections: [...b.sections, { id: uid(), head: '', text: '' }] })}>Bölüm ekle</button>
    {!roma && <div className="grid2"><Text label="Para" hint="Örnek: $50,000,000" value={b.money} onChange={money => set({ money })} /><Text label="Ne zaman başlayacak?" hint="Örnek: 180 days after enactment" value={b.start} onChange={start => set({ start })} /></div>}</section>
    <section><h2>Önizleme</h2><div className="paper plain-paper" lang="en">{text}</div><div className="row"><Copy main text={text}>Metni kopyala</Copy></div>
      <Gaps list={billGaps(b, roma)} ok="✓ Bütün parçalar yerinde. Şimdi başka bir üyeye okut." />
      <p><small>{roma || !us ? 'Bu biçim sadeleştirilmiştir. Konferansın kendi örneği varsa onu kullan.' : 'Bazı konferanslar tasarıyı BM kararı biçiminde ister. O zaman Karar bölümünü kullan.'}</small></p></section></div>
}

const roles: [Brief['role'], string, string][] = [['davaci', 'Davacının avukatı', 'Davayı açan tarafı savunursun.'], ['savunma', 'Savunmanın avukatı', 'Dava edilen tarafı savunursun.'], ['yargic', 'Yargıç', 'İki tarafı da tartar ve bir sonuca varırsın.']]
/** Soruları cevaplayarak memorial ya da yargıç görüşü kurma */
export function BriefWrite({ c }: { c: Conference }) {
  const { setConf } = useStore(), b = c.brief ?? newBrief(), judge = b.role === 'yargic', set = (p: Partial<Brief>) => setConf({ brief: { ...b, ...p } }), text = briefText(b, c.country)
  const part = (id: string, p: Partial<Brief['issues'][number]>) => set({ issues: b.issues.map(x => (x.id === id ? { ...x, ...p } : x)) })
  return <div className="cols"><section>
    <Select label="Davadaki rolün" value={b.role} onChange={v => set({ role: v as Brief['role'] })} options={roles.map(([k, n]) => [k, n])} /><p>{roles.find(x => x[0] === b.role)![2]}</p>
    <Text label="Davanın adı (İngilizce)" hint="Örnek: River Dam (State B v. State A)" value={b.title} onChange={title => set({ title })} />
    <h3 className="bg">Ne oldu?</h3>{b.facts.map((x, i) => <Text key={i} label={`${i + 1}. olay`} hint={i ? undefined : 'Örnek: In March 2024, State A began to build a dam'} value={x} onChange={v => set({ facts: b.facts.map((y, n) => (n === i ? v : y)) })} />)}
    <button onClick={() => set({ facts: [...b.facts, ''] })}>Olay ekle</button>
    <h3 className="bg">{judge ? 'Mahkemenin cevaplayacağı sorular' : 'İddiaların'}</h3>{b.issues.map((x, i) => <div className="clause" key={x.id}><h4>{`${i + 1}. soru`}</h4>
      <Text label="Soru ne?" hint={i ? undefined : 'Örnek: Did State A have to inform State B'} value={x.q} onChange={q => part(x.id, { q })} />
      <Area label="Kural ne diyor?" hint={i ? undefined : 'Örnek: Article 5 of the River Treaty requires notice of any large project.'} rows={2} value={x.rule} onChange={rule => part(x.id, { rule })} />
      <Area label="Bu olaya nasıl uyuyor?" hint={i ? undefined : 'Örnek: State B learned about the dam from the news.'} rows={2} value={x.apply} onChange={apply => part(x.id, { apply })} />
      <Text label="Sonuç ne?" hint={i ? undefined : 'Örnek: State A violated Article 5'} value={x.end} onChange={v => part(x.id, { end: v })} />
      {b.issues.length > 1 && <div className="row"><button onClick={() => set({ issues: b.issues.filter(y => y.id !== x.id) })}>Soruyu sil</button></div>}</div>)}
    <button onClick={() => set({ issues: [...b.issues, { id: uid(), q: '', rule: '', apply: '', end: '' }] })}>Soru ekle</button>
    <h3 className="bg">Son söz</h3><Area label={judge ? 'Kabul etmediğin iddia ve nedeni' : 'Karşı tarafa cevabın'} hint={judge ? 'Örnek: State A says there was a drought, but nearby rivers did not fall.' : 'Örnek: The drought does not explain the loss, because nearby rivers did not fall.'} rows={3} value={b.counter} onChange={counter => set({ counter })} />
    <Area label={judge ? 'Mahkemenin kararı' : 'Mahkemeden ne istiyorsun?'} hint={judge ? 'Örnek: finds that State A violated Article 5' : 'Örnek: declare that State A violated Article 5'} rows={2} value={b.relief} onChange={relief => set({ relief })} /></section>
    <section><h2>Metnin</h2><div className="paper plain-paper" lang="en">{text}</div><div className="row"><Copy main text={text}>Metni kopyala</Copy></div>
      <Gaps list={briefGaps(b)} ok="✓ Bütün parçalar yerinde. Şimdi bir arkadaşına karşı tarafı oynat." />
      <p><small>Bu biçim sadeleştirilmiştir. Konferansın kendi örneği varsa onu kullan.</small></p></section></div>
}
