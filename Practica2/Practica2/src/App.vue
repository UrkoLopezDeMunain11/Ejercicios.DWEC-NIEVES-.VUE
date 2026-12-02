<!--Primera parte-->
  <!--import, funciones, compoud, operaciones...-->
<script setup>

import ListaProductos from './listaProductos.vue';// porque tienda tiene dentro carro y lista de productos, como se puede ver en la foto
import Carro from './carro.vue'

const productos = ref([
    {id: 1 , nombre: "Teclado", precio:20 },
    {id: 1 , nombre: "Movil", precio:80},
    {id: 1 , nombre: "Ordenador", precio:120}
])

const carro = reactive([]);

const iva = ref();
provide("iva",iva);

function fAgregar(producto){
  if(existe){

  }else{

  }
}

function fCambiar(object){
  if(existe){

  }else{
    
  }
}

function fEliminar(id){
  //echo por nieves
  const i = carrito.findIndex(p => p.id === id)
  carrito.splice(i,1)
}

</script>

<!--Segunda parte-->
  <!--lo que se va a ver cuando habras la pagina-->
<template>
   <div>
    <h1>Tienda de informática EGIBIDE-ARRIAGA</h1>
    <ListaProductos :productos="productos" @agregar="fAgergar" />
    <Carro :carrito="carro" @cambiar="fCambiar" @eliminar="fEliminar" />
  </div>
</template>

<!--Tercera parte-->
  <!--css para darle estilo a la pagina, a la de este apartado-->
<style>
body {
  font-family: Arial, sans-serif;
  padding: 20px;
}
</style>