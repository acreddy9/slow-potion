<script setup lang="ts">
// Eagerly import every photo under assets/photos so Vite resolves their URLs
// at build time; new images are included automatically.
// The negated pattern skips files whose name ends in "cropped" (e.g. holding-hands-cropped.jpg).
const photoModules = import.meta.glob(
  [
    '../assets/photos/**/*.{jpg,jpeg,png,gif,webp,avif}',
    '!**/*cropped.{jpg,jpeg,png,gif,webp,avif}',
  ],
  {
    eager: true,
    import: 'default',
  },
) as Record<string, string>

const photos = Object.entries(photoModules)
  .sort(([pathA], [pathB]) => pathA.localeCompare(pathB))
  .map(([path, src]) => ({
    src,
    alt: (path.split('/').pop() ?? '').replace(/\.[^.]+$/, '').replace(/[-_]/g, ' '),
  }))
</script>

<template>
  <div class="page">
    <div class="page-header">
      <h1 class="title">Gallery</h1>
    </div>
    <div class="page-body">
      <div class="photo-grid">
        <img
          v-for="photo in photos"
          :key="photo.src"
          :src="photo.src"
          :alt="photo.alt"
          loading="lazy"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Masonry layout with CSS multi-columns: columns flow independently
   so photos of any aspect ratio stack tightly with no dead space.
*/
.photo-grid {
  column-count: 2;
  column-gap: 0.5rem;
}

.photo-grid img {
  display: block;
  width: 100%; /* height follows naturally, preserving aspect ratio */
  margin-bottom: 0.5rem;
  break-inside: avoid;
}

@media (min-width: 1024px) {
  .photo-grid {
    column-count: 3;
    column-gap: 1rem;
  }

  .photo-grid img {
    margin-bottom: 1rem;
  }
}
</style>
