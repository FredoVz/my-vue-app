import { createApp } from 'vue'
import App from './App.vue'
import CompositionComponent from './components/CompositionComponent.vue'
import OptionsComponent from './components/OptionsComponent.vue'

const app = createApp(App)

//Provide bisa disimpan didalam  App Level
app.provide('nameApp', 'Aplikasi Saya')

//Component disimpan secara global
//Composition & Options Component Global Registration (contoh cocok buat navbar, footer)
app
  .component('composition-component', CompositionComponent) //kebab-case
  .component('OptionsComponent', OptionsComponent) //PascalCase

//App Mount
app.mount('#app')
