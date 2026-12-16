<script setup lang="ts">
withDefaults(defineProps<{
  title: string
  category: string
  subcategory?: string
  description?: string
  state?: 'catalogued' | 'locked' | 'researching' | 'mastered'
  progress?: number
  imageUrl?: string
  imageAlt?: string
}>(), {
  subcategory: '',
  description: '',
  state: 'catalogued',
  progress: 0,
  imageUrl: '',
  imageAlt: '',
})

const stateLabels = {
  catalogued: 'CATALOGUÉE',
  locked: 'VERROUILLÉE',
  researching: 'EN RECHERCHE',
  mastered: 'MAÎTRISÉE',
}
</script>

<template>
  <article class="technology-card" :class="`is-${state}`">
    <div class="technology-art" aria-hidden="true">
      <img v-if="imageUrl" :src="imageUrl" alt="">
      <span v-else class="technology-glyph"><slot name="icon">⌬</slot></span>
      <span class="technology-state">{{ stateLabels[state] }}</span>
    </div>
    <div class="technology-copy">
      <div class="technology-category">{{ category }}<template v-if="subcategory"> / {{ subcategory }}</template></div>
      <h3>{{ title }}</h3>
      <p v-if="description">{{ description }}</p>
      <div v-if="state === 'researching'" class="technology-progress" role="progressbar" :aria-valuenow="progress" aria-valuemin="0" aria-valuemax="100" :aria-label="`Recherche : ${progress}%`"><span :style="{ width: `${Math.min(100, Math.max(0, progress))}%` }" /></div>
    </div>
  </article>
</template>

<style scoped>
.technology-card { display: grid; grid-template-columns: 76px minmax(0, 1fr); min-height: 112px; border: 1px solid var(--line); background: linear-gradient(120deg, #182125, #141c1f); }
.technology-art { position: relative; display: grid; min-height: 110px; place-items: center; overflow: hidden; border-right: 1px solid var(--line-soft); background: radial-gradient(ellipse at 50% 30%, #33403b, #182125 73%); }
.technology-art img { width: 100%; height: 100%; object-fit: cover; }
.technology-glyph { color: #b7c58d; font: 28px var(--mono); text-shadow: 0 0 16px #bdc98866; }
.technology-state { position: absolute; right: 4px; bottom: 5px; left: 4px; color: #879398; font: 7px var(--mono); letter-spacing: .04em; text-align: center; }
.is-mastered .technology-state { color: #bdc988; }
.is-locked .technology-art { filter: saturate(.35); }
.technology-copy { display: grid; align-content: center; gap: 7px; min-width: 0; padding: 12px 14px; }
.technology-category { overflow: hidden; color: #829096; font: 8px var(--mono); letter-spacing: .04em; text-overflow: ellipsis; white-space: nowrap; }
h3 { margin: 0; color: #d7dfdc; font-size: 12px; font-weight: 500; line-height: 1.4; }
p { margin: 0; color: #7d8b90; font-size: 10px; line-height: 1.5; }
.technology-progress { overflow: hidden; height: 3px; margin-top: 2px; background: #29353a; }
.technology-progress span { display: block; height: 100%; background: linear-gradient(90deg, #879a76, #c0cb94); }
</style>
