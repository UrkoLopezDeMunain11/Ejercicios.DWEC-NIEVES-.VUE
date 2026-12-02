<script setup>
import { ref } from 'vue'
import ListaProductos from './listaProductos.vue';// porque tienda tiene dentro carro y lista de productos, como se puede ver en la foto
import Carro from './carro.vue'


const productos = ref([
    {id: 1 , nombre: "Teclado", precio:20 },
    {id: 1 , nombre: "Movil", precio:80},
    {id: 1 , nombre: "Ordenador", precio:120}
])

const carro = [];

const agregarAlCarrito = (producto) => {
    carro.values.push(carro.values.length + 1);
}

const actualizarUnidades = (unidades) =>{
    
}

const eliminarDelCarrito = (id) => {
  carro.value
}

</script>




<template>
    <div class="tienda">
    <h1>Tienda de informática EGIBIDE-ARRIAGA</h1>
    <div class="contenedor-principal">
      <ListaProductos :productos="productos" @agregar="agregarAlCarrito" />
      <Carro :carrito="carro" @actualizar-unidades="actualizarUnidades" @eliminar="eliminarDelCarrito" />
    </div>
  </div>
</template>



<style scoped>
    .tienda h1 {
    color: #2c3e50;
    font-weight: normal;
    }
    .contenedor-principal {
    display: flex;
    gap: 50px;
    align-items: flex-start;
    }
</style>
