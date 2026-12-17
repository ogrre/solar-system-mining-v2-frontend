import type { StorybookConfig } from '@storybook/vue3-vite'

const config: StorybookConfig = {
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(ts|tsx)'],
  addons: ['@storybook/addon-docs'],
  features: {
    docgenServer: false,
  },
  framework: {
    name: '@storybook/vue3-vite',
    options: { docgen: false },
  },
}

export default config
