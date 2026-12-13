<script setup lang="ts">
</script>

<template>
  <main>
    <div class="landing">
      <h1 class="fade-in-up">Slow Potion</h1>
    </div>
    <div class="next-show">
        <h2 class="subtitle">Our next show is brewing...</h2>
        <p>
          Friday January 15 @ 7PM
          <br />
          Day Block Brewing
        </p>
        <p>with The Paramedics</p>
    </div>
    <div class="photos">
      <img src="@/assets/violin.jpg" width="40%" />
      <img src="@/assets/front-row.jpg" width="40%" />
      <img src="@/assets/still-into-you.jpg" width="40%" />
    </div>
    <p class="bio">
        Slow Potion is a five-piece cover band based in Minneapolis, Minnesota.
        Don't be fooled by our name – we play upbeat songs you can't help but sing and dance along to!
        With rock, pop, indie, and funk hits spanning the '80s to present day, our set has something for everyone.
    </p>
    <br>
    <div class="rediscover">
        <h2 class="subtitle">Rediscover the hits</h2>
        <p>We put a tasteful spin on beloved classics while retaining their iconic elements, keeping them fresh yet recognizable</p>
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

.landing {
  padding: 5rem;
}

.next-show {
  background-color: var(--translucent-black);
  color: var(--white);
  border-radius: 10%;
  padding: 2rem;
  margin-bottom: 5rem;
}

.photos {
  margin-bottom: 5rem;
}

.bio {
  margin-bottom: 5rem;
}

.rediscover {
  margin-bottom: 5rem;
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