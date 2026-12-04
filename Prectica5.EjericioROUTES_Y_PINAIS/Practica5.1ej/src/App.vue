<script setup>

  
  import { RouterLink, RouterView } from 'vue-router'

</script>

<template>
  <!--LOS ROUTERLINK A LAS VENTANAS QUE TENGO , EN ESTE CASO EN ESTE EJERICIO SERIAN ESTAS TRES, LAS QUE TENGO EN EL INDEX-->
  <header>
      <nav>
        <RouterLink to="/">Home</RouterLink>
        <RouterLink to="/consultas">Consultas</RouterLink>
        <RouterLink to="/transacciones">Transacciones</RouterLink>
      </nav>
  </header>

  <RouterView />
</template>

<style scoped>

  nav {
    text-align: left;
    margin-left: -1rem;
    font-size: 1rem;
    padding: 1rem 0;
    margin-top: 1rem;
   }

</style>
