import { useEffect, useState, type ReactNode } from 'react'
import { axes, clause, countries, endings, news, openers, roles, scenes, type Axis, type Country, type Draft, type Want } from '../data/game'
import { lessons, trackOf, tracks, type Track } from '../data/lessons'
import { answerAmend, betterClause, endingOf, mandate, newRun, next, opinion, pickNews, pickScene, replies, roleOf, speak, stageOf, stages, talk, tally, validRun, write, type Run, type Stage, type Vote } from '../lib/game'
import { shuffle } from '../lib/logic'
import { tLines } from '../i18n'
import { useStore } from '../lib/store'
import { CrisisGame } from './CrisisGame'
import { Copy, Tabs } from '../ui'

const names: Record<Stage, string> = { acilis: 'Açılış', konusma: 'Konuşman', gorusme1: 'İlk görüşmeler', haber: 'Son dakika', taslak: 'Karar taslağı', onay: 'Onay', gorusme2: 'Son görüşmeler', degisiklik: 'Değişiklik önerisi', kapanis: 'Kapanış', oylama: 'Oylama' }
const voteName: Record<Vote, string> = { evet: 'Evet', cekimser: 'Çekimser', hayir: 'Hayır' }
const short = (w: Want) => clause(...w).short
const axisTitle = (a: Axis) => axes.find(x => x.id === a)!.title

function useGame() {
  const { data, update, remove } = useStore()
  const run = validRun(data.game?.run) ? data.game.run : null
  const ends = Array.isArray(data.game?.ends) ? data.game.ends.filter(e => e in endings) : []
  const set = (r: Run | null) => { update(d => ({ ...d, game: { ends, plays: data.game?.plays ?? 0, run: r ?? undefined } })); scrollTo(0, 0) }
  const finish = (r: Run) => { const end = endingOf(r); update(d => ({ ...d, game: { ends: [...new Set([...ends, end])], plays: (data.game?.plays ?? 0) + 1, run: { ...r, end } } })); scrollTo(0, 0) }
  const quit = () => { remove('Oyun bitirildi.', d => ({ ...d, game: { ends, plays: data.game?.plays ?? 0 } })); scrollTo(0, 0) }
  return { run, ends, set, finish, quit, plays: data.game?.plays ?? 0 }
}

/** Seçenekler her açılışta karışır, doğru cevap hep başta durmaz. */
function Picks({ list, onPick }: { list: { text: string; en?: boolean }[]; onPick: (i: number) => void }) {
  const [order] = useState(() => shuffle(list.map((_, i) => i)))
  return <>{order.map(i => <button key={i} lang={list[i].en ? 'en' : undefined} onClick={() => onPick(i)}>{list[i].text}</button>)}</>
}
const Scene = ({ title, text, children }: { title: string; text: string; children: ReactNode }) => <><div className="drill"><h2>{title}</h2><p>{text}</p></div><div className="quiz">{children}</div></>

