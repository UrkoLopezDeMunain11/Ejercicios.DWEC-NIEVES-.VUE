<script setup>
// import {defineProps, emit};

// este no tieen nada dentro por lo cual no hay que imortarle nada
    defineProps({
        producto: {
            type: Object,
            required: true
    }
    })
</script>



<template>
    <div class="producto-item">
    <span>{{ producto.nombre }} — {{ producto.precio }}€ </span>
    <button @click="fAgregar">Agregar</button>
  </div>
  
</template>



<style scoped>
    .producto-item {
    border: 1px solid #e0e0e0;
    padding: 10px;
    margin-bottom: 5px;
    }
    .producto-item:last-child {
    margin-bottom: 0;
    }
</style>
