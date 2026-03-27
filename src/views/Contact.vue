<script setup>
import { computed, onMounted, ref } from 'vue'
import { getSiteContent, submitContact } from '../api'

const form = ref({
  name: '',
  email: '',
  message: ''
})

const status = ref({
  loading: false,
  message: '',
  type: '' // 'success' or 'error'
})

const siteContent = ref(null)
const contactContent = computed(() => siteContent.value?.pages?.contact || {})
const formContent = computed(() => contactContent.value.form || {})

onMounted(async () => {
  siteContent.value = await getSiteContent()
})

const submitForm = async () => {
  status.value.loading = true
  status.value.message = ''
  
  try {
    const response = await submitContact(form.value)
    if (response.success) {
      status.value = {
        loading: false,
        message: response.message || formContent.value.successFallback,
        type: 'success'
      }
      form.value = { name: '', email: '', message: '' }
    }
  } catch (error) {
    status.value = {
      loading: false,
      message: error.message || formContent.value.errorFallback,
      type: 'error'
    }
  }
}
</script>

<template>
  <div class="contact-page">
    <div class="page-header">
      <h1><span class="highlight-red">{{ contactContent.header?.titleHighlight }}</span> {{ contactContent.header?.titleSuffix }}</h1>
      <p>{{ contactContent.header?.subtitle }}</p>
    </div>

    <div class="container">
      <div class="contact-content">
        <div class="contact-info fade-in-up visible">
          <h2>{{ contactContent.info?.title }}</h2>
          
          <div v-for="item in contactContent.info?.items || []" :key="`${item.title}-${item.value}`" class="info-item">
            <div class="icon">{{ item.icon }}</div>
            <div>
              <h3>{{ item.title }}</h3>
              <p>{{ item.value }}</p>
            </div>
          </div>
        </div>

        <div class="contact-form fade-in-up visible" style="animation-delay: 0.2s">
          <h2>{{ formContent.title }}</h2>
          <p class="form-desc">{{ formContent.desc }}</p>
          
          <form @submit.prevent="submitForm">
            <div class="form-group">
              <label for="name">{{ formContent.labels?.name }}</label>
              <input type="text" id="name" v-model="form.name" required :placeholder="formContent.placeholders?.name">
            </div>
            
            <div class="form-group">
              <label for="email">{{ formContent.labels?.email }}</label>
              <input type="email" id="email" v-model="form.email" required :placeholder="formContent.placeholders?.email">
            </div>
            
            <div class="form-group">
              <label for="message">{{ formContent.labels?.message }}</label>
              <textarea id="message" v-model="form.message" rows="5" required :placeholder="formContent.placeholders?.message"></textarea>
            </div>
            
            <button type="submit" class="submit-btn" :disabled="status.loading">
              {{ status.loading ? formContent.sendingText : formContent.submitText }}
            </button>
            
            <div v-if="status.message" :class="['status-msg', status.type]">
              {{ status.message }}
            </div>
          </form>
        </div>
      </div>

      <section class="support-section">
        <div class="support-panel">
          <div class="support-copy">
            <span class="section-tag">{{ contactContent.support?.kicker }}</span>
            <h2>{{ contactContent.support?.title }}</h2>
            <p>{{ contactContent.support?.desc }}</p>
          </div>

          <div class="support-grid">
            <div v-for="topic in contactContent.support?.topics || []" :key="topic" class="support-item">{{ topic }}</div>
          </div>
        </div>

        <div class="channel-strip">
          <span v-for="channel in contactContent.support?.channels || []" :key="channel" class="channel-pill">{{ channel }}</span>
        </div>
      </section>
    </div>
  </div>
</template>

<style scoped lang="less">
@import '../assets/css/contact.less';
</style>
