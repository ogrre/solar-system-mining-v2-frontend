import type { Meta, StoryObj } from '@storybook/vue3-vite'
import TechnologyCard from './TechnologyCard.vue'

const meta = {
  title: 'Catalogue/Carte technologique',
  component: TechnologyCard,
  args: {
    title: 'Production solaire de surface',
    category: 'Énergie et gestion thermique',
    subcategory: 'Production et conversion énergétique',
    description: 'Panneaux solaires déployés sur la surface pour alimenter les installations et véhicules.',
    state: 'catalogued',
    progress: 0,
  },
  argTypes: {
    state: { control: 'select', options: ['catalogued', 'locked', 'researching', 'mastered'] },
    progress: { control: { type: 'range', min: 0, max: 100, step: 1 } },
  },
  parameters: { docs: { description: { component: 'Carte de catalogue. Les visuels sont fournis par un slot ou par imageUrl ; les métadonnées et états viennent du backend lorsque les données de jeu seront définies.' } } },
} satisfies Meta<typeof TechnologyCard>

export default meta
type Story = StoryObj<typeof meta>

export const Cataloguée: Story = {}
export const Verrouillée: Story = { args: { state: 'locked', title: 'Fission de surface' } }
export const EnRecherche: Story = { args: { state: 'researching', title: 'Réseau électrique de surface', progress: 43 } }
export const Maîtrisée: Story = { args: { state: 'mastered', title: 'Communication optique' } }