function Start() {
  const { data, conf, update } = useStore()
  const { ends, set, plays } = useGame()
  const track = trackOf(data.track, conf?.ruleset)
  return <><h1>Komite oyunu</h1><p className="lead">Bir ülkeyi seç, müttefik bul, kararını yaz ve oylamadan geçir. Bir oyun yaklaşık 10 dakika sürer.</p>
    <section className="today"><p>Konu</p><h2>Arven Nehri kimin?</h2><p>On bir ülke aynı nehri kullanıyor. Kuraklık ve seller artıyor. Komite bugün ortak bir nehir fonu kurmak zorunda, ama herkes başka bir şey istiyor.</p></section>
    <section className="panel"><h2>Kriz komitesinde misin?</h2><p>Kriz anında haberler peş peşe gelir. Emirlerini kendin yazar ya da saniyeler içinde seçersin.</p><p><a href="#oyun/kriz">Kriz anını aç</a></p></section>
    <section className="home"><h2>Hangi usulle?</h2><Tabs<Track> value={track} onChange={t => update(d => ({ ...d, track: t }))} options={tracks} /></section>
    <section className="home"><h2>Ülkeni seç</h2><div className="roles">{roles.map(r => <div className="panel" key={r.id}><h3>{r.id}</h3><p>{r.about}</p><p>{r.why}</p><p><b>İstediklerin:</b> {r.goals.map(short).join(', ')}</p><p><b>Kırmızı çizgin:</b> {short(r.red)}</p><div className="row"><button className="main" onClick={() => set(newRun(r.id, track))}>{r.id} ile oyna</button></div></div>)}</div></section>
    <section className="home cols"><div><h2>Nasıl kazanılır?</h2><ol className="how"><li>Ülkelerin ne istediğini konuşarak öğren.</li><li>Her delegeye hâline uygun davran. Çekingen, aceleci ve temkinli delegeler farklı cevap ister.</li><li>Tutabileceğin sözleri ver. Tutmadığın söz oy kaybettirir.</li><li>Kararını hem kendi isteklerini hem çoğunluğu düşünerek yaz.</li><li>Evet oyları hayırdan fazla olursa karar geçer.</li></ol></div>
      <div><h2>Bulduğun sonlar</h2><p>{plays ? `${plays} oyun bitirdin, ${Object.keys(endings).length} sondan ${ends.length} tanesini gördün.` : 'Oyunun beş farklı sonu var.'}</p><ul>{Object.entries(endings).map(([id, e]) => <li key={id}>{ends.includes(id) ? <b>{e.title}</b> : 'Henüz bulmadın'}</li>)}</ul></div></section>
    <p><small>Ülkeler ve nehir hayalîdir. Gerçek bir ülkenin tutumunu göstermez.</small></p></>
}

function Brief({ r }: { r: Run }) {
  const role = roleOf(r), met = countries.filter(c => r.known[c.id])
  return <aside className="brief"><h2>{role.id}</h2><dl className="list"><div><dt>İstediklerin</dt><dd>{role.goals.map(short).join(', ')}</dd></div><div><dt>Kırmızı çizgin</dt><dd>{short(role.red)}</dd></div>
    <div><dt>Salondaki itibarın</dt><dd>{r.rep >= 6 ? 'Çok iyi' : r.rep >= 2 ? 'İyi' : r.rep >= -2 ? 'Sıradan' : 'Zayıf'}</dd></div>
    {r.draft && <div><dt>Taslağın</dt><dd>{axes.map(a => short([a.id, r.draft![a.id]])).join(', ')}</dd></div>}
    {Object.entries(r.promises).map(([id, p]) => <div key={id}><dt>{id} delegesine sözün</dt><dd>{short(p)}{r.draft && (r.draft[p[0]] === p[1] ? ', metinde var' : ', metinde yok')}</dd></div>)}</dl>
    {met.length > 0 && <details open={met.length < 5}><summary>Not defterin ({met.length} ülke)</summary><dl className="list">{met.map(c => <div key={c.id}><dt>{c.id}</dt><dd>İstiyor: {short(c.like)}{r.known[c.id] > 1 && `, ${short(c.also)}`}. Kabul etmiyor: {short(c.red)}.</dd></div>)}</dl></details>}</aside>
}

function Talk({ r, set }: { r: Run; set: (r: Run) => void }) {
  const [id, setId] = useState('')
  const c = countries.find(x => x.id === id), second = stageOf(r) === 'gorusme2'
  const mood = (x: Country) => { if (!second) return ''; const o = opinion(r, x, r.draft!); return o.vote === 'evet' ? 'Taslağına sıcak bakıyor.' : o.vote === 'cekimser' ? 'Kararsız görünüyor.' : 'Taslağına mesafeli.' }
  if (c) return <Scene title={`${c.id} delegesi`} text={c.look}>
    <p><b lang="en">“{`Our priority is ${clause(...c.like).say}. We cannot accept ${clause(...c.red).say}.`}”</b></p><p>Önceliği: {short(c.like)}. Kabul etmediği: {short(c.red)}.</p>
    {second && <p><b>{mood(c)}</b> {opinion(r, c, r.draft!).why[0]}</p>}<p>Nasıl karşılık verirsin?</p>
    {replies(c).filter(([k]) => k !== 'soz' || !second || r.draft![c.like[0]] === c.like[1]).map(([k, t, en]) => <button key={k} onClick={() => { set(talk(r, c.id, k)); setId('') }}>{k === 'soz' && second ? 'Maddesinin metinde kalacağına söz ver' : t}<small lang="en">{k === 'soz' && second ? `We will keep ${clause(...c.like).say} in the draft.` : en}</small></button>)}</Scene>
  return <Scene title={second ? 'Oylamadan önce son görüşmeler' : 'Kiminle konuşacaksın?'} text={second ? `Taslağın elden ele dolaşıyor. ${r.track === 'hmun' ? 'Unmoderated caucus başladı' : 'Kısa bir ara verildi'}, birkaç dakikan var.` : `${r.track === 'hmun' ? 'Unmoderated caucus başladı' : 'Lobbying sürüyor'}. Herkesle konuşmaya vaktin yok, iyi seç.`}>
    <p><b>{r.talks} görüşme hakkın kaldı.</b></p><div className="hall">{countries.map(x => <button key={x.id} onClick={() => { setId(x.id); scrollTo(0, 0) }}>{x.id}{r.known[x.id] ? ' ✓' : ''}<small>{second ? mood(x) : x.about} {x.look}</small></button>)}</div></Scene>
}

