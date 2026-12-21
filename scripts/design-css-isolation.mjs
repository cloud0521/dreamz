import { readdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import postcss from 'postcss';

function splitSelectors(selector) {
  const selectors = [];
  let start = 0;
  let parens = 0;
  let brackets = 0;
  let quote = '';
  let escaped = false;

  for (let index = 0; index < selector.length; index += 1) {
    const char = selector[index];
    if (escaped) { escaped = false; continue; }
    if (char === '\\') { escaped = true; continue; }
    if (quote) { if (char === quote) quote = ''; continue; }
    if (char === '"' || char === "'") { quote = char; continue; }
    if (char === '(') parens += 1;
    else if (char === ')') parens -= 1;
    else if (char === '[') brackets += 1;
    else if (char === ']') brackets -= 1;
    else if (char === ',' && parens === 0 && brackets === 0) {
      selectors.push(selector.slice(start, index).trim());
      start = index + 1;
    }
  }
  selectors.push(selector.slice(start).trim());
  return selectors.filter(Boolean);
}

function scopeSelector(selector, scope) {
  let remaining = selector.trim();
  let rooted = false;
  let descendant = false;

  while (/^(?:html|body|:root)(?=$|[\s.#:[>+~])/i.test(remaining)) {
    rooted = true;
    const tokenLength = remaining.startsWith(':root') ? 5 : 4;
    remaining = remaining.slice(tokenLength);
    if (!remaining || !remaining.trim()) break;
    if (/^\s+/.test(remaining)) {
      remaining = remaining.trimStart();
      if (/^(?:html|body|:root)(?=$|[\s.#:[>+~])/i.test(remaining)) continue;
      descendant = true;
      break;
    }
  }

  if (rooted) return `.${scope}${remaining ? (descendant ? ' ' : '') + remaining : ''}`;
  return `.${scope} ${remaining}`;
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function findKeyframes(designRoot) {
  const names = new Set();
  const pending = [designRoot];
  while (pending.length) {
    const directory = pending.pop();
    for (const entry of readdirSync(directory, { withFileTypes: true })) {
      const path = resolve(directory, entry.name);
      if (entry.isDirectory()) pending.push(path);
      else if (entry.isFile() && entry.name.endsWith('.css')) {
        const content = readFileSync(path, 'utf8');
        for (const match of content.matchAll(/@(?:-webkit-)?keyframes\s+([-\w]+)/gi)) names.add(match[1]);
      }
    }
  }
  return names;
}

export function isolateDesignCss(css, slug, keyframeNames = []) {
  const scope = `dreamz-design--${slug}`;
  const root = postcss.parse(css);
  const keyframeMap = new Map([...keyframeNames].map((name) => [name, `dreamz-${slug}-${name}`]));

  root.walkAtRules(/^(-webkit-)?keyframes$/i, (rule) => {
    const oldName = rule.params.trim().replace(/^(['"])(.*)\1$/, '$2');
    if (keyframeMap.has(oldName)) rule.params = keyframeMap.get(oldName);
  });

  root.walkDecls(/^animation(-name)?$/i, (declaration) => {
    for (const [oldName, newName] of keyframeMap) {
      const boundary = new RegExp(`(^|[^\\w-])${escapeRegex(oldName)}(?=$|[^\\w-])`, 'g');
      declaration.value = declaration.value.replace(boundary, `$1${newName}`);
    }
  });

  root.walkRules((rule) => {
    for (let parent = rule.parent; parent; parent = parent.parent) {
      if (parent.type === 'atrule' && /^(-webkit-)?keyframes$/i.test(parent.name)) return;
    }
    rule.selector = splitSelectors(rule.selector).map((selector) => scopeSelector(selector, scope)).join(', ');
  });

  return root.toString();
}

export function designCssIsolationPlugin(projectRoot = process.cwd()) {
  const designRoot = resolve(projectRoot, 'src/designs');
  const keyframes = new Map();
  for (const entry of readdirSync(designRoot, { withFileTypes: true })) {
    if (entry.isDirectory()) keyframes.set(entry.name, findKeyframes(resolve(designRoot, entry.name)));
  }

  return {
    name: 'dreamz-design-css-isolation',
    enforce: 'pre',
    transform(code, id) {
      const path = id.split('?')[0].replaceAll('\\', '/');
      const match = path.match(/\/src\/designs\/([^/]+)\/.*\.css$/);
      if (!match) return null;
      return { code: isolateDesignCss(code, match[1], keyframes.get(match[1]) || []), map: null };
    },
  };
}
