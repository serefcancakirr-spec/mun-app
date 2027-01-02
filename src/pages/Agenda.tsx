import { useState } from 'react'
import { limits } from '../lib/agenda'
import { useStore } from '../lib/store'
import { Area } from '../ui'

/** Konferansın kendi gündem başlığı. Genel konu rehberinin üstünde durur. */
export function Agenda() {
  const { conf, setConf } = useStore()
  // Kutu açık başladıysa yazarken kapanmaz.
  const [start] = useState(!conf?.agenda?.trim())
  if (!conf) return <div className="panel"><h2>Gündemin bundan farklı olabilir</h2><p>Her konferans aynı konuyu başka bir başlıkla sorar. Bir kelime bile tartışmayı değiştirir. <a href="#panel">Konferansını ekle</a>, gündem başlığını burada birlikte inceleyelim.</p></div>
  const title = conf.agenda ?? '', list = limits(title), kinds = [...new Set(list.map(x => x.kind))]
  return <details className="home agenda" open={start}><summary>{title.trim() ? <>Senin gündemin: <span lang="en" translate="no">{title}</span></> : 'Konferansındaki gündem tam olarak ne?'}</summary>
    <p>Konu rehberi geneldir. Son söz konferansının study guide’ındadır, ikisi farklıysa study guide’a uy.</p>
    <Area label="Gündem başlığı" hint="Konferansın sitesinden ya da study guide’dan İngilizce olarak, kelimesi kelimesine kopyala." rows={3} value={title} onChange={agenda => setConf({ agenda })} />
    {title.trim() && <div role="status">{kinds.length ? <><h3>Gündemini daraltan kelimeler</h3><dl className="list">{kinds.map(k => { const own = list.filter(x => x.kind === k); return <div key={k}><dt>{k}: <span lang="en" translate="no">{[...new Set(own.map(x => x.word))].join(', ')}</span></dt><dd>{own[0].ask}</dd></div> })}</dl><p><small>Kelimeler hazır bir listeyle bulunur, gözden kaçan olabilir. Başlığı bir kez de kendin oku.</small></p></> : <p>Başlıkta daraltan bir kelime bulamadık. Yine de kendine sor: Hangi yer, hangi grup, hangi dönem?</p>}</div>}
    {title.trim() && <><Area label="Study guide’da olup burada olmayanlar" hint="Alt konular, tarihler, belgeler. Araştırmaya bunlardan başla." rows={4} value={conf.agendaNotes ?? ''} onChange={agendaNotes => setConf({ agendaNotes })} />
      <p>Study guide’daki soruları da <a href="#rehber/qtba">tek tek cevapla</a>. Başlığın her konferans için ayrı saklanır.</p></>}
  </details>
}
