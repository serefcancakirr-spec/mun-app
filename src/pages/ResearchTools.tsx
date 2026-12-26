import { useState } from 'react'
import { findCountry } from '../data/countries'
import { dossier } from '../data/dossier'
import { buildSearch, decodeSymbol, wants, type Want } from '../lib/research'
import { useStore } from '../lib/store'
import { Copy, Select, Text } from '../ui'

export function Dossier() {
  return <><p>Ülke Avusturya, konu ölümcül otonom silahlar. Belgeler ve sayılar gerçektir. Notları Türkçe tuttuk, sen İngilizce de tutabilirsin.</p>
    <p className="made"><b>Bu dosya yapay zekâ yardımıyla hazırlandı.</b> Yöntemi örnek al. Kendi ülken için kaynakları sen aç ve notu sen yaz.</p>
    <div className="sample">{dossier.map((x, i) => <div key={x.q}><div><h3>{i + 1}. {x.q}</h3><p><b>Arama:</b> <code lang="en">{x.search}</code></p><p>{x.path}</p><p><b>Not:</b> {x.note}</p><p><a href={x.source[1]} target="_blank" rel="noopener noreferrer">{x.source[0]}</a></p></div><aside>{x.lesson}</aside></div>)}</div></>
}

const examples = ['A/RES/78/241', 'S/RES/1325(2000)', 'A/C.3/76/SR.1', 'A/C.1/80/L.41']
export function SymbolTool() {
  const [v, setV] = useState('A/RES/78/241'), d = decodeSymbol(v)
  return <div className="panel"><Text label="Belge kodu" hint="Belgenin sağ üst köşesinde yazar" value={v} onChange={setV} autoCapitalize="characters" spellCheck={false} />
    <div className="chips">{examples.map(x => <button key={x} aria-pressed={x === v} onClick={() => setV(x)}>{x}</button>)}</div>
    <div role="status">{d ? <dl className="gloss one">{d.parts.map(([a, b], i) => <div key={i}><dt>{a}</dt><dd>{b}.</dd></div>)}</dl> : v.trim() ? <p>Kod okunamadı. A, S ya da E ile başlamalı ve parçalar eğik çizgiyle ayrılmalı.</p> : <p>Bir kod yaz ya da örneklerden birine dokun.</p>}</div>
    {d && !d.unknown && <p><a href={d.url} target="_blank" rel="noopener noreferrer">Belgeyi BM sitesinde aç</a></p>}</div>
}

export function SearchTool() {
  const { conf } = useStore()
  const [s, setS] = useState({ country: conf ? findCountry(conf.country).en : '', topic: conf?.keywords ?? '', want: 'soz' as Want, exact: false, recent: false })
  const r = buildSearch(s, new Date().getFullYear()), needs = ['soz', 'oy', 'yasa', 'elestiri'].includes(s.want) && !s.country.trim()
  return <div className="panel"><div className="grid2"><Text label="Ülke (İngilizce)" hint="Örnek: Kenya" value={s.country} onChange={country => setS({ ...s, country })} /><Text label="Konu (İngilizce)" hint="Örnek: plastic pollution" value={s.topic} onChange={topic => setS({ ...s, topic })} /></div>
    <Select label="Ne arıyorsun?" value={s.want} onChange={want => setS({ ...s, want: want as Want })} options={wants.map(w => [w[0], w[1]])} />
    <label className="check"><input type="checkbox" checked={s.exact} onChange={e => setS({ ...s, exact: e.target.checked })} />Konu kelimeleri tam bu sırayla geçsin</label>
    <label className="check"><input type="checkbox" checked={s.recent} onChange={e => setS({ ...s, recent: e.target.checked })} />Yalnızca son üç yıl</label>
    <div role="status">{!r ? <p>Konuyu İngilizce yaz, arama cümlen burada kurulsun.</p> : needs ? <p>Bu arama için ülkeyi de yaz.</p> : <><p className="say" lang="en">{r.query}</p><p>{r.tip}</p></>}</div>
    {r && !needs && <div className="row"><a href={r.url} target="_blank" rel="noopener noreferrer">Google’da ara</a><Copy text={r.query}>Aramayı kopyala</Copy></div>}</div>
}
