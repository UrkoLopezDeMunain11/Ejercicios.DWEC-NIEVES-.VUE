import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useClientesStore = defineStore('clientes', () => {
  // Array de clientes
  const clientes = ref([
    { id: 'user1', password: '123' },
    { id: 'user2', password: '456' }
  ])

  // Cliente que ha iniciado sesión (null si no hay nadie)
  const clienteActual = ref(null) // sera null al pricnipio orque de momento nadie ha iniciado sesion entonces hasta que alguine no inicie no cambiara de null

  // Validar usuario y contraseña, la funcion que se ejecuta cuando le das al boton de iniciar sesion
  function login(id, password) {
    // recorre el array de clientes para encontrarlo, fin es como el for , recorre todo el array
    const encontrado = clientes.value.find(
      (c) => c.id === id && c.password === password
    )
    if (encontrado) {// si lo encuentra pues lo guarda en clienteActual
      clienteActual.value = encontrado
      return true
    }
    return false // en caso de no encontrarlo
  }

  return {// para que me muestre lo que hay dentro de ese array porque es privado y para sacarlo hace flata esto, es necesario pra usarlo fuera de aui como en homeview, consultasview, transaccionesview
    clientes,
    clienteActual,
    login
  }
})