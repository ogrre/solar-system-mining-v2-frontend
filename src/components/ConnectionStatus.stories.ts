import type { Meta, StoryObj } from '@storybook/vue3-vite'
import ConnectionStatus from './ConnectionStatus.vue'

const meta = {
  title: 'Interface/État de connexion',
  component: ConnectionStatus,
  args: { state: 'online', version: '0.1' },
  argTypes: { state: { control: 'select', options: ['checking', 'online', 'offline'] } },
} satisfies Meta<typeof ConnectionStatus>

export default meta
type Story = StoryObj<typeof meta>

export const Connectée: Story = {}
export const EnVérification: Story = { args: { state: 'checking', version: '' } }
export const HorsLigne: Story = { args: { state: 'offline', version: '' } }
