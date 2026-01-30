<script setup lang="ts">
defineProps<{
  habilidad: {
    name: string
    logo: string
    description: string
    nivel: string
  }
}>()
</script>

<template>
  <div class="p-card p-m-2">
    <img :src="habilidad.logo" alt="" width="60" />
    <h2>{{ habilidad.name }}</h2>
    <p>{{ habilidad.description }}</p>

    <p>Nivel: {{ habilidad.nivel }}</p>
  </div>
</template>
