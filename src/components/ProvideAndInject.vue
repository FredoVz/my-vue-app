<script setup>
import { ref, provide } from 'vue'
import CompositionComponent from './CompositionComponent.vue'

const nama = ref('Fredo')

function updateName() {
  nama.value = 'Wilfredo Alexander Sutanto'
}

//Bisan kirim data nama ke CompositionComponent menggunakan provide dan inject tanpa props
//Tambahkan provide di parentnya
//Bisa update name juga
provide('name', {
  nama,
  updateName,
}) //nama
</script>

<template>
  <h1>Provide and Inject</h1>
  <CompositionComponent />
</template>

<style scoped></style>
