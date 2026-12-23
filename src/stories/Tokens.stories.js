import css from '../css/tokens.css?raw';

/* Read straight from tokens.css, so this page cannot fall out of date */
const root = css.slice(css.indexOf(':root {') + 7, css.indexOf('}'));
const tokens = [...root.matchAll(/(--[\w-]+):\s*([^;]+);/g)].map(([, name, value]) => ({ name, value }));

const pick = (test) => tokens.filter(test);
const table = (rows, sample) => `
  <table style="border-collapse:collapse;width:100%">
    ${rows.map(({ name, value }) => `
      <tr style="border-bottom:1px solid var(--decor-slab-light)">
        <td style="padding:8px;width:96px">${sample(name)}</td>
        <td style="padding:8px"><code>${name}</code></td>
        <td style="padding:8px"><code>${value}</code></td>
      </tr>`).join('')}
  </table>`;
const box = (style) => `<div style="width:64px;height:40px;${style}"></div>`;

export default { title: 'Foundations/Tokens' };

const isPalette = (t) => t.value.startsWith('#');
const swatch = (n) => box(`background:var(${n});border:1px solid var(--bg-muted)`);

export const Palette = {
  render: () => table(pick(isPalette), swatch),
};
export const ColourRoles = {
  render: () => table(pick((t) => /^(rgba|color-mix)|^var\(--(white|navy|blue|ink|gray|coral|red|decor)/.test(t.value) && !t.name.startsWith('--shadow')), swatch),
};
export const Spacing = {
  render: () => table(pick((t) => t.name.startsWith('--spacing')),
    (n) => `<div style="height:16px;width:var(${n});background:var(--decor-slab)"></div>`),
};
export const RadiusAndShadows = {
  render: () => table(pick((t) => /^--(radius|shadow|slab|state)/.test(t.name)),
    (n) => box(`background:var(--bg-page);border:1px solid var(--bg-muted);${n.startsWith('--radius') ? `border-radius:var(${n})` : `box-shadow:var(${n})`}`)),
};
export const Typography = {
  render: () => ['display-m', 'display-l', 'h2', 'h3', 'h4', 'price', 'body-l', 'body-m', 'body-s', 'caption', 'label-m', 'label-s']
    .map((c) => `<p style="margin:0 0 16px"><code>.${c}</code></p><p class="${c}" style="margin:0 0 32px">Your rituals. Our expertise.</p>`).join(''),
};
