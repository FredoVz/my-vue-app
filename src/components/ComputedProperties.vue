<script setup>
import { reactive, ref, computed } from 'vue'

const author = reactive({
  name: 'JK Rowling',
  books: [
    'Harry Potter 1',
    'Harry Potter 2',
    'The Chamber of Secrets',
    'The Prisoner of Azkaban',
    'The Goblet of Fire',
    'The Order of the Phoenix',
    'The Half Blood Prince',
    'The Deathly Hallows',
    'The Cursed Child',
  ],
})

const count = ref(0)

const increment = () => {
  count.value++
}

/* Pengecekan isPublished ke render terus-menerus */
/*const isPublished = () => {
  return author.books.length > 0 ? 'Published yes' : 'Published no'
}*/

/* Pengecekan isPublished tidak ke render terus-menerus */
/* Computed Properties (untuk value hasil kalkulasi) */
const isPublished = computed(() => {
  return author.books.length > 0 ? 'Published yes' : 'Published no'
})

const addBook = () => {
  author.books.push('Harry Potter 3')
}
</script>

<!-- Conditional Rendering -->
<template>
  <div>
    {{ isPublished }}
    <!-- Ternary Operator -->
  </div>
  <button @click="increment">{{ count }}</button>
</template>

<style scoped></style>
