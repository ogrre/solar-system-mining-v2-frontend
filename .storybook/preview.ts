import type { Preview } from '@storybook/vue3-vite'
import '../src/index.css'

const preview: Preview = {
  parameters: {
    controls: { expanded: true },
    backgrounds: {
      disable: true,
    },
  },
}

export default preview
