import type { Meta, StoryObj } from '@storybook/vue3-vite'
import TextField from './TextField.vue'

const meta = {
  title: 'Formulaires/Champ texte',
  component: TextField,
  args: { id: 'company', label: 'Nom de la société', modelValue: '', placeholder: 'Ex. Orbital Foundry', hint: 'Ce nom sera visible dans votre centre de commande.' },
  argTypes: { type: { control: 'select', options: ['text', 'email', 'password'] } },
} satisfies Meta<typeof TextField>

export default meta
type Story = StoryObj<typeof meta>

export const Vide: Story = {}
export const AvecErreur: Story = { args: { error: 'Cette adresse e-mail est déjà utilisée.', hint: '' } }
export const MotDePasse: Story = { args: { id: 'password', label: 'Mot de passe', type: 'password', placeholder: '12 caractères minimum', hint: 'Utilisez une phrase secrète unique.' } }
