<script setup>
import TheWelcome from "../ components / TheWelcome .vueS"
import { ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'

const iniciarSesion = () => {

}

</script>

<template>
  <main>

    <!--EL FORMULARIO LOS INPUT QUE HAY QUE RELLENAR CON SU BOTON-->
    <label>Identificador</label>
    <input v-model="idInput" type="text" />
        
   
    <label>Contraseña</label>
    <input v-model="passInput" type="password" />

    <button @click="iniciarSesion">Iniciar sesion</button>


   <!--LA BARRA DE NAVEGACION QUE HAY JSUTO DESPUES DEL BOTON INICIAR SESION DE LA CUAL NOS LLEVARA A LA VENTANA QUE CLIKEMOS-->
    <nav class="menu">
        <RouterLink to="/">Home</RouterLink>
        <RouterLink to="/consultas">Consultas</RouterLink>
        <RouterLink to="/transacciones">Transacciones</RouterLink>
    </nav>

    <!--HAY QUE VALIDAR QUE LO QUE HE METIDO EN LAS CAJAS DE TEXTO ESTAN BIEN Y EXISTE EN EL ARRAY QUE HE CREADO  YO Y LUEGO CONSUKTAS Y TRNASACIIONES NO PUEDN APARECER HASTA HABER INICIADO SESION.
    AL PRINCIO SOLO LAS CJAS DE ETXO CON HOME Y AL INICAR SESION BIENVENIDO Y ABJAO CON LAS TRES COSAS HOME CONSULTAS Y TRANSACIONES LAS CAJAS DE TEXTO YA NO-->

     <!--LA IMAGEN QUE HAY HA LA DERECHA-->
    <img src="anuncios.png" alt="Anuncios del banco" />
   
  </main>
</template>


<style scoped>

  

</style>

