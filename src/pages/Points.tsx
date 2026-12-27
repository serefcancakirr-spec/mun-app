import { useEffect, useState } from 'react'
import { findCountry } from '../data/countries'
import { cardsFor, which, type SayCard } from '../data/points'
import type { RulesetId } from '../data/rules'
import { specialOf } from '../data/special'
import { hashPart } from '../lib/logic'
import { useStore } from '../lib/store'
import { Tabs } from '../ui'
import { Listen } from './Translate'

type Pick = SayCard['kind'] | 'hangi'
const fromHash = (): Pick => (({ 'k-yield': 'yield', 'k-hangi': 'hangi' }) as Record<string, Pick>)[hashPart()] ?? 'point'

/** Hazır point ve yield cümleleri. Seçili usule göre değişir, öğrencinin ülkesiyle yazılır. */
export function Points({ rules }: { rules: RulesetId }) {
  const { conf } = useStore(), [pick, setPick] = useState<Pick>(fromHash)
  const me = conf && !specialOf(conf.committee) ? findCountry(conf.country).en : 'Kenya'
  // Öğrenci Norveç’se örnekteki müttefik başka bir ülke olsun.
  const mine = (s: string) => (me === 'Norway' ? s.replaceAll('Norway', 'Chile') : s).replaceAll('Kenya', me)
  useEffect(() => { setPick(fromHash()) }, [rules])
  const part = hashPart()
  useEffect(() => { if (['k-point', 'k-yield', 'k-hangi'].includes(part)) document.getElementById('k-point')?.scrollIntoView() }, [part])
  return <section id="k-point"><h2>Point ve yield cümleleri</h2>
    <p><b>Point</b> ile bir sorunu ya da soruyu bildirirsin. <b>Yield</b> ile sözünü ya da kalan süreni bırakırsın.</p>
    <Tabs value={pick} onChange={setPick} options={[['point', 'Point'], ['yield', 'Yield'], ['hangi', 'Hangisini demeliyim?']]} />
    {pick === 'hangi' ? <><p>Önce sen karar ver, sonra dokunup bak.</p><div className="faq">{which.filter(w => w[0].includes(rules)).map(([, now, name, why]) => <details key={now}><summary>{now}</summary><p><b>{name}</b></p><p>{why}</p></details>)}</div></>
      : <div className="rulecards" key={pick}>{cardsFor(rules, pick).map((c, i) => <details key={rules + c.id} open={!i}><summary><h3 lang="en">{c.name}</h3><span>{c.what}</span></summary>
        <p><b>{c.rule}</b></p>
        <ul className="sayit">{c.say.map(([en, tr]) => <li key={en}><div><p lang="en">{mine(en)}</p><small>{tr}</small></div><Listen text={mine(en)} /></li>)}</ul>
        <h4>Başkandan duyabileceklerin</h4><dl className="list">{c.chair.map(([en, tr]) => <div key={en}><dt lang="en">{mine(en)}</dt><dd>{tr}</dd></div>)}</dl>
        {c.not && <p className="notthis"><b>Böyle deme:</b> <span lang="en">{mine(c.not[0])}</span> <small>{c.not[1]}</small></p>}</details>)}</div>}
    <p><small>Cümleler örnektir. Konferansının kural kitabı farklı diyorsa o geçerlidir.</small></p></section>
}
