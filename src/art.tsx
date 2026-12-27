import type { ReactNode } from 'react'
import { benches, specialOf } from './data/special'
import { countries, findCountry } from './data/countries'
import { getLang, t } from './i18n'
import { useStore } from './lib/store'

/** 24 birimlik kareye çizilen ikonlar. Anahtarlar sayfa ya da yol durağı adıdır. */
const icons: Record<string, string> = {
  panel: 'M4 11 12 4l8 7v9h-5v-6H9v6H4z', ogren: 'M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zm0 0v14', hazirlan: 'M4 20l1-5L16 4l4 4L9 19zM13 7l4 4', oturum: 'M4 5h16v11h-9l-5 4v-4H4z', daha: 'M4 7h16M4 12h16M4 17h16',
  karakter: 'M5 4h14v7a7 7 0 0 1-14 0zM9 9h.5M14.5 9h.5M9.5 13q2.5 2 5 0M8 20h8', komiteler: 'M4 20h16M6 20v-9M10 20v-9M14 20v-9M18 20v-9M3 11h18L12 4z', konular: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c-5 5-5 13 0 18M12 3c5 5 5 13 0 18', arastir: 'M10 4a6 6 0 1 0 0 12 6 6 0 0 0 0-12zM15 15l5 5', rehber: 'M6 3h9l4 4v14H6zM14 3v5h5M9 12h7M9 16h7', yaz: 'M4 20l1-5L16 4l4 4L9 19zM13 7l4 4', anla: 'M2 12c5-8 15-8 20 0-5 8-15 8-20 0zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z', ceviri: 'M4 6h10M9 4v2M12 6c-1 5-4 8-8 9M6 9c1 3 4 5 7 6M12 20l4-10 4 10M13.5 17h5',
  salon: 'M12 3a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM6 11a6 6 0 0 0 12 0M12 17v4', kurallar: 'M12 4v16M7 20h10M5 7h14M5 7l-3 7h6zM19 7l-3 7h6z', alistirma: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z', prova: 'M12 8a7 7 0 1 0 0 13 7 7 0 0 0 0-13zM12 11v4l2 1M10 3h4', oyun: 'M7 8h10a5 5 0 0 1 5 5v2a3 3 0 0 1-5 2l-1-1H8l-1 1a3 3 0 0 1-5-2v-2a5 5 0 0 1 5-5zM7 11v4M5 13h4M16 12h1', sohbet: 'M3 4h12v8H8l-3 3v-3H3zM18 9h3v8h-2v3l-3-3h-6',
  baskan: 'M13 4l6 6M11 6l6 6M14 9l-9 9M4 21h9', takim: 'M8 5a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM2 20c0-8 12-8 12 0M16 6a3 3 0 0 1 0 6M17 14c3 0 5 2 5 6', gorev: 'M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 1-3-1-5 1-9z', munlar: 'M4 6h16v14H4zM4 10h16M8 3v5M16 3v5', baslangic: 'M5 4v17M5 5h13l-3 4 3 4H5', nasil: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM9.5 9.5c0-3.5 5-3.5 5 0 0 2-2.5 2-2.5 4M12 16.5v.5', geribildir: 'M4 4h16v12H10l-5 4v-4H4zM12 7v4M12 13v.5', gizlilik: 'M6 11h12v9H6zM8 11V8a4 4 0 0 1 8 0v3',
  oy: 'M4 12h16v8H4zM8 12V4h8v8M10 8l2 2 3-4', tamam: 'M5 12l5 5 9-10', unlem: 'M12 4v10M12 19v.5', soru: 'M8 9a4 4 0 1 1 6 3c-2 1-2 2-2 3M12 19v.5',
}
export const Icon = ({ n }: { n: string }) => <svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><path d={icons[n] ?? icons.panel} /></svg>

