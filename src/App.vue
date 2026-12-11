<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
import IconInstagram from '~icons/ant-design/instagram-outline'
import IconYoutube from '~icons/ant-design/youtube-filled'
</script>

<template>
  <header>
    <nav>
      <RouterLink to="/">
        <img alt="Slow Potion logo" class="home-logo" src="@/assets/potion.png" width="50" height="50" />
      </RouterLink>
      <RouterLink to="/setlist">Setlist</RouterLink>
      <RouterLink to="/gallery">Gallery</RouterLink>
      <RouterLink to="/contact">Contact</RouterLink>
    </nav>
    <div class="social-media" target="_blank" rel="noopener">
      <a href="https://www.instagram.com/slowpotionband/">
        <icon-instagram class="icon" />
      </a>
      <a href="https://www.youtube.com/@SlowPotionBand" target="_blank" rel="noopener">
        <icon-youtube class="icon" />
      </a>
      
    </div>
  </header>

  <RouterView />

  <footer>
    <p>&copy; Slow Potion 2026</p>
  </footer>
</template>
 
<style scoped>
header {
  position: fixed;
  top: 0;
  left: 0;
  line-height: 1.5;
  max-height: 100vh;
  width: 100%;
  padding: 0.5rem 2rem 0.5rem 1rem;
  /* background-color: rgba(255, 255, 255, 0.248); */
  display: flex;
  justify-content: space-between;
}

nav {
  font-size: 24px;
  display: flex;
  align-items: center;
  gap: 2rem;
}

.home-logo {
  transform: rotate(340deg);
}

.social-media {
  display: flex;
  align-items: center;
  gap: 2rem;
}

.icon {
  font-size: 2em;
}

/* 
.logo {
  display: block;
  margin: 0 auto 2rem;
}

nav {
  width: 100%;
  font-size: 12px;
  text-align: center;
  margin-top: 2rem;
}

nav a.router-link-exact-active {
  color: var(--color-text);
}

nav a.router-link-exact-active:hover {
  background-color: transparent;
}

nav a {
  display: inline-block;
  padding: 0 1rem;
  border-left: 1px solid var(--color-border);
}

nav a:first-of-type {
  border: 0;
}

@media (min-width: 1024px) {
  header {
    display: flex;
    place-items: center;
    padding-right: calc(var(--section-gap) / 2);
    background-color: blue;
  }

  .logo {
    margin: 0 2rem 0 0;
  }

  header .wrapper {
    display: flex;
    place-items: flex-start;
    flex-wrap: wrap;
    background-color: red;
  }

  nav {
    text-align: left;
    margin-left: -1rem;
    font-size: 1rem;
    padding: 1rem 0;
    margin-top: 1rem;
    background-color: red;
  }
} */
</style>
