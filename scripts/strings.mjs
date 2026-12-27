// Kaynak koddaki çevrilecek metinleri bulur. Test, hepsinin İngilizcesi olduğunu bununla denetler.
import { parseAst } from 'rolldown/parseAst'
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

const skipProps = new Set(['className', 'href', 'id', 'type', 'key', 'htmlFor', 'inputMode', 'autoCapitalize', 'rel', 'target', 'role', 'lang', 'value', 'aria-controls', 'aria-live', 'aria-current', 'viewBox', 'd', 'fill', 'src', 'method', 'autoComplete'])
const skipFiles = new Set(['logic.test.ts', 'types.ts', 'countryCodes.ts', 'main.tsx', 'pairs.ts', 'searchWords.ts'])
/** JSX'in satır sonu ve boşluk kuralı */
const clean = t => {
  const lines = t.split(/\r\n|\n|\r/); let out = ''; const last = Math.max(0, lines.findLastIndex(l => /[^ \t]/.test(l)))
  lines.forEach((l, i) => { let s = l.replace(/\t/g, ' '); if (i) s = s.replace(/^ +/, ''); if (i !== lines.length - 1) s = s.replace(/ +$/, ''); if (s) out += i !== last ? s + ' ' : s })
  return out
}
export const letters = s => /\p{L}{2,}/u.test(s.replace(/\{\d+\}/g, ''))

export function collect(root) {
  const files = ['src', 'src/data', 'src/lib', 'src/pages'].flatMap(d => readdirSync(join(root, d)).filter(f => /\.tsx?$/.test(f) && !skipFiles.has(f)).map(f => join(d, f)))
  const plain = new Map(), jsx = new Map(), add = (m, k, f) => { if (letters(k) && !m.has(k)) m.set(k, f) }
  for (const f of files) {
    const walk = (n, en) => {
      if (!n || typeof n !== 'object') return
      if (Array.isArray(n)) { n.forEach(x => walk(x, en)); return }
      if (/^TS/.test(n.type) && !['TSAsExpression', 'TSNonNullExpression', 'TSSatisfiesExpression'].includes(n.type)) return
      if (n.type === 'ImportDeclaration') return
      if (n.type === 'JSXElement' || n.type === 'JSXFragment') {
        const attrs = n.openingElement?.attributes ?? [], isEn = en || attrs.some(a => a.name?.name === 'lang' && a.value?.value === 'en')
        for (const a of attrs) if (a.type !== 'JSXAttribute' || !skipProps.has(a.name.name)) walk(a.value ?? a.argument, isEn)
        const kids = n.children.map(c => (c.type === 'JSXText' ? { text: clean(c.value) } : c.type === 'JSXExpressionContainer' && c.expression.type === 'Literal' && typeof c.expression.value === 'string' ? { text: c.expression.value } : c.type === 'JSXExpressionContainer' && c.expression.type === 'JSXEmptyExpression' ? { text: '' } : { node: c })).filter(k => k.node || k.text)
        if (!isEn) { let i = 0; const key = kids.map(k => k.text ?? `{${i++}}`).join(''); if (kids.length > 1 && kids.some(k => k.text && letters(k.text))) add(jsx, key, f); else if (kids.length === 1 && kids[0].text) add(plain, key.trim(), f) }
        kids.forEach(k => k.node && walk(k.node, isEn)); return
      }
      if (n.type === 'Literal') { if (typeof n.value === 'string' && !en) add(plain, n.value.trim(), f); return }
      if (n.type === 'TemplateLiteral') {
        if (!en) { const k = n.quasis.map((q, i) => q.value.cooked + (i < n.expressions.length ? `{${i}}` : '')).join(''); if (n.expressions.length) add(jsx, '~' + k.trim(), f); else add(plain, k.trim(), f) }
        walk(n.expressions, en); return
      }
      if (n.type === 'Property') { if (n.computed) walk(n.key, en); if (['className', 'href', 'id', 'lang'].includes(n.key?.name) && n.value.type === 'Literal') return; walk(n.value, en); return }
      if (n.type === 'BinaryExpression' && ['===', '!==', 'in'].includes(n.operator)) { for (const x of [n.left, n.right]) if (x.type !== 'Literal') walk(x, en); return }
      if (n.type === 'SwitchCase') { walk(n.consequent, en); return }
      for (const k in n) if (k !== 'type' && k !== 'typeAnnotation' && k !== 'typeParameters' && k !== 'typeArguments' && typeof n[k] === 'object') walk(n[k], en)
    }
    walk(parseAst(readFileSync(join(root, f), 'utf8'), { lang: f.endsWith('x') ? 'tsx' : 'ts' }), false)
  }
  return { plain, jsx }
}
