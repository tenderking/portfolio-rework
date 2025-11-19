<template>
  <main class="about">
    <section class="about__header">
      <img id="profile-pic" :src="pic" alt="profile picture" />

      <div class="about__header-text">
        <h2 class="display">{{ about?.title }}</h2>
        <h3>{{ about?.catchphrase }}</h3>
        <p>
          {{ about?.description }}
        </p>
        <NuxtLink mail:to="about?.email" external>Coffee </NuxtLink>
      </div>
    </section>

    <section class="about__content">
      <div class="about__philosophy" v-if="about?.philosophy">
        <h2>My Philosophy</h2>
        <p>{{ about.philosophy }}</p>
      </div>

      <div class="about__passions" v-if="about?.passions">
        <h2>What Drives Me</h2>
        <div class="passions-grid">
          <div v-for="passion in about.passions" :key="passion.title" class="passion-card">
            <h3>{{ passion.title }}</h3>
            <p>{{ passion.description }}</p>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>

<script setup lang="ts">
import { useAsyncData } from '#imports';
import pic from "@/assets/old/outdoor-pic.jpg"
const title = ref('George Mushore | About')

useSeoMeta({
  title,
  description: () => `description: ${title.value}`
})
definePageMeta({ layout: "nav-and-footer", title: "About" })

// Use queryCollection instead of queryContent in v3
const { data: about } = await useAsyncData('about', () => 
  queryCollection('about').first()
)
</script>

<style lang="scss" scoped>
.about__header {
  border-bottom: 1px solid var(--color-neutral);
  padding-bottom: 2rem;

  /*nada */
  // display: flex;
  img {
    margin: auto;
    padding: 1em;
    width: 100%;
    border-radius: 2em;
  }

  &-text {
    padding: 1em;

    h2 {
      font-size: 2rem;
      background: -webkit-linear-gradient(
        315deg,
        var(--color-primary) 25%,
        var(--color-accent)
      );
      background-clip: border-box;
      background-clip: text;
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      font-weight: 900;

      margin-bottom: 1rem;
    }
  }
}

.about__content {
  margin-top: 3rem;

  h2 {
    font-size: 1.5rem;
    color: var(--color-primary);
    margin-bottom: 1rem;
  }

  .about__philosophy {
    margin-bottom: 3rem;
    p {
      font-size: 1.1rem;
      line-height: 1.6;
      color: var(--text);
    }
  }

  .passions-grid {
    display: grid;
    gap: 2rem;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  }

  .passion-card {
    background: var(--bg-secondary, #f5f5f5); /* Fallback if var not defined */
    padding: 1.5rem;
    border-radius: 1rem;
    transition: transform 0.2s ease;

    &:hover {
      transform: translateY(-5px);
    }

    h3 {
      font-size: 1.2rem;
      margin-bottom: 0.5rem;
      color: var(--text);
    }

    p {
      color: var(--text-soft);
      font-size: 0.95rem;
    }
  }
}

@media (min-width: 640px) {
  main {
    max-width: 1000px;
    margin: auto;

    .about__header {
      /*nada */
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 2em;

      img {
        max-width: 400px;
        margin: 0;
      }

      &-text {
        padding: 1em;
        h2,
        h3 {
          max-width: 40ch;
        }

        p {
          max-width: 50ch;
        }
      }
    }

    .about__content {
      /* No specific grid changes needed as auto-fit handles it, but maybe spacing */
    }
  }
}
</style>
