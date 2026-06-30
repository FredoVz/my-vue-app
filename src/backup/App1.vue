<script setup>
//Component MainButton disimpan secara lokal (tidak dipanggil berkali-kali)
import MainButton from './components/MainButton.vue'
import MainButtonProps from './components/MainButtonProps.vue'
import MainButtonReactivityState from './components/MainButtonReactivityState.vue'
import InterpolationBindingsDirectives from './components/InterpolationBindingsDirectives.vue'

//Variable yang dibinding
const greeting = 'Hello World'
const submitButton = {
  title: 'Submit',
  disabled: true,
}
</script>

<template>
  <h1>{{ greeting }}</h1>
  <!-- {{ }} = Mustache Syntax (double curly braces)-->
  <p>{{ greeting }}</p>
  <MainButtonProps :title="`Test`" disabled />
  <MainButtonProps v-bind="submitButton" />
  <MainButtonProps />
  <OptionsComponent />
  <composition-component />
  <InterpolationBindingsDirectives />
  <MainButtonReactivityState />
</template>

<style scoped></style>
