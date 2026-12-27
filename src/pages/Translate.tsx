import { useMemo, useState } from 'react'
import { committees } from '../data/committees'
import { countries } from '../data/countries'
import { glossary } from '../data/glossary'
import { literal, pairs } from '../data/pairs'
import { defaultRuleset, rulesets } from '../data/rules'
import { topics } from '../data/topics'
import { both } from '../i18n'
import { fold, hashPart } from '../lib/logic'
import { canSpeak, speak } from '../lib/native'
import { useStore } from '../lib/store'
import { Area, Copy, Tabs, Text } from '../ui'

type Dir = 'tr-en' | 'en-tr'
type Kind = 'terim' | 'cumle' | 'oneri' | 'ulke' | 'komite' | 'konu'
interface Entry { kind: Kind; en: string; tr: string; note?: string }

const kinds: [Kind | '', string][] = [['', 'Hepsi'], ['terim', 'Terimler'], ['cumle', 'Cümleler'], ['oneri', 'Point ve motion'], ['ulke', 'Ülkeler'], ['komite', 'Komiteler'], ['konu', 'Konular']]
const moments: [keyof typeof pairs, string, string][] = [
  ['tanisma', 'Tanışma ve serbest görüşme', 'Caucus’ta ya da lobbying’de bir gruba yaklaşırken.'],
  ['konusma', 'Konuşma', 'Kürsüde cümle başlatmak ve bağlamak için.'],
  ['soru', 'Soru ve cevap', 'Anlamadığını söylemek de buraya girer.'],
  ['muzakere', 'Müzakere', 'Destek isterken, pazarlık ederken ve karşı çıkarken.'],
  ['yazma', 'Position paper ve karar', 'Yazarken işine yarayacak bağlantılar.'],
  ['oturum', 'Oturum ve oylama', 'Neler olduğunu takip ederken.'],
]
const slips: [keyof typeof literal, string][] = [
  ['soz', '“Söz” burada kelime değil, konuşma hakkıdır. İngilizcesi “the floor”.'],
  ['karar', 'BM’nin kararına “resolution” denir. “Decision” başka bir belge türüdür.'],
  ['cekimser', '“Abstain” tek başına bir fiildir, yanına “vote” gerekmez.'],
  ['madde', 'Kararın maddesi “clause” olur. Birine katılmak “agree with” ile söylenir.'],
  ['gore', '“According to” kaynak gösterirken kullanılır. Görüş için “in … view” de.'],
  ['bilgi', '“Information” çoğul olmaz.'],
  ['tartis', '“Discuss” kelimesinden sonra “about” gelmez.'],
  ['ragmen', 'İsimden önce “despite”, tam cümleden önce “although” kullanılır.'],
]
const hmun = rulesets[defaultRuleset], thimun = rulesets.thimun
const committeeNames: Record<string, string> = { WTO: 'World Trade Organization (WTO)', IMF: 'International Monetary Fund (IMF)', WB: 'World Bank', UNCTAD: 'UN Trade and Development (UNCTAD)', G20: 'G20', OPEC: 'OPEC', INTERPOL: 'INTERPOL', EU: 'Council of the European Union', EUCO: 'European Council', COE: 'Council of Europe', OSCE: 'Organization for Security and Co-operation in Europe (OSCE)', AU: 'African Union', LAS: 'League of Arab States', OIC: 'Organisation of Islamic Cooperation (OIC)', ASEAN: 'ASEAN', OTS: 'Organization of Turkic States (OTS)', GA5: 'General Assembly Fifth Committee (Administrative and Budgetary)', UNDP: 'United Nations Development Programme (UNDP)', HABITAT: 'UN-Habitat', IOM: 'International Organization for Migration (IOM)', COP: 'Climate Change Conference (COP)', IAEA: 'International Atomic Energy Agency (IAEA)', FAO: 'Food and Agriculture Organization (FAO)', ILO: 'International Labour Organization (ILO)', HSC: 'Historical Security Council (HSC)', CRISIS: 'Crisis Committee', JCC: 'Joint Crisis Committee (JCC)', SENATE: 'United States Senate', ROMA: 'Roman Senate', GA1: 'General Assembly First Committee (DISEC)', GA2: 'General Assembly Second Committee (ECOFIN)', GA3: 'General Assembly Third Committee (SOCHUM)', GA4: 'General Assembly Fourth Committee (SPECPOL)', GA6: 'General Assembly Sixth Committee (Legal)', ECOSOC: 'Economic and Social Council (ECOSOC)' }
const entries: Entry[] = [
  ...glossary.map(g => ({ kind: 'terim' as const, en: g.en, tr: g.tr, note: g.note })),
  ...Object.values(pairs).flat().map(([tr, en]) => ({ kind: 'cumle' as const, en, tr })),
  ...[...hmun.rules.map(r => [r, 'Harvard usulü'] as const), ...thimun.rules.map(r => [r, 'THIMUN usulü'] as const)].filter(([r]) => /[a-z]{3}/i.test(r.say) && !/yok$|^Kullanılmaz/.test(r.say)).map(([r, note]) => ({ kind: 'oneri' as const, en: r.say, tr: r.want, note })),
  ...countries.map(c => ({ kind: 'ulke' as const, en: c.en, tr: c.tr })),
  ...committees.map(c => ({ kind: 'komite' as const, en: committeeNames[c.id] ?? c.organ, tr: c.name })),
  ...topics.map(t => ({ kind: 'konu' as const, en: t.keywords.join(', '), tr: t.tr })),
]

