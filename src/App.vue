<script setup lang="ts">
import { RouterView } from 'vue-router'
import NavBar from './components/NavBar.vue'
</script>

<template>
  <header>
    <NavBar />
  </header>

  <RouterView />

  <footer>
    <p>Photo credits: 
      <a href="https://www.instagram.com/lenscaplehnertz/" target="_blank" rel="noopener" class="photographer">
        Sarah Lehnertz
      </a>
    </p>
    <p>&copy; Slow Potion 2026</p>
  </footer>
</template>

<style scoped>
.photographer {
  text-decoration: underline;
}
</style>