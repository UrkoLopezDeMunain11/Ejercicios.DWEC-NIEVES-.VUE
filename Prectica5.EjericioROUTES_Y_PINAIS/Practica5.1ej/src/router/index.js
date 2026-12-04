import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import ConsultasView from '../views/ConsultasView.vue'
import TransaccionesView from '../views/TransaccionesView.vue'

// PARA LLAMAR A LAS VISTAS QUE TENEMOS EN EL EJERICICO, EN ESTE EJERCICIO TENEMOS 3 VENTAANAS , LA DE HOME QUE ES LA PRINCIPAL , Y LUEGO CINSUKTAS Q NOS MUETRARA LAS CONSULTAS Y TRANSACCIONES QUE NOS MUETSRARA LAS QUE HEMOS ECHO(DEPENDIENDO A CUAL LE DE ME LLEVARA A SU VENTANA QUE LE PERTENECE)
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/consultas',
      name: 'consultas',
      component: ConsultasView,
    },
    {
      path: '/transacciones',
      name: 'transacciones',
      component: TransaccionesView,
    },
  ],
})

export default router
