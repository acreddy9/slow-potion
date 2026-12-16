<script setup lang="ts">
// const photoPaths = 
</script>

<template>
  <div class="page">
    <div class="page-header">
      <h1 class="title">Gallery</h1>
    </div>
    <div class="page-body">
      <div class="photo-grid">
        <!-- <div v-for="photoPath in photoPaths"></div> -->
        <img class="hide-on-mobile" src="@/assets/photos/violin.jpg" width="40%" />
        <img src="@/assets/photos/front-row.jpg" width="40%" />
        <img class="hide-on-mobile" src="@/assets/photos/still-into-you.jpg" width="40%" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.photo-grid {
  align-self: center;
  display: grid;
  gap: 1rem;
  /* Center each photo in its row; without this the width="40%" images sit
     flush left in the full-width grid column instead of on the page axis. */
  justify-items: center;
}
</style>
