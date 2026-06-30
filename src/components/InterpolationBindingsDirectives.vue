<script setup>
const blogPost = '<p style="color: red;">Ini adalah BlogPost</p>'
const id = '1'
const blogClass = 'text-2xl flex flex-col'
const style = { color: 'red' }
</script>

<template>
  <!-- Text Interpolation -->
  <div :id :class="blogClass" :style>
    <!-- v-bind untuk memberi id ke elemen HTML (bisa pakai v-bind: atau : saja)-->
    <!-- id bisa di shorthand ke :id -->
    {{ blogPost }}
  </div>
  <!-- raw HTML (directive) -->
  <div v-html="blogPost"></div>
</template>

<style scoped></style>
