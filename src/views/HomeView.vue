<script setup lang="ts">
</script>

<template>
  <main>
    <h1 class="fade-in-up">Slow Potion</h1>
    <div class="photos">
      <img src="@/assets/violin.jpg" width="40%" />
      <img src="@/assets/front-row.jpg" width="40%" />
      <img src="@/assets/still-into-you.jpg" width="40%" />
    </div>
    <div>
        <p class="bio">
            Come see our next show at Dayblock Brewing on January 15th!
        </p>
    </div>
    <p class="bio">
        Slow Potion is a five-piece cover band based in Minneapolis, Minnesota.
        Don't let our name fool you – we play upbeat songs you can't help but sing and dance along to!
        With rock, pop, indie, and funk hits spanning the '80s to present day, our set has something for everyone.
    </p>
    <br>
    <div class="rediscover">
        <h2 class="subtitle">Rediscover the hits</h2>
        <p>Our renditions put a tasteful spin on these beloved classics while retaining their iconic elements – keeping them fresh, yet recognizable</p>
    </div>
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
  color: var(--deep-pink);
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