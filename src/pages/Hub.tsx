import type { ReactNode } from 'react'
import { Icon } from '../art'

export interface HubLink { id: string; name: string; about: string }
/** Alt menüdeki bir bölümün içindekiler */
export function Hub({ title, lead, links, art, children }: { title: string; lead: string; links: HubLink[]; art?: ReactNode; children?: ReactNode }) {
  return <><h1>{title}</h1><p className="lead">{lead}</p>{art && <div className="hero">{art}</div>}
    <ul className="hub tiles">{links.map(l => <li key={l.id}><a href={'#' + l.id}><i><Icon n={l.id} /></i><b>{l.name}</b><span>{l.about}</span></a></li>)}</ul>{children}</>
}
