<script setup>
import { computed, onMounted, ref } from 'vue';

const props = defineProps({
  content: {
    type: Object,
    default: () => ({})
  }
});

const historyData = computed(() => props.content.historyData || []);
const stageSummary = computed(() => props.content.stageSummary || []);

const timelineRef = ref(null);

onMounted(() => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });

  const items = timelineRef.value.querySelectorAll('.timeline-item-wrapper');
  items.forEach(item => observer.observe(item));
});
</script>

<template>
  <section class="timeline-section" id="timeline">
    <div class="timeline-header fade-in-up" ref="timelineRef">
      <span class="timeline-kicker">{{ content.kicker }}</span>
      <h2>{{ content.titlePrefix }} <span class="highlight-gold">{{ content.titleHighlight }}</span></h2>
      <p class="timeline-desc">{{ content.desc }}</p>
    </div>

    <div class="timeline-stage-grid">
      <article v-for="item in stageSummary" :key="item.title" class="stage-card fade-in-up">
        <h3>{{ item.title }}</h3>
        <p>{{ item.desc }}</p>
      </article>
    </div>
    
    <div class="timeline-container" ref="timelineRef">
      <div class="timeline-line"></div>
      <div 
        v-for="(item, index) in historyData" 
        :key="item.year"
        class="timeline-item-wrapper fade-in-up"
        :class="index % 2 === 0 ? 'left' : 'right'"
      >
        <div class="timeline-dot"></div>
        <div class="timeline-content">
          <span class="timeline-label">{{ item.label }}</span>
          <div class="year">{{ item.year }}</div>
          <h3 class="timeline-title">{{ item.title }}</h3>
          <p class="description">{{ item.description }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.timeline-section {
  padding: 8rem 5%;
  background-color: var(--color-bg-primary);
  position: relative;
  overflow: hidden;
}

.timeline-header {
  text-align: center;
  max-width: 880px;
  margin: 0 auto 3rem;
}

.timeline-header h2 {
  font-size: clamp(2rem, 4vw, 3.5rem);
  text-transform: uppercase;
  letter-spacing: 2px;
}

.timeline-kicker {
  display: inline-flex;
  align-items: center;
  min-height: 34px;
  padding: 0 0.9rem;
  border-radius: 999px;
  border: 1px solid rgba(255, 192, 0, 0.18);
  color: var(--color-brand-gold);
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.timeline-desc {
  margin-top: 1.2rem;
  color: var(--color-text-secondary);
  line-height: 1.85;
}

.highlight-gold {
  color: var(--color-brand-gold);
}

.timeline-stage-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
  max-width: 1200px;
  margin: 0 auto 3.5rem;
}

.stage-card {
  padding: 1.4rem 1.5rem;
  border-radius: 22px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0.04), rgba(255, 255, 255, 0.02)),
    linear-gradient(140deg, rgba(227, 0, 27, 0.1), transparent 48%);
  box-shadow: 0 20px 48px rgba(0, 0, 0, 0.24);
}

.stage-card h3 {
  margin-bottom: 0.75rem;
  font-size: 1.18rem;
}

.stage-card p {
  color: var(--color-text-secondary);
  line-height: 1.75;
}

.timeline-container {
  position: relative;
  max-width: 1200px;
  margin: 0 auto;
}

/* Central Line */
.timeline-line {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 50%;
  width: 2px;
  background: linear-gradient(to bottom, rgba(255, 192, 0, 0) 0%, rgba(255, 192, 0, 0.3) 10%, rgba(227, 0, 27, 0.5) 50%, rgba(255, 192, 0, 0.3) 90%, rgba(255, 192, 0, 0) 100%);
  transform: translateX(-50%);
  z-index: 1;
}

.timeline-item-wrapper {
  position: relative;
  width: 50%;
  padding: 0 4rem 4rem 4rem;
  z-index: 2;
}

.timeline-item-wrapper.left {
  left: 0;
  text-align: right;
}

.timeline-item-wrapper.right {
  left: 50%;
  text-align: left;
}

.timeline-dot {
  position: absolute;
  top: 0;
  width: 24px;
  height: 24px;
  background-color: var(--color-bg-primary);
  border: 4px solid var(--color-brand-red);
  border-radius: 50%;
  box-shadow: 0 0 15px rgba(227, 0, 27, 0.6);
  transition: all 0.4s ease;
  z-index: 3;
}

.timeline-item-wrapper.left .timeline-dot {
  right: -12px;
}

.timeline-item-wrapper.right .timeline-dot {
  left: -12px;
}

.timeline-item-wrapper:hover .timeline-dot {
  background-color: var(--color-brand-gold);
  border-color: var(--color-brand-gold);
  box-shadow: 0 0 25px rgba(255, 192, 0, 0.8);
  transform: scale(1.3);
}

.timeline-content {
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0.045), rgba(255, 255, 255, 0.02)),
    linear-gradient(140deg, rgba(227, 0, 27, 0.08), transparent 44%);
  padding: 2.5rem;
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(10px);
  transition: transform 0.4s ease, background 0.4s ease, border-color 0.4s ease;
  margin-top: -2.5rem;
  box-shadow: 0 24px 56px rgba(0, 0, 0, 0.24);
}

.timeline-item-wrapper:hover .timeline-content {
  background: rgba(255, 255, 255, 0.04);
  transform: translateY(-5px);
  border-color: rgba(255, 192, 0, 0.3);
}

.timeline-label {
  display: inline-flex;
  align-items: center;
  min-height: 32px;
  padding: 0 0.85rem;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.06);
  color: var(--color-brand-gold);
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.year {
  font-family: 'Impact', 'Montserrat', sans-serif;
  font-size: 4rem;
  color: transparent;
  -webkit-text-stroke: 1px var(--color-brand-gold);
  margin: 1rem 0 0.9rem;
  line-height: 1;
  letter-spacing: 2px;
  transition: all 0.4s ease;
}

.timeline-item-wrapper:hover .year {
  color: var(--color-brand-gold);
  -webkit-text-stroke: 0px;
  text-shadow: 0 0 25px rgba(255, 192, 0, 0.5);
}

.timeline-title {
  margin-bottom: 0.8rem;
  font-size: 1.28rem;
  line-height: 1.45;
  color: var(--color-text-primary);
}

.description {
  font-size: 1rem;
  color: var(--color-text-secondary);
  line-height: 1.8;
}

@media (max-width: 900px) {
  .timeline-stage-grid {
    grid-template-columns: 1fr;
  }

  .timeline-line {
    left: 30px;
  }
  
  .timeline-item-wrapper {
    width: 100%;
    left: 0 !important;
    text-align: left !important;
    padding: 0 0 4rem 6rem !important;
  }
  
  .timeline-dot {
    left: 18px !important;
    right: auto !important;
  }
  
  .timeline-content {
    margin-top: -1.5rem;
  }
}
</style>
