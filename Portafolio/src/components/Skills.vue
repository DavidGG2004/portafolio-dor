<script setup lang="ts">
import cv from '@/data/cv.json'
import TarjetaHabilidad from '@/components/TarjetaHabilidad.vue'
</script>

<template>
  <h1>Habilidades</h1>
  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
    <TarjetaHabilidad
      v-for="(habilidad, index) in cv.habilidades"
      :key="index"
      :habilidad="habilidad"
      class="mb-4"
    />
  </div>
</template>
