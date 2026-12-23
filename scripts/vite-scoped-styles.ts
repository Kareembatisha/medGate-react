import { createHash } from 'node:crypto';
import path from 'node:path';
import { parse } from '@babel/parser';
import MagicString from 'magic-string';
import type { AtRule, Plugin as PostcssPlugin, Rule } from 'postcss';
import selectorParser from 'postcss-selector-parser';
import type { Plugin } from 'vite';

/**
 * Reproduces Angular's emulated view encapsulation so that component SCSS can be
 * reused byte for byte: every compound selector in `*.scoped.scss` gets the
 * component attribute, and every DOM element written in the owning TSX carries it.
 */
export const scopeAttribute = (scssFile: string): string => {
  const relative = scssFile.replace(/\\/g, '/').split('/src/').pop() ?? scssFile;
  return `data-c-${createHash('md5').update(relative).digest('hex').slice(0, 8)}`;
};

const IMPORT_RE = /import\s+['"](\.[^'"]+\.scoped\.scss)['"]/;

export function scopedJsx(): Plugin {
  return {
    name: 'scoped-jsx',
    enforce: 'pre',
    transform(code, id) {
      const file = id.split('?')[0] ?? id;
      const match = file.endsWith('.tsx') ? IMPORT_RE.exec(code) : null;
      if (!match?.[1]) return null;

      const attribute = scopeAttribute(path.resolve(path.dirname(file), match[1]));
      const output = new MagicString(code);
      const visit = (node: unknown): void => {
        if (!node || typeof node !== 'object') return;
        if (Array.isArray(node)) return node.forEach(visit);
        const current = node as { type?: string; name?: { type: string; name: string; end: number } };
        // DOM elements (including the <app-*> hosts), plus the router links that render an <a>.
        if (current.type === 'JSXOpeningElement' && current.name?.type === 'JSXIdentifier' && /^([a-z]|(Nav)?Link$)/.test(current.name.name)) {
          output.appendLeft(current.name.end, ` ${attribute}=""`);
        }
        Object.values(node).forEach(visit);
      };
      visit(parse(code, { sourceType: 'module', plugins: ['typescript', 'jsx'] }).program);
      return { code: output.toString(), map: output.generateMap({ hires: true }) };
    },
  };
}

const addAttribute = (selector: string, attribute: string): string =>
  selectorParser((root) => {
    root.each((complex) => {
      const nodes = [...complex.nodes];
      let compound: typeof nodes = [];
      let deep = false;
      const flush = () => {
        if (compound.length === 0) return;
        const ngDeep = compound.find((n) => n.type === 'pseudo' && n.value === '::ng-deep');
        if (ngDeep) {
          deep = true;
          // Drop ::ng-deep and the descendant combinator that follows it.
          const next = ngDeep.next();
          if (compound.length === 1 && next?.type === 'combinator') next.remove();
          ngDeep.remove();
        } else if (!deep) {
          const marker = selectorParser.attribute({ attribute, value: undefined, raws: {} });
          const pseudo = compound.find((n) => n.type === 'pseudo');
          if (pseudo) complex.insertBefore(pseudo, marker);
          else complex.insertAfter(compound[compound.length - 1]!, marker);
        }
        compound = [];
      };
      for (const node of nodes) {
        if (node.type === 'combinator') flush();
        else compound.push(node);
      }
      flush();
    });
  }).processSync(selector);

export function scopedCss(): PostcssPlugin {
  return {
    postcssPlugin: 'scoped-css',
    Once(root) {
      const file = root.source?.input.file;
      if (!file?.endsWith('.scoped.scss')) return;
      const attribute = scopeAttribute(file);
      const keyframes = new Set<string>();

      root.walkAtRules(/keyframes$/, (atRule: AtRule) => {
        keyframes.add(atRule.params);
        atRule.params = `${attribute}_${atRule.params}`;
      });
      root.walkRules((rule: Rule) => {
        const parent = rule.parent as AtRule | undefined;
        if (parent?.type === 'atrule' && /keyframes$/.test(parent.name)) return;
        rule.selector = addAttribute(rule.selector, attribute);
      });
      root.walkDecls(/^(-webkit-)?animation(-name)?$/, (decl) => {
        decl.value = decl.value.replace(/[\w-]+/g, (word) => (keyframes.has(word) ? `${attribute}_${word}` : word));
      });
    },
  };
}
