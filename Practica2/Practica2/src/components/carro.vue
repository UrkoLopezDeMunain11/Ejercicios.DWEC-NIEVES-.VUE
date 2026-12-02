<script setup>
// import {defineProps, emit};
import ProductoCarro from './productoCarro.vue' // porque tieene productoCarro dentro suyo, como aparece en la foto

import { computed } from 'vue'


const props = defineProps({
  carrito: Array

})

// const emit 
// el iva
//const total = computed() =>
</script>



<template>
    <section class="carro">
        <h2>Carrito</h2>
        <div v-if="carrito.length === 0">
        El carrito está vacío.
        </div>
        <div v-else>
        <ProductoCarro v-for="item in carrito" :key="item.id" :item="item" @cambiar="emit('cambiar', $event)" @eliminar="emit('eliminar', $event)"/>
        <p class="total">Total: {{ total }} €</p>
        </div>
    </section>
  
</template>



<style scoped>
    h2 {
    color: #2c3e50;
    font-weight: normal;
    }
    .total {
    font-size: 1.2rem;
    color: #2c3e50;
    margin-top: 15px;
    }
</style>
