import { useEffect, useRef, useState, useId, type InputHTMLAttributes, type ReactNode } from 'react'
import { clock } from './lib/logic'
import { useStore } from './lib/store'

export function Field({ label, hint, children }: { label: string; hint?: string; children: (id: string) => ReactNode }) {
  const id = useId()
  return <div className="field"><label htmlFor={id}>{label}</label>{hint && <small>{hint}</small>}{children(id)}</div>
}
export const Text = ({ label, hint, value, onChange, ...rest }: { label: string; hint?: string; value: string; onChange: (v: string) => void } & Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'value'>) =>
  <Field label={label} hint={hint}>{id => <input id={id} value={value} onChange={e => onChange(e.target.value)} {...rest} />}</Field>
export const Area = ({ label, hint, value, onChange, rows = 6 }: { label: string; hint?: string; value: string; onChange: (v: string) => void; rows?: number }) =>
  <Field label={label} hint={hint}>{id => <textarea id={id} rows={rows} value={value} onChange={e => onChange(e.target.value)} />}</Field>
export const Select = ({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: [string, string, string?][] }) => {
  const item = ([v, t]: [string, string, string?]) => <option key={v} value={v}>{t}</option>, groups = [...new Set(options.map(o => o[2]))]
  return <Field label={label}>{id => <select id={id} value={value} onChange={e => onChange(e.target.value)}>{groups.map(g => g ? <optgroup key={g} label={g}>{options.filter(o => o[2] === g).map(item)}</optgroup> : options.filter(o => !o[2]).map(item))}</select>}</Field>
}

export function Tabs<T extends string>({ value, onChange, options }: { value: T; onChange: (v: T) => void; options: [T, string][] }) {
  return <div className="tabs">{options.map(([v, t]) => <button key={v} aria-pressed={v === value} onClick={() => onChange(v)}>{t}</button>)}</div>
}
export function Copy({ text, children, main }: { text: string; children: ReactNode; main?: boolean }) {
  const { say } = useStore()
  return <button type="button" className={main ? 'main' : ''} onClick={() => navigator.clipboard.writeText(text).then(() => say('Kopyalandı.'), () => say('Kopyalanamadı. Metni seçip elle kopyalayabilirsin.'))}>{children}</button>
}

export function Timer({ seconds, children, buzz }: { seconds: number; children?: ReactNode; /** Son on saniyede ve süre dolunca telefonu titretir */ buzz?: boolean }) {
  const [left, setLeft] = useState(seconds * 1000)
  const [run, setRun] = useState(false)
  const end = useRef(0)
  useEffect(() => { setRun(false); setLeft(seconds * 1000) }, [seconds])
  useEffect(() => {
    if (!run) return
    const t = setInterval(() => { const l = Math.max(0, end.current - Date.now()); setLeft(l); if (!l) setRun(false) }, 200)
    return () => clearInterval(t)
  }, [run])
  const s = Math.ceil(left / 1000)
  useEffect(() => { if (buzz && (s === 0 || (run && s === 10))) navigator.vibrate?.(s ? 200 : [300, 150, 300]) }, [buzz, run, s])
  const toggle = () => {
    if (run) { setLeft(Math.max(0, end.current - Date.now())); setRun(false); return }
    const l = left > 0 ? left : seconds * 1000
    end.current = Date.now() + l; setLeft(l); setRun(true)
  }
  return <div className={'timer' + (s === 0 ? ' over' : s <= 10 ? ' low' : '')}>
    {children}
    <output role="timer">{clock(s)}</output>
    <div className="row"><button className="go" onClick={toggle}>{run ? 'Duraklat' : left < seconds * 1000 && left > 0 ? 'Sürdür' : 'Başlat'}</button>
      <button onClick={() => { setRun(false); setLeft(seconds * 1000) }}>Sıfırla</button>
      <span role="status">{s === 0 ? 'Süre doldu' : s <= 10 && run ? 'Son 10 saniye' : ''}</span></div>
  </div>
}
