<script setup lang="ts">
import cv from '@/data/cv.json'
import Button from 'primevue/button'
</script>

<template>
  <div>
    <h2>Experiencia</h2>

    <div v-for="(exp, index) in cv.experiencia" :key="index">
      <h4>{{ exp.puesto }} - {{ exp.empresa }}</h4>
      <small>{{ exp.fecha }}</small>
      <p>{{ exp.descripcion }}</p>
    </div>

    <a href="/cv.pdf" download>
      <Button label="Descargar CV en PDF" icon="pi pi-download" />
    </a>

    <p>Email de contacto: {{ cv.contacto.email }}</p>
  </div>
</template>
