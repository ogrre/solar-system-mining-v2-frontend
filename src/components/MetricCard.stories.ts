import type { Meta, StoryObj } from '@storybook/vue3-vite'
import MetricCard from './MetricCard.vue'

const meta = {
  title: 'Interface/Carte de métrique',
  component: MetricCard,
  args: { label: 'TRÉSORERIE', value: '2 480 000', unit: 'CR', detail: 'Opérateur émergent', note: 'ce cycle', icon: '¤', tone: 'default' },
  argTypes: {
    tone: { control: 'select', options: ['default', 'accent', 'positive', 'warning'] },
    label: { control: 'text' }, value: { control: 'text' }, unit: { control: 'text' },
    detail: { control: 'text' }, note: { control: 'text' }, icon: { control: 'text' },
  },
} satisfies Meta<typeof MetricCard>

export default meta
type Story = StoryObj<typeof meta>

export const Standard: Story = {}
export const RessourceEnHausse: Story = { args: { tone: 'positive', detail: '+ 185 000 cr', note: 'ce cycle' } }
export const Accent: Story = { args: { label: 'RECHERCHE', value: '02', unit: 'PROJETS', detail: 'Prochain résultat', note: 'dans 4 j', icon: '⌬', tone: 'accent' } }
