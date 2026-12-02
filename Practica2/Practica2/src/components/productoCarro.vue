<script setup>
// import {defineProps, emit....};

// este no tiene nadad dentro por lo cual no necestita import de nada
const props = defineProps({
  item: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['actualizar-unidades', 'eliminar'])

const onCantidadChange = (event) => {
  const nuevasUnidades = parseInt(event.target.value, 10)
  if (!isNaN(nuevasUnidades)) {
    emit('actualizar-unidades', { id: props.item.id, unidades: nuevasUnidades })
  }
}
</script>

<template>
  <div class="producto-carro">
    <span>{{ item.nombre }} — {{ item.precio }}€ </span>
    <input
      type="number"
      v-model="producto.cantidad"
      @change="emit ()" 
      :value="item.unidades"
      @input="onCantidadChange"
    />
    <button @click="emit('eliminar', item.id)">Eliminar</button>
  </div>
</template>

<style scoped>
.producto-carro {
  margin-bottom: 10px;
  display: flex;
  align-items: center;
  gap: 6px;
}
input {
  width: 180px;
  padding: 3px;
}
</style>