/** Bazı tarayıcılarda bulunan, çeviriyi cihazda yapan arayüz */
interface OnDevice { translate(s: string): Promise<string> }
interface Api { availability(o: object): Promise<string>; create(o: object): Promise<OnDevice> }
const api = () => (globalThis as { Translator?: Api }).Translator

export function Listen({ text }: { text: string }) {
  const { say } = useStore()
  return canSpeak() ? <button type="button" aria-label={`Dinle: ${text}`} onClick={() => { speak(text, 'en-GB').catch(() => say('Telefonunda İngilizce sesli okuma bulunamadı.')) }}>Dinle</button> : null
}

function Free() {
  const { say } = useStore()
  const [dir, setDir] = useState<Dir>('tr-en'), [text, setText] = useState(''), [out, setOut] = useState(''), [state, setState] = useState<'' | 'busy' | 'none'>('')
  const [from, to] = dir.split('-'), v = fold(text)
  const found = useMemo(() => v.trim() ? entries.filter(e => (e.kind === 'terim' || e.kind === 'ulke') && (dir === 'tr-en' ? new RegExp(`(^|[^\\p{L}])${fold(e.tr).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`, 'u').test(v) : new RegExp(`(^|[^\\p{L}])${e.en.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?!\\p{L})`, 'u').test(text.toLowerCase()))).slice(0, 12) : [], [v, dir])
  const run = async () => {
    const T = api(), pair = { sourceLanguage: from, targetLanguage: to }
    if (!T) { setState('none'); return }
    setState('busy'); setOut('')
    try {
      if (await T.availability(pair) === 'unavailable') { setState('none'); return }
      setOut(await (await T.create(pair)).translate(text)); setState('')
    } catch { setState('none'); say('Çeviri yapılamadı.') }
  }
  const q = encodeURIComponent(text.trim())
  return <section><h2>Kendi metnini çevir</h2><p>Önce kısa cümleler yaz, sonra çevir. Kısa cümle hem daha doğru çevrilir hem kürsüde daha kolay söylenir.</p>
    <Tabs value={dir} onChange={d => { setDir(d); setOut(''); setState('') }} options={[['tr-en', 'Türkçeden İngilizceye'], ['en-tr', 'İngilizceden Türkçeye']]} />
    <Area label="Çevrilecek metin" rows={5} value={text} onChange={x => { setText(x); setOut('') }} />
    {found.length > 0 && <><h3>Metnindeki MUN kelimeleri</h3><dl className="gloss">{found.map(e => <div key={e.kind + e.en}><dt lang={to}>{to === 'en' ? e.en : e.tr}</dt><dd lang={from}>{to === 'en' ? e.tr : e.en}</dd></div>)}</dl></>}
    <div className="row">{api() && <button className="main" disabled={!text.trim() || state === 'busy'} onClick={run}>{state === 'busy' ? 'Çevriliyor…' : 'Burada çevir'}</button>}
      {text.trim() && <><a href={`https://translate.google.com/?sl=${from}&tl=${to}&op=translate&text=${q}`} target="_blank" rel="noreferrer">Google Çeviri’de aç</a><a href={`https://www.deepl.com/translator#${from}/${to}/${q}`} target="_blank" rel="noreferrer">DeepL’de aç</a></>}</div>
    <div role="status">{state === 'busy' && <p>İlk çeviride tarayıcı dil dosyasını indirir, biraz sürebilir.</p>}{state === 'none' && <p>Bu cihaz çeviriyi kendisi yapamıyor. Yandaki bağlantılardan birini kullan.</p>}</div>
    {out && <div className="example"><p lang={to}>{out}</p><div className="row"><Copy text={out}>Çeviriyi kopyala</Copy>{to === 'en' && <Listen text={out} />}</div></div>}
    <small>Bağlantıya dokunursan metnin o siteye gönderilir. Kişisel bilgi yazma.</small>
    <h3 className="bg">Çeviriyi aldıktan sonra</h3><ul><li>Bilmediğin kelimeyi yukarıdaki sözlükte ara. MUN terimleri çoğu zaman yanlış çevrilir.</li><li>Yüksek sesle oku. Takıldığın kelimeyi bildiğin bir kelimeyle değiştir.</li><li>Cümleyi kapat ve kendi kelimelerinle bir daha söyle.</li></ul></section>
}

