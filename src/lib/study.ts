import { badges } from '../data/badges'
import { drillsFor, type Drill } from '../data/drills'
import { lessonsFor, trackOf, type Lesson } from '../data/lessons'
import type { Data, Member, Study } from './types'
import type { RulesetId } from '../data/rules'

/** Koda giren ders ve alıştırma özeti. Yalnızca seçili usulü kapsar. */
export function makeStudy(d: Data, rules?: RulesetId): Study {
  const track = trackOf(d.track, rules), mine = drillsFor(track), ids = (ok: boolean) => mine.filter(x => d.drills?.[x.id] === ok).map(x => x.id)
  return { track, learned: lessonsFor(track).filter(l => d.learned.includes(l.id)).map(l => l.id), right: ids(true), wrong: ids(false) }
}
export function studyDetail(s: Study) {
  const all = lessonsFor(s.track), mine = drillsFor(s.track)
  return {
    lessons: all.length, open: all.filter(l => !s.learned.includes(l.id)),
    tried: mine.filter(d => s.right.includes(d.id) || s.wrong.includes(d.id)).length, right: mine.filter(d => s.right.includes(d.id)).length,
    wrong: mine.filter(d => s.wrong.includes(d.id)),
  }
}
/** Rozet bilgisi gelen öğrencilerde her rozeti kimler kazandı? */
export function classBadges(team: Member[]) {
  const known = team.filter(m => m.report?.badges)
  return { students: known.length, list: badges.map(b => ({ badge: b, names: known.filter(m => m.report!.badges!.includes(b.id)).map(m => m.name) })) }
}
export const memberBadges = (m: Member) => m.report?.badges && badges.filter(b => m.report!.badges!.includes(b.id))
/** Sınıfın ortak eksikleri, en yaygın olan önce. */
export function classGaps(team: Member[]) {
  const known = team.flatMap(m => (m.report?.study ? [{ name: m.name, ...studyDetail(m.report.study) }] : []))
  const count = <T extends Lesson | Drill>(pick: (k: (typeof known)[number]) => T[]) => {
    const map = new Map<string, { item: T; names: string[] }>()
    for (const k of known) for (const item of pick(k)) { const e = map.get(item.id) ?? { item, names: [] }; e.names.push(k.name); map.set(item.id, e) }
    return [...map.values()].sort((a, b) => b.names.length - a.names.length)
  }
  return { students: known.length, drills: count(k => k.wrong), lessons: count(k => k.open) }
}
