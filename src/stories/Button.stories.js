const button = ({ variant, label, disabled }) =>
  `<button type="button" class="btn btn--${variant}" ${disabled ? 'disabled' : ''}>${label}</button>`;

export default {
  title: 'Components/Button',
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'inline-radio', options: ['primary', 'secondary', 'inverse'] },
    label: { control: 'text' },
    disabled: { control: 'boolean' },
    onDark: { control: 'boolean' },
  },
  args: { variant: 'primary', label: 'Book now', disabled: false, onDark: false },
  parameters: {
    docs: { description: { component: 'Full width below 768px, `--button-width` from tablet up. Hover and keyboard focus swap the fill and move the arrow to the right.' } },
  },
  render: (args) => `<div class="${args.onDark ? 'on-inverse' : ''}" style="padding:24px;${args.onDark ? 'background:var(--bg-inverse)' : ''}">${button(args)}</div>`,
};

export const Playground = {};
export const Secondary = { args: { variant: 'secondary', label: 'WhatsApp us' } };
export const Disabled = { args: { disabled: true } };
export const OnDark = { args: { variant: 'inverse', label: 'Explore the academy', onDark: true } };
