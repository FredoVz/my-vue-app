<script setup>
/* Disabling Attributes Inheritance */
/*defineOptions({
  inheritAttrs: false,
})*/
import { useAttrs } from 'vue'

const attrs = useAttrs()
console.log(attrs.class)

const { title, disabled } = defineProps({
  title: {
    type: String,
    default: 'Title',
  },
  disabled: {
    type: Boolean,
    default: false,
  },
})

const disabledColor = '#000'
const availableColor = '#fff'
</script>

<template>
  <label>ini button</label>
  <button
    v-bind="$attrs"
    :disabled
    class="button"
    :class="{ disabled: disabled }"
    :style="{ color: disabled ? disabledColor : availableColor }"
  >
    {{ title }}
  </button>
</template>

<style scoped>
.button {
  background-color: salmon;
  border: none;
  /*color: white;*/
  padding: 2px 4px;
}

.disabled {
  background-color: grey;
}
</style>
