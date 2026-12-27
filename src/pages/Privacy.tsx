import { contact, mail, privacy, updated } from '../data/privacy'
import { formatDate } from '../lib/logic'

export const Privacy = () => <article className="plain"><h1>Gizlilik</h1><p className="lead">Yazdıkların sende kalır.</p>
  {privacy.map(s => <section key={s.h}><h2>{s.h}</h2>{s.p.map(x => <p key={x}>{x}</p>)}</section>)}
  <p>E-posta: <a href={`mailto:${mail}`} translate="no">{mail}</a></p>
  <p><a href={contact} target="_blank" rel="noopener noreferrer">Proje sayfası</a></p><p><small>Son güncelleme: {formatDate(updated)}</small></p></article>
