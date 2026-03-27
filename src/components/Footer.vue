<script setup>
import { computed, onMounted, ref } from 'vue'
import { getSiteContent } from '../api'

const siteContent = ref(null)
const footerContent = computed(() => siteContent.value?.site?.footer || {})

onMounted(() => {
  getSiteContent().then((content) => {
    siteContent.value = content
  })
})
</script>

<template>
  <footer class="footer">
    <div class="footer-content">
      <div class="logo">{{ footerContent.logo }}</div>
      <p class="copyright">&copy; 2026 {{ footerContent.copyright }}</p>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  padding: 4rem 5%;
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0.03), rgba(255, 255, 255, 0.015)),
    linear-gradient(135deg, rgba(227, 0, 27, 0.1), transparent 45%);
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  text-align: center;
}

.footer-content {
  width: min(1200px, 100%);
  margin: 0 auto;
  padding: 2rem;
  border-radius: 28px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  background: rgba(255, 255, 255, 0.02);
  box-shadow: 0 24px 56px rgba(0, 0, 0, 0.24);
}

.logo {
  font-size: 1.8rem;
  font-weight: 800;
  color: var(--color-brand-red);
  margin-bottom: 1rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
}

.copyright {
  color: var(--color-text-secondary);
  font-size: 0.96rem;
}
</style>
