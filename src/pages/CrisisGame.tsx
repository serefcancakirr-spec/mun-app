import { useEffect, useRef, useState } from 'react'
import { crises, crisisEndings, crisisWords, meters, type Crisis, type Directive, type Effect } from '../data/crisis'
import { files, forms, type Scene } from '../data/crisisFile'
import { bonus, loadRun, MIN_WORDS, orderEffect, ownPlan, review, saveRun, wordCount, type Saved } from '../lib/crisisWrite'
import { apply, collapsed, crisisEnding, decide, directiveText, drift, eventFor, finished, order, startPlay, type Play } from '../lib/crisis'
import { clock, shuffle } from '../lib/logic'
import { t, tLines } from '../i18n'
import { useStore } from '../lib/store'
import { Area, Copy, Tabs } from '../ui'

type Pace = 'normal' | 'rahat' | 'suresiz'
const paces: [Pace, string][] = [['normal', '45 saniye'], ['rahat', '90 saniye'], ['suresiz', 'Süresiz']]
const limit: Record<Pace, number> = { normal: 45, rahat: 90, suresiz: 0 }
type Mode = 'yaz' | 'sec'
const writePaces: ['10' | '5' | '0', string][] = [['10', '10 dakika'], ['5', '5 dakika'], ['0', 'Süresiz']]
const plus = (a: Effect, b: Effect): Effect => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
/** Aşamanın dosyası. flags, o olayın seçildiği andaki kararlardır. */
function sceneAt(c: Crisis, at: number, flags: string[]): Scene {
  const s = c.steps[at]
  return files[c.id].scenes[at]['directive' in s ? 0 : s.events.indexOf(eventFor(s.events, flags))]
}
const effectText = (e: Effect) => meters.map(([, name], i) => `${name} ${e[i] > 0 ? '+' : ''}${e[i]}`).filter((_, i) => e[i] !== 0).join(', ')

/** Karar süresi. Sekme arkadayken durur. */
function Countdown({ seconds, onTick, onEnd }: { seconds: number; onTick: () => void; onEnd: () => void }) {
  const [left, setLeft] = useState(seconds || 0)
  const end = useRef(onEnd), tick = useRef(onTick)
  end.current = onEnd; tick.current = onTick
  useEffect(() => { const t = setInterval(() => { if (document.hidden) return; tick.current(); if (seconds) setLeft(l => l - 1) }, 1000); return () => clearInterval(t) }, [seconds])
  useEffect(() => { if (seconds && left <= 0) end.current() }, [left, seconds])
  if (!seconds) return null
  return <div className={'count' + (left <= 10 ? ' low' : '')}><b role="timer">{clock(Math.max(0, left))}</b><progress max={seconds} value={Math.max(0, left)} aria-label="Kalan süre" /><span role="status">{left === 10 ? 'Son 10 saniye' : ''}</span></div>
}

function Levels({ p }: { p: Play }) {
  return <div className="levels">{meters.map(([m, name]) => <div key={m} className={p.levels[m] < 25 ? 'bad' : ''}><span>{name}</span><meter min={0} max={100} low={25} high={45} optimum={100} value={p.levels[m]} aria-label={name} /><b>{p.levels[m]}</b></div>)}</div>
}

function Compose({ d, onSend }: { d: Directive; onSend: (picks: number[]) => void }) {
  const [picks, setPicks] = useState<(number | null)[]>([null, null, null])
  const [orders] = useState(() => d.parts.map(x => shuffle(x.options.map((_, i) => i))))
  const full = picks.every(x => x !== null)
  return <>{d.parts.map((x, i) => <fieldset key={x.title}><legend>{x.title}</legend>{orders[i].map(n => <label className="check" key={n}><input type="radio" name={x.title} checked={picks[i] === n} onChange={() => setPicks(picks.map((y, j) => (j === i ? n : y)))} />{x.options[n].text}</label>)}</fieldset>)}
    {full && <><h3>Directive</h3><p lang="en"><b>{directiveText(d, picks as number[])}</b></p></>}
    <div className="row"><button className="main" disabled={!full} onClick={() => onSend(picks as number[])}>Directive’i gönder</button></div></>
}

