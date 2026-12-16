import type { Meta, StoryObj } from '@storybook/vue3-vite'
import PanelFrame from './PanelFrame.vue'
import SsmButton from './SsmButton.vue'

const meta = {
  title: 'Interface/Panneau',
  component: PanelFrame,
  args: { kicker: 'OPÉRATIONS', title: 'État du système', tone: 'default' },
  argTypes: { tone: { control: 'select', options: ['default', 'accent'] } },
  render: (args) => ({
    components: { PanelFrame, SsmButton },
    setup() { return { args } },
    template: '<PanelFrame v-bind="args"><template #actions><SsmButton variant="quiet" size="small">DÉTAILS →</SsmButton></template><div style="padding: 0 17px 18px; color: #879398; font-size: 11px;">Le contenu du panneau peut accueillir une liste, un tableau ou un résumé d’opération.</div></PanelFrame>',
  }),
} satisfies Meta<typeof PanelFrame>

export default meta
type Story = StoryObj<typeof meta>

export const Standard: Story = {}
export const MiseEnAvant: Story = { args: { tone: 'accent', kicker: 'RECHERCHE', title: 'Projet prioritaire' } }
