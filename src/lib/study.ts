import { drills, type Drill } from '../data/drills'
import { lessonsFor, trackOf, type Lesson } from '../data/lessons'
import type { Data, Member, Study } from './types'
import type { RulesetId } from '../data/rules'

/** Koda giren ders ve alıştırma özeti. Yalnızca seçili usulü kapsar. */
export function makeStudy(d: Data, rules?: RulesetId): Study {
  const track = trackOf(d.track, rules), mine = drills.filter(x => x.track === track), ids = (ok: boolean) => mine.filter(x => d.drills?.[x.id] === ok).map(x => x.id)
  return { track, learned: lessonsFor(track).filter(l => d.learned.includes(l.id)).map(l => l.id), right: ids(true), wrong: ids(false) }
}
export function studyDetail(s: Study) {
  const all = lessonsFor(s.track), mine = drills.filter(d => d.track === s.track)
  return {
    lessons: all.length, open: all.filter(l => !s.learned.includes(l.id)),
    tried: mine.filter(d => s.right.includes(d.id) || s.wrong.includes(d.id)).length, right: mine.filter(d => s.right.includes(d.id)).length,
    wrong: mine.filter(d => s.wrong.includes(d.id)),
  }
}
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
