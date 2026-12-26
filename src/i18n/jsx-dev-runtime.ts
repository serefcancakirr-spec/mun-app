import type { ElementType, Key } from 'react'
import { Fragment, jsxDEV as make, type JSXSource } from 'react/jsx-dev-runtime'
import { localize } from './runtime'

export { Fragment }
export const jsxDEV = (type: ElementType, props: Record<string, unknown>, key: Key | undefined, many: boolean, source?: JSXSource, self?: unknown) =>
  make(type, localize(type, props), key, many, source, self)
