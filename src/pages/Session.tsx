import { useEffect, useState } from 'react'
import { fold, hashPart, motionOrder, quorumFor, voteResult } from '../lib/logic'
import { book, chairTalk, moments, procedures, ruleDetails, thimunDiffers, type Moment } from '../data/ruleDetails'
import { defaultRuleset, rulesetOptions, rulesets, type Ruleset, type RulesetId } from '../data/rules'
import { committees } from '../data/committees'
import { speak, specialNeeds, specialOf } from '../data/special'
import { both } from '../i18n'
import { printPage } from '../lib/native'
import { useStore } from '../lib/store'
import { Select, Text } from '../ui'
import { Points } from './Points'

const Num = ({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) =>
  <Text label={label} inputMode="numeric" maxLength={3} value={value} onChange={v => onChange(v.replace(/\D/g, ''))} />

function Procedures({ track }: { track: 'hmun' | 'thimun' }) {
  const [n, setN] = useState(0)
  const p = procedures[track][n]
  return <><Select label="Hangi işlem?" value={String(n)} onChange={v => setN(+v)} options={procedures[track].map((x, i) => [String(i), x.title])} />
    <h3>{p.title}</h3><p>{p.about}</p>
    <ol className="talk">{p.lines.map(([who, en, tr]) => <li key={en}><b lang="en">{who}</b><div><p lang="en">{en}</p><small>{tr}</small></div></li>)}</ol>
    <p><b>İpucu:</b> {p.tip}</p><p><small>Bu konuşmalar akışı göstermek için yazıldı. Başkanın kelimeleri farklı olabilir.</small></p></>
}

function Votes({ rs }: { rs: Ruleset }) {
  const [yes, setYes] = useState('20'), [no, setNo] = useState('18'), [abs, setAbs] = useState('12'), [members, setMembers] = useState('50')
  const [rule, setRule] = useState<'simple' | 'twoThirds'>('simple')
  const r = voteResult(+yes, +no, rule), q = quorumFor(+members, rs.quorum)
  return <><div className="panel"><h3>Geçti mi?</h3>
    <div className="grid2"><Num label="Evet" value={yes} onChange={setYes} /><Num label="Hayır" value={no} onChange={setNo} /><Num label="Çekimser" value={abs} onChange={setAbs} />
      <Select label="Gereken çoğunluk" value={rule} onChange={v => setRule(v as typeof rule)} options={[['simple', 'Salt çoğunluk'], ['twoThirds', 'Üçte iki']]} /></div>
    <div role="status"><p className="say">{r.pass ? 'Kabul edildi' : 'Reddedildi'}</p>
      <p>{rule === 'simple' ? 'Evet sayısı hayırdan fazla olmalı.' : 'Evet sayısı hayırın en az iki katı olmalı.'} {+no} hayıra karşı en az {r.need} evet gerekir. {r.pass ? (r.gap ? `${r.gap} oy fazlası var.` : 'Tam sınırda geçti.') : `${-r.gap} evet eksik.`}{+abs > 0 && ` ${+abs} çekimser hesaba katılmaz.`}</p></div></div>
    <div className="panel"><h3>Yeterli ülke var mı?</h3><Num label="Komitede kaç ülke var?" value={members} onChange={setMembers} />
      {+members > 0 && <p role="status">Tartışmayı açmak için en az <b>{q.open}</b>, oylama için en az <b>{q.vote}</b> ülke salonda olmalı.</p>}
      {!rs.official && <p><small>Dörtte bir oranı Harvard rehberinden. Senin konferansında farklı olabilir.</small></p>}</div></>
}

export function Session() {
  const { conf, say } = useStore(), sp = specialOf(conf?.committee), cards = sp ? specialNeeds[sp].filter(n => n.lines.length) : []
  const [id, setId] = useState<RulesetId>(conf?.ruleset ?? defaultRuleset)
  const part = hashPart(), [find, setFind] = useState(part.startsWith('k-') ? '' : part), [at, setAt] = useState<Moment | ''>('')
  useEffect(() => { if (part) document.getElementById(part.startsWith('k-') ? part : 'k-liste')?.scrollIntoView() }, [part])
  const rs = rulesets[id], f = fold(find.trim()), details = ruleDetails[id], track = id === 'una' ? null : id
  const moment = moments[id].find(m => m[0] === at)
  const list = rs.rules.filter(r => { const d = details[r.say]; return (!at || d.at.includes(at)) && (!f || fold([...Object.values(r), d.line, d.when, d.avoid].map(both).join(' ')).includes(f)) })
  const go = (x: string) => document.getElementById(x)?.scrollIntoView({ behavior: 'smooth' })
  const toc: [string, string][] = [['k-liste', 'Ne yapmak istiyorsun?'], ['k-point', 'Point ve yield'], ...(track ? [['k-adim', 'Adım adım'], ['k-baskan', 'Başkan ne diyor?']] as [string, string][] : []), ['k-oy', 'Oy hesabı'], ...(track ? [['k-kitap', 'Usulün özeti']] as [string, string][] : []), ['k-kart', 'Cep kartı']]
  return <div className="learn"><nav className="toc" aria-label="Sayfadaki bölümler"><ul>{toc.map(([a, b]) => <li key={a}><button onClick={() => go(a)}>{b}</button></li>)}</ul></nav>
    <article><h1>Kurallar</h1><p className="lead">Niyetini bul, İngilizcesini söyle.</p>
      <p><a href="#kurallar/k-point">Hazır point ve yield cümleleri</a></p>
      <p><a href="#komiteler">Senato, meclis, kriz, mahkeme ya da WTO’da mısın? Komitenin farklı kurallarını buradan öğren</a>.</p>
      <Select label="Kurallar" value={id} onChange={v => { setId(v as RulesetId); setAt('') }} options={rulesetOptions} />
      {rs.official ? <p>Kaynak: <a href={rs.sourceUrl} target="_blank" rel="noopener noreferrer">{rs.source}</a>{rs.alsoSource && <> ve <a href={rs.alsoSourceUrl} target="_blank" rel="noopener noreferrer">{rs.alsoSource}</a></>}. Konferansının kural kitabı farklı diyorsa o geçerlidir. Bu uygulamanın Harvard ya da THIMUN ile bağlantısı yoktur. <a href="#kaynaklar">Kaynaklar ve telif</a></p> : <p className="warn">Bu liste yaygın uygulamayı anlatır, resmî bir kitaptan alınmadı. Konferansının kural kitabıyla karşılaştır.</p>}
      <p>Mantığını öğrenmek için: <a href="#rehber/usul">rules of procedure</a>, <a href="#rehber/motion">motion</a>, <a href="#rehber/gsl">GSL</a>, <a href="#rehber/davranis">code of conduct</a>.</p>

      <section id="k-liste"><h2>Ne yapmak istiyorsun?</h2>
        <div className="grid2"><Select label="Şu an ne oluyor?" value={at} onChange={v => setAt(v as Moment)} options={[['', 'Hepsini göster'], ...moments[id].map(m => [m[0], m[1]] as [string, string])]} /><Text label="Kurallarda ara" type="search" placeholder="Örneğin soru, ara, oylama" value={find} onChange={setFind} /></div>
        <p>Dokun: nasıl yapıldığı, örnek cümle ve gereken oy açılsın.</p>
        {moment && <p role="status"><b>{moment[1]}.</b> {moment[2]}</p>}
        <div className="rules">{list.map(r => { const d = details[r.say]; return <details key={id + r.say} open={list.length < 4}><summary><h3>{r.want}</h3><span lang="en">{r.say}</span></summary><p>{r.how}</p>
          <dl className="list"><div><dt>{d.at.length ? 'Sen' : 'Bunun yerine'}</dt><dd lang="en">{d.line}</dd></div><div><dt>Başkan</dt><dd lang="en">{d.chair}</dd></div><div><dt>Ne zaman?</dt><dd>{d.when}</dd></div><div><dt>Sık hata</dt><dd>{d.avoid}</dd></div>{d.ref && <div><dt>Kaynakta yeri</dt><dd>{d.ref}</dd></div>}<div><dt>Karar</dt><dd>{r.vote}</dd></div></dl></details> })}</div>
        {!list.length && <p>Sonuç yok. Başka bir kelime dene{at && ' ya da “Hepsini göster”i seç'}.</p>}
        {id === 'hmun' && <details><summary>Hangi öneri önce oylanır?</summary><ol className="order">{motionOrder.map(m => <li key={m} lang="en">{m}</li>)}</ol></details>}</section>

      <Points rules={id} />

      {track ? <><section id="k-adim"><h2>Adım adım</h2><p>Kimin ne söylediğini sırayla oku. Sınıfta rolleri paylaşıp canlandırabilirsiniz.</p><Procedures key={track} track={track} />
        {rs.flow && <><h3>Oturum nasıl ilerler?</h3><ol className="flow">{rs.flow.map(([a, b]) => <li key={a}><b>{a}</b><p>{b}</p></li>)}</ol></>}</section>
        <section id="k-baskan"><h2>Başkan ne diyor?</h2><p>Duyduğun cümleyi aç: ne demek, sen ne yapmalısın?</p>
          <div className="faq">{chairTalk[track].map(([en, tr, act]) => <details key={en}><summary lang="en">{en}</summary><p><b>Anlamı:</b> {tr}</p><p><b>Sen:</b> {act}</p></details>)}</div>
          <details><summary>Kürsü kalıpları</summary><dl className="list">{rs.phrases?.map(([a, b]) => <div key={a}><dt lang="en">{b}</dt><dd>{a}</dd></div>)}</dl></details></section></>
        : <section><h2>Örnek konuşmalar</h2><p>Adım adım işlemler, başkanın cümleleri ve usulün özeti Harvard ve THIMUN için var. UNA-USA tarzı akışı Harvard’a yakındır.</p><button onClick={() => { setId('hmun'); setAt(''); scrollTo(0, 0) }}>Harvard usulünü aç</button></section>}

      <section id="k-oy"><h2>Oy hesabı</h2><p>Sayıları yaz, sonucu ve kaç oy gerektiğini gör.</p><Votes rs={rs} /></section>

      {track && <section id="k-kitap"><h2>Usulün özeti</h2><p>Kuralları kendi sorularımızla kısaca anlattık. Resmî metin değildir. Tam ve geçerli metin için {track === 'hmun' ? 'Harvard' : 'THIMUN'} belgesini aç: <a href={rs.sourceUrl} target="_blank" rel="noopener noreferrer">{rs.source}</a></p>
        <div className="faq">{book[track].map(([h, rows]) => <details key={h}><summary>{h}</summary><dl className="list">{rows.map(([t, x]) => <div key={t}><dt>{t}</dt><dd>{x}</dd></div>)}</dl></details>)}</div>
        {track === 'hmun' ? <p><small>Oylamaya geçme önerisinin oranı 13. maddede açıkça yazmıyor. Amendment için rehberin başka bir bölümü farklı anlatıyor, burada 29. madde esas alındı.</small></p>
          : <><h3>İki THIMUN belgesi nerede ayrılıyor?</h3><div className="versus">{thimunDiffers.map(([a, h, v]) => <div key={a}><h3>{a}</h3><p><b>Lahey 2026</b>{h}</p><p><b>Vakıf kitapçığı</b>{v}</p></div>)}</div></>}</section>}

      <section id="k-kart" className="pocket"><h2>Cep kartı: {sp ? committees.find(x => x.id === conf?.committee)!.short : rs.name}</h2><p className="noprint">Bu sayfayı yazdırınca kâğıda yalnızca bu kart çıkar.</p>
        {sp ? <table><thead><tr><th>Ne istiyorsun?</th><th>Ne diyeceksin?</th></tr></thead><tbody>{cards.map(n => <tr key={n.id}><td>{n.t}</td><td lang="en">{speak(n.lines[0][0], conf!.country, true)}</td></tr>)}</tbody></table>
          : <table><thead><tr><th>Ne istiyorsun?</th><th>Ne diyeceksin?</th><th>Karar</th></tr></thead><tbody>{rs.rules.filter(r => details[r.say].at.length).map(r => <tr key={r.say}><td>{r.want}</td><td lang="en">{r.say}</td><td>{r.vote}</td></tr>)}</tbody></table>}
        <div className="row noprint"><button className="main" onClick={() => { printPage().catch(() => say('Yazdırma açılamadı.')) }}>Kartı yazdır</button><a href="#alistirma/durum">Oturum durumlarında pratik yap</a></div></section>
    </article></div>
}
