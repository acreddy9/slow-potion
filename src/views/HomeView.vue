<script setup lang="ts">
</script>

<template>
  <main>
    <h1 class="fade-in-up">Slow Potion</h1>
  </main>
</template>

<style scoped>
main {
  text-align: center;
}

h1 {
  font-size: 96px;
  text-align: center;
  font-family: "Nosifer", sans-serif;
}

@keyframes fadeInUp {
    from {
		opacity: 0;
		transform: translateY(20px);
	}
    to {
		opacity: 1;
		transform: translateY(0);
	}
}

.fade-in-up {
    animation: fadeInUp 1s ease-in;
}
</style>