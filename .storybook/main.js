export default {
  stories: ['../src/stories/**/*.stories.js'],
  addons: ['@storybook/addon-docs'],
  staticDirs: ['../public'],
  framework: '@storybook/html-vite',
  core: {
    // the site's vite.config.js is for HTML pages; Storybook gets its own empty config
    builder: { name: '@storybook/builder-vite', options: { viteConfigPath: '.storybook/vite.config.js' } },
    disableTelemetry: true,
  },
};
