<script setup>
import { reactive } from 'vue'
import MainButtonProps from './MainButtonProps.vue'

const author = reactive({
  name: 'JK Rowling',
  books: [
    {
      title: 'Harry Potter 1',
      releaseDate: '1997',
      reviews: [5, 5, 5],
      avgReview: 5,
    },
    {
      title: 'Harry Potter 2',
      releaseDate: '1999',
      reviews: [1, 2, 3],
      avgReview: 2,
    },
  ],
})
</script>

<template>
  <h2>Books:</h2>
  <!-- V-for dengan array -->
  <ul>
    <li v-for="({ title, releaseDate, reviews }, index) of author.books" :key="`book-${index}`">
      {{ title }} - ({{ releaseDate }})
      <span v-for="(review, reviewIndex) in reviews" :key="`review-${reviewIndex}`">
        {{ review }}
      </span>
    </li>
  </ul>

  <!-- V-for dengan object -->
  <ul>
    <li v-for="(data, key, index) in author" :key="key">{{ index }}. {{ key }}: {{ data }}</li>
  </ul>

  <!-- v-for dengan a range -->
  <ol>
    <li v-for="(item, index) in 10" :key="index">Hello World</li>
  </ol>

  <!-- v-for dengan v-if -->
  <ul>
    <template v-for="(item, index) in author.books" :key="index">
      <li v-if="item.avgReview > 3">{{ item.title }}</li>
    </template>
  </ul>

  <!-- v-for dengan v-if & combine component button -->
  <ul>
    <template v-for="(item, index) in author.books" :key="index">
      <MainButtonProps v-if="item.avgReview > 3" :title="item.title" />
    </template>
  </ul>
</template>

<style scoped></style>
