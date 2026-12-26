import { rightAnswer } from '../data/drills'
import { tracks } from '../data/lessons'
import type { Member, Study } from '../lib/types'
import { useState } from 'react'
import { committeeOptions, committees } from '../data/committees'
import { decodeProgress, formatDate, mergeMember, uid } from '../lib/logic'
import { badgeGroups, badges } from '../data/badges'
import { BadgeIcon } from './Daily'
import { classBadges, classGaps, memberBadges, studyDetail } from '../lib/study'
import { defaultRuleset, rulesetOptions, type RulesetId } from '../data/rules'
import { t as tr, tLines } from '../i18n'
import { inviteHash, readInvite } from '../lib/invite'
import { isNative } from '../lib/native'
import { useStore } from '../lib/store'
import { Area, Copy, Select, Text } from '../ui'

const studyBars = (s: Study): [string, number, string][] => { const d = studyDetail(s), n = d.lessons - d.open.length; return [['Dersler', n / d.lessons, `${n}/${d.lessons}`], ['Alıştırma', d.tried ? d.right / d.tried : 0, d.tried ? `${d.right}/${d.tried} doğru` : 'çözmedi']] }
const studyLine = (s?: Study) => { if (!s) return ''; const d = studyDetail(s); return `, ders ${d.lessons - d.open.length}/${d.lessons}, alıştırma ${d.right}/${d.tried} doğru` }

function StudyDetails({ s }: { s: Study }) {
  const d = studyDetail(s)
  return <details><summary>Ders ve alıştırma ayrıntısı</summary><p>{tracks.find(t => t[0] === s.track)![1]}</p>
    <h4>Bitmeyen dersler</h4>{d.open.length ? <p>{d.open.map(l => l.title).join(', ')}</p> : <p>Bütün dersleri bitirdi.</p>}
    <h4>Zorlandığı durumlar</h4>{d.wrong.length ? <ul>{d.wrong.map(w => <li key={w.id}>{w.now} {w.ask} <b>Doğrusu:</b> {rightAnswer(w)}</li>)}</ul> : <p>{d.tried ? 'Zorlandığı durum yok.' : 'Alıştırma çözmedi.'}</p>}</details>
}

function MemberBadges({ m }: { m: Member }) {
  const got = memberBadges(m)
  if (!got) return <p>Rozet bilgisi yok. Yeni bir kod isteyebilirsin.</p>
  return <details><summary>Rozetler: {got.length} / {badges.length}</summary>{got.length ? <ul className="chips">{got.map(b => <li key={b.id}><BadgeIcon g={b.group} />{b.title}</li>)}</ul> : <p>Henüz rozet kazanmadı.</p>}</details>
}
function ClassBadges({ team }: { team: Member[] }) {
  const c = classBadges(team)
  if (!c.students) return null
  const total = c.list.reduce((n, x) => n + x.names.length, 0), open = c.list.filter(x => !x.names.length)
  return <section><h2>Sınıfın rozetleri</h2><p>{c.students} öğrenci toplam {total} rozet kazandı.{open.length > 0 && ` ${open.length} rozeti henüz kimse almadı.`}</p>
    <details><summary>Hangi rozeti kim aldı?</summary>{badgeGroups.map(([g, t]) => <div key={g}><h3 className="bg">{t}</h3><dl className="list">{c.list.filter(x => x.badge.group === g).map(({ badge, names }) => <div key={badge.id}><dt>{badge.title}: {names.length} / {c.students}</dt><dd>{names.length ? names.join(', ') : `Henüz kimse. ${badge.how}`}</dd></div>)}</dl></div>)}</details></section>
}

const SITE = 'https://serefcancakirr-spec.github.io/mun-app/'
/** Öğrenci tarih ve usul girmeden başlasın diye konferansı bağlantının içine yazar. */
function InviteLink() {
  const { conf } = useStore(), [i, setI] = useState({ name: '', start: conf?.start ?? '', end: conf?.end ?? '', ruleset: conf?.ruleset ?? defaultRuleset })
  const hash = inviteHash(i), ok = readInvite(hash), url = (isNative() ? SITE : location.origin + location.pathname) + hash
  return <section className="panel"><h2>Öğrencilere giriş bağlantısı gönder</h2><p>Bağlantıyı açan öğrenci yalnızca ülkesini ve konusunu seçer. Konferans başladıysa doğrudan o günün sayfasına gelir.</p>
    <div className="grid2"><Text label="Konferansın adı" maxLength={60} value={i.name} onChange={name => setI({ ...i, name })} /><Select label="Kurallar" value={i.ruleset} onChange={v => setI({ ...i, ruleset: v as RulesetId })} options={rulesetOptions} />
      <Text label="İlk gün" type="date" value={i.start} onChange={start => setI({ ...i, start })} /><Text label="Son gün" type="date" min={i.start} value={i.end} onChange={end => setI({ ...i, end })} /></div>
    {ok ? <><p className="link">{url}</p><div className="row"><Copy main text={`${tr('MUN çantası hazır. Bağlantıya dokun, ülkeni seç, başla:')} ${url}`}>Mesajı kopyala</Copy><Copy text={url}>Yalnızca bağlantıyı kopyala</Copy></div></> : <p>İlk ve son günü seç, bağlantı burada çıksın.</p>}</section>
}

