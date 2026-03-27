<script setup>
import { computed, onMounted, ref } from 'vue'
import { getSiteContent } from '../api'
import Timeline from '../components/Timeline.vue'

const siteContent = ref(null)
const aboutContent = computed(() => siteContent.value?.pages?.about || {})
const headerContent = computed(() => aboutContent.value.header || {})
const milestonesContent = computed(() => aboutContent.value.milestones || {})
const brandValuesContent = computed(() => aboutContent.value.brandValues || {})

onMounted(async () => {
  siteContent.value = await getSiteContent()
})
</script>

<template>
  <div class="about-page">
    <div class="page-header">
      <h1>{{ headerContent.titlePrefix }} <br/><span class="highlight-red">{{ headerContent.titleHighlight }}</span> {{ headerContent.titleSuffix }}</h1>
      <p>{{ headerContent.subtitle }}</p>
    </div>
    
    <Timeline v-if="aboutContent.timeline?.historyData?.length" :content="aboutContent.timeline" />

    <section class="milestone-section">
      <div class="container">
        <div class="section-copy">
          <span class="section-tag">{{ milestonesContent.kicker }}</span>
          <h2>{{ milestonesContent.title }}</h2>
          <p>{{ milestonesContent.desc }}</p>
        </div>

        <div class="milestone-grid">
          <article v-for="item in milestonesContent.cards || []" :key="item.label" class="milestone-card">
            <span class="milestone-label">{{ item.label }}</span>
            <strong class="milestone-value">{{ item.value }}</strong>
            <p>{{ item.desc }}</p>
          </article>
        </div>
      </div>
    </section>

    <section class="value-section">
      <div class="container value-panel">
        <div>
          <span class="section-tag">{{ brandValuesContent.kicker }}</span>
          <h2>{{ brandValuesContent.title }}</h2>
        </div>
        <div class="value-list">
          <div v-for="value in brandValuesContent.items || []" :key="value" class="value-item">{{ value }}</div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped lang="less">
@import '../assets/css/about.less';
</style>
