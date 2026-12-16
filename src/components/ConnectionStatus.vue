<script setup lang="ts">
withDefaults(defineProps<{
  state: 'checking' | 'online' | 'offline'
  version?: string
}>(), { version: '' })

const label = {
  checking: 'CONNEXION…',
  online: 'API CONNECTÉE',
  offline: 'API HORS LIGNE',
}
</script>

<template>
  <span class="connection-status" :class="`is-${state}`" role="status" aria-live="polite">
    <span class="status-dot" />{{ label[state] }}<span v-if="version" class="version">v{{ version }}</span>
  </span>
</template>

<style scoped>
.connection-status { display: inline-flex; align-items: center; gap: 7px; color: var(--muted); font: 9px var(--mono); letter-spacing: .06em; white-space: nowrap; }
.status-dot { width: 6px; height: 6px; border-radius: 50%; background: #75817c; }
.is-online .status-dot { background: var(--accent); box-shadow: 0 0 9px #bdc98866; }
.is-offline .status-dot { background: #b77c6d; }
.version { color: #627078; }
</style>
