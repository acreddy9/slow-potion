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
    <p>Photo credits: Sarah Lehnertz, Katie</p>
    <p>&copy; Slow Potion 2026</p>
  </footer>
</template>
