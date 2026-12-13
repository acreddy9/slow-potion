<script setup lang="ts">
import { ref } from 'vue'
import IconInstagram from '~icons/ant-design/instagram-outline'
import IconInstagramFilled from '~icons/ant-design/instagram-filled'
import IconYoutube from '~icons/ant-design/youtube-outline'
import IconYoutubeFilled from '~icons/ant-design/youtube-filled'

const isInstagramHovered = ref(false)
const isYoutubeHovered = ref(false)
</script>

<template>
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
</template>

<style scoped>
.social-media {
  display: flex;
  flex-direction: column;
  justify-content: space-evenly;
  gap: 2rem;
}

@media (min-width: 1024px) {
  .social-media {
    display: flex;
    flex-direction: row;
    align-items: center;
  }
}
</style>