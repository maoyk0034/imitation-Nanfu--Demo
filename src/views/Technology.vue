<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { getSiteContent } from '../api'

gsap.registerPlugin(ScrollTrigger)

const siteContent = ref(null)
const technologyContent = computed(() => siteContent.value?.pages?.technology || {})

const initAnimations = () => {
  gsap.from('.stat-number', {
    textContent: 0,
    duration: 2,
    ease: 'power1.out',
    snap: { textContent: 1 },
    stagger: 0.2,
    scrollTrigger: {
      trigger: '.factory-stats',
      start: 'top 80%'
    }
  })
  gsap.from('.feature-card', {
    y: 40,
    opacity: 0,
    duration: 0.8,
    stagger: 0.2,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.features-grid',
      start: 'top 80%'
    }
  })

  gsap.from('.process-card', {
    y: 36,
    opacity: 0,
    duration: 0.7,
    stagger: 0.12,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.process-grid',
      start: 'top 84%'
    }
  })
}

onMounted(async () => {
  siteContent.value = await getSiteContent()
  await nextTick()
  initAnimations()
})

onUnmounted(() => {
  ScrollTrigger.getAll().forEach(t => t.kill())
})
</script>

<template>
  <div class="technology-page">
    <section class="tech-hero">
      <div class="hero-content fade-in-up visible">
        <span class="kicker">{{ technologyContent.hero?.kicker }}</span>
        <h1 class="title">{{ technologyContent.hero?.titlePrefix }}<br /><span class="highlight-gold">{{ technologyContent.hero?.titleHighlight }}</span></h1>
        <p class="desc">{{ technologyContent.hero?.desc }}</p>
      </div>
      <div class="hero-bg-pattern"></div>
    </section>

    <section class="factory-stats">
      <div class="container">
        <div class="stat-main">
          <div class="stat-rank">{{ technologyContent.factory?.rank }}</div>
          <div class="stat-info">
            <h2>{{ technologyContent.factory?.title }}</h2>
            <p>{{ technologyContent.factory?.descPrefix }} <span class="highlight-red">{{ technologyContent.factory?.highlightValue }}</span> {{ technologyContent.factory?.descSuffix }}</p>
          </div>
        </div>

        <div class="quality-grid">
          <article v-for="item in technologyContent.qualityStats || []" :key="item.label" class="quality-card">
            <div class="quality-number">
              <span class="stat-number">{{ item.value }}</span>
              <span class="quality-suffix">{{ item.suffix }}</span>
            </div>
            <p>{{ item.label }}</p>
          </article>
        </div>
      </div>
    </section>

    <section class="core-features">
      <div class="container">
        <div class="features-grid">
          <div v-for="(item, index) in technologyContent.features || []" :key="item.title" class="feature-card">
            <div class="card-icon">
              <svg v-if="index === 0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>
              <svg v-else-if="index === 1" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
              <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>
            </div>
            <h3>{{ item.title }}</h3>
            <ul class="feature-list">
              <li v-for="feature in item.items" :key="feature">{{ feature }}</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section class="process-section">
      <div class="container">
        <div class="section-intro">
          <span class="kicker">{{ technologyContent.process?.kicker }}</span>
          <h2 class="title">{{ technologyContent.process?.title }}</h2>
          <p class="desc">{{ technologyContent.process?.desc }}</p>
        </div>

        <div class="process-grid">
          <article v-for="item in technologyContent.process?.cards || []" :key="item.title" class="process-card">
            <span class="process-meta">{{ item.meta }}</span>
            <h3>{{ item.title }}</h3>
            <p>{{ item.desc }}</p>
          </article>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped lang="less">
@import '../assets/css/technology.less';
</style>
