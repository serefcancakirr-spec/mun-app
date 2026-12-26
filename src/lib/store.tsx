import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import { emptyData, parseData } from './logic'
import { saveCopy } from './native'
import type { Conference, Data } from './types'

const KEY = 'mun-app'
interface Store {
  data: Data
  update: (fn: (d: Data) => Data) => void
  /** Uygulamanın kendi kaydı: açık geri alma düğmesini kapatmaz. */
  keep: (fn: (d: Data) => Data) => void
  /** Silme işlemleri için: geri alma düğmesi gösterir. */
  remove: (label: string, fn: (d: Data) => Data) => void
  conf?: Conference
  setConf: (patch: Partial<Conference>) => void
  notice: { text: string; undo?: () => void } | null
  say: (text: string) => void
  dismiss: () => void
  saved: boolean
}
const Ctx = createContext<Store>(null!)
export const useStore = () => useContext(Ctx)

function load(): Data {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return emptyData
    const d = parseData(raw)
    // Okunamayan kaydın üstüne yazmadan önce kopyasını sakla.
    if (!d) localStorage.setItem(KEY + '-bozuk', raw)
    return d ?? emptyData
  } catch { return emptyData }
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState(load)
  const [saved, setSaved] = useState(true)
  const [notice, setNotice] = useState<Store['notice']>(null)
  const first = useRef(true)

  useEffect(() => {
    if (first.current) { first.current = false; return }
    try { localStorage.setItem(KEY, JSON.stringify(data)); saveCopy(); setSaved(true) } catch { setSaved(false) }
  }, [data])
  useEffect(() => {
    // Başka sekmede yapılan değişikliği al, yoksa bu sekme onu ezer.
    const on = (e: StorageEvent) => { const d = e.key === KEY && e.newValue ? parseData(e.newValue) : null; if (d) setData(d) }
    addEventListener('storage', on)
    return () => removeEventListener('storage', on)
  }, [])

  const conf = data.conferences.find(c => c.id === data.active) ?? data.conferences[0]
  const id = conf?.id
  const setConf = useCallback((patch: Partial<Conference>) =>
    setData(d => ({ ...d, conferences: d.conferences.map(c => (c.id === id ? { ...c, ...patch } : c)) })), [id])
  const remove: Store['remove'] = (label, fn) => {
    const before = data
    setData(fn)
    setNotice({ text: label, undo: () => { setData(before); setNotice(null) } })
  }
  // Geri alma yalnızca hemen sonrasında geçerli: yeni bir değişiklik onu kapatır.
  const update: Store['update'] = fn => { setNotice(n => (n?.undo ? null : n)); setData(fn) }
  const patchConf: Store['setConf'] = p => { setNotice(n => (n?.undo ? null : n)); setConf(p) }

  return <Ctx.Provider value={{ data, update, keep: setData, remove, conf, setConf: patchConf, notice, say: text => setNotice({ text }), dismiss: () => setNotice(null), saved }}>{children}</Ctx.Provider>
}
