<script setup>
import MainButtonSlots from './MainButtonSlots.vue'
</script>

<template>
  <h1>Slots</h1>
  <br />
  <MainButtonSlots>
    <!--template #header>
      <h1>Fredo</h1>
    </template-->
    <!-- Bisa dikombinasikan data dari slot + test -->
    <template #default="{ title, subtitle }">
      <h2>{{ title }} {{ subtitle }} Test</h2>
    </template>
  </MainButtonSlots>
</template>

<style scoped></style>
