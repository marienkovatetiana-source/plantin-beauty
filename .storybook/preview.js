import '../src/js/styles.js';
import sprite from '../src/partials/sprite.html?raw';

document.body.insertAdjacentHTML('afterbegin', sprite);

export default {
  parameters: {
    layout: 'padded',
    controls: { expanded: true },
    options: { storySort: { order: ['Foundations', 'Components'] } },
  },
};
