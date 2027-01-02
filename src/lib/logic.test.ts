import { limits } from './agenda'
import { billGaps, billText, briefGaps, briefText, newBrief, newBill, newOrder, orderGaps, orderText, senateResult, shareResult } from './special'
import { speak, specialDrills, specialNeeds, specialOf } from '../data/special'
import { questionsFor } from '../data/roles'
import { blankConference } from '../pages/Home'
import { buildDocs, close, grouped, makeIndex, search, setPlaces, taskFor } from './search'
import { everyday } from '../pages/Everyday'
import { inApp } from './inapp'
import { searchWords, taskWords } from '../data/searchWords'
import { describe, expect, it } from 'vitest'
import { countries, findCountry } from '../data/countries'
import { dailyTask, dayNumber, turn, weekOf } from './daily'
import { badges, newBadges } from '../data/badges'
import { rulesets } from '../data/rules'
import { book, moments, ruleDetails } from '../data/ruleDetails'
import { quorumFor, voteResult } from './logic'
import { chairCases } from '../data/chairing'
import { isPermanent, motionIssues, outcome, slots, tallyText } from './chair'
import { analyse, missing, qtbaText, splitQuestions } from './qtba'
import { motion, motionKinds } from './motion'
import { classBadges, memberBadges } from './study'
import { forLesson, handbooks } from '../data/handbook'
import { paperSamples, speechSamples } from '../data/samples'
import { addSub, buildClause, reviewResolution, subCount, thimunCouncilOnly } from './review'
import { resolutionSamples } from '../data/resolutions'
import { securityCouncilOnly } from '../data/phrases'
import { buildSearch, decodeSymbol, noteHints, wants } from './research'
import { dossier } from '../data/dossier'
import { questions } from '../data/questions'
import * as game from './game'
import * as kriz from './crisis'
import { crises } from '../data/crisis'
import { files } from '../data/crisisFile'
import { review } from './crisisWrite'
import { axes, countries as gameCountries, roles, type Draft } from '../data/game'
import { makeVotes } from './votes'
import { orders, sets, talks, topicsOf } from '../data/practice'
import { drills, drillsFor } from '../data/drills'
import { guides } from '../data/guides'
import { committeeAngle, depth, topicGroups, topicHref } from '../data/depth'
import { committeeFacts } from '../data/committeeFacts'
import { committeeGroups, committeeOptions, committees } from '../data/committees'
import { topics } from '../data/topics'
import { details } from '../data/details'
import { lessons, lessonsFor, trackOf } from '../data/lessons'
import { catchUp } from '../data/catchup'
import munData from '../data/conferences.json'
import { phone } from '../pages/Feedback'
import { SITE } from './site'
import { cardFilled, jobs, powerCards } from '../data/characters'
import { cardsFor, which } from '../data/points'
import { chats, talkGroups } from '../data/chats'
import { tasks } from '../data/howto'
import { parentOf } from './back'
import { inviteHash, inviteIn, readInvite } from './invite'
import { fullLink } from '../pages/Suggest'
import { allMuns, near, places, readMuns, upcoming } from './upcoming'
import { fold, daysUntil, decodeProgress, emptyData, encodeProgress, mergeMember, parseData, parseSeats, passes, resolutionText, rollCount, shuffle, sortMotions, speechSeconds, words } from './logic'
import { classGaps, makeStudy, studyDetail } from './study'
import { learningPath, today } from './path'
import { makeReminders } from './reminders'
import { needs, needsFor } from '../data/room'
import { canAbstain, majority, stances } from './room'
import { firstSentence, pace, sentences } from './speech'
import { makePlan } from './plan'
import { dayKey } from './daily'
import type { Conference } from './types'

const conf: Conference = {
  id: 'a', name: 'Test', start: '2027-01-28', end: '2027-01-31', deadline: '2027-01-15', ruleset: 'hmun', country: 'Türkiye', committee: 'GA3', topic: 'x', keywords: 'k',
  notes: [{ id: '1', q: 0, title: 't', url: '', claim: 'gizli not' }, { id: '2', q: 0, title: 't', url: '', claim: 'c' }], paper: ['bir iki', '', '', 'kaynak sayılmaz'], speech: 'a b c', done: ['x'],
  resolution: { title: 'T', sponsors: 'Türkiye', signatories: '', clauses: [
    { id: '1', kind: 'op', phrase: 'Urges', text: 'one;' }, { id: '2', kind: 'pre', phrase: 'Recalling', text: 'zero.' }, { id: '3', kind: 'op', phrase: 'Requests', text: 'two' }] },
}

