import type { ElementType } from 'react'
import { Fragment } from 'react/jsx-runtime'
import { translator } from './index'

const attrs = ['placeholder', 'aria-label', 'title', 'alt', 'label']
type Props = Record<string, unknown>

/** JSX kurulurken ekrana gidecek metinleri çevirir. `lang="tr"` yazan öğelere dokunmaz. */
export function localize(type: ElementType, props: Props): Props {
  const tr = translator()
  if (!tr || !props) return props
  const host = typeof type === 'string' || (type as unknown) === Fragment
  let out: Props | null = null
  if (typeof type === 'string') for (const a of attrs) if (typeof props[a] === 'string') (out ??= { ...props })[a] = tr.text(props[a] as string)
  if (props.lang === 'tr') return out ?? props
  const kids = props.children
  if (Array.isArray(kids) && kids.some(k => typeof k === 'string')) (out ??= { ...props }).children = tr.children(kids)
  else if (host && typeof kids === 'string') (out ??= { ...props }).children = tr.text(kids)
  return out ?? props
}
