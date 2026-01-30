import AboutMe from '@/components/AboutMe.vue'
import Skills from '@/components/Skills.vue'
import Contact from '@/components/Contact.vue'
import Error404View from '@/components/Error404View.vue'
import Expirience from '@/components/Expirience.vue'
import Projects from '@/components/Projects.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', component: AboutMe },
    { path: '/about', component: AboutMe },
    { path: '/skills', component: Skills },
    { path: '/experience', component: Expirience },
    { path: '/projects', component: Projects },
    { path: '/contact', component: Contact },
    { path: '/:pathMatch(.*)*', component: Error404View },
  ],
})

export default router
