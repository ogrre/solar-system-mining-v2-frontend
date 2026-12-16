<script setup lang="ts">
withDefaults(defineProps<{
  label: string
  value: string
  unit?: string
  detail: string
  note?: string
  icon?: string
  tone?: 'default' | 'accent' | 'positive' | 'warning'
}>(), {
  unit: '',
  note: '',
  icon: '',
  tone: 'default',
})
</script>

<template>
  <article class="metric-card" :class="`metric-card-${tone}`">
    <div class="metric-top"><span>{{ label }}</span><span v-if="icon" class="metric-icon" aria-hidden="true">{{ icon }}</span></div>
    <div class="metric-value">{{ value }} <small v-if="unit">{{ unit }}</small></div>
    <div class="metric-foot"><span :class="{ positive: tone === 'positive' }">{{ detail }}</span><span v-if="note">{{ note }}</span></div>
  </article>
</template>

<style scoped>
.metric-card { min-width: 0; min-height: 119px; padding: 16px 17px 13px; border: 1px solid var(--line); background: linear-gradient(130deg, #182125, #151d20 60%); }
.metric-card-accent { border-color: #3a4536; background: linear-gradient(130deg, #1d2723, #151d20 72%); }
.metric-card-warning { border-color: #534738; }
.metric-top, .metric-foot { display: flex; align-items: center; justify-content: space-between; gap: 5px; }
.metric-top { color: var(--muted); font: 9px var(--mono); letter-spacing: .08em; }
.metric-icon { color: #87958a; font-size: 15px; }
.metric-value { overflow: hidden; margin-top: 13px; color: #e0e6e3; font: 24px var(--mono); letter-spacing: -.06em; text-overflow: ellipsis; white-space: nowrap; }
.metric-value small { color: #7e8b8e; font: 9px var(--mono); letter-spacing: .08em; }
.metric-foot { margin-top: 10px; color: #77848a; font-size: 9px; }
.positive { color: #a9bd8f; }
@media (max-width: 680px) { .metric-card { min-height: 106px; padding: 12px; } .metric-value { font-size: 20px; } .metric-foot { align-items: start; flex-direction: column; } }
</style>