function Drafting({ r, set }: { r: Run; set: (r: Run) => void }) {
  const [d, setD] = useState<Partial<Draft>>({})
  const full = axes.every(a => d[a.id]), role = roleOf(r), met = countries.filter(c => r.known[c.id])
  const tag = (a: Axis, o: string) => {
    const likes = met.filter(c => [c.like, ...(r.known[c.id] > 1 ? [c.also] : [])].some(w => w[0] === a && w[1] === o)).map(c => c.id), reds = met.filter(c => c.red[0] === a && c.red[1] === o).map(c => c.id)
    return [role.goals.some(g => g[0] === a && g[1] === o) && 'Senin isteğin.', role.red[0] === a && role.red[1] === o && 'Senin kırmızı çizgin!', likes.length > 0 && `İsteyen: ${likes.join(', ')}.`, reds.length > 0 && `Karşı çıkan: ${reds.join(', ')}.`].filter(Boolean).join(' ')
  }
  return <Scene title="Kararını yaz" text="Dört konuda birer madde seç. Not defterindeki ülkeler seçeneklerin altında yazıyor.">
    {axes.map(a => <fieldset key={a.id}><legend>{a.ask}</legend>{a.options.map(o => <label className="check choice" key={o.id}><input type="radio" name={a.id} checked={d[a.id] === o.id} onChange={() => setD({ ...d, [a.id]: o.id })} /><span><b>{o.short}</b> {o.tr}<small>{tag(a.id, o.id)}</small></span></label>)}</fieldset>)}
    {Object.keys(d).length > 0 && <><h3>Metnin</h3><ol lang="en">{axes.filter(a => d[a.id]).map(a => <li key={a.id}>{clause(a.id, d[a.id]!).en}</li>)}</ol></>}
    <div className="row"><button className="main" disabled={!full} onClick={() => set(write(r, d as Draft))}>Taslağı tamamla</button></div></Scene>
}

function Speech({ r, set }: { r: Run; set: (r: Run) => void }) {
  const [o, setO] = useState<number | null>(null)
  return <Scene title="Kürsü senin" text={r.track === 'hmun' ? 'Konuşmacı listesinde sıra sana geldi. Bir dakikan var.' : 'Main submitter olarak kararını okudun. Şimdi onu savunacaksın.'}>
    {o === null ? <><h3>İlk cümlen ne olsun?</h3><Picks key="o" list={openers} onPick={setO} /></> : <><p lang="en"><b>“{openers[o].text}”</b></p><h3>Konuşmanda hangi başlığı öne çıkarırsın?</h3>{axes.map(a => <button key={a.id} onClick={() => set(speak(r, openers[o], a.id))}>{a.title}<small>{a.ask}</small></button>)}</>}</Scene>
}

