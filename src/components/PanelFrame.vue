<script setup lang="ts">
defineProps<{
  kicker: string
  title: string
  tone?: 'default' | 'accent'
}>()
</script>

<template>
  <section class="panel-frame" :class="{ 'is-accent': tone === 'accent' }">
    <header class="panel-heading">
      <div><div class="panel-kicker">{{ kicker }}</div><h2>{{ title }}</h2></div>
      <div v-if="$slots.actions" class="panel-actions"><slot name="actions" /></div>
    </header>
    <div class="panel-content"><slot /></div>
  </section>
</template>

<style scoped>
.panel-frame { min-width: 0; border: 1px solid var(--line); background: rgba(21, 29, 33, .9); }
.is-accent { border-color: #3a4536; }
.panel-heading { display: flex; align-items: center; justify-content: space-between; min-height: 68px; gap: 12px; padding: 13px 17px; }
.panel-kicker { margin-bottom: 6px; color: var(--dim); font: 8px var(--mono); letter-spacing: .13em; }
h2 { margin: 0; color: #dae1de; font-size: 13px; font-weight: 500; letter-spacing: -.01em; }
.panel-actions { display: flex; align-items: center; gap: 8px; }
.panel-content { min-width: 0; }
</style>
