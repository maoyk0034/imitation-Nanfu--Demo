<script setup>
import { onMounted, ref } from 'vue';

const props = defineProps({
  year: String,
  title: String,
  align: {
    type: String,
    default: 'left' // 'left' or 'right'
  }
});

const itemRef = ref(null);

onMounted(() => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.2 });

  if (itemRef.value) {
    observer.observe(itemRef.value);
  }
});
</script>

<template>
  <div class="timeline-item fade-in-up" ref="itemRef" :class="[`align-${align}`]">
    <div class="timeline-dot"></div>
    <div class="timeline-content">
      <div class="year">{{ year }}</div>
      <p class="description">{{ title }}</p>
    </div>
  </div>
</template>

<style scoped>
.timeline-item {
  position: relative;
  width: 50%;
  padding: 2rem 3rem;
  margin-bottom: 2rem;
}

.align-left {
  left: 0;
  text-align: right;
  border-right: 2px solid rgba(255, 192, 0, 0.2);
}

.align-right {
  left: 50%;
  text-align: left;
  border-left: 2px solid rgba(255, 192, 0, 0.2);
}

.timeline-dot {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 20px;
  height: 20px;
  background-color: var(--color-bg-primary);
  border: 4px solid var(--color-brand-red);
  border-radius: 50%;
  z-index: 2;
  box-shadow: 0 0 15px rgba(227, 0, 27, 0.5);
  transition: all 0.3s ease;
}

.timeline-item:hover .timeline-dot {
  background-color: var(--color-brand-gold);
  border-color: var(--color-brand-gold);
  box-shadow: 0 0 20px rgba(255, 192, 0, 0.8);
  transform: translateY(-50%) scale(1.2);
}

.align-left .timeline-dot {
  right: -11px;
}

.align-right .timeline-dot {
  left: -11px;
}

.timeline-content {
  background: rgba(255, 255, 255, 0.03);
  padding: 2rem;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  transition: transform 0.3s ease, background 0.3s ease;
}

.timeline-item:hover .timeline-content {
  background: rgba(255, 255, 255, 0.06);
  transform: translateY(-5px);
  border-color: rgba(255, 192, 0, 0.3);
}

.year {
  font-family: 'Impact', 'Montserrat', sans-serif;
  font-size: 3.5rem;
  font-weight: 900;
  color: transparent;
  -webkit-text-stroke: 1px var(--color-brand-gold);
  margin-bottom: 1rem;
  line-height: 1;
  letter-spacing: 2px;
  transition: color 0.3s ease;
}

.timeline-item:hover .year {
  color: var(--color-brand-gold);
  -webkit-text-stroke: 0px;
  text-shadow: 0 0 20px rgba(255, 192, 0, 0.4);
}

.description {
  font-size: 1.1rem;
  color: var(--color-text-primary);
  line-height: 1.6;
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .timeline-item {
    width: 100%;
    left: 0;
    text-align: left;
    padding: 1.5rem 0 1.5rem 2.5rem;
  }
  
  .align-left, .align-right {
    border: none;
    border-left: 2px solid rgba(255, 192, 0, 0.2);
  }
  
  .timeline-dot {
    left: -11px;
    right: auto;
  }
  
  .year {
    font-size: 2.5rem;
  }
  
  .timeline-content {
    padding: 1.5rem;
  }
}
</style>
