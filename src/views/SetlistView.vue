<script setup lang="ts">
const artists = [
    "Bruno Mars",
    "Clean Bandit",
    "Declan McKenna",
    "Fall Out Boy",
    "Katy Perry",
    "Lucy Dacus",
    "Maroon 5",
    "MGMT",
    "Michael Jackson",
    "No Doubt",
    "Olivia Rodrigo",
    "Paramore",
    "Radiohead",
    "Slightly Stoopid",
    "Stevie Wonder",
    "Tame Impala",
    "Tears for Fears",
    "The Backseat Lovers",
    "The Cranberries",
    "The Cure",
    "The Killers",
    "WALK THE MOON"
]
</script>

<template>
  <div class="page">
    <div class="page-header">
      <h1 class="title">Setlist</h1>
    </div>
    <div class="page-body">
      <p>We cover a variety of pop, rock, and indie music and are always learning new songs to keep our setlist fresh. Here are some of the artists we have covered so far:</p>
      <div class="artist-list">
        <div v-for="artist in artists" class="artist">
          {{ artist }}
        </div>
      </div>
    </div>
  </div>
</template>

<style>
.artist-list {
  margin-top: 3rem;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1rem;
  padding: 2rem;
  background-color: var(--translucent-black);
  border-radius: 1rem;
}

.artist {
  width: 10rem;
  text-align: center;
}
</style>