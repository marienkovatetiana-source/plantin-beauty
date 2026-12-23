export default { title: 'Components/Form', tags: ['autodocs'] };

export const TextField = {
  argTypes: { label: { control: 'text' }, invalid: { control: 'boolean' } },
  args: { label: 'Email', invalid: false },
  render: ({ label, invalid }) => `
    <div class="field${invalid ? ' is-invalid' : ''}" style="max-width:384px">
      <label class="field__label" for="sb-email">${label}</label>
      <input class="field__input" id="sb-email" type="email" placeholder="e.g. sofie@mail.be">
      <p class="field__help">We’ll send the course link to this address.</p>
      <p class="field__error">Please enter a valid email address.</p>
    </div>`,
};

export const Checkbox = {
  render: () => `
    <label class="check" style="max-width:384px">
      <input class="check__input" type="checkbox">
      <span class="check__box" aria-hidden="true"></span>
      <span class="check__text">I want access right away.</span>
    </label>`,
};

export const Tabs = {
  render: () => `
    <div role="tablist" style="display:flex;gap:8px">
      <button class="tab" type="button" role="tab" aria-selected="true">Brows</button>
      <button class="tab" type="button" role="tab" aria-selected="false">Lips</button>
    </div>`,
};
