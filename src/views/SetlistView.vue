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
  <div class="setlist">
    <h1>Setlist</h1>
    <p>We cover a variety of pop, rock, and indie music and are always learning new songs to keep our setlist fresh. Here are some of the artists we have covered so far:</p>
    <p v-for="artist in artists">{{ artist }}</p>
  </div>
</template>

<style>
@media (min-width: 1024px) {
  .setlist {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
  }
}
</style>