describe('oylama', () => {
  it('eşitlik geçmez', () => expect(passes(10, 10, 'simple')).toBe(false))
  it('üçte iki, hayırın iki katıdır', () => { expect(passes(30, 15, 'twoThirds')).toBe(true); expect(passes(29, 15, 'twoThirds')).toBe(false); expect(passes(0, 0, 'twoThirds')).toBe(false) })
  it('yeter sayı', () => {
    const seats = parseSeats('A, B\nC;D, A')
    expect(seats).toHaveLength(4)
    seats[0].status = 'present'; expect(rollCount(seats)).toMatchObject({ canOpen: true, canVote: false })
    seats[1].status = 'voting'; expect(rollCount(seats).canVote).toBe(false)
    seats[2].status = 'voting'; expect(rollCount(seats).canVote).toBe(true)
  })
  it('bozucu öneri öne geçer', () => expect(sortMotions([{ id: '1', type: 'Moderated caucus', by: '', detail: '' }, { id: '2', type: 'Extension', by: '', detail: '' }])[0].id).toBe('2'))
})
describe('metin', () => {
  it('130 kelime bir dakikadır', () => expect(speechSeconds('a '.repeat(130))).toBe(60))
  it('karar noktalaması', () => {
    const t = resolutionText(conf, 'SOCHUM', 'General Assembly')
    expect(t).toContain('Recalling zero,'); expect(t).toContain('1. Urges one;'); expect(t.endsWith('2. Requests two.')).toBe(true); expect(t).not.toContain('Signatories')
  })
})
describe('ilerleme kodu', () => {
  it('Türkçe harflerle gidip gelir, not içeriği taşımaz', () => {
    const code = encodeProgress('Işıl Çağ', conf, 'SOCHUM', 9), m = decodeProgress('Merhaba hocam ' + code)!
    expect(m).toMatchObject({ name: 'Işıl Çağ', country: 'Türkiye', report: { notes: 2, covered: 1, paperWords: 2, done: 1 } })
    expect(JSON.stringify(m)).not.toContain('gizli')
    const team = mergeMember(mergeMember([], m), { ...m, country: 'Japonya' })
    expect(team).toHaveLength(1); expect(team[0].country).toBe('Japonya')
  })
  it('ders ve alıştırma sonucu kodla gider, eski kod da okunur', () => {
    const d = { ...emptyData, learned: ['nedir', 'akis', 't-lobi'], drills: { h1: true, h2: false, t1: false } }
    const s = makeStudy(d, 'hmun'); expect(s).toEqual({ track: 'hmun', learned: ['nedir', 'akis'], right: ['h1'], wrong: ['h2'] })
    const m = decodeProgress(encodeProgress('Ali', conf, 'X', 9, s))!; expect(m.report!.study).toEqual(s)
    expect(studyDetail(s)).toMatchObject({ lessons: 10, tried: 2, right: 1 })
    const old = decodeProgress(encodeProgress('Eda', conf, 'X', 9))!; expect(old.report!.study).toBeUndefined()
    const bad = decodeProgress(encodeProgress('Can', conf, 'X', 9, { ...s, wrong: ['h2', 'yok', 5 as never, '<b>'] }))!; expect(studyDetail(bad.report!.study!).wrong.map(w => w.id)).toEqual(['h2'])
    const g = classGaps(mergeMember(mergeMember(mergeMember([], m), old), bad)); expect(g.students).toBe(2); expect(g.drills[0].names).toEqual(['Ali', 'Can'])
  })
  it('bozuk kodu reddeder', () => { expect(decodeProgress('MUN1.abc')).toBeNull(); expect(decodeProgress('')).toBeNull() })
})
describe('veri', () => {
  it('yedek doğrulaması', () => { expect(parseData(JSON.stringify({ ...emptyData, conferences: [conf] }))).not.toBeNull(); expect(parseData('{}')).toBeNull(); expect(parseData(JSON.stringify({ ...emptyData, conferences: [{}] }))).toBeNull() })
  it('gün sayısı yerel takvime göre', () => { expect(daysUntil('2027-01-28', new Date(2027, 0, 27, 23, 59))).toBe(1); expect(daysUntil('')).toBeNull() })
  it('ülke adları', () => { expect(countries.length).toBeGreaterThan(190); expect(findCountry('ABD').en).toBe('United States'); expect(findCountry('ispanya').code).toBe('ES'); expect(findCountry('Atlantis').code).toBe('') })
  it('her konunun eksiksiz rehberi var', () => {
    expect(Object.keys(guides).sort()).toEqual(topics.map(t => t.tr).sort())
    for (const g of Object.values(guides)) {
      expect(g.concepts.length).toBeGreaterThan(2); expect(g.debate.length).toBeGreaterThan(1); expect(g.starts.length).toBeGreaterThan(1)
      expect(g.steps.map(s => s.year)).toEqual(g.steps.map(s => s.year).sort())
      for (const s of g.steps) if (s.doc) expect(s.doc).toMatch(/^(A|S|UNEP)\/[A-Z0-9]\S+$/)
    }
  })
  it('THIMUN: üçte birle açılır, kararda submitter adları kullanılır', () => {
    const seats = parseSeats('A,B,C,D'); seats[0].status = 'present'
    expect(rollCount(seats).canOpen).toBe(true); expect(rollCount(seats, 3).canOpen).toBe(false)
    const c = { ...conf, ruleset: 'thimun' as const, resolution: { ...conf.resolution, sponsors: 'France', signatories: 'Chad' } }
    expect(resolutionText(c, 'GA3', 'General Assembly')).toContain('Main submitter: France\nCo-submitters: Chad')
  })
  it('usul dersleri seçime göre gelir', () => {
    expect(new Set(lessons.map(l => l.id)).size).toBe(lessons.length)
    expect(lessonsFor('hmun').map(l => l.id)).not.toContain('t-lobi'); expect(lessonsFor('thimun')).toHaveLength(10); expect(lessonsFor('hmun')).toHaveLength(10)
    expect(trackOf(undefined, 'thimun')).toBe('thimun'); expect(trackOf('hmun', 'thimun')).toBe('hmun'); expect(trackOf(undefined)).toBe('hmun')
  })
  it('alıştırmalar geçerli', () => {
    expect(new Set(drills.map(d => d.id)).size).toBe(drills.length)
    for (const t of ['hmun', 'thimun'] as const) {
      const l = drillsFor(t).filter(d => d.set === 'durum'); expect(l).toHaveLength(25)
      expect(topicsOf[t].flatMap(x => x[1]).sort((a, b) => a - b)).toEqual(Array.from({ length: 25 }, (_, n) => n + 1))
    }
    for (const d of drills) { expect(new Set(d.options).size, d.id).toBe(3); expect(d.options[d.answer], d.id).toBeTruthy(); expect(d.others, d.id).toBeTruthy(); expect(d.id).toMatch(/^[a-z][0-9]+$/) }
    for (const s of sets) for (const l of s.lessons) expect(lessons.some(x => x.id === l)).toBe(true)
    for (const l of lessons) expect(sets.some(s => s.lessons.includes(l.id)), l.id).toBe(true)
    expect(new Set([...orders, ...talks, ...drills].map(x => x.id)).size).toBe(orders.length + talks.length + drills.length)
    orders.forEach(o => expect(new Set(o.items).size).toBe(o.items.length))
    expect(shuffle(drills).map(d => d.id).sort()).toEqual(drills.map(d => d.id).sort())
  })
  it('günün görevi: aynı gün aynı, her gün farklı ve geçerli', () => {
    const start = dayNumber('2026-12-26'), keys = Array.from({ length: 400 }, (_, i) => new Date((start + i) * 864e5).toISOString().slice(0, 10))
    for (const t of ['hmun', 'thimun'] as const) for (const k of keys) {
      const x = dailyTask(k, t); expect(dailyTask(k, t)).toEqual(x); expect(x.questions).toHaveLength(3); expect(x.phrase.en).toBeTruthy()
      for (const q of x.questions) { expect(new Set(q.options).size, k + q.id).toBe(3); expect(q.options[q.answer]).toBeTruthy() }
    }
    expect(new Set(keys.slice(0, 25).map(k => dailyTask(k, 'hmun').questions[1].id)).size).toBe(25)
    for (let n = 1; n < 60; n++) { const l = Array.from({ length: n }, (_, i) => i); expect(new Set(l.map(i => turn(l, i + 1000))).size).toBe(n) }
    expect(weekOf('2026-12-26')).toEqual(['2026-12-21', '2026-12-22', '2026-12-23', '2026-12-24', '2026-12-25', '2026-12-26', '2026-12-27']); expect(weekOf('2026-12-27')[0]).toBe('2026-12-21'); expect(weekOf('2026-12-28')[0]).toBe('2026-12-28')
  })
  it('rozetler: boş veride yok, emekle gelir', () => {
    expect(newBadges(emptyData)).toEqual([]); expect(new Set(badges.map(b => b.id)).size).toBe(badges.length)
    expect(newBadges({ ...emptyData, learned: ['nedir'] }).map(b => b.id)).toEqual(['ilk-ders']); expect(newBadges({ ...emptyData, learned: ['nedir'], badges: ['ilk-ders'] })).toEqual([])
    const full = { chats: ['a', 'b', 'c', 'd', 'e'], ...emptyData, rehearsals: ['ilk', 'otur', 'ayak', 'salon'].map(level => ({ level })), learned: lessons.map(l => l.id), read: ['a', 'b', 'c'], drills: Object.fromEntries([...drills, ...orders, ...talks].map(x => [x.id, false])), game: { ends: ['usta'], plays: 1 }, crises: Object.fromEntries(crises.map(c => [c.id, ['tam']])), days: Array.from({ length: 20 }, (_, i) => String(i)),
      conferences: [{ ...conf, notes: Array.from({ length: 6 }, (_, q) => ({ ...conf.notes[0], q })), paper: ['a '.repeat(150), '', '', ''], speech: 'a '.repeat(60), resolution: { ...conf.resolution, clauses: Array(4).fill(conf.resolution.clauses[0]) } }] }
    expect(newBadges(full as never)).toHaveLength(badges.length)
  })
  it('rozetler koda girer, eski kodlar da okunur', () => {
    const m = { ...decodeProgress(encodeProgress('Ali', conf, 'X', 9, undefined, ['ilk-ders', 'yok', '<b>', 5 as never]))!, id: '1' }, old = { ...decodeProgress(encodeProgress('Eda', conf, 'X', 9))!, id: '2' }
    expect(memberBadges(m)!.map(b => b.id)).toEqual(['ilk-ders']); expect(memberBadges(old)).toBeUndefined()
    const c = classBadges([m, old]); expect(c.students).toBe(1); expect(c.list[0].names).toEqual(['Ali']); expect(c.list[1].names).toEqual([])
  })
  it('rehberler: bağlantılar var, örnekler süreye ve sayfaya sığar', () => {
    const ids = handbooks.map(h => h.id), links = handbooks.flatMap(h => h.next.map(n => n[0]))
    for (const l of links.filter(l => l.startsWith('#rehber/'))) expect(ids).toContain(l.split('/')[1])
    for (const [l, h] of Object.entries(forLesson)) { expect(lessons.some(x => x.id === l)).toBe(true); h.forEach(x => expect(ids).toContain(x)) }
    for (const s of speechSamples) expect(speechSeconds(s.lines.map(l => l[1]).join(' ')), s.id).toBeLessThanOrEqual(60)
    for (const s of paperSamples) expect(words(s.parts.map(x => x.en).join(' ')), s.id).toBeLessThanOrEqual(500)
    for (const h of handbooks) for (const t of ['hmun', 'thimun']) { const list = h.sections.filter(s => !s.track || s.track === t).map(s => s.h); expect(list.length).toBeGreaterThan(0); expect(new Set(list).size).toBe(list.length) }
  })
  it('konu rehberlerinin ayrıntısı tam', () => {
    const names = topics.map(t => t.tr).sort(), ids = committees.map(c => c.id)
    expect(Object.keys(depth).sort()).toEqual(names); expect(topicGroups.flatMap(g => g[2]).sort()).toEqual(names)
    expect(new Set(Object.values(depth).map(d => d.slug)).size).toBe(names.length); expect(topicHref('yok')).toBe('#konular'); expect(topicHref(names[0])).toMatch(/^#konular\/[a-z-]+$/)
    expect(Object.keys(committeeAngle).sort()).toEqual([...ids].sort())
    for (const [n, d] of Object.entries(depth)) {
      expect([d.why.length, d.ideas.length, d.hard.length, d.caucus.length, d.wrong.length], n).toEqual([3, 3, 3, 4, 2]); expect(d.sides.length, n).toBeGreaterThan(2)
      for (const k of Object.keys(d.angle)) expect(ids, n).toContain(k)
      for (const l of [d.why, d.sides, d.ideas, d.hard, d.caucus, d.wrong]) { expect(new Set(l.map(x => x[0])).size, n).toBe(l.length); for (const x of l) for (const s of x) expect(s.trim().length, n).toBeGreaterThan(3) }
    }
  })
  it('BM belge kodları', () => {
    const t = (s: string) => decodeSymbol(s)?.parts.map(p => p[1]).join(' | ')
    expect(t('a/res/78/241')).toBe('Genel Kurul | Karar (resolution) | 78. oturum, başlangıcı Eylül 2023 | 241 numaralı belge')
    expect(decodeSymbol('S/RES/1325 (2000)')).toMatchObject({ url: 'https://undocs.org/en/S/RES/1325(2000)', unknown: false }); expect(t('S/RES/1325 (2000)')).toContain('1325 numaralı belge, 2000 yılı')
    expect(t('A/C.3/76/SR.1')).toMatch(/SOCHUM.*76\. oturum.*özet tutanağı/); expect(t('A/C.1/80/L.41/Rev.1')).toMatch(/DISEC.*Taslak.*1\. düzeltilmiş/); expect(t('S/PV.4644')).toContain('4644. toplantının tutanağı')
    expect(t('A/HRC/RES/50/1')).toContain('Konsey’in 50. oturumu'); expect(t('A/RES/ES-11/1')).toMatch(/11\. acil özel oturum \| 1 numaralı/); expect(t('S/2024/12')).toContain('2024 yılı | 12 numaralı'); expect(t('A/79/88')).toContain('88 numaralı')
    expect(decodeSymbol('A/XYZ/1')!.unknown).toBe(true); for (const x of ['', 'merhaba', 'A/', 'X/1', '78/241']) expect(decodeSymbol(x)).toBeNull()
  })
  it('arama kurucu ve not kontrolü', () => {
    const s = { country: 'Kenya', topic: 'plastic pollution', want: 'soz' as const, exact: false, recent: false }
    expect(buildSearch(s, 2026)!.query).toBe('"Kenya" statement plastic pollution General Assembly'); expect(buildSearch({ ...s, exact: true, recent: true, want: 'tanim' }, 2026)!.query).toBe('"plastic pollution" overview site:un.org after:2023'); expect(buildSearch({ ...s, topic: ' ' }, 2026)).toBeNull()
    for (const [w] of wants) expect(buildSearch({ ...s, country: '', want: w }, 2026)!.query).not.toMatch(/^ |""|undefined/)
    const n = { id: 'a', q: 0, title: 'UNEP, 2025', url: 'https://unep.org', claim: 'Plastik denizlere her yıl daha çok karışıyor.' }
    expect(noteHints(n)).toEqual([]); expect(noteHints({ ...n, url: '', title: 'UNEP', claim: 'Önemli' })).toHaveLength(3); expect(noteHints({ ...n, url: 'https://en.wikipedia.org/x' })[0]).toContain('Vikipedi'); expect(noteHints({ ...n, q: 1 })[0]).toContain('Karar numarası'); expect(noteHints({ ...n, q: 4 })[0]).toContain('Sayı yok')
    dossier.forEach((x, i) => expect(noteHints({ id: 'x', q: i, title: x.source[0] + ' 2025', url: x.source[1], claim: x.note }), x.q).toEqual([]))
    questions.forEach((x, i) => { expect(x.how.length).toBeGreaterThan(2); expect(noteHints({ ...n, q: i, title: 'x', claim: x.sample }), x.short).toEqual([]) })
  })
  it('motion cümleleri', () => {
    const x = { country: 'Kenya', topic: 'funding', total: 10, each: 45 }
    expect(motion('mod', x).say).toBe('Kenya motions for a 10-minute moderated caucus with a 45-second speaking time on funding.'); expect(motion('mod', x).tips.join(' ')).toMatch(/13 ülke.*bölünmüyor/)
    expect(motion('mod', { ...x, each: 60 }).tips.join(' ')).not.toMatch(/bölünmüyor/); expect(motion('extend', { ...x, total: 5 }).say).toContain('2 minutes and 30 seconds'); expect(motion('extend', x).say).toContain('5 minutes.')
    for (const [k] of motionKinds) expect(motion(k, x).say).toMatch(/^Kenya motions .*\.$/)
  })
  it('örnek kararlar kendi kurallarına uyar', () => {
    for (const s of resolutionSamples) {
      const sc = s.organ.includes('Security Council'), all = [...s.pre, ...s.op].map(x => x.phrase)
      if (!sc) for (const x of s.op) expect([...securityCouncilOnly, ...thimunCouncilOnly], s.id).not.toContain(x.phrase)
      if (s.style === 'thimun') expect(new Set(all).size).toBe(all.length)
      s.op.forEach((x, i) => { expect(x.subs?.length, x.text).not.toBe(1); expect(x.text.at(-1), x.text).toBe(x.subs ? ':' : i === s.op.length - 1 ? '.' : ';') })
      s.pre.forEach(x => expect(x.text).not.toMatch(/[.,;]$/))
    }
  })
  it('madde kurucu', () => {
    const x = { verb: 'Requests', who: 'UNICEF', what: 'to train 500 teachers.', how: 'through summer courses', money: 'voluntary contributions', when: 'two years' }
    expect(buildClause(x)).toEqual({ phrase: 'Requests', text: 'UNICEF to train 500 teachers through summer courses within two years, financed by voluntary contributions', missing: [] })
    expect(buildClause({ ...x, verb: 'Recommends that', who: 'states', when: '2030', how: '', money: '' })).toMatchObject({ phrase: 'Recommends', text: 'that states train 500 teachers by 2030', missing: ['Nasıl yapacak?', 'Parası nereden gelecek?'] })
    expect(buildClause({ ...x, when: 'within 48 hours' }).text).toContain('within 48 hours'); expect(buildClause({ ...x, when: 'by the end of 2028' }).text).toContain('by the end of 2028')
  })
  it('karar kontrolü ve alt maddeler', () => {
    const cl = (kind: 'pre' | 'op', phrase: string, text: string) => ({ id: phrase + text, kind, phrase, text }), mk = (clauses: ReturnType<typeof cl>[], ruleset = 'hmun') => reviewResolution({ ...conf, ruleset: ruleset as 'hmun', committee: 'GA3', resolution: { title: 'x', sponsors: '', signatories: '', clauses } }).map(a => `${a.at ?? ''} ${a.text}`).join('\n')
    const one = addSub('UNHCR to help host towns;'); expect(one).toBe('UNHCR to help host towns:\na) '); expect(addSub(one + 'build schools')).toBe('UNHCR to help host towns:\na) build schools\nb) '); expect(subCount(one)).toBe(1)
    const subs = [cl('op', 'Requests', 'UNHCR to:\na) build\nb) train;')], out = (ruleset: string) => resolutionText({ ...conf, ruleset: ruleset as 'hmun', resolution: { title: 'x', sponsors: '', signatories: '', clauses: subs } }, 'X', 'General Assembly')
    expect(out('hmun')).toContain('UNHCR to:\n   a) build;\n   b) train.'); expect(out('thimun')).toContain('UNHCR to:\n   a) build\n   b) train.')
    const good = [cl('pre', 'Recalling', 'its resolution 73/151'), cl('op', 'Requests', 'UNHCR to help host towns through voluntary contributions'), cl('op', 'Encourages', 'Member States to report every year on new schools')]
    expect(mk(good)).toBe(''); expect(mk(good, 'thimun')).toBe(''); expect(mk([])).toBe('')
    expect(mk([cl('op', 'Demands', one + 'x')])).toMatch(/Giriş maddesi yok[^]*Tek alt madde[^]*Güvenlik Konseyi/)
    expect(mk([...good, cl('op', 'Requests', 'we want more schools in our towns')], 'thimun')).toMatch(/Karar maddesi 3 “I”[^]*tekrar edilmez/)
  })
  it('krizler: iyi kararlar kurtarır, süreyi kaçırmak kurulu dağıtır', () => {
    for (const c of crises) {
      const flags = c.steps.flatMap(s => 'events' in s ? s.events.flatMap(e => e.options.flatMap(o => o.flag ?? [])) : [])
      for (const s of c.steps) if ('events' in s) { expect(s.events.filter(e => !e.if)).toHaveLength(1); for (const e of s.events) { expect(e.options).toHaveLength(3); if (e.if) expect(flags).toContain(e.if) } }
        else s.directive.parts.forEach(p => expect(p.options.map(o => o.points).sort()).toEqual([0, 1, 2]))
      const run = (good: boolean) => { let p = kriz.startPlay(); while (!kriz.finished(c, p)) { const s = c.steps[p.at]; if ('directive' in s) p = kriz.order(p, s.directive, good ? s.directive.parts.map(x => x.options.findIndex(o => o.points === 2)) : null, 5); else { const e = kriz.eventFor(s.events, p.flags); p = kriz.decide(p, e, good ? e.options[0] : null, 5) } } return p }
      expect(['tam', 'denge']).toContain(kriz.crisisEnding(run(true))); expect(run(true).log).toHaveLength(8); expect(kriz.crisisEnding(run(false))).toBe('coktu')
    }
  })
  it('yazılı kriz: dosyalar eksiksiz, örnek metinler dört ayrıntıyı taşır', () => {
    for (const c of crises) {
      const f = files[c.id]; expect(f.scenes, c.id).toHaveLength(c.steps.length)
      c.steps.forEach((s, i) => { expect(f.scenes[i], c.id + i).toHaveLength('events' in s ? s.events.length : 1); for (const x of f.scenes[i]) { expect(x.facts).toHaveLength(3); const r = review(x.form, x.sample); expect(r.list.filter(k => !k.ok).map(k => k.name), x.sample).toEqual([]); expect(r.vague).toBe(false); expect(r.score).toBe(4) } })
    }
    expect(review('directive', 'Sahil güvenlik ekipleri yarın sabah 06.00’ya kadar 4 bin kişiyi on iki gemiyle karşı kıyıya taşıyacak ve kurula rapor verecek.').score).toBe(4)
    expect(review('directive', 'We should help them as soon as possible because this is very bad for the people of this island.')).toMatchObject({ score: 0, vague: true })
    expect(review('not', 'Merhaba').short).toBe(true); expect(review('basin', '').score).toBe(0)
  })
  it('oyun: üç ülke de iyi oynanınca kazanabilir, kötü oynanınca kaybeder', () => {
    let drafts: Record<string, string>[] = [{}]
    for (const a of axes) drafts = drafts.flatMap(d => a.options.map(o => ({ ...d, [a.id]: o.id })))
    for (const track of ['hmun', 'thimun'] as const) for (const role of roles) {
      const play = (good: boolean) => {
        let r = game.newRun(role.id, track, () => 0)
        for (let s = game.stageOf(r); s !== 'oylama'; s = game.stageOf(r)) {
          expect(game.validRun(JSON.parse(JSON.stringify(r)))).toBe(true)
          if (s === 'acilis' || s === 'onay' || s === 'kapanis') r = game.pickScene(r, good ? 0 : 2)
          else if (s === 'haber') r = game.pickNews(r, good ? 0 : 2)
          else if (s === 'konusma') r = game.speak(r, good ? { rep: 3, after: '' } : { rep: -4, after: '' }, 'oncelik')
          else if (s === 'gorusme1' || s === 'gorusme2') while (r.talks) r = game.talk(r, gameCountries.find(c => !r.known[c.id])!.id, good ? 'dinle' : 'baski')
          else if (s === 'taslak') r = game.write(r, drafts.filter(d => role.goals.every(([a, o]) => d[a] === o)).sort((x, y) => (good ? 1 : -1) * (game.tally(r, y as Draft).yes - game.tally(r, x as Draft).yes))[0] as Draft)
          else if (r.amend) { expect(r.draft![r.amend.axis]).not.toBe(r.amend.to); r = game.answerAmend(r, !good ? 'red' : [...role.goals, role.red].some(g => g[0] === r.amend!.axis) ? 'ara' : 'kabul') }
          r = game.next(r)
        }
        return r
      }
      expect(game.endingOf(play(true)), role.id + track).toBe('usta'); expect(game.tally(play(false), play(false).draft!).passed).toBe(false)
    }
    expect(game.validRun({ role: 'Yok' })).toBe(false); expect(game.validRun(undefined)).toBe(false)
  })
  it('oyunda tutulmayan söz oy kaybettirir', () => {
    const c = gameCountries[0], base = { ...game.newRun('Dağova', 'hmun', () => 0), promises: { [c.id]: c.like } }, d = { para: 'karma', veri: 'uzman', denetim: 'bolge', oncelik: 'ciftci' } as Draft
    expect(game.opinion(base, c, d).score).toBeGreaterThan(game.opinion({ ...base, promises: {} }, c, d).score)
    expect(game.opinion(base, c, { ...d, oncelik: 'doga' }).score).toBeLessThan(game.opinion({ ...base, promises: {} }, c, { ...d, oncelik: 'doga' }).score)
  })
  it('oy hesabı doğru üretilir', () => {
    let x = 7; const rnd = () => (x = (x * 16807) % 2147483647) / 2147483647
    for (const t of ['hmun', 'thimun'] as const) for (const q of makeVotes(t, 500, rnd)) {
      expect(new Set(q.options).size, q.now).toBe(q.options.length)
      const m = /(\d+) evet, (\d+) hayır/.exec(q.now)
      if (m) { const [yes, no] = [+m[1], +m[2]]; expect(q.answer, q.now).toBe((q.now.includes('Üçte iki') ? yes >= 2 * no : yes > no) ? 0 : 1) } else q.options.forEach(o => expect(+o).toBeGreaterThanOrEqual(0))
    }
  })
  it('Panel önerisi yapılanlara göre değişir', () => {
    expect(today(emptyData)!.href).toBe('#ogren/nedir')
    const d = { ...emptyData, learned: ['nedir', 'komite'] }
    expect(today(d)!.href).toBe('#konular'); expect(today({ ...d, read: ['x'] }, conf)!.href).toBe('#ogren/arastirma')
    expect(today(d, conf, new Date(2027, 0, 12))!.why).toContain('3 gün'); expect(today(d, { ...conf, done: ['paper'] }, new Date(2027, 0, 12))!.href).toBe('#konular')
    expect(learningPath(d, { ...conf, ruleset: 'thimun' }).flatMap(s => s.items).some(i => i.href === '#ogren/t-lobi')).toBe(true)
  })
  it('hatırlatmalar: günde en çok bir tane, konferans sabahında biter', () => {
    const now = new Date(2027, 0, 10, 12, 0), d = { ...emptyData, remind: '18:00', intro: { level: 'new' as const, date: '2027-01-20' } }
    const l = makeReminders(d, undefined, now), days = l.map(r => r.at.toDateString())
    expect(new Set(days).size).toBe(l.length); expect(new Set(l.map(r => r.id)).size).toBe(l.length); expect(l.every(r => r.at > now && r.href.startsWith('#'))).toBe(true)
    expect(l[0].title).toBe('Konferansa 10 gün kaldı'); expect(l[0].at.getHours()).toBe(18); expect(l[0].step).toBeTruthy()
    expect(l.at(-2)!.title).toBe('Yarın konferans var'); expect(l.at(-1)!.at).toEqual(new Date(2027, 0, 20, 7, 0))
    expect(makeReminders(d, undefined, new Date(2027, 0, 10, 19, 0))[0].title).toBe('Konferansa 9 gün kaldı')
    expect(makeReminders({ ...d, remind: undefined }, undefined, now)).toEqual([]); expect(makeReminders(d, undefined, new Date(2027, 0, 21))).toEqual([]); expect(makeReminders({ ...emptyData, remind: '18:00' }, undefined, now)).toEqual([])
    expect(makeReminders({ ...d, intro: { level: 'new' as const, date: '2027-09-20' } }, undefined, now).length).toBeLessThanOrEqual(31)
    const c = { ...blankConference(), id: 'c', country: 'Kenya', start: '2027-01-20', deadline: '2027-01-15' }
    expect(makeReminders(d, c, now).find(r => r.at.getDate() === 14)!.body).toContain('Position paper'); expect(makeReminders(d, { ...c, done: ['paper'] }, now).some(r => r.body.startsWith('Position'))).toBe(false)
    expect(parseData(JSON.stringify(d))?.remind).toBe('18:00'); expect(parseData(JSON.stringify({ ...d, remind: 'x' }))).toBeNull()
  })
  it('yaklaşan MUN listesi geçerli ve biten konferansı göstermez', () => {
    expect(new Set(allMuns.map(m => m.name)).size).toBe(allMuns.length)
    for (const m of allMuns) { expect(readInvite(inviteHash({ ...m, ruleset: m.ruleset ?? 'hmun' })), m.name).toMatchObject({ start: m.start, end: m.end, name: m.name }); expect(m.url, m.name).toMatch(/^https:\/\//); expect(m.city, m.name).toBeTruthy(); expect(m.url, m.name).not.toMatch(/gavelling|mymun|munpoint/); if (m.apply) expect(m.apply <= m.end, m.name).toBe(true) }
    const m = (name: string, start: string, end: string) => ({ name, start, end, country: 'x', city: 'x', url: '' })
    expect(places(allMuns, 'country')[0][0]).toBe('Türkiye'); expect(near(allMuns, { country: 'Türkiye', city: 'Ankara' }).length).toBeGreaterThan(1); expect(near(allMuns, undefined)).toHaveLength(allMuns.length); for (const x of allMuns) expect(findCountry(x.country).code, x.country).toBeTruthy()
    expect(parseData(JSON.stringify({ ...emptyData, near: { country: 'Türkiye', city: '' } }))).not.toBeNull(); expect(parseData(JSON.stringify({ ...emptyData, near: 1 }))).toBeNull()
    expect(upcoming(new Date(2027, 0, 3, 22), [m('c', '2027-02-01', '2027-02-02'), m('a', '2027-01-01', '2027-01-02'), m('b', '2027-01-02', '2027-01-03')]).map(x => x.name)).toEqual(['b', 'c'])
  })
  it('önerilen bağlantı tam adrese çevrilir', () => {
    expect(fullLink('@ornek.mun')).toBe('https://www.instagram.com/ornek.mun/'); expect(fullLink(' ornekmun.org ')).toBe('https://ornekmun.org/'); expect(fullLink('https://www.instagram.com/p/AbC/')).toBe('https://www.instagram.com/p/AbC/')
    for (const x of ['', 'ornek', 'javascript:alert(1)', 'örnek mun', 'ftp://x.org', '@']) expect(fullLink(x), x).toBe('')
  })
  it('davet bağlantısı gidip gelir, bozuk olan açılmaz', () => {
    const i = { start: '2026-12-25', end: '2026-12-27', ruleset: 'hmun' as const, name: 'Örnek MUN / 26' }
    expect(readInvite(inviteHash(i))).toEqual(i); expect(readInvite(inviteHash({ ...i, name: '' }))?.name).toBe('')
    for (const h of ['', '#katil', '#panel/2026-12-25/2026-12-27/hmun/x', '#katil/2026-12-27/2026-12-25/hmun/x', '#katil/2026-12-25/2026-12-27/toString/x', '#katil/2026-12-25/2026-12-27/hmun/%E0', '#katil/abc/2026-12-27/hmun/x']) expect(readInvite(h), h).toBeNull()
    for (const l of Object.values(catchUp)) for (const tr of ['hmun', 'thimun']) { const a = l.filter(x => !x.track || x.track === tr); expect(new Set(a.map(x => x.t)).size).toBe(a.length); for (const x of a) if (x.href.startsWith('#ogren/')) expect(lessons.some(y => '#ogren/' + y.id === x.href)).toBe(true) }
  })
  it('oturum modu: her usulde temel ihtiyaçlar var, bağlı kurallar bulunur', () => {
    expect(new Set(needs.map(n => n.id)).size).toBe(needs.length)
    for (const r of ['hmun', 'una', 'thimun'] as const) {
      const l = needsFor(r); expect(new Set(l.map(n => n.t)).size, r).toBe(l.length)
      for (const w of ['Söz almak istiyorum', 'Ne olduğunu anlamadım', 'Oylama başladı', 'Konuşurken takıldım']) expect(l.some(n => n.t === w), r + w).toBe(true)
      for (const n of l) { if (n.rule) expect(ruleDetails[r][n.rule], r + n.rule).toBeTruthy(); if (!n.tool) expect(n.lines.length).toBeGreaterThan(0); expect(new Set(n.lines.map(x => x[1])).size).toBe(n.lines.length) }
    }
    expect(needsFor('thimun').some(n => n.tool === 'motion')).toBe(false)
  })
  it('oturum modu: çekimser hakkı, çoğunluk ve son tutum', () => {
    expect(canAbstain('usul', 'hmun', 'present')).toBe(false); expect(canAbstain('karar', 'hmun', 'present')).toBe(true); expect(canAbstain('karar', 'hmun', 'voting')).toBe(false); expect(canAbstain('karar', 'hmun', '')).toBeNull(); expect(canAbstain('degisiklik', 'thimun', 'voting')).toBe(true)
    expect(majority('degisiklik', 'hmun')).toBe('twoThirds'); expect(majority('degisiklik', 'thimun')).toBe('simple'); expect(majority('karar', 'hmun')).toBe('simple')
    const n = (country: string, stance: 'evet' | 'hayir' | '') => ({ id: country + stance, conf: '', at: '', country, stance, text: '' })
    expect([...stances([n('Çin', 'evet'), n('Fransa', 'hayir'), n('Çin', 'hayir'), n('Çin', ''), n('', 'evet')])]).toEqual([['Çin', 'hayir'], ['Fransa', 'hayir']])
  })
  it('prova: metin cümlelere ayrılır, hız yalnızca yeterli denemede hesaplanır', () => {
    expect(sentences('At the end of 2025, 117.8 million fled. Why? We act now.')).toEqual(['At the end of 2025, 117.8 million fled.', 'Why?', 'We act now.'])
    expect(firstSentence('')).toBe(''); expect(firstSentence('One. Two.')).toBe('One.')
    const t = 'a '.repeat(130).trim()
    expect(pace(t, 60)).toEqual({ wpm: 130, pace: 'rahat' }); expect(pace(t, 40)!.pace).toBe('hizli'); expect(pace(t, 90)!.pace).toBe('yavas'); expect(pace(t, 5)).toBeNull(); expect(pace('Present.', 30)).toBeNull()
  })
  it('plan kalan güne göre değişir ve teslim gününü geçmez', () => {
    const now = new Date(2027, 0, 1), at = (n: number) => dayKey(new Date(2027, 0, 1 + n)), c = (n: number, dl = '') => ({ ...conf, start: at(n), end: '', deadline: dl, done: [], notes: [], paper: ['', '', '', ''], speech: '' })
    expect(makePlan(emptyData, undefined, now)).toBeNull()
    expect(makePlan(emptyData, c(0), now)!.phase).toBe('gun'); expect(makePlan(emptyData, c(-1), now)!.phase).toBe('gun'); expect(makePlan(emptyData, c(-1), now)!.end).toBeNull(); expect(makePlan(emptyData, c(-5), now)!.phase).toBe('sonra'); expect(makePlan(emptyData, { ...c(-2), end: at(-1) }, now)!.phase).toBe('sonra'); expect(makePlan({ ...emptyData, intro: { level: 'new', date: at(-1), end: at(1) } }, undefined, now)).toMatchObject({ phase: 'gun', left: -1, end: 1 }); expect(makePlan(emptyData, { ...c(-1), end: at(1) }, now)!.phase).toBe('gun')
    let sizes: number[] = []
    for (const n of [1, 2, 3, 5, 7, 8, 14, 15, 30, 90]) for (const dl of ['', at(0), at(2), at(n)]) {
      const p = makePlan(emptyData, c(n, dl), now)!, all = [...p.today, ...p.later.flatMap(g => g.items)], where = (k: string) => (p.today.some(t => t.key === k) ? 0 : p.later.find(g => g.items.some(t => t.key === k))?.from)
      expect(p.today.length, `${n} ${dl}`).toBeGreaterThan(0); expect(p.today[0].key).toBe('ders-nedir'); expect(new Set(all.map(t => t.key)).size).toBe(all.length)
      for (const g of p.later) { expect(g.from).toBeGreaterThan(0); expect(g.to).toBeLessThan(n); expect(g.to).toBeGreaterThanOrEqual(g.from) }
      expect(p.later.map(g => g.from)).toEqual(p.later.map(g => g.from).sort((a, b) => a - b))
      expect(where('kiyafet')).toBe(n - 1)
      if (dl) expect(where('paper'), `${n} ${dl}`).toBeLessThanOrEqual(Math.max(0, Math.round((+new Date(dl + 'T00:00') - +now) / 864e5)))
      if (!dl) sizes.push(all.length)
    }
    expect(sizes).toEqual([...sizes].sort((a, b) => a - b)); expect(sizes[0]).toBeLessThan(8)
  })
  it('bugünün adımları gün içinde sabit kalır, ertesi gün yeniden bölünür', () => {
    const now = new Date(2027, 0, 1), d = { ...emptyData, intro: { level: 'new' as const, date: '2027-01-11' } }, p = makePlan(d, undefined, now)!
    const kept = { ...d, plan: { day: dayKey(now), sig: p.sig, keys: p.today.map(t => t.key) } }
    const after = makePlan({ ...kept, learned: ['nedir'] }, undefined, now)!
    expect(after.today.map(t => t.key)).toEqual(p.today.map(t => t.key)); expect(after.today[0].done).toBe(true)
    const next = makePlan({ ...kept, learned: ['nedir'] }, undefined, new Date(2027, 0, 2))!
    expect(next.today.some(t => t.key === 'ders-nedir')).toBe(false); expect(next.today.length).toBeGreaterThan(0)
    expect(makePlan({ ...d, intro: { level: 'some', date: '2027-01-11' } }, undefined, now)!.today[0].key).toBe('konu')
    expect(parseData(JSON.stringify({ ...kept, ticks: ['dress'] }))).not.toBeNull(); expect(parseData(JSON.stringify({ ...d, intro: {} }))).toBeNull()
  })
  it('her dersin eksiksiz ayrıntısı var', () => {
    expect(Object.keys(details).sort()).toEqual(lessons.map(l => l.id).sort())
    for (const l of lessons) { const d = details[l.id]; expect(d.heads, l.id).toHaveLength(l.body.length); expect(d.faq).toHaveLength(3); expect(d.recap).toHaveLength(3); expect(d.steps.items.length).toBeGreaterThan(4); for (const a of [d.steps.items, d.faq.map(f => f[0]), d.heads, (d.phrases ?? []).map(p => p[0])]) expect(new Set(a).size).toBe(a.length) }
    expect(fold('İTTİFAK Irak')).toBe('ittifak irak')
  })
  it('ders cevapları geçerli', () => lessons.forEach(l => { expect(l.questions).toHaveLength(3); l.questions.forEach(q => { expect(q.options[q.answer]).toBeTruthy(); expect(new Set(q.options).size).toBe(q.options.length) }) }))
  it('her kuralın ayrıntısı var', () => {
    for (const rs of Object.values(rulesets)) {
      const d = ruleDetails[rs.id], known = moments[rs.id].map(m => m[0])
      expect(Object.keys(d).sort(), rs.id).toEqual(rs.rules.map(r => r.say).sort())
      for (const x of Object.values(d)) x.at.forEach(a => expect(known).toContain(a))
      for (const m of known) expect(Object.values(d).some(x => x.at.includes(m)), rs.id + m).toBe(true)
    }
    for (const k of ['hmun', 'thimun'] as const) { const q = book[k].flatMap(b => b[1].map(r => r[0])); expect(new Set(q).size).toBe(q.length); for (const x of q) expect(x).toMatch(/\?$/) }
  })
  it('oylama ve yeter sayı hesabı', () => {
    expect(voteResult(20, 18, 'simple')).toEqual({ pass: true, need: 19, gap: 1 })
    expect(voteResult(19, 19, 'simple').pass).toBe(false)
    expect(voteResult(23, 12, 'twoThirds')).toEqual({ pass: false, need: 24, gap: -1 })
    expect(voteResult(0, 0, 'twoThirds')).toEqual({ pass: false, need: 1, gap: -1 })
    expect(quorumFor(50, 4)).toEqual({ open: 13, vote: 26 }); expect(quorumFor(51, 3)).toEqual({ open: 17, vote: 26 })
  })
  it('başkan masası hesapları', () => {
    const cau = { kind: 'mod' as const, topic: 'x', total: 10, each: 45, done: 0 }, m = (x: object) => motionIssues({ type: 'Moderated caucus', by: '', detail: 'x', mins: 10, each: 60, ...x }, cau)
    expect(slots(cau)).toBe(13); expect(slots({ ...cau, ext: 5 })).toBe(19)
    expect(m({})).toEqual([]); expect(m({ detail: '' })).toHaveLength(1); expect(m({ each: 45 })[0]).toContain('bölünmüyor')
    expect(m({ type: 'Extension', mins: 5 })).toEqual([]); expect(m({ type: 'Extension', mins: 6 })[0]).toContain('5 dakika'); expect(motionIssues({ type: 'Extension', by: '', detail: '', mins: 1 })).toHaveLength(1)
    expect(outcome(8, 0, 'council').pass).toBe(false); expect(outcome(14, 1, 'council', ['Rusya']).pass).toBe(false); expect(outcome(9, 6, 'council').pass).toBe(true)
    expect(outcome(20, 10, 'twoThirds').pass).toBe(true); expect(outcome(5, 5, 'simple').why).toContain('Eşitlik')
    expect(['Amerika Birleşik Devletleri', 'Birleşik Krallık', 'Fransa', 'Rusya', 'Çin'].every(isPermanent)).toBe(true); expect(isPermanent('Almanya')).toBe(false)
    const old = { ...emptyData, chair: { seats: [{ name: 'Kenya', status: 'present', spoken: 2 }], queue: [], motions: [] } }
    expect(parseData(JSON.stringify(old))?.chair.seats[0].spoken).toBe(2); expect(tallyText(old.chair as never, false)).toContain('Kenya: 2 konuşma, 0 soru, 0 öneri')
    for (const l of Object.values(chairCases)) for (const c of l) { expect(c.options).toHaveLength(3); expect(c.options[c.best]).toBeTruthy() }
  })
  it('QTBA soruları çözülür', () => {
    const t = (q: string) => analyse(q)!.type.id
    expect(t('1. Should the agreement limit plastic production?')).toBe('karar'); expect(t('How can waste collection be financed?')).toBe('yontem')
    expect(t('How can compliance be monitored without harming small economies?')).toBe('denge'); expect(t('Who should finance it?')).toBe('sorumluluk')
    expect(t('To what extent should states regulate AI?')).toBe('derece'); expect(t('What are the root causes of displacement?')).toBe('neden')
    expect(t('How should terrorism be defined?')).toBe('tanim'); expect(t('What measures can be taken to prevent it?')).toBe('yontem'); expect(analyse('  ')).toBeNull()
    expect(analyse('Who should pay, and how should funds be managed?')!.many).toBe(true)
    expect(splitQuestions('1. How can states\nact together?\n2) Who pays?\n- Why?')).toEqual(['How can states act together?', 'Who pays?', 'Why?'])
    const x = { id: 'a', q: 'Who pays?', stance: 'UNEP', why: '', who: 'fon', how: '', proof: '' }
    expect(missing(x)).toHaveLength(3); expect(qtbaText([x])).toBe('1. Who pays?\nÜlkemin cevabı: UNEP\nKim yapacak, kim ödeyecek? fon')
  })
})

describe('senato ve kriz komiteleri', () => {
  const conf = (committee: string, x: object = {}) => ({ id: 'c', ruleset: 'hmun', name: '', country: 'Minister of Defence', committee, topic: 'x', keywords: 'x', start: '', end: '', deadline: '', notes: [], speech: '', paper: ['', '', '', ''], resolution: { title: '', sponsors: '', signatories: '', clauses: [] }, done: [], ...x }) as unknown as Conference
  it('eksik parçaları söyler, tamamsa susar', () => {
    const o = { ...newOrder('a'), who: 'the Coast Guard', what: 'to move four rescue boats to the port.' }
    expect(orderText(o, 'Minister of Defence')).toBe('PERSONAL DIRECTIVE\nFrom: Minister of Defence\n\nI order the Coast Guard to move four rescue boats to the port.')
    expect(orderGaps(o)).toHaveLength(3)
    expect(orderGaps({ ...o, how: 'With medics', when: 'by 18:00', backup: 'Use the pier' })).toEqual([])
    expect(orderText({ ...newOrder('b', 'mesaj'), who: 'France', what: 'We want peace', goal: 'Please answer today' }, 'X')).toBe('COMMUNIQUÉ\nFrom: X\nTo: France\n\nWe want peace.\nPlease answer today.')
  })
  it('tasarının bölümlerini sırayla numaralar', () => {
    const b = { ...newBill(), title: 'Water Act', purpose: 'protect water', sections: [{ id: 'a', head: 'Testing', text: 'The Secretary shall test water' }], start: '180 days after enactment' }
    const t = billText(b); expect(t).toContain('SECTION 1. SHORT TITLE.'); expect(t).toContain('SEC. 2. TESTING.\nThe Secretary shall test water.'); expect(t).toContain('SEC. 3. EFFECTIVE DATE.')
    expect(billGaps(b)).toHaveLength(2); expect(billText(b, true)).not.toContain('Congress')
  })
  it('gereken oyu hesaplar', () => {
    expect(senateResult('cloture', 59).pass).toBe(false); expect(senateResult('cloture', 60).pass).toBe(true)
    expect(senateResult('yasa', 50)).toEqual({ need: 51, pass: false, tie: true }); expect(senateResult('veto', 66).pass).toBe(false); expect(senateResult('anlasma', 67).pass).toBe(true)
    expect(shareResult(6, 4, 'cloture').pass).toBe(true); expect(shareResult(5, 5, 'yasa').pass).toBe(false); expect(shareResult(6, 3, 'veto').pass).toBe(true); expect(shareResult(0, 0, 'yasa').pass).toBe(false)
  })
  it('yolu, soruları ve kaydı komiteye göre kurar', () => {
    const none = specialDrills.filter(d => d.answer < 0 || d.answer >= d.options.length); expect(none).toEqual([])
    for (const id of committees.filter(c => c.special).map(c => c.id)) {
      const c = conf(id), d = parseData(JSON.stringify({ ...emptyData, conferences: [{ ...c, orders: [], bill: newBill() }], active: 'c' }))!
      expect(questionsFor(id)).toHaveLength(questions.length); expect(d.conferences).toHaveLength(1)
      const items = learningPath(d, c).flatMap(s => s.items); expect(new Set(items.map(i => i.key)).size).toBe(items.length); expect(items.some(i => i.key === 'belge')).toBe(true)
      expect(items.some(i => i.key === 'paper')).toBe(false); expect(specialNeeds[specialOf(id)!].length).toBeGreaterThan(8)
    }
    expect(specialOf('UNEP')).toBeUndefined(); expect(speak('I represent Kenya.', 'Cicero', true)).toBe('I am Cicero.')
  })
  it('her komitenin tanıtımı, sorusu ve bölümü vardır', () => {
    expect(Object.keys(committeeFacts).sort()).toEqual(committees.map(c => c.id).sort()); expect(new Set(committees.map(c => c.id)).size).toBe(committees.length); expect(new Set(committees.map(c => c.short)).size).toBe(committees.length)
    expect(committeeOptions()).toHaveLength(committees.length); expect(committees.every(c => committeeGroups.some(g => g[0] === c.group))).toBe(true)
    for (const c of committees) { const f = committeeFacts[c.id]; expect([f.who, f.text, f.vote, f.prep].every(Boolean), c.id).toBe(true) }
  })
  it('meclis ve mahkeme metnini kurar, eksikleri söyler', () => {
    const t = billText({ ...newBill(), title: 'Bridges Act', findings: ['Bridges are old'] }, false, false); expect(t).toContain('Be it enacted by Parliament'); expect(t).toContain('\n1. SHORT TITLE.'); expect(t).not.toContain('Congress')
    expect(briefGaps(newBrief()).length).toBeGreaterThan(3)
    const b = { ...newBrief(), title: 'River Dam', facts: ['A built a dam', 'B lost water'], issues: [{ id: 'a', q: 'Was notice required', rule: 'Article 5', apply: 'No notice was given', end: 'A violated it' }], counter: 'No drought', relief: 'to declare a violation.' }
    expect(briefGaps(b)).toEqual([]); expect(briefText(b, 'X')).toContain('Issue: Was notice required?\nRule: Article 5.'); expect(briefText(b, 'X')).toContain('we ask the Court to declare a violation.')
    expect(briefText({ ...b, role: 'yargic', relief: 'finds a violation' }, 'X')).toContain('the Court finds a violation.')
  })
})

describe('site içi arama', () => {
  setPlaces([{ id: 'prova', name: 'Kürsü provası', about: 'Heyecanını yen' }])
  const docs = buildDocs({ rules: 'hmun', track: 'hmun' }), ix = makeIndex(docs), top = (q: string) => search(ix, q).slice(0, 3).map(d => d.href)
  it('öğrencinin yazacağı kelimelerle doğru sayfayı bulur', () => {
    const cases: [string, string][] = [['pcc nedir', '#komiteler/pcc'], ['wto', '#komiteler/wto'], ['house of representatives', '#komiteler/house'], ['cekimser', '#ogren/oylama'], ['çok korkuyorum', '#prova'], ['heyecanlanıyorum', '#prova'], ['ne giymeliyim', '#rehber/davranis'], ['what to wear', '#rehber/davranis'], ['mülteci', '#konular/multeci-krizi'], ['kaynak bulamıyorum', '#arastir'], ['söz almak istiyorum', '#salon/soz'], ['grubunuza katılabilir miyim', '#ceviri/May%20I%20join%20your%20group%3F'], ['nükleer silahlar', '#konular/nukleer-silahsizlanma']]
    for (const [q, href] of cases) expect([q, top(q).concat(search(ix, q).slice(3, 5).map(d => d.href)).includes(href)]).toEqual([q, true])
    expect(top('pcc')[0]).toBe('#komiteler/pcc'); expect(search(ix, 'veto')[0].title).toBe('Veto'); expect(search(ix, 'moderated cauccus')[0].title).toBe('Moderated caucus')
  })
  it('anlamsız ya da tek harfli aramada sonuç vermez', () => { for (const q of ['', 'v', 'qwxzkj', '!!']) expect(search(ix, q)).toEqual([]) })
  it('günlük soruların cevabını bulur', () => {
    const cases: [string, string][] = [['tuvalete gitmek istiyorum', 'Tuvalet'], ['wc', 'Tuvalet'], ['çişim geldi', 'Tuvalet'], ['acıktım', 'Salonda bir şey'], ['sakız', 'Salonda bir şey'], ['geç kaldım', 'Geç kaldım'], ['kayboldum', 'Komite salonumu'], ['üşüyorum', 'Salon çok'], ['hastayım', 'Midem'], ['başım ağrıyor', 'Midem'], ['yaka kartı', 'Yaka'], ['şarjım bitti', 'Telefonumun'], ['ped', 'Regl'], ['vegan', 'Alerjim'], ['fotoğraf', 'Fotoğraf'], ['alkış', 'Konuşmadan sonra'], ['bathroom', 'Tuvalet'], ['öğle yemeği', 'Öğle']]
    for (const [q, title] of cases) expect([q, search(ix, q).slice(0, 2).some(d => d.title.startsWith(title))]).toEqual([q, true])
    expect(everyday.every(Boolean)).toBe(true); expect(new Set(everyday.map(x => x[0])).size).toBe(everyday.length); expect(everyday.length).toBeGreaterThan(30)
    const titles = new Set(docs.map(d => d.title)), ids = Object.keys(searchWords)
    expect(ids.filter(k => /[A-ZÇĞİÖŞÜ]/.test(k[0]) && !titles.has(k))).toEqual([])
  })
  it('iş arandığında adımlarını en üstte gösterir', () => {
    const cases: [string, string | undefined][] = [['resolution', 'karar'], ['resolution nasıl yazılır', 'karar'], ['Draft resolution yazma', 'karar'], ['resulotion', 'karar'], ['karar yazmak', 'karar'], ['position paper örneği', 'paper'], ['speech', 'konusma'], ['konuşma', 'konusma'], ['qtba', 'guide'], ['motion', 'kural'], ['kaynak', 'arastirma'], ['directive yazma', 'kriz'], ['yazma', undefined], ['veto', undefined], ['tuvalet', undefined], ['ka', undefined], ['senato', undefined], ['karar oylama', undefined], ['PCC', undefined]]
    for (const [q, id] of cases) expect([q, taskFor(q)?.id]).toEqual([q, id])
    expect(Object.keys(taskWords).sort()).toEqual(tasks.map(x => x.id).sort())
  })
  it('her kriz görevinin yetkisi, emri ve kartı tamdır', () => {
    expect(new Set(jobs.map(j => j.id)).size).toBe(jobs.length)
    for (const j of jobs) {
      const o = { ...newOrder('x'), ...j.order }, cards = powerCards(j)
      expect(orderGaps(o)).toEqual([]); expect(orderText(o, 'Smith')).toContain(`I order ${j.order.who} to `)
      expect(cards.map(x => x.own)).toEqual([true, false, true, false]); expect(new Set(cards.map(x => x.text)).size).toBe(4)
    }
    expect(cardFilled({ job: 'savunma', title: 'x', want: ' ', side: 'a' })).toBe(1)
    const c = { ...conf, committee: 'CRISIS', role: { side: 'a', want: 'b', powers: 'c' } }
    expect(learningPath(emptyData, c).find(x => x.id === 'ulke')!.items[0]).toMatchObject({ key: 'karakter', done: true })
    const all = { ...emptyData, conferences: [c] }
    expect(parseData(JSON.stringify(all))).toEqual(all); expect(parseData(JSON.stringify({ ...all, conferences: [{ ...c, role: { side: 3 } }] }))).toBeNull()
  })
  it('point ve yield cümleleri her usulde vardır', () => {
    for (const r of ['hmun', 'una', 'thimun'] as const) {
      const all = [...cardsFor(r, 'point'), ...cardsFor(r, 'yield')], names = new Set(all.map(c => c.name))
      expect([r, cardsFor(r, 'point').length >= 5, cardsFor(r, 'yield').length >= 3]).toEqual([r, true, true]); expect(names.size).toBe(all.length)
      for (const c of all) { expect(c.say.length, c.name).toBeGreaterThan(0); expect(c.chair.length, c.name).toBeGreaterThan(0); expect(new Set(c.say.map(x => x[0])).size).toBe(c.say.length) }
      // Cevap ya bir kartın adıdır ya da “kullanma” der.
      for (const w of which.filter(x => x[0].includes(r))) expect(names.has(w[2]) || /kullanma|yapma/.test(w[2]), w[1]).toBe(true)
    }
  })
  it('her sohbetin bir çıkışı ve yeterli konuşanı vardır', () => {
    expect(chats.length).toBeGreaterThan(20); expect(new Set(chats.map(c => c.id)).size).toBe(chats.length); expect(Object.keys(talkGroups)).toHaveLength(4)
    for (const c of chats) {
      const text = JSON.stringify([c.start, c.turns]), who = [...c.start, ...c.turns.flatMap(x => x.options.flatMap(o => (o.re ? [o.re] : [])))].map(x => x[0]), used = new Set([...who, ...[...text.matchAll(/\{([a-d])\}/g)].map(x => x[1])])
      // Öğrencinin ülkesi listedeyse biri eksilir.
      expect([c.id, c.cast.length >= Math.max(...[...used].map(x => 'abcd'.indexOf(x) + 1)) + (c.roles ? 0 : 1)]).toEqual([c.id, true])
      if (!c.roles) expect(c.cast.every(x => countries.some(k => k.code === x))).toBe(true)
      expect(c.turns.every(x => x.options.some(o => o.re) && x.options.some(o => !o.re))).toBe(true)
    }
    expect(chats.filter(c => c.turns.some(x => x.options.filter(o => o.re).length > 1))).toHaveLength(chats.length)
  })
  it('usule ve komiteye göre değişir', () => {
    const t = buildDocs({ rules: 'thimun', track: 'thimun' }), k = buildDocs({ rules: 'hmun', track: 'hmun', special: 'mahkeme' })
    expect(docs.some(d => d.href === '#salon/soz')).toBe(true); expect(t.some(d => d.href === '#salon/soz-t')).toBe(true); expect(k.some(d => d.href === '#salon/soz')).toBe(false)
  })
  it('her sonucun başlığı ve adresi vardır, türler tekrar etmez', () => {
    expect(docs.filter(d => !d.title || !/^#[a-z]/.test(d.href))).toEqual([])
    const g = grouped(search(ix, 'karar')); expect(new Set(g.map(x => x[0])).size).toBe(g.length)
    for (const id of Object.keys(searchWords)) if (id.startsWith('rehber/')) expect(handbooks.some(h => 'rehber/' + h.id === id)).toBe(true)
    expect(close('vteo', 'veto', 1)).toBe(true); expect(close('masa', 'karar', 1)).toBe(false)
  })
})

describe('uygulama içi pencere', () => {
  const ios = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko)', android = 'Mozilla/5.0 (Linux; Android 15; Pixel 8'
  it('uygulamaları tanır', () => {
    expect(inApp(ios + ' Mobile/15E148 Instagram 400.0.0.0 (iPhone15,2; iOS 18_6; tr_TR)')).toBe('Instagram')
    expect(inApp(android + '; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/140.0.0.0 Mobile Safari/537.36 [FB_IAB/FB4A;FBAV/500.0.0.0;]')).toBe('Facebook')
    expect(inApp(android + '; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/140.0.0.0 Mobile Safari/537.36')).toBe('')
    expect(inApp(ios + ' Mobile/15E148')).toBe('')
  })
  it('tarayıcıda ve ana ekrana eklenen sitede uyarmaz', () => {
    for (const ua of [ios + ' Version/18.6 Mobile/15E148 Safari/604.1', ios + ' CriOS/140.0.0.0 Mobile/15E148 Safari/604.1', android + ') AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Mobile Safari/537.36', android + ') AppleWebKit/537.36 (KHTML, like Gecko) SamsungBrowser/28.0 Chrome/130.0.0.0 Mobile Safari/537.36', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:140.0) Gecko/20100101 Firefox/140.0', 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.6 Safari/605.1.15']) expect([ua, inApp(ua)]).toEqual([ua, null])
    expect(inApp(ios + ' Mobile/15E148', true)).toBeNull()
  })
})

describe('siteden gelen konferans listesi', () => {
  const m = { name: 'A MUN', start: '2027-02-01', end: '2027-02-03', city: 'Ankara', country: 'Türkiye', url: 'https://a.org/' }
  it('kendi listemizi eksiksiz kabul eder', () => { expect(readMuns(munData)?.list.length).toBe(munData.list.length) })
  it('bozuk satırı atlar, bozuk listeyi reddeder', () => {
    expect(readMuns({ checked: '2027-01-01', list: [m, { ...m, end: '2027-01-01' }, { ...m, url: 'javascript:alert(1)' }, { ...m, ruleset: 'yok' }, null, 3] })?.list).toEqual([m])
    for (const x of [null, {}, { checked: 'dün', list: [m] }, { checked: '2027-01-01', list: [] }, 'x']) expect(readMuns(x)).toBeNull()
  })
})

describe('yapıştırılan davet ve geri bildirim', () => {
  it('mesajın içindeki bağlantıyı bulur', () => {
    const h = inviteHash({ start: '2027-01-08', end: '2027-01-10', ruleset: 'hmun', name: 'Okul MUN' })
    expect(inviteIn(`Merhaba!\n${SITE}${h}\nGörüşürüz`)).toBe(h); expect(inviteIn(h)).toBe(h)
    for (const x of ['', 'merhaba', SITE, SITE + '#katil/2027-01-08/2027-01-01/hmun/x']) expect(inviteIn(x)).toBeNull()
  })
  it('telefonun türünü yazar', () => {
    expect(phone('Mozilla/5.0 (Linux; Android 15; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Mobile Safari/537.36')).toBe('Android 15, Chrome 140')
    expect(phone('Mozilla/5.0 (iPhone; CPU iPhone OS 18_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.6 Mobile/15E148 Safari/604.1')).toBe('iPhone, iOS 18, Safari 18')
  })
})

it('geri: geçmiş yoksa bir üst sayfaya gider', () => {
  for (const [hash, tab, to] of [['#konular/iklim-gocu', 'hazirlan', '#konular'], ['#konular', 'hazirlan', '#hazirlan'], ['#hazirlan', 'hazirlan', '#panel'], ['#katil/2027-01-08/2027-01-10/hmun/x', 'panel', '#panel'], ['#munlar', 'panel', '#panel']]) expect([hash, parentOf(hash, tab)]).toEqual([hash, to])
})

it('gündem başlığındaki daraltan kelimeleri bulur', () => {
  const k = (s: string) => limits(s).map(x => x.kind + ':' + x.word.toLowerCase())
  expect(k('Combating the misuse of artificial intelligence, with a special emphasis on women in the Sahel')).toEqual(['İş:combating', 'Açı:misuse of', 'Açı:artificial intelligence', 'Özel vurgu:with a special emphasis on', 'Kim:women', 'Yer:sahel'])
  expect(k('Preventing water scarcity by 2030')).toEqual(['İş:preventing', 'Zaman:by 2030'])
  expect(k('Banking')).toEqual([])
  expect(k('')).toEqual([])
})
