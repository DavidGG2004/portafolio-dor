<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import Menubar from 'primevue/menubar'

// Si no registraste Menubar globalmente en main.ts,
// puedes registrarlo localmente así (opcional en script setup):
// NOTE: si lo registras globalmente en main.ts, NO hace falta esto.

const router = useRouter()

type NavItem = {
  label: string
  icon?: string
  route?: string
}

const items = ref<NavItem[]>([
  { label: 'Sobre mí', icon: 'pi pi-user', route: '/about' },
  { label: 'Habilidades', icon: 'pi pi-pencil', route: '/skills' },
  { label: 'Experiencia', icon: 'pi pi-briefcase', route: '/experience' },
  { label: 'Proyectos', icon: 'pi pi-folder', route: '/projects' },
  { label: 'Contacto', icon: 'pi pi-envelope', route: '/contact' },
])

// Convertimos a MenuItem de PrimeVue con command para navegar con router
const menuModel = computed(() =>
  items.value.map((i) => ({
    label: i.label,
    icon: i.icon,
    command: () => {
      if (i.route) router.push(i.route)
    },
  })),
)
</script>

<template>
  <div class="container mx-auto p-4">
    <!-- Menubar recibe el model con los items y PrimeVue se encarga de renderizar -->
    <Menubar :model="menuModel" />
    <main class="mx-auto max-w-7xl p-4">
      <RouterView />
    </main>
  </div>
</template>

<style scoped>
/* estilos mínimos */
main {
  min-height: 70vh;
}
body {
  padding: 5%;
}
</style>
