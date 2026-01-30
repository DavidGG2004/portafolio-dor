<script setup lang="ts">
/// <reference types="../../node_modules/.vue-global-types/vue_3.5_0.d.ts" />
import type { CardBase } from '@/interfaces/Card.ts'
import { RouterLink } from 'vue-router'

defineProps<{
  proyecto: CardBase
}>()
</script>

<template>
  <div class="p-card p-m-2">
    <div class="p-card-title">
      <h2>{{ proyecto.title }}</h2>
    </div>
    <div class="p-card-content">
      <p>{{ proyecto.description }}</p>
      <RouterLink :to="proyecto.route!">Ver proyecto</RouterLink>
      <!-- <a :href="" target="_blank" rel="nooper noreferrer"></a> -->
    </div>
  </div>
</template>
