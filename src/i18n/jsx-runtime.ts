import type { ElementType, Key } from 'react'
import { Fragment, jsx as one, jsxs as many } from 'react/jsx-runtime'
import { localize } from './runtime'

export { Fragment }
export const jsx = (type: ElementType, props: Record<string, unknown>, key?: Key) => one(type, localize(type, props), key)
export const jsxs = (type: ElementType, props: Record<string, unknown>, key?: Key) => many(type, localize(type, props), key)