/** Ülke kodlarından ülkeler, 'NO FR' gibi */
export const byCode = (codes: string) => codes.split(' ').map(x => countries.find(c => c.code === x)!)
/** Uzun karakter adının plakada okunan kısmı: “Robert McNamara” için McNamara */
export const short = (name: string) => { const n = name.split(/[,(]/)[0].trim(); return n.length > 12 ? n.split(/\s+/).filter(x => !/^(jr|sr|i{1,3}|iv|v|vi{0,3})\.?$/i.test(x)).pop() ?? n : n }
/** Plakadaki ülke ya da karakter adı, seçili dilde ve büyük harfle */
export const plateOf = (country: string) => { const c = findCountry(country); return !c.code ? short(c.en).toUpperCase() : getLang() === 'en' ? c.en.toUpperCase() : c.tr.toLocaleUpperCase('tr') }
/** Uzun adlar kutuya sığsın diye yazı küçülür. */
const fit = (s: string, wide: number, big: number) => Math.min(big, wide / (s.length * 0.66))

const Body = ({ look = 0, sign, left }: { look?: number; sign?: string; left?: boolean }) => <><ellipse cx="60" cy="139" rx="44" ry="6" fill="#0002" /><g className="hop"><path d="M40 118v16M80 118v16" stroke="#641327" strokeWidth="9" strokeLinecap="round" /><path d="M31 136h14M75 136h14" stroke="#2a0f17" strokeWidth="8" strokeLinecap="round" /><path d="M42 34V23a10 10 0 0 1 10-10h16a10 10 0 0 1 10 10v11" fill="none" stroke="#e3b8c1" strokeWidth="9" /><rect x="8" y="32" width="104" height="88" rx="16" fill="#8c1d3a" /><path d="M96 32a16 16 0 0 1 16 16v56a16 16 0 0 1-16 16H24a16 16 0 0 1-15-10c50 4 82-18 87-78z" fill="#641327" /><path d="M8 58h104" stroke="#ffffff30" strokeWidth="3" />
  <g className="blink"><circle cx="42" cy="70" r="11" fill="#fff" /><circle cx="78" cy="70" r="11" fill="#fff" /><circle cx={42 + look} cy="71" r="5.500" fill="#2a0f17" /><circle cx={78 + look} cy="71" r="5.500" fill="#2a0f17" /></g><path d="M48 91q12 12 24 0" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" /><circle cx="27" cy="86" r="5" fill="#ff8fa3" /><circle cx="93" cy="86" r="5" fill="#ff8fa3" />
  {sign && <g transform={left ? 'translate(-144)' : undefined}><path d={left ? 'M152 80q-18-6-20-24' : 'M112 80q18-6 20-24'} stroke="#641327" strokeWidth="9" fill="none" strokeLinecap="round" /><path d="M132 62V26" stroke="#c99b6b" strokeWidth="6" /><rect x="84" y="-10" width="96" height="38" rx="7" fill="#fff" /><text x="132" y="9.5" dominantBaseline="central" textAnchor="middle" fontSize={fit(sign, 88, 19)} fontWeight="800" fill="#641327">{sign}</text></g>}</g></>
/** Logodaki çanta, yol arkadaşı olarak */
export const Bag = ({ look, sign, left }: { look?: number; sign?: string; /** Plakayı sol eliyle tutar */ left?: boolean }) => <svg className="bagman" viewBox={sign ? (left ? '-64 -12 184 158' : '0 -12 184 158') : '0 6 120 140'} aria-hidden="true"><Body look={look} sign={sign} left={left} /></svg>
/** Çanta bir şey söylüyor */
export const Says = ({ children }: { children: ReactNode }) => <div className="says"><Bag look={4} /><div>{children}</div></div>

const spots = [{ x: 284, y: 396 }, { x: 172, y: 338 }, { x: 84, y: 290 }, { x: 200, y: 240 }, { x: 290, y: 196 }], stopIcons = ['ogren', 'konular', 'arastir', 'yaz', 'oturum']
const Tree = ({ x, y }: { x: number; y: number }) => <g><path d={`M${x} ${y}v22`} stroke="#8a5a33" strokeWidth="6" /><circle cx={x} cy={y - 7} r="18" fill="#4aa345" /><path d={`M${x + 5} ${y - 24}a18 18 0 0 1-12 34 21 21 0 0 0 12-34z`} fill="#36863a" /></g>
const Cloud = ({ x, y }: { x: number; y: number }) => <path className="cloud" d={`M${x} ${y}a15 15 0 0 1 12-22 20 20 0 0 1 37-3 16 16 0 0 1 12 25z`} />
export interface Stop { id: string; title: string; done: boolean }
/** Konferans binasına çıkan yol. Duraklar düğmedir, çanta sıradaki durakta bekler. */
export function Road({ stops, at, open, onOpen }: { stops: Stop[]; at: number; open: string; onOpen: (id: string) => void }) {
  const { conf } = useStore(), here = spots[at] ?? { x: 246, y: 158 }
  return <div className="road"><svg viewBox="-400 0 1190 470" aria-hidden="true">
    <path className="hill1" d="M-400 196q300-70 600-52t590-20v400H-400z" /><path className="hill2" d="M-400 320q320-110 620-48t570-26v300H-400z" /><path className="hill3" d="M-400 440q330-50 620-28t570-26v160H-400z" />
    <Cloud x={24} y={134} /><Cloud x={150} y={70} />
    <path d="M282 142C282 172 298 170 290 196S84 244 84 290 286 348 284 396 160 440 150 520" fill="none" stroke="#e9d3a6" strokeWidth="38" strokeLinecap="round" /><path d="M282 142C282 172 298 170 290 196S84 244 84 290 286 348 284 396 160 440 150 520" fill="none" stroke="#fff9" strokeWidth="4" strokeDasharray="4 15" strokeLinecap="round" />
    <g transform="translate(130 -10) scale(.78)"><path d="M118 132h154v66H118z" fill="#fff" /><path d="M212 132h60v66h-60z" fill="#e6eef5" /><path d="M106 134 195 88l89 46z" fill="#8c1d3a" /><path d="M195 88l89 46h-60z" fill="#641327" />{[132, 160, 188, 216, 244].map(x => <rect key={x} x={x} y="144" width="13" height="46" rx="3" fill="#ffd9e0" />)}<path d="M108 198h174v9H108z" fill="#cfdde8" /><path d="M195 88V46" stroke="#641327" strokeWidth="4" /><path className="flag" d="M197 47q14-7 24 0t18 0v20q-10 6-20 0t-22 0z" fill="#1f5eff" /></g>
    <Tree x={36} y={226} /><Tree x={354} y={292} /><Tree x={30} y={400} /><Tree x={352} y={446} />
  </svg>
    {stops.map((s, i) => <button key={s.id} className={'stop' + (s.done ? ' got' : '') + (i === at ? ' now' : '')} style={{ left: `${spots[i].x / 3.9}%`, top: `${spots[i].y / 4.7}%` }} aria-pressed={open === s.id} onClick={() => onOpen(s.id)}><i><Icon n={s.done ? 'tamam' : stopIcons[i]} /></i><span>{s.title}</span></button>)}
    <div className={'walker' + (at === 1 ? ' left' : '')} style={{ left: `${here.x / 3.9}%`, top: `${(here.y - 20) / 4.7}%` }}><Bag look={at === 1 ? -3 : 3} left={at === 1} sign={conf ? plateOf(conf.country) : 'MUN'} /></div></div>
}

const Seat = ({ x, y, name, s = 1, me }: { x: number; y: number; name: string; s?: number; me?: boolean }) => <g transform={`translate(${x} ${y}) scale(${s})`}><g className={me ? 'hop' : undefined}><circle cy="-30" r="12" fill={me ? '#c98263' : '#f0b8a0'} /><path d="M-19 0q0-20 19-20t19 20z" fill={me ? '#ffb400' : '#7a86c9'} /></g><rect x="-33" y="-6" width="66" height="22" rx="5" fill={me ? '#ffd23f' : '#fff'} /><text y="5.500" dominantBaseline="central" textAnchor="middle" fontSize={fit(name, 60, 13)} fontWeight="800" fill={me ? '#2a0f17' : '#641327'}>{name}</text></g>
/** Komite salonu. Öğrencinin ülkesi en öndeki sırada oturur. */
export function Hall() {
  const { conf } = useStore(), sp = specialOf(conf?.committee), mine = conf ? findCountry(conf.country).code : ''
  const [a, b, c, d, e, f] = sp ? benches[sp] : byCode('NO FR BR EG JP GH IN').filter(x => x.code !== mine).map(x => plateOf(x.tr))
  return <svg className="hall3" viewBox="0 0 390 330" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    {[20, 76, 278, 334].map((x, i) => <g key={x}><path d={`M${x} 10v74`} stroke="#2a1d6b" strokeWidth="4" /><path d={`M${x} 12h36v26H${x}z`} fill={['#ff6b5e', '#ffd23f', '#4fd1c5', '#ff8fc0'][i]} /><path d={`M${x} 25h36v13H${x}z`} fill="#fff" /></g>)}
    <circle cx="195" cy="46" r="36" fill="#ffffff22" /><circle cx="195" cy="46" r="28" fill="none" stroke="#fff" strokeWidth="3" /><path d="M167 46h56M195 18c-17 17-17 39 0 56M195 18c17 17 17 39 0 56" stroke="#fff" strokeWidth="3" fill="none" />
    <path d="M-300 220Q195 40 690 220v200H-300z" fill="#d9853a" /><path d="M-300 236Q195 56 690 236v200H-300z" fill="#f2a65a" />
    <circle cx="195" cy="104" r="13" fill="#e9b08d" /><path d="M173 132q0-21 22-21t22 21z" fill="#2a0f17" /><rect x="138" y="128" width="114" height="30" rx="7" fill="#8c1d3a" /><path d="M138 147h114v4a7 7 0 0 1-7 7H145a7 7 0 0 1-7-7z" fill="#641327" /><text x="195" y="139" dominantBaseline="central" textAnchor="middle" fontSize="13" fontWeight="800" fill="#fff">{t('Başkan').toLocaleUpperCase(getLang())}</text>
    <path d="M-300 380Q195 90 690 380v36Q195 126-300 416z" fill="#a55a2a" /><Seat x={58} y={220} name={a} /><Seat x={148} y={204} name={b} /><Seat x={242} y={204} name={c} /><Seat x={332} y={220} name={d} />
    <path d="M-300 470Q195 160 690 470v60H-300z" fill="#8a451c" /><Seat x={66} y={304} s={1.15} name={e} /><Seat x={324} y={304} s={1.15} name={f} /><Seat x={195} y={296} s={1.6} name={conf ? plateOf(conf.country) : t('Sen').toLocaleUpperCase(getLang())} me /></svg>
}