function Step({ c, p, pace, onDone }: { c: Crisis; p: Play; pace: Pace; onDone: (p: Play) => void }) {
  const s = c.steps[p.at], spent = useRef(0), sent = useRef(false)
  const isOrder = 'directive' in s, e = isOrder ? null : eventFor(s.events, p.flags)
  const [mix] = useState(() => shuffle([0, 1, 2]))
  const done = (x: Play) => { if (sent.current) return; sent.current = true; onDone(x) }
  return <><Countdown seconds={limit[pace] * (isOrder ? 2 : 1)} onTick={() => { spent.current++ }} onEnd={() => done(isOrder ? order(p, s.directive, null, spent.current) : decide(p, e!, null, spent.current))} />
    <div className="drill"><h2>{isOrder ? 'Directive zamanı' : e!.from}</h2><p>{isOrder ? s.directive.news : e!.news}</p></div>
    <div className="quiz">{isOrder ? <Compose d={s.directive} onSend={x => done(order(p, s.directive, x, spent.current))} />
      : <><h3>{e!.ask}</h3>{mix.map(i => <button key={i} lang={e!.options[i].en ? 'en' : undefined} onClick={() => done(decide(p, e!, e!.options[i], spent.current))}>{e!.options[i].text}</button>)}</>}</div></>
}

/** Açık uçlu gelişme: önce yaz, sonra backroom'un sorularına göre düzelt, sonra sonucu seç. */
function WriteStep({ c, p, minutes, text, setText, onDone }: { c: Crisis; p: Play; minutes: number; text: string; setText: (s: string) => void; onDone: (p: Play) => void }) {
  const s = c.steps[p.at], spent = useRef(0), sent = useRef(false), e = 'directive' in s ? null : eventFor(s.events, p.flags)
  const scene = sceneAt(c, p.at, p.flags), form = forms[scene.form], r = review(scene.form, text), missing = r.list.filter(x => !x.ok)
  const [stage, setStage] = useState<'yaz' | 'kontrol' | 'sure'>('yaz'), [mix] = useState(() => shuffle([0, 1, 2]))
  const done = (x: Play) => { if (sent.current) return; sent.current = true; onDone(x) }
  const late = () => done('directive' in s ? order(p, s.directive, null, spent.current) : decide(p, e!, null, spent.current))
  const go = (x: 'kontrol' | 'sure') => { setStage(x); scrollTo(0, 0) }
  const pick = (n: number | null) => {
    const o = n === null ? ownPlan : e!.options[n]
    done(apply(p, { from: e!.from, choice: n === null ? 'Kendi planın' : e!.options[n].text, en: n !== null && e!.options[n].en, eff: plus(o.eff, bonus(r.score)), after: o.after, seconds: spent.current, text, form: scene.form, score: r.score }, n === null ? undefined : e!.options[n].flag))
  }
  const send = () => done(apply(p, { from: 'Directive', choice: 'Kendi directive’in', eff: orderEffect(r.score), after: r.score >= 4 ? 'Ekipler directive’i okur okumaz işe başladı. Soracak bir şey kalmamıştı.' : r.score === 3 ? 'Ekipler hemen işe başladı. Yalnızca küçük bir ayrıntıyı sordular.' : r.score === 2 ? 'Ekipler ne istediğini anladı, ama eksikleri sormak zaman aldı.' : 'Kimse ne yapacağını anlamadı. Herkes farklı bir işe girişti.', seconds: spent.current, text, form: scene.form, score: r.score }))
  const news = <div className="drill"><h2>{e ? e.from : 'Directive zamanı'}</h2><p>{e ? e.news : 'directive' in s && s.directive.news}</p></div>
  const box = <Area label={`${form.name} metnin`} hint="İngilizce yazmayı dene. Takılırsan Türkçe yazıp sonra çevir." rows={8} value={text} onChange={setText} />
  if (stage === 'yaz') return <><Countdown seconds={minutes * 60} onTick={() => { spent.current++ }} onEnd={() => (wordCount(text) < 3 ? late() : go('sure'))} />{news}
    <section className="home"><h3>Masandaki bilgiler</h3><ul>{scene.facts.map(x => <li key={x}>{x}</li>)}</ul><p><b>{scene.voice[0]}:</b> “{scene.voice[1]}”</p></section>
    <section className="home"><h3>{e ? e.ask : 'Directive’ini yaz.'}</h3><p><b lang="en">{form.name}:</b> {form.what}</p>{box}<p><small>{r.words} kelime. İki ile dört cümle arası yeter.</small></p>
      <details><summary>Cümleye nasıl başlayayım?</summary><p>Dokununca metnine eklenir.</p><div className="row starts">{form.starts.map(x => <button key={x} lang="en" onClick={() => setText(text + (text && !/\s$/.test(text) ? ' ' : '') + x)}>{x}</button>)}</div></details>
      <div className="row"><button className="main" disabled={r.words < 3} onClick={() => go('kontrol')}>Backroom’a gönder</button></div></section></>
  return <>{stage === 'sure' && <p className="warn" role="status">Süre doldu, yazdığın kadarı backroom’a ulaştı.</p>}{news}
    <section className="home"><h3>Backroom’un cevabı</h3>
      {r.short ? <p>Metin çok kısa. En az {MIN_WORDS} kelimeyle ne istediğini anlat.</p> : missing.length ? <p>Uygulamadan önce şunları soruyor:</p> : <p className="ok">✓ Sorumuz yok, her şey açık.</p>}
      {missing.length > 0 && <ul>{missing.map(x => <li key={x.name}><b>{x.name}:</b> {x.ask}</li>)}</ul>}
      {r.vague && <p>“As soon as possible” gibi sözler herkese göre değişir. Yerine saat ya da gün yaz.</p>}
      {(missing.length > 0 || r.short || r.vague) && <p>Metnini aşağıda düzeltebilirsin. Burada süre işlemez.</p>}
      {box}<p role="status"><b>Açık olan ayrıntı:</b> {r.score} / 4</p></section>
    {e ? <section className="home quiz"><h3>Yazdığın hangisine en yakın?</h3><p>Uygulama metninin anlamını okuyamaz, kararını sen söyle. Dürüst seç, olaylar buna göre ilerler.</p>{mix.map(i => <button key={i} lang={e.options[i].en ? 'en' : undefined} onClick={() => pick(i)}>{e.options[i].text}</button>)}<button onClick={() => pick(null)}>Hiçbiri, başka bir şey yazdım</button></section>
      : <div className="row"><button className="main" onClick={send}>Directive’i uygula</button></div>}</>
}

