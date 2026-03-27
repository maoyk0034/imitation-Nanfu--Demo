<script setup>
import { ref, onMounted, computed } from 'vue'
import { getProducts, getSiteContent } from '../api'
import AppImage from '../components/common/AppImage.vue'
import gsap from 'gsap'

const products = ref([])
const loading = ref(true)
const error = ref(null)
const activeCategory = ref('all')
const siteContent = ref(null)
const productsPage = computed(() => siteContent.value?.pages?.products || {})
const categories = computed(() => productsPage.value.categories || [])
const pageLabels = computed(() => productsPage.value.labels || {})

const filteredProducts = computed(() => {
  if (activeCategory.value === 'all') return products.value
  return products.value.filter(p => p.category === activeCategory.value)
})

const getProductImage = (imageType) => {
  const images = {
    'alkaline': 'https://picsum.photos/seed/batteryAA/800/600',
    'fenglan': 'https://picsum.photos/seed/fire/800/600',
    'chuanying': 'https://picsum.photos/seed/iot/800/600',
    'tenavolts': 'https://picsum.photos/seed/recharge/800/600'
  }
  return images[imageType] || images['alkaline']
}

const getCategorySummary = (categoryId) => {
  return productsPage.value.categorySummaries?.[categoryId] || productsPage.value.categorySummaries?.all || ''
}

const setCategory = (categoryId) => {
  if (activeCategory.value === categoryId) return
  gsap.to('.products-list', {
    opacity: 0,
    y: 20,
    duration: 0.3,
    onComplete: () => {
      activeCategory.value = categoryId
      setTimeout(() => {
        gsap.to('.products-list', {
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: 'power2.out'
        })
      }, 50)
    }
  })
}

onMounted(async () => {
  try {
    const [content, response] = await Promise.all([getSiteContent(), getProducts()])
    siteContent.value = content
    if (response.success) {
      products.value = response.data
    }
  } catch (err) {
    console.error('Failed to fetch products:', err)
    error.value = err.message || pageLabels.value.loadError
  } finally {
    loading.value = false
    if (!error.value) {
      setTimeout(() => {
        gsap.from('.product-card', {
          y: 50,
          opacity: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out'
        })
      }, 100)
    }
  }
})
</script>

<template>
  <div class="products-page">
    <div class="page-header">
      <h1>{{ productsPage.header?.titlePrefix }} <span class="highlight-gold">{{ productsPage.header?.titleHighlight }}</span></h1>
      <p>{{ productsPage.header?.subtitle }}</p>
    </div>

    <div class="container">
      <section class="family-overview">
        <div class="overview-copy">
          <span class="section-tag">{{ productsPage.overview?.kicker }}</span>
          <h2>{{ productsPage.overview?.title }}</h2>
          <p>{{ productsPage.overview?.desc }}</p>
        </div>

        <div class="family-overview-grid">
          <article v-for="item in productsPage.overview?.cards || []" :key="item.name" class="family-overview-card">
            <span class="family-name">{{ item.name }}</span>
            <p>{{ item.desc }}</p>
            <div class="family-points">
              <span v-for="point in item.points" :key="point">{{ point }}</span>
            </div>
          </article>
        </div>
      </section>

      <div class="category-nav">
        <button 
          v-for="cat in categories" 
          :key="cat.id"
          class="cat-btn"
          :class="{ active: activeCategory === cat.id }"
          @click="setCategory(cat.id)"
        >
          {{ cat.name }}
        </button>
      </div>

      <div class="category-summary">
        {{ getCategorySummary(activeCategory) }}
      </div>

      <div v-if="loading" class="loading">{{ pageLabels.loading }}</div>
      <div v-else-if="error" class="error">{{ error }}</div>
      
      <div v-else class="products-list">
        <div v-for="product in filteredProducts" :key="product.id" class="product-card">
          <div class="product-image-placeholder">
            <AppImage :src="getProductImage(product.imageType)" :alt="product.name" />
            <div class="battery-overlay">
              <div class="battery-shape" :class="product.imageType">
                <div class="battery-brand">{{ product.brandName }}</div>
              </div>
            </div>
          </div>
          <div class="product-info">
            <span class="cat-tag">{{ categories.find(c => c.id === product.category)?.name }}</span>
            <h2>{{ product.name }}</h2>
            <p class="tagline">{{ product.tagline }}</p>
            <p class="desc">{{ product.description }}</p>
            
            <div class="features">
              <div v-for="(feature, idx) in product.features" :key="idx" class="feature-item">
                <div class="feature-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg>
                </div>
                <div>
                  <h4>{{ feature.title }}</h4>
                  <p>{{ feature.desc }}</p>
                </div>
              </div>
            </div>
            
            <div class="product-specs">
              <div v-for="spec in product.specs" :key="spec.label" class="spec-item">
                <span>{{ spec.label }}</span>
                <strong>{{ spec.value }}</strong>
              </div>
            </div>

            <div class="scene-tags">
              <span v-for="scene in product.scenes" :key="scene" class="scene-tag">{{ scene }}</span>
            </div>

            <div class="applications">
              <strong>{{ pageLabels.application }}</strong> {{ product.application }}
            </div>
          </div>
        </div>
      </div>

      <section class="shopping-section">
        <div class="shopping-panel">
          <div>
            <span class="section-tag">{{ productsPage.shopping?.kicker }}</span>
            <h2>{{ productsPage.shopping?.title }}</h2>
            <p>{{ productsPage.shopping?.desc }}</p>
          </div>
          <div class="shopping-links">
            <span v-for="link in productsPage.shopping?.channels || []" :key="link" class="shopping-link">{{ link }}</span>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<style scoped lang="less">
@import '../assets/css/products.less';
</style>
