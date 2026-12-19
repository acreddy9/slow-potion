<script setup lang="ts">
</script>

<template>
  <div class="page">
    <div class="page-header">
      <h1 class="title">Gallery</h1>
    </div>
    <div class="page-body">
      <div class="photo-grid">
        <img class="hide-on-mobile" src="@/assets/photos/violin.jpg" />
        <img src="@/assets/photos/front-row.jpg" />
        <img class="hide-on-mobile" src="@/assets/photos/still-into-you.jpg" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.photo-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
}

.photo-grid img {
  width: 100%;
}
</style>
