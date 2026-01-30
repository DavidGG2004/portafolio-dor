<script setup lang="ts">
import cv from '@/data/cv.json'
import TarjetaProyecto from '@/components/TarjetaProyecto.vue'
</script>

<template>
  <h1>Proyectos</h1>
  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
    <TarjetaProyecto
      v-for="(proyecto, index) in cv.proyectos"
      :key="index"
      :proyecto="proyecto"
      class="mb-4"
    />
  </div>
</template>
