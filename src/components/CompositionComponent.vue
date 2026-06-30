<script setup>
import { inject } from 'vue'
//const name = 'Composition Component'

//const showName = () => console.log(name)
const { nama, updateName } = inject('name')
//const nameManage = inject('name')
const nameApp = inject('nameApp')
</script>

<template>
  <!--h1>{{ name }}</h1-->
  <h1>{{ nama }}</h1>
  <!--h1>{{ nameManage.nama }}</h1-->
  <h1>{{ nameApp }}</h1>
  <!--button @click="showName">Show Name</button-->
  <button @click="updateName">Update Name</button>
  <!--button @click="nameManage.updateName">Update Name</button-->
</template>
