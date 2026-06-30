<script setup>
import { ref } from 'vue'

const count = ref(0)

/*const increment = () => {
  count.value = count.value + 1
}*/
const increment = (counter) => {
  count.value = count.value + counter
}

const addFive = () => {
  increment(5)
}
</script>
<template>
  <h1>Event Handling</h1>
  <button @click="count++">{{ count }}</button>
  <!-- Inline Event Handler -->
  <button @click="increment(5)">{{ count }}</button>
  <button @click="addFive">{{ count }}</button>
  <!-- Method Event Handler -->
  <!-- Calling Method in Inline Event Handler -->
  <!--button @click="(event) => console.log(event)" @mouseover="(event) => console.log(event)"-->
  <button @click="(event) => console.log(event)" @mouseover="increment(10)">
    <!-- Using Mouseover Event Handler -->
    {{ count }}
  </button>

  <input @keyup.enter="() => console.log('test keyup')" />
  <!-- Using Keyup Event Handler (Melepas Enter tampilkan console lognya) -->
  <input @keydown.enter="() => console.log('test keydown')" />
  <!-- Using Keydown Event Handler (Menekan Enter tampilkan console lognya) -->
</template>
<style scoped></style>
