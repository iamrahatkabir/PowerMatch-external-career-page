// One-off converter: legacy/site/index.html (<x-dc> template) → Next.js JSX.
// Mirrors the old dc-runtime (legacy/site/support.js) rules so output renders the same:
//   {{ expr }} bindings, <sc-if value>, <sc-for list as>, style-hover/style-focus → CSS
//   classes, naive `;` style splitting, whitespace text kept only if it contains a space.
// Outputs: components/sections/*.jsx, components/Template.jsx, app/globals.css.
// Re-running OVERWRITES those files — only do it before hand edits are made.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseDocument } from 'htmlparser2';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const src = fs.readFileSync(path.join(ROOT, 'legacy/site/index.html'), 'utf8');
const tpl = src.slice(src.indexOf('<x-dc>') + 6, src.lastIndexOf('</x-dc>'));
const doc = parseDocument(tpl, { lowerCaseTags: false, lowerCaseAttributeNames: false, recognizeSelfClosing: true, decodeEntities: true });

// Fonts → next/font CSS variables; relative asset paths → absolute (/landing/...).
const FONT = (s) => s
  .replace(/url\((['"]?)landing\//g, 'url($1/landing/')
  .replace(/'Onest'|"Onest"|\bOnest\b/g, 'var(--font-onest)')
  .replace(/'Inter'|"Inter"|\bInter\b/g, 'var(--font-inter)');

// ---- pseudo-class rules (style-hover / style-focus), deduped like the runtime ----
const pseudo = new Map();
const pseudoClass = (kind, css) => {
  const k = kind + '|' + css;
  if (!pseudo.has(k)) pseudo.set(k, { cls: 'scp' + pseudo.size.toString(36), kind, css });
  return pseudo.get(k).cls;
};

// ---- expressions ----
const LITERAL = /^(true|false|null|-?\d+(\.\d+)?)$/;
function expr(raw, scope) {
  const e = raw.trim();
  if (LITERAL.test(e)) return e;
  if (!/^[A-Za-z_$][\w$]*(\.[\w$]+)*$/.test(e)) throw new Error('Unsupported expression: ' + e);
  const root = e.split('.')[0];
  return scope.includes(root) ? e : 'v.' + e;
}
const BIND = /\{\{([\s\S]+?)\}\}/g;
const isWhole = (s) => /^\s*\{\{[^}]+\}\}\s*$/.test(s);
function interp(s, scope) { // string with bindings → JS expression
  if (!s.includes('{{')) return JSON.stringify(s);
  if (isWhole(s)) return expr(s.replace(/^\s*\{\{|\}\}\s*$/g, ''), scope);
  const parts = s.split(BIND);
  return '`' + parts.map((p, i) => i % 2 ? '${' + expr(p, scope) + '}' : p.replace(/[`\\$]/g, '\\$&')).join('') + '`';
}

// ---- attributes ----
const RENAME = { class: 'className', for: 'htmlFor', inputmode: 'inputMode', playsinline: 'playsInline',
  referrerpolicy: 'referrerPolicy', allowfullscreen: 'allowFullScreen', crossorigin: 'crossOrigin',
  tabindex: 'tabIndex', autocomplete: 'autoComplete', maxlength: 'maxLength', readonly: 'readOnly',
  'xlink:href': 'xlinkHref', 'xml:space': 'xmlSpace' };
const BOOL = new Set(['muted', 'playsInline', 'allowFullScreen', 'disabled', 'checked', 'async', 'controls', 'autoPlay', 'loop', 'multiple']);
const DROP = (k) => k.startsWith('hint-') || k === 'data-screen-label' || k === 'required' || k === 'sc-name' || k === 'data-dc-tpl';
const camel = (s) => s.replace(/-([a-z])/g, (_, c) => c.toUpperCase());

function styleObj(css, scope) {
  const out = [];
  for (const decl of css.split(';')) {
    const i = decl.indexOf(':');
    if (i < 0) continue;
    const prop = decl.slice(0, i).trim();
    const key = prop.startsWith('--') ? prop : camel(prop.replace(/^-(webkit|moz|ms)-/, (m, p) => p[0].toUpperCase() + p.slice(1) + '-'));
    const val = FONT(decl.slice(i + 1).trim());
    out.push(`${/^[A-Za-z_$][\w$]*$/.test(key) ? key : JSON.stringify(key)}: ${interp(val, scope)}`);
  }
  return '{{ ' + out.join(', ') + ' }}';
}

function attrs(el, scope) {
  const out = [];
  const classes = [];
  for (let [k, val] of Object.entries(el.attribs)) {
    if (DROP(k)) continue;
    if (k.startsWith('style-')) { classes.push(pseudoClass(k.slice(6), FONT(val))); continue; }
    if (k === 'style') { out.push('style=' + styleObj(val, scope)); continue; }
    if (k === 'dangerouslySetInnerHTML') { out.push(`dangerouslySetInnerHTML={${interp(val, scope)}}`); continue; }
    let name = RENAME[k] || k;
    if (!name.startsWith('data-') && !name.startsWith('aria-') && name.includes('-')) name = camel(name);
    if (name === 'className') { classes.unshift(...val.split(/\s+/).filter(Boolean)); continue; }
    if (BOOL.has(name) && val === '') { out.push(name); continue; }
    if (/^landing\//.test(val)) val = '/' + val;
    if (val.includes('{{')) out.push(`${name}={${interp(val, scope)}}`);
    else out.push(`${name}=${JSON.stringify(val)}`);
  }
  if (classes.length) out.unshift(`className={${interp(classes.join(' '), scope)}}`.replace(/^className=\{(".*")\}$/, 'className=$1'));
  return out.length ? ' ' + out.join(' ') : '';
}

// ---- nodes ----
const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
const pad = (n) => '  '.repeat(n);
let loopN = 0;

function text(t, scope, d) {
  if (!t.includes('{{')) {
    if (!t.trim() && !t.includes(' ')) return '';
    const c = t.replace(/\s+/g, ' ');
    if (!c.trim()) return pad(d) + '{" "}\n';
    if (/^[^{}<>&"']+$/.test(c) && c === c.trim()) return pad(d) + c + '\n';
    return pad(d) + '{' + JSON.stringify(c) + '}\n';
  }
  const parts = t.replace(/\s+/g, ' ').split(BIND);
  // The old runtime wrapped every text binding in <span class="sc-interp"> — kept for identical DOM/CSS.
  return pad(d) + parts.map((p, i) => i % 2 ? '<span className="sc-interp">{' + expr(p, scope) + '}</span>' : (p ? '{' + JSON.stringify(p) + '}' : '')).join('') + '\n';
}

function node(n, scope, d) {
  if (n.type === 'text') return text(n.data, scope, d);
  if (n.type === 'comment') return '';
  if (n.type !== 'tag' && n.type !== 'script' && n.type !== 'style') return '';
  const tag = n.name;
  if (tag === 'sc-if') {
    const cond = interp(n.attribs.value, scope);
    return `${pad(d)}{${cond} ? (\n${pad(d + 1)}<>\n${kids(n, scope, d + 2)}${pad(d + 1)}</>\n${pad(d)}) : null}\n`;
  }
  if (tag === 'sc-for') {
    const list = interp(n.attribs.list, scope);
    const as = n.attribs.as;
    const idx = '_i' + (loopN++);
    return `${pad(d)}{(${list} || []).map((${as}, ${idx}) => (\n${pad(d + 1)}<Fragment key={${idx}}>\n${kids(n, [...scope, as], d + 2)}${pad(d + 1)}</Fragment>\n${pad(d)}))}\n`;
  }
  const a = attrs(n, scope);
  if (VOID.has(tag) || !n.children.length) return `${pad(d)}<${tag}${a} />\n`;
  return `${pad(d)}<${tag}${a}>\n${kids(n, scope, d + 1)}${pad(d)}</${tag}>\n`;
}
const kids = (n, scope, d) => n.children.map((c) => node(c, scope, d)).join('');

// ---- split top-level elements into section components ----
const pascal = (s) => s.replace(/(^|[-_\s])(\w)/g, (_, __, c) => c.toUpperCase()).replace(/\W/g, '');
const parts = [];   // every generated component
const layout = []; // Template body: component names, or { wrapper, inner: [names] }
let css = '';
const addPart = (n) => {
  const cls = (n.attribs.class || '').split(/\s+/).find((c) => c && !c.includes('{'));
  const base = n.attribs.id ? pascal(n.attribs.id) : cls ? pascal(cls.replace(/^pm-/, '')) : pascal(n.name);
  let name = base, k = 2;
  while (parts.some((p) => p.name === name)) name = base + k++;
  parts.push({ name, n });
  return name;
};
for (const n of doc.children) {
  if (n.type !== 'tag') continue;
  if (n.name === 'helmet') { // head content: keep only the <style> rules
    for (const c of n.children) if (c.type === 'style') css += c.children.map((t) => t.data).join('');
    continue;
  }
  if ((n.attribs.class || '').includes('pm-flow')) { // A/B reorder wrapper: one component per section
    layout.push({ wrapper: n, inner: n.children.filter((c) => c.type === 'tag').map(addPart) });
    continue;
  }
  layout.push(addPart(n));
}

const outDir = path.join(ROOT, 'components/sections');
fs.mkdirSync(outDir, { recursive: true });
for (const f of fs.readdirSync(outDir)) if (f.endsWith('.jsx')) fs.unlinkSync(path.join(outDir, f));
for (const { name, n } of parts) {
  loopN = 0;
  const body = node(n, [], 2);
  const usesFragment = body.includes('<Fragment');
  fs.writeFileSync(path.join(outDir, name + '.jsx'),
    `${usesFragment ? "import { Fragment } from 'react';\n\n" : ''}export default function ${name}({ v }) {\n  return (\n${body}  );\n}\n`);
}
fs.writeFileSync(path.join(ROOT, 'components/Template.jsx'),
  parts.map((p) => `import ${p.name} from './sections/${p.name}';`).join('\n') +
  `\n\n// Page markup in original order. Sections inside the pm-flow wrapper reorder/hide\n// themselves per site + A/B variant via v.ord (CSS order) and v.disp (display).\nexport default function Template({ v }) {\n  return (\n    <>\n` +
  layout.map((l) => typeof l === 'string' ? `      <${l} v={v} />` :
    `      <div${attrs(l.wrapper, [])}>\n` + l.inner.map((nm) => `        <${nm} v={v} />`).join('\n') + `\n      </div>`).join('\n') +
  `\n    </>\n  );\n}\n`);

const pseudoCss = [...pseudo.values()].map(({ cls, kind, css: c }) =>
  (kind === 'before' || kind === 'after' ? `.${cls}::${kind}` : `.${cls}:${kind}`) + ` { ${c} }`).join('\n');
fs.writeFileSync(path.join(ROOT, 'app/globals.css'),
  `/* Ported from the original page (<helmet> <style>). Fonts come from next/font (app/layout.js). */\n` +
  FONT(css.replace(/@font-face\s*\{[^}]*\}\s*/g, '')).trim() +
  `\n\n/* Hover/focus styles (were style-hover / style-focus attributes in the original template) */\n` + pseudoCss + '\n');

console.log('sections:', parts.map((p) => p.name).join(', '));
console.log('pseudo classes:', pseudo.size, '| css bytes:', css.length);
