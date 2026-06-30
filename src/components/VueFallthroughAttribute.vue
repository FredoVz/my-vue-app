<script setup>
import MainButtonProps from './MainButtonProps.vue'
import { ref } from 'vue'

const count = ref(0)

const increment = (counter) => {
  count.value = count.value + counter
}
</script>
<template>
  <div>
    <h1>Vue Fallthrough Attribute</h1>
    <!-- Kombinasi class & button dan javascript lain di MainButtonProps -->
    <button @click="increment(1)">{{ count }}</button>
    <MainButtonProps class="button-saya" @click="increment(5)" />
  </div>
</template>
<style scoped></style>
