<script setup lang="ts">
</script>

<template>
  <main>
    <div class="landing">
      <Transition name="fade-in-up" appear>
        <h1 class="title home-title">Slow Potion</h1>
      </Transition>
      <Transition name="fade-in-rotate" appear>
        <img class="logo hide-on-desktop" alt="Slow Potion logo" src="@/assets/potion.png" />
      </Transition>
    </div>
    <div class="next-show">
      <!-- TODO: svg of a cauldron? -->
      <h2 class="subtitle">A show is<br />brewing...</h2>

      <!-- TODO: post-it note with a pin? -->
      <div class="next-show-details-card">
        <p class="next-show-details-important">
          Saturday March 20
          <br />
          The Terminal Bar
        </p>
        <!-- <p class="next-show-details">with The Paramedics</p> -->
      </div>
    </div>
    <div class="photos">
      <img src="@/assets/photos/11-13-26/front-row.jpg" style="grid-area: photo-1" />
      <img class="frame hide-on-mobile" style="grid-area: photo-2" src="@/assets/photos/11-13-26/violin.jpg" />
      <img class="hide-on-mobile" style="grid-area: photo-3" src="@/assets/photos/11-13-26/holding-hands-cropped.jpg" />
      <div class="bio-card" style="grid-area: bio">
        <p class="bio">
          Slow Potion is a five-piece cover band based in Minneapolis, Minnesota.
          Don't be fooled by our name – we play upbeat songs you can't help but sing and dance along to!
          <br />
          With rock, pop, indie, and funk hits spanning the '80s to present day, our set has something for everyone.
        </p>
      </div>
    </div>

    <div class="rediscover">
      <!-- TODO: svg of a record disc? -->
      <h2 class="subtitle">
        Rediscover<br class="removed-when-subtitle-one-line" /> the hits
      </h2>
      <p>We put a tasteful spin on beloved classics while retaining their iconic elements, keeping them fresh yet recognizable</p>
    </div>
  </main>
</template>

<style scoped>
.hide-on-mobile {
  display: none;
}

main {
  text-align: center;
}

.home-title {
  font-size: 4rem;
}

.logo {
  width: 6rem;
  height: 6rem;
  transform: rotate(340deg);
}

.landing {
  padding: 5rem;
  height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 3rem;

  /* Offsets #app padding so the content can be vertically centered */
  margin-top: -2rem;
}

.next-show {
  background-color: var(--deep-pink);
  color: var(--white);
  padding: 5rem 2rem;
  width: 100vw;
  margin-inline: -2rem;
  margin-left: calc(50% - 50vw);
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.next-show-details-card {
  background-color: var(--translucent-black);
  padding: 1rem;
  border-radius: 1rem;
}

.next-show-details, .next-show-details-important {
  text-align: left;
}

.next-show-details-important {
  font-size: 1.2rem;
  font-weight: bold;
}

.photos {
  margin-bottom: 5rem;
  /* Negative margins cancel the 2rem padding #app sets in main.css,
     so this wrapper reaches the viewport edges. */
  margin-inline: -2rem;
}

/* Full-bleed photos: fill the widened .photos wrapper. */
.photos img {
  display: block;
  width: 100%;
}

.bio-card {
  margin-bottom: 5rem;
}

.rediscover {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 5rem;
  padding: 1rem;
  border-radius: 2rem;
  border: 1px solid var(--light-pink);
}

.fade-in-up-enter-from {
  opacity: 0;
  transform: translateY(20px);
}

.fade-in-up-enter-active {
  transition: all 5s ease-out;
}

.fade-in-rotate-enter-from {
  opacity: 0;
  transform: rotate(360deg);
}

.fade-in-rotate-enter-active {
  transition: all 5s ease-out;
}

@media (min-width: 464px) {
  .removed-when-subtitle-one-line {
    display: none;
  }
}

@media (min-width: 1024px) {
  /* .landing {
    background-image: url("@/assets/purple-fluid.mp4");
  } */

  .title {
    font-size: 7rem;
  }

  .subtitle {
    font-size: 56px;
  }

  .next-show {
    flex-direction: row;
    padding: 5rem;
    justify-content: center;
    gap: 10rem;
  }

  .bio-card {
    background-color: var(--translucent-black);
    padding: 1rem;
    border-radius: 1rem;
  }

  /* .photos {
    display: grid;
    grid-template-columns: 7fr 3fr;
    grid-template-areas:
    "photo-1 photo-2"
    "photo-1 photo-3"
    "bio photo-3";
  } */

  /* .photos img {
    display: inline-block;
    width: 30vw;
    border: 20px solid;
    border-color: var(--light-pink);
    border-radius: 1rem;
    border-image-source: url('/dist/assets/potion-VhJajCEl.png');
    border-image-slice: 1;
  } */

  .hide-on-desktop {
    display: none;
  }

}
</style>