function Voting({ r, finish }: { r: Run; finish: (r: Run) => void }) {
  const { votes, yes, no, abstain, passed } = tally(r, r.draft!)
  const [n, setN] = useState(0)
  useEffect(() => { if (n >= votes.length) return; const t = setTimeout(() => setN(n + 1), 700); return () => clearTimeout(t) }, [n, votes.length])
  const seen = votes.slice(0, n), over = n >= votes.length, count = (v: Vote) => seen.filter(x => x.vote === v).length
  return <><div className="drill"><h2>Oylama başladı</h2><p>Plakalar kalkıyor. Evet hayırdan fazla olursa karar geçer.</p></div>
    <div className="score"><div><b>{count('evet') + 1}</b>Evet</div><div><b>{count('hayir')}</b>Hayır</div><div><b>{count('cekimser')}</b>Çekimser</div></div>
    <ul className="votes"><li className="evet"><b>{r.role}</b>Evet</li>{seen.map(v => <li key={v.c.id} className={v.vote}><b>{v.c.id}</b>{voteName[v.vote]}</li>)}</ul>
    <div className="row">{over ? <button className="main" onClick={() => finish(r)}>Sonucu gör</button> : <button onClick={() => setN(votes.length)}>Hepsini göster</button>}</div>
    <p role="status">{over && <b>{passed ? 'Karar geçti!' : yes === no ? 'Eşitlik. Karar düştü.' : 'Karar düştü.'} {yes} evet, {no} hayır, {abstain} çekimser.</b>}</p></>
}

function Result({ r, set }: { r: Run; set: (r: Run | null) => void }) {
  const t = tally(r, r.draft!), e = endings[r.end], m = mandate(r), tip = betterClause(r)
  const broken = Object.entries(r.promises).filter(([, p]) => r.draft![p[0]] !== p[1]).map(x => x[0])
  const text = `Komite oyunu: ${r.role} ile “${e.title}” sonuna ulaştım. ${t.yes} evet, ${t.no} hayır, ${t.abstain} çekimser. Sen daha çok oy alabilir misin?`
  return <><section className="today"><p>{t.passed ? 'Karar geçti' : 'Karar düştü'}</p><h1 className="end">{e.title}</h1><p>{e.text}</p><p><b>{t.yes} evet, {t.no} hayır, {t.abstain} çekimser</b></p></section>
    <section className="home"><h2>Ülkenin talimatı</h2><ul>{m.goals.map(x => <li key={x.g[0]}>{short(x.g)}: <b>{x.ok ? 'metinde' : 'metinde yok'}</b></li>)}<li>Kırmızı çizgi ({short(roleOf(r).red)}): <b>{m.crossed ? 'aşıldı' : 'korundu'}</b></li></ul></section>
    <section className="home"><h2>Neyi farklı yapabilirdin?</h2><ul>
      {tip ? <li>“{axisTitle(tip.axis)}” başlığında “{short([tip.axis, tip.to])}” yazsaydın evet oyları {t.yes} yerine {tip.yes} olurdu.{roleOf(r).goals.some(g => g[0] === tip.axis && r.draft![tip.axis] === g[1]) ? ' Ama kendi isteğinden vazgeçmen gerekirdi.' : ''}</li> : <li>{t.passed ? 'Tek bir maddeyi değiştirmek daha çok evet getirmezdi. Metnin bu komite için iyi kurulmuş.' : 'Tek bir maddeyi değiştirmek yetmezdi. Daha çok delegeyi hâline uygun dinlemek ve usulde itibar kazanmak oy getirir.'}</li>}
      {broken.length > 0 && <li>{broken.join(', ')}: Verdiğin sözü tutamadın. Söz vermeden önce ülkenin talimatına bak.</li>}
      <li>{Object.keys(r.known).length} ülkeyle konuştun. {Object.keys(r.known).length < 6 ? 'İkinci görüşmede yeni ülkelere gidersen daha çok istek öğrenirsin.' : 'Not defterin genişti, bu taslağını güçlendirdi.'}</li></ul>
      {r.review.length > 0 && <p><b>Şu dersler işine yarar:</b> {r.review.map((id, i) => <span key={id}>{i > 0 && ', '}<a href={`#ogren/${id}`}>{lessons.find(l => l.id === id)?.title}</a></span>)}</p>}</section>
    <section className="home"><h2>Kim neden böyle oy verdi?</h2><dl className="list">{t.votes.map(v => <div key={v.c.id}><dt>{v.c.id}: {voteName[v.vote]}</dt><dd>{v.why.join(' ')}</dd></div>)}</dl></section>
    <section className="home"><h2>Kararının metni</h2><ol lang="en">{axes.map((a, i) => <li key={a.id}>{i < 3 ? clause(a.id, r.draft![a.id]).en : clause(a.id, r.draft![a.id]).en.replace(/;$/, '.')}</li>)}</ol></section>
    <div className="row"><button className="main" onClick={() => set(null)}>Yeniden oyna</button><Copy text={tLines(text)}>Sonucu arkadaşına gönder</Copy></div></>
}

