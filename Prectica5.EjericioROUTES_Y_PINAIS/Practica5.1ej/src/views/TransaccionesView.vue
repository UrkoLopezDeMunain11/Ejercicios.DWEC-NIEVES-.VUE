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

    <h2>Seleccione la cuenta de la transaccion</h2>
    <ul>
        <li></li>
    </ul>

    <input v-model="tipoDestino" type="radio" /><label>A una de mis cuentas</label>
    <input v-model="tipoDestino" type="radio" /><label>A otra cuenta</label>





    <h2> Elige una cuenta de destino</h2>
    <ul>
        <li></li>
    </ul>


    <h2>Cantidad ha trnasferir:</h2>
    <input v-model="cantidad" type="number" />
    <button @click="terminarTransaccion">Terminar</button>

   
  
</template>


<style scoped>



</style>

