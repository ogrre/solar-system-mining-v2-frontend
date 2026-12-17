<script setup lang="ts">
withDefaults(defineProps<{
  label?: string
  variant?: 'primary' | 'secondary' | 'quiet'
  size?: 'small' | 'medium'
  disabled?: boolean
  type?: 'button' | 'submit'
}>(), {
  label: '',
  variant: 'secondary',
  size: 'medium',
  disabled: false,
  type: 'button',
})
</script>

<template>
  <button class="ssm-button" :class="[`is-${variant}`, `is-${size}`]" :disabled="disabled" :type="type">
    <slot>{{ label }}</slot>
  </button>
</template>

<style scoped>
.ssm-button { display: inline-flex; align-items: center; justify-content: center; gap: 8px; border: 1px solid #394743; border-radius: 2px; color: #bdc9a6; background: #202a25; font: 9px var(--mono); letter-spacing: .04em; cursor: pointer; transition: border-color .15s, background .15s, color .15s; }
.ssm-button:hover:not(:disabled) { border-color: #788868; background: #29342b; }
.ssm-button:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
.ssm-button:disabled { opacity: .48; cursor: not-allowed; }
.is-small { min-height: 26px; padding: 0 8px; }
.is-medium { min-height: 34px; padding: 0 12px; }
.is-primary { border-color: #85936b; color: #101619; background: #bdc988; }
.is-primary:hover:not(:disabled) { border-color: #d3dda5; color: #101619; background: #ccd69a; }
.is-quiet { border-color: transparent; color: #849196; background: transparent; }
.is-quiet:hover:not(:disabled) { border-color: transparent; color: var(--accent); background: #1a2327; }
</style>
