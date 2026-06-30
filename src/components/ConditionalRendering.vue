<script setup>
import { reactive, ref, computed } from 'vue'

const showAuthor = ref(true)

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

/* Pengecekan isPublished ke render terus-menerus */
/*const isPublished = () => {
  return author.books.length > 0 ? 'Published yes' : 'Published no'
}*/

/* Pengecekan isPublished tidak ke render terus-menerus */
/* Computed Properties (untuk value hasil kalkulasi) */
const isPublished = computed(() => {
  return author.books.length > 0 ? 'Published yes' : 'Published no'
})
</script>

<!-- Conditional Rendering -->
<template>
  <!-- Style display tidak ke render dan munculkan 1 span saja (tidak terlalu banyak perubahan) -->
  <h1>
    {{ author.name }}
    <span v-if="author.books.length > 1">Have more than one books</span>
    <span v-else-if="author.books.length === 1">Have a book</span>
    <span v-else>Don't have a books</span>
  </h1>

  <!-- Style display ke render dan ada 3 span (cocok untuk button toggle) (sering berubah / melakukan hal tersebut) -->
  <!--h1>
    {{ author.name }}
    <span v-show="author.books.length > 1">Have more than one books</span>
    <span v-show="author.books.length === 1">Have a book</span>
    <span v-show="author.books.length === 0">Don't have a books</span>
  </h1-->
</template>

<style scoped></style>