export function Translate() {
  const [find, setFind] = useState(() => hashPart()), [kind, setKind] = useState<Kind | ''>(''), [all, setAll] = useState(false)
  const f = fold(find.trim())
  const list = entries.filter(e => (!kind || e.kind === kind) && (!f || fold(`${e.en} ${e.tr} ${e.note ? both(e.note) : ''}`).includes(f) || e.en.toLowerCase().includes(find.trim().toLowerCase())))
  const rank = (e: Entry) => (f && (fold(e.tr).startsWith(f) || e.en.toLowerCase().startsWith(find.trim().toLowerCase())) ? 0 : 1)
  const sorted = f ? [...list].sort((a, b) => rank(a) - rank(b)) : list, shown = all ? sorted : sorted.slice(0, 12)
  return <><h1>Çeviri</h1><p className="lead">Türkçe ya da İngilizce yaz, MUN’da kullanılan karşılığını bul. Hazır cümleleri dinle, kendi metnini çevir.</p>
    <Text label="Kelime, cümle, ülke ya da komite ara" type="search" value={find} onChange={v => { setFind(v); setAll(false) }} placeholder="çekimser, amendment, Almanya…" />
    <Tabs value={kind} onChange={k => { setKind(k); setAll(false) }} options={kinds} />
    <p role="status">{list.length ? <>{list.length} sonuç</> : 'Sonuç yok. Kelimenin kökünü ya da öteki dildeki karşılığını dene.'}</p>
    <ul className="dict">{shown.map((e, i) => <li key={e.kind + i + e.en}><div><b lang="en">{e.en}</b><span lang="tr">{e.tr}</span>{e.note && <small>{e.note}</small>}</div><Listen text={e.en} /></li>)}</ul>
    {list.length > shown.length && <button onClick={() => setAll(true)}>Hepsini göster</button>}
    <section><h2>Türkçe düşün, İngilizce söyle</h2><p>Hazır cümleyi kendi ülken ve konunla değiştir. Önce dinle, sonra iki kez yüksek sesle söyle.</p>
      {moments.map(([id, title, note], i) => <details key={id} open={i === 0}><summary>{title}<small>{note}</small></summary><ul className="dict">{pairs[id].map(([tr, en]) => <li key={en}><div><b lang="en">{en}</b><span lang="tr">{tr}</span></div><Listen text={en} /></li>)}</ul></details>)}</section>
    <section><h2>Kelimesi kelimesine çevirme</h2><p>Türkçe konuşanların en sık düştüğü sekiz tuzak.</p><div className="compare">{slips.map(([id, why]) => { const [tr, bad, good] = literal[id]; return <div key={id}><h3 lang="tr">{tr}</h3><p><b>Yanlış</b><span lang="en">{bad}</span></p><p><b>Doğru</b><span lang="en">{good}</span></p><small>{why}</small></div> })}</div></section>
    <Free /></>
}
