<script setup lang="ts">
import cv from '@/data/cv.json'
</script>

<template>
  <div class="p-grid">
    <div class="p-col-12 p-md-8">
      <img :src="cv.sobreMi.foto" alt="Foto perfil" class="border-circle" width="150" />
      <h1>{{ cv.sobreMi.nombre }}</h1>
      <h3>{{ cv.sobreMi.titulo }}</h3>
      <p>{{ cv.sobreMi.descripcion }}</p>
    </div>
  </div>
</template>