/** Yazılan metnin sonucu ve karşılaştırma için bir örnek */
function Written({ c, p }: { c: Crisis; p: Play }) {
  const l = p.log.at(-1)!
  return <>{l.text && <section className="home"><h3>Senin metnin</h3><p className="mine" translate="no">{l.text}</p><p><b>Açık olan ayrıntı:</b> {l.score} / 4. {l.score! >= 4 ? 'Ayrıntıların kararını güçlendirdi.' : l.score! >= 2 ? 'Bir ayrıntı daha ekleseydin etkisi artardı.' : 'Eksikler kararını zayıflattı.'}</p></section>}
    <details className="home"><summary>Bir delege bunu nasıl yazabilirdi?</summary><p lang="en">{sceneAt(c, p.at - 1, p.flags).sample}</p><p>Tek doğru metin bu değil. Seninkinde olmayan bir ayrıntı bul ve bir sonrakinde dene.</p></details></>
}

function Report({ c, p, timed, again, exit }: { c: Crisis; p: Play; timed: boolean; again: () => void; exit: () => void }) {
  const e = crisisEndings[crisisEnding(p)], avg = Math.round(p.log.reduce((n, l) => n + l.seconds, 0) / p.log.length)
  const wrote = p.log.filter(l => l.text && l.form)
  const sum = (x: Effect) => x[0] + x[1] + x[2], ranked = [...p.log].sort((a, b) => sum(b.eff) - sum(a.eff)), low = meters.reduce((a, b) => (p.levels[b[0]] < p.levels[a[0]] ? b : a))
  return <><section className="today"><p>{c.title}</p><h1 className="end">{e.title}</h1><p>{e.text}</p></section>
    <section className="home"><h2>Son durum</h2><Levels p={p} />{timed && <p>Kararlarını ortalama {avg} saniyede verdin.</p>}</section>
    <section className="home cols"><div><h3>En güçlü kararın</h3><p><b lang={ranked[0].en ? 'en' : undefined}>{ranked[0].choice}</b></p><p>{ranked[0].after}</p></div>
      <div><h3>Yeniden düşünebileceğin karar</h3><p><b lang={ranked.at(-1)!.en ? 'en' : undefined}>{ranked.at(-1)!.choice}</b></p><p>{ranked.at(-1)!.after}</p></div></section>
    <p>En çok yıpranan alan: <b>{low[1]}</b>. Bir sonraki denemede bu alanı koruyan seçenekleri ara.</p>
    <section className="home"><h2>Krizin günlüğü</h2><ol className="how">{p.log.map((l, i) => <li key={i}><b>{l.from}:</b> <span lang={l.en ? 'en' : undefined}>{l.choice}</span>{l.text && <><br /><span className="mine" translate="no">{l.text}</span></>}<small>{l.after} {effectText(l.eff)}.</small></li>)}</ol>{wrote.length > 0 && <><p>Yazdıklarını danışmanına gönderip yorum isteyebilirsin.</p><Copy text={[`${t('Kriz dosyam')}: ${t(c.title)}`, ...wrote.map(l => `${t(l.from)} (${forms[l.form!].name})\n${l.text}`)].join('\n\n')}>Bütün metinlerimi kopyala</Copy></>}</section>
    <section className="home"><h2>Sınıfta konuşun</h2><ul>{c.talk.map(x => <li key={x}>{x}</li>)}</ul></section>
    <div className="row"><button className="main" onClick={again}>Aynı krizi yeniden dene</button><button onClick={exit}>Başka kriz seç</button><Copy text={tLines(`Kriz anı: “${c.title}” krizini “${e.title}” sonuyla bitirdim. ${meters.map(([m, n]) => `${n} ${p.levels[m]}`).join(', ')}. Sen ne yapardın?`)}>Sonucu arkadaşına gönder</Copy></div></>
}

