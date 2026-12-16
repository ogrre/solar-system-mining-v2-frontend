<script setup lang="ts">
defineProps<{
  id: string
  label: string
  modelValue: string
  type?: 'text' | 'email' | 'password'
  placeholder?: string
  hint?: string
  error?: string
  autocomplete?: string
}>()

defineEmits<{ 'update:modelValue': [value: string] }>()
</script>

<template>
  <div class="field" :class="{ 'has-error': error }">
    <label :for="id">{{ label }}</label>
    <input :id="id" :type="type ?? 'text'" :value="modelValue" :placeholder="placeholder" :autocomplete="autocomplete" :aria-invalid="Boolean(error)" :aria-describedby="error ? `${id}-error` : hint ? `${id}-hint` : undefined" @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)">
    <small v-if="error" :id="`${id}-error`" class="field-error">{{ error }}</small>
    <small v-else-if="hint" :id="`${id}-hint`" class="field-hint">{{ hint }}</small>
  </div>
</template>

<style scoped>
.field { display: grid; gap: 7px; color: #aab5b4; font-size: 11px; }
label { color: #bdc7c4; }
input { width: 100%; min-height: 38px; padding: 0 11px; border: 1px solid #344247; border-radius: 2px; color: var(--text); background: #121a1d; font: 11px var(--mono); }
input::placeholder { color: #657279; }
input:focus-visible { border-color: var(--accent); outline: 2px solid #bdc98840; outline-offset: 1px; }
.field-hint { color: #77848a; font-size: 9px; }
.field-error { color: #d29a89; font-size: 9px; }
.has-error input { border-color: #a96e60; }
</style>