function Play({ r, set, finish, quit }: { quit: () => void; r: Run; set: (r: Run | null) => void; finish: (r: Run) => void }) {
  const s = stageOf(r), list = stages[r.track]
  const waiting = r.after && !((s === 'gorusme1' || s === 'gorusme2') && r.talks > 0)
  const go = () => set(next(r))
  const body = () => {
    if (waiting) return <><div className="drill"><p>{r.after}</p></div><div className="row"><button className="main" onClick={go}>Devam</button></div></>
    if (s === 'acilis' || s === 'onay' || s === 'kapanis') { const x = scenes[r.track][s]; return <Scene title={x.title} text={x.text}><h3>{x.ask}</h3><Picks list={x.picks} onPick={i => set(pickScene(r, i))} /></Scene> }
    if (s === 'haber') { const x = news[r.news]; return <Scene title={x.title} text={x.text}><h3>{x.ask}</h3><Picks list={x.picks} onPick={i => set(pickNews(r, i))} /></Scene> }
    if (s === 'konusma') return <Speech r={r} set={set} />
    if (s === 'gorusme1' || s === 'gorusme2') return <>{r.after && <p className="answer" role="status">{r.after}</p>}<Talk key={r.talks} r={r} set={set} /></>
    if (s === 'taslak') return <Drafting r={r} set={set} />
    if (s === 'degisiklik') {
      if (!r.amend) return <><div className="drill"><p>Kimse değişiklik önermedi. Metnin komitenin beklentisine uyuyor.</p></div><div className="row"><button className="main" onClick={go}>Devam</button></div></>
      const { by, axis, to } = r.amend, role = roleOf(r)
      return <Scene title={`${by} değişiklik öneriyor`} text={`“${axisTitle(axis)}” maddesinde “${short([axis, r.draft![axis]])}” yerine “${short([axis, to])}” yazılmasını istiyor.`}>
        <p lang="en">{clause(axis, to).en}</p>{role.goals.some(g => g[0] === axis && g[1] === r.draft![axis]) && <p><b>Dikkat:</b> Şu anki madde ülkenin istekleri arasında.</p>}{role.red[0] === axis && role.red[1] === to && <p><b>Dikkat:</b> Bu, ülkenin kırmızı çizgisi.</p>}
        <h3>Ne yaparsın?</h3><button onClick={() => set(answerAmend(r, 'kabul'))}>Kabul ederim<small>{r.track === 'hmun' ? 'Friendly amendment olur, oylanmadan eklenir.' : 'Lehte konuşursun, sonra oylanır.'}</small></button><button onClick={() => set(answerAmend(r, 'ara'))}>Ara yol öneririm<small>Madde kalsın, iki yıl sonra yeniden bakılsın.</small></button><button onClick={() => set(answerAmend(r, 'red'))}>Karşı çıkarım<small>{r.track === 'hmun' ? 'Unfriendly amendment olur, üçte iki aranır.' : 'Aleyhte konuşursun, sonra oylanır.'}</small></button></Scene>
    }
    return <Voting r={r} finish={finish} />
  }
  return <><h1>Komite oyunu</h1><p className="lead">Aşama {r.at + 1} / {list.length}: {names[s]}</p><progress max={list.length} value={r.at + 1} aria-label="Oyundaki yerin" />
    <div className="board"><div key={`${r.at}-${!!waiting}`}>{body()}</div><Brief r={r} /></div>
    <div className="row"><button onClick={quit}>Oyunu bitir ve başa dön</button></div></>
}

export function Game() {
  return location.hash.split('/')[1] === 'kriz' ? <CrisisGame /> : <Committee />
}
function Committee() {
  const { run, set, finish, quit } = useGame()
  return !run ? <Start /> : run.end in endings ? <Result r={run} set={set} /> : <Play r={run} set={set} finish={finish} quit={quit} />
}
