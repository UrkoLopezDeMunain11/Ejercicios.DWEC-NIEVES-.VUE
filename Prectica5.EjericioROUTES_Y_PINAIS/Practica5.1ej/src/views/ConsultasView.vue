<script setup>
import TheWelcome from "../ components / TheWelcome .vueS"
import { ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'



</script>

<template>
  
    <h1>Bienvenidx</h1>
    <!--LA BARRA DE NAVEGACION QUE HAY JSUTO DESPUES DEL BIENVENIDOS DE LA CUAL NOS LLEVARA A LA VENTANA QUE CLICEMOS-->
    <nav class="menu">
      <RouterLink to="/">Home</RouterLink>
      <RouterLink to="/consultas">Consultas</RouterLink>
      <RouterLink to="/transacciones">Transacciones</RouterLink>
    </nav>

    <h2>Consultas</h2>
    <ul>
        <li></li>
    </ul>



    <h2> Lista de movimietos</h2>
    <ul>
        <li></li>
    </ul>
   
  
</template>


<style scoped>



</style>

