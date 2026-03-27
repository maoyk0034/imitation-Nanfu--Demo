<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import Hero from '../components/Hero.vue'
import { getSiteContent } from '../api'

gsap.registerPlugin(ScrollTrigger)

const siteContent = ref(null)

const homeContent = computed(() => siteContent.value?.pages?.home || {})
const overviewSection = computed(() => homeContent.value.overview || {})
const powerSection = computed(() => homeContent.value.power || {})
const applicationsSection = computed(() => homeContent.value.applications || {})
const familiesSection = computed(() => homeContent.value.productFamilies || {})
const trustSection = computed(() => homeContent.value.trust || {})
const bridgeSection = computed(() => homeContent.value.bridge || {})
const ctaSection = computed(() => homeContent.value.cta || {})

const initAnimations = () => {
  gsap.from('.overview-card', {
    y: 56,
    opacity: 0,
    duration: 0.9,
    stagger: 0.14,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.overview-grid',
      start: 'top 82%'
    }
  })

  gsap.from('.performance-chip', {
    y: 30,
    opacity: 0,
    duration: 0.7,
    stagger: 0.1,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: '.performance-strip',
      start: 'top 88%'
    }
  })

  const powerTimeline = gsap.timeline({
    scrollTrigger: {
      trigger: '.power-section',
      start: 'top 72%',
      end: 'bottom 34%',
      scrub: 1
    }
  })

  powerTimeline
    .to('.battery-shell', {
      y: -32,
      rotate: -8,
      scale: 1.05,
      ease: 'none'
    }, 0)
    .to('.battery-energy', {
      height: '86%',
      ease: 'none'
    }, 0)
    .to('.energy-ring', {
      scale: 1.16,
      opacity: 0.95,
      ease: 'none'
    }, 0)
    .to('.power-copy-card', {
      y: 0,
      opacity: 1,
      stagger: 0.16,
      duration: 0.8
    }, 0.12)

  gsap.from('.application-pill', {
    y: 32,
    opacity: 0,
    duration: 0.7,
    stagger: 0.08,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: '.application-grid',
      start: 'top 84%'
    }
  })

  gsap.from('.cta-panel', {
    y: 40,
    opacity: 0,
    duration: 0.9,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.cta-section',
      start: 'top 82%'
    }
  })

  gsap.from('.family-card', {
    y: 40,
    opacity: 0,
    duration: 0.75,
    stagger: 0.12,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.family-grid',
      start: 'top 84%'
    }
  })

  gsap.from('.signal-card', {
    y: 28,
    opacity: 0,
    duration: 0.65,
    stagger: 0.1,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: '.trust-grid',
      start: 'top 84%'
    }
  })

  gsap.from('.bridge-card', {
    y: 34,
    opacity: 0,
    duration: 0.72,
    stagger: 0.1,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.home-bridge-grid',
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
  ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
})
</script>

