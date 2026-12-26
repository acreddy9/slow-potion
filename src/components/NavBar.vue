<script setup lang="ts">
import { RouterLink } from 'vue-router'
import router from '../router'
import IconMenuOutline from '~icons/basil/menu-outline'
import IconCancel from '~icons/fluent-mdl2/cancel'
import SocialMedia from './SocialMedia.vue'
import { ref, useTemplateRef, watch, onUnmounted } from 'vue'
import useClickOutside from '@/composables/useClickOutside'

const windowHeight = window.screen.availHeight

interface Tab {
  name: string,
  route: string
}

const tabs: Tab[] = router
  .getRoutes()
  // getRoutes() also returns the catch-all 404 route, which is registered
  // for fallback rendering only and must not show up as a navigation tab.
  .filter((route) => route.name !== 'not-found')
  .map((route) => {
    const name = route.name?.toString() ?? route.path
    return {
      name: name.charAt(0).toUpperCase() + name.slice(1),
      route: route.path,
    }
  })

const isSidebarVisible = ref(false)
const sidebar = useTemplateRef("sidebar")
const menuButton = useTemplateRef("menu-btn")

useClickOutside(sidebar, menuButton, () => {
  isSidebarVisible.value = false
})

// Lock page scrolling while the sidebar overlay is open.
// overflow: hidden on <html> stops wheel/keyboard scrolling and touch scrolling on Android.
// touchmove preventDefault() stops touch scrolling on iOS.
// Still allows scrolling when zoomed-in, but only the content that was visible at 100% zoom, nothing below.
const blockTouchScroll = (event: TouchEvent) => {
  if (event.touches.length > 1) return
  if (event.target instanceof Element && event.target.closest('.sidebar')) return
  event.preventDefault()
}

watch(isSidebarVisible, (open) => {
  document.documentElement.style.overflow = open ? 'hidden' : ''
  if (open) {
    document.addEventListener('touchmove', blockTouchScroll, { passive: false })
  } else {
    document.removeEventListener('touchmove', blockTouchScroll)
  }
})

onUnmounted(() => {
  document.documentElement.style.overflow = ''
  document.removeEventListener('touchmove', blockTouchScroll)
})
</script>

<template>
  <a
    ref="menu-btn"
    @click="isSidebarVisible = !isSidebarVisible"
  >
    <icon-menu-outline class="icon-btn menu-btn removed-on-desktop" :class="{ 'hidden': isSidebarVisible }" />
  </a>

  <!-- Mobile -->
  <Transition name="slide">
    <div ref="sidebar" class="sidebar removed-on-desktop" v-show="isSidebarVisible">
      <nav>
        <a class="cancel-link" @click="isSidebarVisible = !isSidebarVisible">
          <icon-cancel class="icon-btn cancel-btn removed-on-desktop" />
        </a>

        <li v-for="tab in tabs">
          <RouterLink
            @click="isSidebarVisible = !isSidebarVisible"
            :to="tab.route"
            class="tab"
          >
            <p class="tab-tap-highlight">{{ tab.name }}</p>
          </RouterLink>
        </li>
      </nav>
      <SocialMedia />
    </div>
  </Transition>
  
  <!-- Desktop -->
  <div class="top-bar removed-on-mobile">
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
.sidebar {
  position: absolute;
  z-index: 999;
  top: 0;
  left: 0;

  /* Fallback for older browsers */
  min-height: 100vh; 
  overflow-y: auto;

  height: 100dvh;

  width: 75vw;
  background-color: var(--translucent-black);
  backdrop-filter: blur(10px);
  padding: 1.5rem 2rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  border-radius: 0 1rem 1rem 0;
}

.cancel-link {
  position: absolute;
  top: 1.5rem;
  right: 1.5rem;
  display: flex;
}

.menu-btn {
  position: absolute;
  top: 1.5rem;
  left: 1.5rem;
}

.cancel-btn {
  font-size: 1rem;
}

/* Replaces the 2rem flex gap the old zero-height cancel anchor contributed
   before the first tab, keeping the tab list in the same position. */
.sidebar nav li:first-of-type {
  margin-top: 2rem;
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
  text-decoration: underline;
}

.tab-tap-highlight {
  width: 100%;
}

.slide-enter-from,
.slide-leave-to {
  transform: translateX(-20px);
}

.slide-enter-active {
  transition: all 0.2s ease-out;
}

.slide-leave-active {
  transition: all 0.2s cubic-bezier(1, 0.5, 0.8, 1);
}

.removed-on-mobile {
  display: none;
}

.hidden {
  visibility: hidden;
}

/* Desktop */
@media (min-width: 1024px) {
  .top-bar {
    /* position: absolute; */
    top: 0;
    left: 0;
    line-height: 1.5;
    width: 100%;
    padding: 1rem 2rem 1rem 1rem;
    display: flex;
    flex-direction: row;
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
    border: 1px solid transparent;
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
    text-decoration: none;
  }

  .logo {
    width: 3rem;
    height: 3rem;
    transform: rotate(340deg);
  }

  .logo:hover {
    transform: rotate(320deg);
  }

  .removed-on-desktop {
    display: none;
  }

}
</style>