export function TeamPage() {
  const { data, update, remove, say } = useStore()
  const [code, setCode] = useState('')
  const blank = { name: '', country: '', committee: committees[0].short }
  const [m, setM] = useState(blank)
  const team = data.team
  const behind = team.filter(t => !t.report || t.report.covered < 6 || t.report.paperWords < 150)
  const summary = team.map(t => `${t.name}, ${t.country}, ${t.committee}: ${t.report ? `araştırma ${t.report.covered}/6, position paper ${t.report.paperWords} kelime, liste ${t.report.done}/${t.report.total}${studyLine(t.report.study)}${memberBadges(t) ? `, rozet ${memberBadges(t)!.length}/${badges.length}` : ''}` : 'ilerleme gelmedi'}`).join('\n')
  const gaps = classGaps(team), who = (n: string[]) => (n.length > 4 ? `${n.slice(0, 4).join(', ')} ve ${n.length - 4} kişi daha` : n.join(', '))
  const importAll = () => {
    const found = [...code.matchAll(/MUN1\.[A-Za-z0-9+/=]+/g)].map(x => decodeProgress(x[0])).filter(x => x !== null)
    if (!found.length) return say('Geçerli kod bulunamadı. Öğrenciden kodu yeniden kopyalamasını iste.')
    update(d => ({ ...d, team: found.reduce(mergeMember, d.team) })); setCode(''); say(`${found.length} öğrencinin ilerlemesi alındı.`)
  }
  return <><h1>Takım</h1><p className="lead">{team.length ? `${team.length} öğrenci. ${behind.length ? `${behind.length} tanesine araştırma ya da yazmada destek gerekebilir.` : ''}` : 'Danışmanlar için: kim hangi ülkede, kime nerede destek gerekiyor?'}</p>
    <InviteLink />
    <div className="cols"><section className="panel"><h2>İlerleme kodlarını al</h2><p>Destek isteyen öğrenci kodunu Bugün sayfasından kopyalayıp sana gönderir. Birkaç kodu birlikte yapıştırabilirsin.</p><Area label="Kodlar" rows={4} value={code} onChange={setCode} /><div className="row"><button className="main" disabled={!code.trim()} onClick={importAll}>İçeri al</button></div></section>
      <form className="panel" onSubmit={e => { e.preventDefault(); if (team.some(t => t.name.toLocaleLowerCase('tr') === m.name.trim().toLocaleLowerCase('tr'))) return say('Bu adla bir öğrenci zaten var.'); update(d => ({ ...d, team: [...d.team, { ...m, name: m.name.trim(), id: uid() }] })); setM({ ...blank, committee: m.committee }) }}><h2>Öğrenci ekle</h2><Text label="Adı" required value={m.name} onChange={name => setM({ ...m, name })} /><Text label="Ülkesi" value={m.country} onChange={country => setM({ ...m, country })} /><Select label="Komitesi" value={m.committee} onChange={committee => setM({ ...m, committee })} options={committeeOptions('short')} /><div className="row"><button className="main" disabled={!m.name.trim()}>Ekle</button></div></form></div>
    {gaps.students > 0 && <section><h2>Derste neye odaklanmalı?</h2><p>{gaps.students} öğrencinin ders ve alıştırma sonucuna göre.</p><div className="cols">
      <div><h3>En çok zorlanılan durumlar</h3>{gaps.drills.length ? <dl className="list">{gaps.drills.slice(0, 5).map(({ item: x, names }) => <div key={x.id}><dt>{x.now} {x.ask}</dt><dd><b>Doğrusu:</b> {rightAnswer(x)} {x.why}</dd><dd>{names.length} öğrenci: {who(names)}</dd></div>)}</dl> : <p>Yanlış yok ya da henüz alıştırma çözülmedi.</p>}</div>
      <div><h3>En çok eksik kalan dersler</h3>{gaps.lessons.length ? <dl className="list">{gaps.lessons.slice(0, 5).map(({ item: x, names }) => <div key={x.id}><dt>{x.title}</dt><dd>{names.length} öğrenci bitirmedi: {who(names)}</dd></div>)}</dl> : <p>Herkes bütün dersleri bitirdi.</p>}</div></div></section>}
    <ClassBadges team={team} />
    {team.length > 0 && <h2>Öğrenciler</h2>}
    {team.map(t => <div className="member" key={t.id}><div><h3>{t.name}</h3><small>{[t.country, t.committee].filter(Boolean).join(', ')}</small></div>
      {t.report ? <div className="bars">{([['Araştırma', t.report.covered / 6, `${t.report.covered}/6`], ['Position paper', t.report.paperWords / 400, `${t.report.paperWords} kelime`], ['Liste', t.report.total ? t.report.done / t.report.total : 0, `${t.report.done}/${t.report.total}`], ...(t.report.study ? studyBars(t.report.study) : [])] as [string, number, string][]).map(([l, v, s]) => <div key={l}><span>{l}</span><i><em style={{ width: `${Math.min(100, v * 100)}%` }} /></i><span>{s}</span></div>)}<small>Son kod: {formatDate(new Date(t.report.at).toLocaleDateString('en-CA'))}{!t.report.study && '. Bu eski bir kod, ders sonuçları için yenisini iste.'}</small>{t.report.study && <StudyDetails s={t.report.study} />}<MemberBadges m={t} /></div> : <p>İlerleme kodu gelmedi.</p>}
      <button onClick={() => remove(`${t.name} silindi.`, d => ({ ...d, team: d.team.filter(x => x.id !== t.id) }))}>Sil</button></div>)}
    {team.length > 0 && <div className="row"><Copy text={tLines(summary)}>Özeti kopyala</Copy></div>}
    <p>Liste yalnızca bu cihazda durur.</p></>
}
