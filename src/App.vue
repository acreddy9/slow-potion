<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
import IconMenuOutline from '~icons/basil/menu-outline'
import IconCancel from '~icons/fluent-mdl2/cancel'
import IconInstagram from '~icons/ant-design/instagram-outline'
import IconInstagramFilled from '~icons/ant-design/instagram-filled'
import IconYoutube from '~icons/ant-design/youtube-outline'
import IconYoutubeFilled from '~icons/ant-design/youtube-filled'
import { ref } from 'vue'

const isInstagramHovered = ref(false)
const isYoutubeHovered = ref(false)
const isSidebarMenuOpen = ref(false)
</script>

<template>
  <header>
    <a
      v-show="!isSidebarMenuOpen"
      @click="isSidebarMenuOpen = !isSidebarMenuOpen"
    >
      <icon-menu-outline class="icon-btn hide-on-desktop" />
    </a>
    <div class="menu" v-show="isSidebarMenuOpen">
      <nav>
        <a @click="isSidebarMenuOpen = !isSidebarMenuOpen">
          <icon-cancel class="cancel-btn hide-on-desktop" />
        </a>
        <RouterLink to="/">
          <img class="home-logo" alt="Slow Potion logo" src="@/assets/potion.png" width="50" height="50" />
        </RouterLink>
        <RouterLink class="tab" to="/setlist">Setlist</RouterLink>
        <RouterLink class="tab" to="/gallery">Gallery</RouterLink>
        <RouterLink class="tab" to="/contact">Contact</RouterLink>
      </nav>
      <div class="social-media">
        <a
          href="https://www.instagram.com/slowpotionband/" target="_blank" rel="noopener"
          @mouseenter="isInstagramHovered = true" 
          @mouseleave="isInstagramHovered = false"
        >
          <icon-instagram class="icon-btn" v-show="!isInstagramHovered" />
          <icon-instagram-filled class="icon-btn" v-show="isInstagramHovered" />
        </a>
        <a
          href="https://www.youtube.com/@SlowPotionBand" target="_blank" rel="noopener"
          @mouseenter="isYoutubeHovered = true" 
          @mouseleave="isYoutubeHovered = false"
        >
          <icon-youtube class="icon-btn" v-show="!isYoutubeHovered" />
          <icon-youtube-filled class="icon-btn" v-show="isYoutubeHovered" />
        </a>
      </div>
    </div>
  </header>

  <RouterView />

  <footer>
    <p>&copy; Slow Potion 2026</p>
  </footer>
</template>
 
<style scoped>
.menu {
  position: fixed;
  z-index: 999;
  top: 0;
  left: 0;
  height: 100vh;
  width: 75vw;
  background-color: var(--almost-opaque-black);
  backdrop-filter: blur(10px);
  padding: 1.5rem;
}

.cancel-btn {
  align-self: flex-end;
}

nav {
  display: flex;
  flex-direction: column;
  gap: 2rem;
  margin-bottom: 2rem;
}

.tab {
  font-size: 1.3rem;
  padding: 0.3rem 1rem;
}

.tab.router-link-exact-active {
  color: var(--deep-pink);
  font-weight: bold;
}

.social-media {
  display: flex;
  justify-content: space-evenly;
}

.icon-btn {
  font-size: 2em;
}

.icon-btn:hover {
  color: var(--deep-pink);
}

.home-logo {
  transform: rotate(340deg);
}

@media (min-width: 1024px) {
  .hide-on-desktop {
    display: none;
  }

  header {
    position: absolute;
    top: 0;
    left: 0;
    line-height: 1.5;
    max-height: 100vh;
    width: 100%;
    padding: 0.5rem 2rem 0.5rem 1rem;
    display: flex;
    justify-content: space-between;
  }

  nav {
    font-size: 1.5rem;
    display: flex;
    align-items: center;
    gap: 2rem;
  }

  .tab {
    padding: 0.3rem 1rem;
    border: 1px solid var(--white);
    border-radius: 30%;
  }

  .tab:hover {
    border-color: var(--deep-pink);
    background-color: var(--deep-pink);
  }

  .tab.router-link-exact-active {
    border-color: var(--deep-pink);
    background-color: var(--deep-pink);
  }

  .social-media {
    display: flex;
    align-items: center;
  }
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
