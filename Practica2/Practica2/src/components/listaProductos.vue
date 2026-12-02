<script setup>
import Producto from './producto.vue' // porque lista de productos tiene productos dentro como se puede ver en la foto
// import {defineProps, emit};


defineProps({
  productos: {
    type: Array,
    required: true
  }
})

</script>



<template>
    <div>
        <h2>Productos</h2>
        <div class="marco-productos">
        <Producto v-for="prod in productos" :key="prod.id" :producto="prod" @agregar="emit('agregar', $event)"/><!-- emit si que esta bien si que hemos dado-->
        </div>
    </div>
    
</template>



<style scoped>
    h2 {
    color: #2c3e50;
    font-weight: normal;
    }
    .marco-productos {
    border: 1px solid #ccc;
    padding: 5px;
    min-width: 220px;
    }
</style>
