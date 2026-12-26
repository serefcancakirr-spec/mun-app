import type { ReactNode } from 'react'

export interface HubLink { id: string; name: string; about: string }
/** Alt menüdeki bir bölümün içindekiler */
export function Hub({ title, lead, links, children }: { title: string; lead: string; links: HubLink[]; children?: ReactNode }) {
  return <><h1>{title}</h1><p className="lead">{lead}</p>
    <ul className="hub">{links.map(l => <li key={l.id}><a href={'#' + l.id}><b>{l.name}</b><span>{l.about}</span></a></li>)}</ul>{children}</>
}
