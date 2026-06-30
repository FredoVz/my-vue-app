<script setup>
import { ref } from 'vue'
const nama = ref('')
const lazynama = ref('')
const lazynumbernama = ref('')
const desc = ref('')
const checked_test = ref(false)
const checked = ref([])
const checked_radio = ref('')
</script>
<template>
  <div>
    <h1>Form Handling</h1>
    <br />
    <br />
    <!-- Using @input input nama -->
    <p>Nama: {{ nama }}</p>
    <input type="text" :value="nama" @input="(event) => (nama = event.target.value)" />
    <br />

    <!-- Kelebihan v-model adalah tidak perlu menambahkan parameter name di tag input, textarea, dsb -->
    <!-- Using v-model input nama -->
    <input type="text" v-model="nama" />
    <br />

    <!-- Using v-model input nama using lazy-->
    <p>Lazy Nama: {{ lazynama }}</p>
    <input type="text" v-model.lazy="lazynama" />
    <br />

    <!-- Using v-model input nama using lazy chaning number-->
    <p>Lazy Number Nama: {{ lazynumbernama }}</p>
    <input type="text" v-model.lazy.number="lazynumbernama" />
    <br />

    <!-- Using v-model desc textarea -->
    <p style="white-space: pre-line">Desc: {{ desc }}</p>
    <textarea v-model="desc" />
    <br />

    <!-- Using v-model checked boolean -->
    <input type="checkbox" v-model="checked_test" />
    <p>Checked: {{ checked_test }}</p>
    <br />

    <!-- Using v-model checked value with v-for -->
    <!-- Menggunakan value binding -->
    <label for="">
      <input type="checkbox" v-model="checked" value="Fredo" />
      Fredo
    </label>
    <label for="">
      <input type="checkbox" v-model="checked" value="Brama" />
      Brama
    </label>
    <li v-for="item in checked" :key="item">{{ item }}</li>
    <br />

    <!-- Using v-model checked radio value with v-for -->
    <!-- Menggunakan value binding -->
    <label for="">
      <input type="radio" v-model="checked_radio" value="Fredo" />
      Fredo
    </label>
    <label for="">
      <input type="radio" v-model="checked_radio" value="Brama" />
      Brama
    </label>
    <p>Checked Radio: {{ checked_radio }}</p>
  </div>
</template>
<style scoped></style>