function Run({ c, pace, minutes, saved, again, exit }: { c: Crisis; pace: Pace; /** Yazarak oynanıyorsa süre, yoksa null */ minutes: number | null; saved: Saved | null; again: () => void; exit: () => void }) {
  const { update } = useStore(), write = minutes !== null, file = files[c.id]
  const [p, setP] = useState(() => saved?.p ?? startPlay()), [text, setText] = useState(saved?.text ?? '')
  const [step, setStep] = useState<'giris' | 'olay' | 'sonuc' | 'rapor'>(saved ? 'olay' : 'giris')
  const last = p.log.at(-1), show = (s: typeof step) => { setStep(s); scrollTo(0, 0) }
  const onDone = (x: Play) => { setP(x); setText(''); show('sonuc') }
  useEffect(() => { if (write && (p.at > 0 || text)) saveRun(finished(c, p) ? null : { id: c.id, minutes, p, text }) }, [c, minutes, p, text, write])
  const report = () => { const end = crisisEnding(p); update(d => ({ ...d, crises: { ...d.crises, [c.id]: [...new Set([...(Array.isArray(d.crises?.[c.id]) ? d.crises[c.id] : []), end])] } })); show('rapor') }
  if (step === 'rapor') return <Report c={c} p={p} timed={write ? minutes > 0 : pace !== 'suresiz'} again={again} exit={exit} />
  const dossier = <><p>{file.role}</p><h3>Kim ne istiyor?</h3><dl className="list">{file.sides.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl><h3>Elinde ne var?</h3><ul>{file.means.map(x => <li key={x}>{x}</li>)}</ul></>
  return <><h1>{c.title}</h1><p className="lead">{c.place}{step !== 'giris' && `, gelişme ${Math.min(step === 'sonuc' ? p.at : p.at + 1, c.steps.length)} / ${c.steps.length}`}</p><Levels p={p} />
    {step === 'giris' ? <><div className="drill"><p>{c.intro}</p></div>{write && <section className="home"><h2>Kriz dosyan</h2>{dossier}</section>}<p>Üç alanı ayakta tut. Biri sıfıra inerse kurul dağılır. Kriz sürdüğü için halkın güvenliği ve ülkeler arası güven her gelişmede kendiliğinden {-drift[0]} puan düşer.{(write ? minutes > 0 : pace !== 'suresiz') && ' Süre, haber ekrana gelince başlar. Sonuçları okurken durur.'}</p>{write && <p>Her gelişmede bir metin yazacaksın: directive, crisis note, communiqué ya da press release. Backroom eksiklerini soracak. Yazdıkların bu cihazda saklanır, çıkarsan kaldığın yerden sürersin.</p>}<div className="row"><button className="main" onClick={() => show('olay')}>Oturumu başlat</button></div></>
      : step === 'olay' ? write ? <><details className="home"><summary>Kriz dosyan</summary>{dossier}</details><WriteStep key={p.at} c={c} p={p} minutes={minutes} text={text} setText={setText} onDone={onDone} /></> : <Step key={p.at} c={c} p={p} pace={pace} onDone={onDone} />
        : <><div className="drill"><p>{last!.after}</p></div><p><b>Etkisi:</b> {effectText(last!.eff)}.</p>{write && <Written c={c} p={p} />}<div className="row"><button className="main" onClick={() => finished(c, p) ? report() : show('olay')}>{finished(c, p) ? 'Raporu gör' : 'Sıradaki gelişme'}</button></div></>}
    <div className="row"><button onClick={exit}>{write && step !== 'giris' && !collapsed(p) ? 'Kaydet ve çık' : 'Krizi bırak'}</button></div></>
}

export function CrisisGame() {
  const { data } = useStore()
  const [pace, setPace] = useState<Pace>('rahat'), [mode, setMode] = useState<Mode>('yaz'), [minutes, setMinutes] = useState<'10' | '5' | '0'>('10')
  const [play, setPlay] = useState<{ c: Crisis; n: number; saved: Saved | null; minutes: number | null } | null>(null)
  const open = (c: Crisis | null, saved: Saved | null = null) => { setPlay(c && { c, n: (play?.n ?? 0) + 1, saved, minutes: saved ? saved.minutes : mode === 'yaz' ? +minutes : null }); scrollTo(0, 0) }
  if (play) return <Run key={play.n} c={play.c} pace={pace} minutes={play.minutes} saved={play.saved} again={() => open(play.c)} exit={() => open(null)} />
  const half = loadRun(id => crises.find(c => c.id === id)?.steps.length), halfOf = half && crises.find(c => c.id === half.id)
  const seen = (id: string) => { const x = data.crises?.[id]; return Array.isArray(x) ? x.filter(e => e in crisisEndings) : [] }
  return <><p><a href="#oyun">Komite oyunu</a></p><h1>Kriz anı</h1><p className="lead">Haberler geliyor, saat işliyor. Kurulu yönet ve krizi bitir. Her kriz sekiz gelişmeden oluşur.</p>
    {half && halfOf && <section className="today"><p>Yarım kalan krizin</p><h2>{halfOf.title}</h2><p>{half.p.at} gelişmeyi bitirdin, {halfOf.steps.length - half.p.at} gelişme kaldı.</p><div className="row"><button className="main" onClick={() => open(halfOf, half)}>Kaldığın yerden sür</button></div></section>}
    <section className="home"><h2>Nasıl oynayacaksın?</h2><Tabs<Mode> value={mode} onChange={setMode} options={[['yaz', 'Yazarak'], ['sec', 'Hızlı, seçmeli']]} />
      <p>{mode === 'yaz' ? 'Gerçek komitedeki gibi: dosyayı oku, emrini kendin yaz, backroom’un sorularını cevapla. Bir kriz yarım saatten uzun sürebilir. Yeni bir yazılı kriz başlatırsan yarım kalanın yerine geçer.' : 'Üç seçenekten birini saniyeler içinde seç. Kriz komitesini ilk kez deniyorsan iyi bir ısınma.'}</p></section>
    <section className="home"><h2>Karar süren</h2>{mode === 'yaz' ? <><p>Her metin için süre. Konferansta çoğu zaman bundan azı olur.</p><Tabs value={minutes} onChange={setMinutes} options={writePaces} /></> : <><p>İlk denemende 90 saniye rahat olur. Directive yazarken süre iki katına çıkar.</p><Tabs<Pace> value={pace} onChange={setPace} options={paces} /></>}</section>
    <section className="home"><h2>Krizini seç</h2><div className="roles">{crises.map(c => <div className="panel" key={c.id}><h3>{c.title}</h3><p>{c.intro}</p>{seen(c.id).length > 0 && <p className="ok">✓ {seen(c.id).map(e => crisisEndings[e].title).join(', ')}</p>}<div className="row"><button className="main" onClick={() => open(c)}>{c.title}: başla</button></div></div>)}</div></section>
    <section className="home cols"><div><h2>Nasıl düşünmeli?</h2><ol className="how"><li>Önce insan hayatını koruyan seçeneğe bak.</li><li>Kanıt yoksa kimseyi suçlama.</li><li>Kaynağın sınırlı. Her karara en pahalı çözümü seçersen sona para kalmaz.</li><li>Kararını yaz: kim, ne, nasıl ve ne zamana kadar?</li></ol></div>
      <div><h2>Kriz komitesinin kelimeleri</h2><dl className="list">{crisisWords.map(([a, b]) => <div key={a}><dt lang="en">{a}</dt><dd>{b}</dd></div>)}</dl></div></section>
    <p><small>Yerler, ülkeler ve olaylar hayalîdir. Kriz komitelerinin kuralları konferansa göre değişir. Puanlar oyun içindir, gerçek bir krizin tek doğru cevabı yoktur.</small></p></>
}
