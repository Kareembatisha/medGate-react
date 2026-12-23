// @vitest-environment node
import postcss from 'postcss';
import { describe, expect, it } from 'vitest';
import { scopeAttribute, scopedCss } from './vite-scoped-styles';

const file = '/project/src/app/x/x.scoped.scss';
const attr = scopeAttribute(file);
const run = (css: string) => postcss([scopedCss()]).process(css, { from: file }).css;

describe('scopedCss', () => {
  it('scopes every compound selector, before pseudo classes', () => {
    expect(run('.a .b:hover::after {}')).toBe(`.a[${attr}] .b[${attr}]:hover::after {}`);
  });

  it('stops scoping after ::ng-deep', () => {
    expect(run('.a ::ng-deep .b {}')).toBe(`.a[${attr}] .b {}`);
  });

  it('renames local keyframes only', () => {
    const css = run('@keyframes spin { 100% { opacity: 1 } } .a { animation: spin 1s } .b { animation-name: fadeIn }');
    expect(css).toContain(`@keyframes ${attr}_spin`);
    expect(css).toContain(`animation: ${attr}_spin 1s`);
    expect(css).toContain('animation-name: fadeIn');
  });

  it('leaves global stylesheets alone', () => {
    expect(postcss([scopedCss()]).process('h1 {}', { from: '/project/src/styles/global.scss' }).css).toBe('h1 {}');
  });
});
