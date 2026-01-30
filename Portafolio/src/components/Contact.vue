<script setup lang="ts">
import { ref } from 'vue'
import Button from 'primevue/button'
import Textarea from 'primevue/textarea'
import InputText from 'primevue/inputtext'

const nombre = ref('')
const email = ref('')
const mensaje = ref('')

const enviar = () => {
  console.log(nombre.value, email.value, mensaje.value)
  alert('Mensaje enviado (simulado)')
}
</script>

<template>
  <h2>¿Quieres contactar conmigo?</h2>
  <div class="p-fluid p-formgrid p-grid">
    <div class="p-field p-col-12">
      <InputText v-model="nombre" placeholder="Nombre" />
    </div>
    <div class="p-field p-col-12">
      <InputText v-model="email" placeholder="Email" />
    </div>
    <div class="p-field p-col-12">
      <Textarea v-model="mensaje" rows="5" placeholder="Mensaje" />
    </div>
    <Button label="Enviar" @click="enviar" />
  </div>
</template>
