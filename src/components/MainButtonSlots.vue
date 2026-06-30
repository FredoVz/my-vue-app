<script setup>
/* Disabling Attributes Inheritance */
/*defineOptions({
  inheritAttrs: false,
})*/
import { useAttrs } from 'vue'

const attrs = useAttrs()
console.log(attrs.class)

const { disabled } = defineProps({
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
  <button
    v-bind="$attrs"
    :disabled
    class="button"
    :class="{ disabled: disabled }"
    :style="{ color: disabled ? disabledColor : availableColor }"
  >
    <!-- Fallback Content jika component button tidak mengirim childrennya maka jadi Submit -->
    <!-- Menyesuaikan urutan sesuai component button -->
    <!-- Punya data dari children ingin ditampilkan di slot parent -->
    <div>
      <slot :title="'hello'" :subtitle="'world'">Submit</slot>
    </div>
    <!-- Conditional Slots -->
    <div v-if="$slots.header">
      <slot name="header" />
    </div>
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
