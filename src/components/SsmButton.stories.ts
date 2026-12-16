import type { Meta, StoryObj } from '@storybook/vue3-vite'
import SsmButton from './SsmButton.vue'

const meta = {
  title: 'Interface/Bouton',
  component: SsmButton,
  args: { label: 'Lancer une opération', variant: 'secondary', size: 'medium' },
  argTypes: {
    variant: { control: 'select', options: ['primary', 'secondary', 'quiet'] },
    size: { control: 'select', options: ['small', 'medium'] },
    disabled: { control: 'boolean' },
  },
  parameters: { docs: { description: { component: 'Action compacte pour les écrans de gestion. Réserver le style primaire à l’action principale d’un panneau ou d’un formulaire.' } } },
} satisfies Meta<typeof SsmButton>

export default meta
type Story = StoryObj<typeof meta>

export const Secondaire: Story = {}
export const Primaire: Story = { args: { variant: 'primary', label: 'Créer la société' } }
export const Discret: Story = { args: { variant: 'quiet', label: 'Voir les détails' } }
export const Désactivé: Story = { args: { disabled: true, label: 'Indisponible' } }
