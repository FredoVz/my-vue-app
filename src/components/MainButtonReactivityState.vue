<script setup>
import { ref, reactive } from 'vue'

/* Reactivity State */
/* Menggunakan Ref State */
const countSetTimeout = ref(1)
const count = ref(1)
setTimeout(() => {
  countSetTimeout.value++
}, 1000)

const increment = () => {
  count.value++
}

/* Menggunakan Reactive State (Object) */
const userObject = reactive({ name: 'Fredo', age: 24 })
/* Menggunakan Reactive State (Array) */
const userArray = reactive(['Fredo', 'Brama', 'Excello'])
</script>

<template>
  <p>Count SetTimeout: {{ countSetTimeout }}</p>
  <button @click="increment">Count Click: {{ count }}</button>
  <div>
    <h1>{{ userObject.name }}</h1>
    <button @click="userObject.age++">{{ userObject.age }}</button>
  </div>
  <div>
    <h1>{{ userArray[3] }}</h1>
    <button @click="userArray.push('Andre')">Tambah User</button>
  </div>
</template>
<style scoped></style>
