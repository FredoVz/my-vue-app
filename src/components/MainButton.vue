<script setup>
//Penamaan file button */
/*defineOptions({
        name: 'MainButton'
})*/
const isLoading = false //Arguments Binding

/* Dynamically Binding Multiple Attributes */
const buttonAttr = {
  disabled: isLoading,
  class: 'text-3xl bg-black text-white',
  id: '1',
}

/* Pengecekan render isLoading */
const renderIsLoading = () => {
  if (isLoading) {
    return 'Loading'
  } else {
    return 'Submit'
  }
}
/* Dynamic Arguments Binding */
const url = {
  attr: 'href',
  link: '/home',
}
</script>

<template>
  <!-- Arguments Binding -->
  <a :[url.attr]="url.link">
    <!-- Using javascript expression -->
    <button v-bind="buttonAttr" :id="`id-${1}`">
      {{ renderIsLoading() }}
    </button>
  </a>
</template>

<style scoped></style>