<template>
  <div class="home-page">
    <Hero :content="homeContent.hero || {}" />

    <section class="overview-section">
      <div class="section-shell">
        <div class="section-heading">
          <span class="section-kicker">{{ overviewSection.kicker }}</span>
          <h2 class="section-title">{{ overviewSection.title }}</h2>
          <p class="section-desc">{{ overviewSection.desc }}</p>
        </div>

        <div class="overview-grid">
          <article v-for="item in overviewSection.cards || []" :key="item.year" class="overview-card">
            <span class="overview-year">{{ item.year }}</span>
            <h3>{{ item.title }}</h3>
            <p>{{ item.desc }}</p>
          </article>
        </div>
      </div>
    </section>

    <section class="performance-strip">
      <div class="section-shell performance-strip-inner">
        <div v-for="item in homeContent.performanceChips || []" :key="item" class="performance-chip">{{ item }}</div>
      </div>
    </section>

    <section class="power-section">
      <div class="section-shell power-layout">
        <div class="power-intro">
          <span class="section-kicker">{{ powerSection.kicker }}</span>
          <h2 class="section-title">{{ powerSection.title }}</h2>
          <p class="section-desc">{{ powerSection.desc }}</p>
          <router-link :to="powerSection.action?.to || '/products'" class="primary-link">
            {{ powerSection.action?.text }}
          </router-link>
        </div>

        <div class="battery-stage">
          <div class="energy-ring"></div>
          <div class="battery-shell">
            <div class="battery-cap"></div>
            <div class="battery-body">
              <div class="battery-energy"></div>
              <div class="battery-band battery-band-top"></div>
              <div class="battery-band battery-band-main"></div>
              <div class="battery-mark">NANFU</div>
            </div>
          </div>
          <div class="battery-shadow"></div>
        </div>

        <div class="power-copy">
          <article v-for="item in powerSection.cards || []" :key="item.index" class="power-copy-card">
            <span class="copy-index">{{ item.index }}</span>
            <h3>{{ item.title }}</h3>
            <p>{{ item.desc }}</p>
          </article>
        </div>
      </div>
    </section>

    <section class="application-section">
      <div class="section-shell">
        <div class="section-heading compact">
          <span class="section-kicker">{{ applicationsSection.kicker }}</span>
          <h2 class="section-title">{{ applicationsSection.title }}</h2>
          <p class="section-desc">{{ applicationsSection.desc }}</p>
        </div>

        <div class="application-grid">
          <div v-for="item in applicationsSection.items || []" :key="item" class="application-pill">{{ item }}</div>
        </div>
      </div>
    </section>

    <section class="family-section">
      <div class="section-shell">
        <div class="section-heading">
          <span class="section-kicker">{{ familiesSection.kicker }}</span>
          <h2 class="section-title">{{ familiesSection.title }}</h2>
          <p class="section-desc">{{ familiesSection.desc }}</p>
        </div>

        <div class="family-grid">
          <article v-for="family in familiesSection.cards || []" :key="family.brand" class="family-card">
            <span class="family-brand">{{ family.brand }}</span>
            <h3>{{ family.title }}</h3>
            <p>{{ family.desc }}</p>
            <div class="family-tags">
              <span v-for="tag in family.tags" :key="tag" class="family-tag">{{ tag }}</span>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section class="trust-section">
      <div class="section-shell">
        <div class="section-heading compact">
          <span class="section-kicker">{{ trustSection.kicker }}</span>
          <h2 class="section-title">{{ trustSection.title }}</h2>
          <p class="section-desc">{{ trustSection.desc }}</p>
        </div>

        <div class="trust-grid">
          <article v-for="signal in trustSection.cards || []" :key="signal.label" class="signal-card">
            <span class="signal-label">{{ signal.label }}</span>
            <strong class="signal-value">{{ signal.value }}</strong>
            <p>{{ signal.note }}</p>
          </article>
        </div>
      </div>
    </section>

    <section class="home-bridge-section">
      <div class="section-shell">
        <div class="section-heading compact">
          <span class="section-kicker">{{ bridgeSection.kicker }}</span>
          <h2 class="section-title">{{ bridgeSection.title }}</h2>
          <p class="section-desc">{{ bridgeSection.desc }}</p>
        </div>

        <div class="home-bridge-grid">
          <article v-for="item in bridgeSection.cards || []" :key="item.title" class="bridge-card">
            <span class="bridge-kicker">{{ item.kicker }}</span>
            <h3>{{ item.title }}</h3>
            <p>{{ item.desc }}</p>
            <router-link :to="item.to" class="bridge-link">{{ item.action }}</router-link>
          </article>
        </div>
      </div>
    </section>

    <section class="cta-section">
      <div class="section-shell">
        <div class="cta-panel">
          <span class="section-kicker">{{ ctaSection.kicker }}</span>
          <h2 class="section-title">{{ ctaSection.title }}</h2>
          <p class="section-desc">{{ ctaSection.desc }}</p>
          <div class="cta-actions">
            <router-link
              :to="ctaSection.actions?.[0]?.to || '/about'"
              class="primary-link"
            >
              {{ ctaSection.actions?.[0]?.text }}
            </router-link>
            <router-link
              :to="ctaSection.actions?.[1]?.to || '/technology'"
              class="secondary-link"
            >
              {{ ctaSection.actions?.[1]?.text }}
            </router-link>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped lang="less">
@import '../assets/css/home.less';
</style>
