import { useEffect, useRef, useState } from 'react'
import { rulesets } from '../data/rules'
import { speechSamples } from '../data/samples'
import { calm, checks, levels, rescue } from '../data/stage'
import { speak, specialOf } from '../data/special'
import { findCountry } from '../data/countries'
import { dayKey } from '../lib/daily'
import { clock, formatDate, speechSeconds, uid, words } from '../lib/logic'
import { firstSentence, pace, sentences, type Level } from '../lib/speech'
import { giveFile, isNative, keepAwake } from '../lib/native'
import { useStore } from '../lib/store'
import { Area, Select, Tabs } from '../ui'

interface Take { id: string; sec: number; text: string; level: Level; limit: number; url?: string; type?: string }
const canRecord = () => 'MediaRecorder' in globalThis && !!navigator.mediaDevices?.getUserMedia
const paceText = { hizli: 'Hızlı. Heyecanlanınca herkes hızlanır. Bir sonraki denemede cümle sonlarında dur.', rahat: 'Rahat anlaşılır bir hız.', yavas: 'Yavaş. Süren yetiyorsa sorun değil, uzun durakların yerini kontrol et.' }

export function Rehearse() {
  const { data, conf, setConf, update, say } = useStore()
  const list = data.rehearsals ?? [], doneLevels = new Set(list.map(r => r.level))
  const [draft, setDraft] = useState(''), own = conf ? conf.speech : draft
  const [source, setSource] = useState(own.trim() ? 'own' : speechSamples[0].id)
  const [level, setLevel] = useState<Level>(levels.find(l => !doneLevels.has(l.id))?.id ?? 'ayak')
  const [limit, setLimit] = useState(String(rulesets[conf?.ruleset ?? 'hmun'].speechSeconds)), [record, setRecord] = useState(canRecord)
  const [phase, setPhase] = useState<'set' | 'count' | 'talk' | 'done'>('set'), [n, setN] = useState(3), [sec, setSec] = useState(0)
  const [takes, setTakes] = useState<Take[]>([]), [busy, setBusy] = useState(false), [note, setNote] = useState(''), [on, setOn] = useState<string[]>([])
  const stream = useRef<MediaStream | null>(null), rec = useRef<MediaRecorder | null>(null), began = useRef(0), alive = useRef(true), urls = useRef<string[]>([]), box = useRef<HTMLDivElement>(null)

  const full = source === 'own' ? own.trim() : speechSamples.find(s => s.id === source)!.lines.map(l => l[1]).join(' ')
  const text = level === 'ilk' ? firstSentence(full) : full, max = +limit, step = levels.find(l => l.id === level)!
  const closeMic = () => { stream.current?.getTracks().forEach(t => t.stop()); stream.current = null; rec.current = null }
  // Sayfadan çıkınca mikrofon kapanır, kayıtlar bellekten silinir.
  useEffect(() => { alive.current = true; return () => { alive.current = false; if (rec.current?.state === 'recording') rec.current.stop(); closeMic(); urls.current.forEach(URL.revokeObjectURL) } }, [])
  useEffect(() => { if (phase !== 'set') box.current?.focus() }, [phase])

  const begin = async () => {
    setNote(''); setOn([])
    if (record) {
      try {
        const s = await navigator.mediaDevices.getUserMedia({ audio: true })
        if (!alive.current) return s.getTracks().forEach(t => t.stop())
        stream.current = s
      } catch { if (!alive.current) return; setNote('Mikrofon açılamadı, bu yüzden ses kaydedilmiyor. Ayarlardan mikrofon iznini kontrol edebilirsin.') }
    }
    setN(3); setSec(0); setPhase('count'); scrollTo(0, 0)
  }
  const cancel = () => { closeMic(); setPhase('set') }
  useEffect(() => {
    if (phase !== 'count') return
    const t = setTimeout(() => {
      if (n > 1) return setN(n - 1)
      if (stream.current) try { rec.current = new MediaRecorder(stream.current); rec.current.start() } catch { closeMic(); setNote('Ses kaydı başlatılamadı. Prova kayıtsız sürüyor.') }
      began.current = Date.now(); setPhase('talk')
    }, 1000)
    return () => clearTimeout(t)
  }, [phase, n])

  const finish = () => {
    const s = Math.max(1, Math.round((Date.now() - began.current) / 1000)), take: Take = { id: uid(), sec: s, text, level, limit: max }, r = rec.current
    const add = (t: Take) => { setTakes(l => [...l, t]); setBusy(false) }
    setBusy(true)
    if (r && r.state !== 'inactive') {
      const parts: Blob[] = []
      r.ondataavailable = e => { if (e.data.size) parts.push(e.data) }
      r.onstop = () => { if (!alive.current) return; const url = parts.length ? URL.createObjectURL(new Blob(parts, { type: r.mimeType })) : undefined; if (url) urls.current.push(url); add({ ...take, url, type: r.mimeType }) }
      r.stop()
    } else add(take)
    closeMic(); setPhase('done'); scrollTo(0, 0)
    // Birkaç saniyede kapatılan deneme prova sayılmaz.
    if (s < (level === 'ilk' ? 2 : 15)) return
    const mine = source === 'own' && level !== 'ilk', add2 = (l: string[]) => (l.includes('speech') ? l : [...l, 'speech'])
    update(d => ({ ...d, rehearsals: [...(d.rehearsals ?? []), { at: dayKey(), level, sec: s, words: words(text), own: source === 'own' }].slice(-60),
      ...(mine && (conf ? { conferences: d.conferences.map(c => (c.id === conf.id ? { ...c, done: add2(c.done) } : c)) } : { ticks: add2(d.ticks ?? []) })) }))
  }
  const end = useRef(finish); end.current = finish
  useEffect(() => {
    if (phase !== 'talk') return
    const sleep = keepAwake()
    const t = setInterval(() => { const s = Math.floor((Date.now() - began.current) / 1000); setSec(s); if (s >= max + 60) end.current() }, 200)
    return () => { clearInterval(t); sleep() }
  }, [phase, max])

  if (phase === 'count') return <div className="podium" ref={box} tabIndex={-1}><p>{step.tip}</p><output className="big" role="status">{n}</output><p>Nefes al. Birazdan sıra sende.</p>{note && <p>{note}</p>}<button onClick={cancel}>Vazgeç</button></div>
  if (phase === 'talk') return <div className="podium live" ref={box} tabIndex={-1}>
    <div className={'clockbar' + (sec > max ? ' over' : sec >= max - 10 ? ' low' : '')}><b role="timer">{clock(sec)}</b><span>{sec > max ? 'Süre doldu, son cümleni söyle' : rec.current ? 'Kayıtta' : 'Kayıt kapalı'}</span><button onClick={finish}>Bitirdim</button></div>
    {note && <p>{note}</p>}<div className="lines" lang="en">{sentences(text).map((x, i) => <p key={i}>{x}</p>)}</div></div>

  const last = takes[takes.length - 1], p = last && last.level !== 'ilk' ? pace(last.text, last.sec) : null, miss = checks.find(c => !on.includes(c[0]))
  const save = async (t: Take) => { try { await giveFile(`prova-${dayKey()}.${t.type?.includes('mp4') ? 'm4a' : t.type?.includes('ogg') ? 'ogg' : 'webm'}`, await (await fetch(t.url!)).blob()) } catch { say('Dosya kaydedilemedi.') } }
  const player = (t: Take, label: string) => t.url && <div className="take"><b>{label}</b><small>{`${t.sec} saniye`}</small><audio controls src={t.url} aria-label={label} /><button type="button" onClick={() => save(t)}>{isNative() ? 'Kaydet ya da paylaş' : 'Cihazıma indir'}</button></div>
  const next = levels[levels.findIndex(l => l.id === level) + 1]
  if (phase === 'done') return <div ref={box} tabIndex={-1} className="plainfocus"><h1>Konuştun</h1><p className="lead">En zor kısmı yaptın. Şimdi kendini bir kez dinle.</p>
    {!last || busy ? <p role="status">Kayıt hazırlanıyor.</p> : <>
      {note && <p className="made">{note}</p>}
      {player(last, 'Bu deneme')}
      {takes.length > 1 && takes[0].url && player(takes[0], 'İlk denemen')}
      <dl className="list"><div><dt>Süre</dt><dd>{last.sec > last.limit ? `${clock(last.sec)}. Süreni ${last.sec - last.limit} saniye geçtin. Bir cümleyi çıkar.` : `${clock(last.sec)}. Sürenin içinde kaldın.`}</dd></div>
        {p && <div><dt>Hız</dt><dd><b>{`Dakikada yaklaşık ${p.wpm} kelime.`}</b> {paceText[p.pace]}<small>Metnin tamamını okuduysan geçerlidir.</small></dd></div>}</dl>
      <h2>Dinlerken bak</h2><p>Sana uyanları işaretle.</p>{checks.map(([c]) => <label className="check" key={c}><input type="checkbox" checked={on.includes(c)} onChange={e => setOn(e.target.checked ? [...on, c] : on.filter(x => x !== c))} />{c}</label>)}
      <div role="status">{on.length > 0 && (miss ? <p className="made"><b>Bir sonraki denemede yalnızca buna bak:</b> {miss[1]}</p> : <p className="made"><b>Hazırsın.</b> Bu hâliyle kürsüye çıkabilirsin.</p>)}</div>
      <div className="row"><button className="main" onClick={begin}>Bir kez daha dene</button>{next && <button onClick={() => { setLevel(next.id); setPhase('set'); scrollTo(0, 0) }}>Sıradaki basamak: {next.title}</button>}<button onClick={() => setPhase('set')}>Metne dön</button></div></>}</div>

  const en = conf ? findCountry(conf.country).en : 'Kenya'
  return <><h1>Kürsü provası</h1><p className="lead">Konuşmanı burada dene, sesini dinle, sonra bir basamak çık. Not verilmez.</p>
    <h2>Basamağını seç</h2><ol className="ladder">{levels.map((l, i) => <li key={l.id}><button aria-pressed={l.id === level} onClick={() => setLevel(l.id)}><b>{i + 1}. {l.title}</b>{doneLevels.has(l.id) && <small>✓ Denedin</small>}</button></li>)}</ol><p>{step.tip}</p>
    <section className="home"><h2>Konuşman</h2><Tabs value={source} onChange={setSource} options={[['own', 'Kendi konuşmam'], ...speechSamples.map((s, i) => [s.id, `Örnek ${i + 1}`] as [string, string])]} />
      {source === 'own' ? <><Area label="Konuşman (İngilizce)" rows={8} value={own} onChange={v => (conf ? setConf({ speech: v }) : setDraft(v))} />{!conf && <p>Henüz ülke seçmedin, yazdığın metin sayfadan çıkınca silinir. Saklamak için önce <a href="#panel">ülke ve konu seç</a>.</p>}{!own.trim() && <p>Metnin yoksa <a href="#rehber/acilis">konuşma rehberine</a> bak ya da örneklerden biriyle dene.</p>}</>
        : <><div className="lines small" lang="en">{sentences(text).map(x => <p key={x}>{x}</p>)}</div><p><small>Örnekler yapay zekâ yardımıyla yazıldı ve yalnızca prova içindir. Kendi konuşmanı kendin yaz.</small></p></>}
      {text && <p>{`${words(text)} kelime, yaklaşık ${speechSeconds(text)} saniye.`}</p>}
      <div className="grid2"><Select label="Konuşma süresi" value={limit} onChange={setLimit} options={[['30', '30 saniye'], ['45', '45 saniye'], ['60', '1 dakika'], ['90', '90 saniye'], ['120', '2 dakika']]} /></div>
      {canRecord() ? <label className="check"><input type="checkbox" checked={record} onChange={e => setRecord(e.target.checked)} />Sesimi kaydet</label> : <p>Bu cihaz ses kaydını desteklemiyor. Süre tutarak prova yapabilirsin.</p>}
      <p><small>Kayıt yalnızca bu cihazda durur, hiçbir yere gönderilmez. Sayfadan çıkınca silinir.</small></p>
      <div className="row"><button className="main" disabled={!text} onClick={begin}>Kürsüye çık</button></div></section>
    <section className="home"><h2>Heyecanlanıyorsan</h2><dl className="list">{calm.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl></section>
    <section className="home"><h2>Takılırsan söyle</h2><p>Bu cümleleri cep kartına yaz. Kimse takıldığını fark etmeyebilir.</p><dl className="list">{rescue.map(([a, b]) => <div key={a}><dt lang="en">{speak(a, en, !!specialOf(conf?.committee))}</dt><dd>{b}</dd></div>)}</dl></section>
    {list.length > 0 && <details><summary>Provalarım<small>{`${list.length} deneme`}</small></summary><ul className="how">{list.slice(-10).reverse().map((r, i) => <li key={i}>{formatDate(r.at)}: {levels.find(l => l.id === r.level)?.title}, {`${r.sec} saniye`}</li>)}</ul></details>}
    <p><small>Hız önerisi, topluluk önünde konuşma için sık verilen dakikada 125–150 kelime aralığına dayanır (<a href="https://open.lib.umn.edu/commpractice/chapter/vocal-delivery/" target="_blank" rel="noopener noreferrer">Minnesota Üniversitesi</a>). Kürsü önerileri THIMUN’un açılış konuşması kitapçığından özetlendi.</small></p></>
}
