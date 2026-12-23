const arrow = '<svg class="icon icon--arrow-s" width="16" height="16" aria-hidden="true"><use href="#arrow-small"/></svg>';

export default {
  title: 'Components/Link',
  tags: ['autodocs'],
  argTypes: { label: { control: 'text' }, onDark: { control: 'boolean' } },
  args: { label: 'Read all reviews on Treatwell', onDark: false },
  parameters: { docs: { description: { component: 'No underline at rest. A coral line slides in on hover and keyboard focus.' } } },
  render: ({ label, onDark }) => `
    <div class="${onDark ? 'on-inverse' : ''}" style="padding:24px;${onDark ? 'background:var(--bg-inverse)' : ''}">
      <a class="link-arrow${onDark ? ' link-arrow--inverse' : ''}" href="#"><span class="link-arrow__text">${label}</span>${arrow}</a>
    </div>`,
};

export const Playground = {};
export const OnDark = { args: { label: 'Ask on WhatsApp', onDark: true } };
