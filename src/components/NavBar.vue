<script setup lang="ts">
import { RouterLink } from 'vue-router'
import router from '../router'
import IconMenuOutline from '~icons/basil/menu-outline'
import IconCancel from '~icons/fluent-mdl2/cancel'
import SocialMedia from './SocialMedia.vue'
import { ref } from 'vue'

const isSidebarVisible = ref(false)

interface Tab {
  name: string,
  route: string
}

const tabs: Tab[] = router.getRoutes().map((route) => {
  const name = route.name?.toString() ?? route.path
  return {
    name: name.charAt(0).toUpperCase() + name.slice(1),
    route: route.path,
  }
})
</script>

<template>
  <!-- Sidebar (mobile) -->
    <a
      @click="isSidebarVisible = !isSidebarVisible"
    >
      <icon-menu-outline class="icon-btn menu-btn hide-on-desktop" :class="{ 'icon-hidden': isSidebarVisible }" />
    </a>
    <Transition name="slide">
      <div class="sidebar" v-show="isSidebarVisible">
        <nav>
          <a @click="isSidebarVisible = !isSidebarVisible">
            <icon-cancel class="icon-btn cancel-btn hide-on-desktop" />
          </a>

          <li v-for="tab in tabs">
            <RouterLink
              class="tab"
              @click="isSidebarVisible = !isSidebarVisible"
              :to="tab.route"
            >
              {{ tab.name }}
            </RouterLink>
          </li>
        </nav>
        <SocialMedia />
      </div>
    </Transition>

    <!-- Top bar (desktop) -->
    <div class="top-bar hide-on-mobile">
      <nav>

        <li v-for="(tab, index) in tabs">
          <RouterLink
            v-if="index == 0"
            :to="tab.route"
          >
            <img class="logo" alt="Slow Potion logo" src="@/assets/potion.png" />
          </RouterLink>

          <RouterLink
            v-else
            class="tab"
            :to="tab.route"
          >
            {{ tab.name }}
          </RouterLink>
        </li>
      </nav>
      
      <SocialMedia />
    </div>
</template>

<style scoped>
.hide-on-mobile {
  display: none;
}

.icon-hidden {
  visibility: hidden;
}

.slide-enter-active {
  transition: all 0.2s ease-out;
}

.slide-leave-active {
  transition: all 0.2s cubic-bezier(1, 0.5, 0.8, 1);
}

.slide-enter-from,
.slide-leave-to {
  transform: translateX(-20px);
}

.sidebar {
  position: absolute;
  z-index: 999;
  top: 0;
  left: 0;
  height: 100vh;
  width: 75vw;
  background-color: var(--translucent-black);
  backdrop-filter: blur(10px);
  padding: 1.5rem 2rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.menu-btn {
  position: absolute;
  top: 1.5rem;
  left: 1.5rem;
}

.cancel-btn {
  position: absolute;
  top: 1.5rem;
  right: 1.5rem;
  font-size: 1rem;
}

nav {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.tab {
  font-size: 1.3rem;
}

.tab.router-link-exact-active {
  color: var(--deep-pink);
  font-weight: bold;
}

/* Desktop */
@media (min-width: 1024px) {
  .hide-on-desktop {
    display: none;
  }

  .top-bar {
    position: absolute;
    top: 0;
    left: 0;
    line-height: 1.5;
    max-height: 100vh;
    width: 100%;
    padding: 1rem 2rem 1rem 1rem;
    display: flex;
    justify-content: space-between;
  }

  nav {
    font-size: 1.5rem;
    display: flex;
    flex-direction: row;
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
    color: var(--white);
    font-weight: normal;
  }

  .logo {
    width: 3rem;
    height: 3rem;
    transform: rotate(340deg);
  }
}

/* 
nav a {
  display: inline-block;
  padding: 0 1rem;
  border-left: 1px solid var(--color-border);
}

nav a:first-of-type {
  border: 0;
}
} */
</style>