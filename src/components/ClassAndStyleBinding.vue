<script setup>
import MainButtonProps from './MainButtonProps.vue'
import { ref } from 'vue'
const disabled = ref(false)
const toggleDisable = () => {
  disabled.value = !disabled.value
}
</script>

<template>
  <h1>Class and Style Binding</h1>
  <MainButtonProps @click="toggleDisable" :disabled class="halo" />
</template>

<style scoped></style>
