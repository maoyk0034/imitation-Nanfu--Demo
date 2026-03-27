<script setup>
import { ref, onMounted, watch } from 'vue';

const props = defineProps({
  src: {
    type: String,
    required: true
  },
  alt: {
    type: String,
    default: 'image'
  },
  fallback: {
    type: String,
    // 更换一个更稳定的占位图服务
    default: 'https://picsum.photos/800/600?random=1'
  },
  className: {
    type: String,
    default: ''
  }
});

const isLoaded = ref(false);
const hasError = ref(false);
const currentSrc = ref('');

// 确保在挂载后或src改变时重新赋值
const initImage = () => {
  isLoaded.value = false;
  hasError.value = false;
  // 添加 crossorigin 属性以避免部分跨域问题
  currentSrc.value = props.src;
};

onMounted(() => {
  initImage();
});

watch(() => props.src, () => {
  initImage();
});

const handleLoad = () => {
  isLoaded.value = true;
};

const handleError = () => {
  if (!hasError.value) {
    hasError.value = true;
    currentSrc.value = props.fallback;
  }
};
</script>

<template>
  <div class="image-wrapper" :class="[className, { 'loading': !isLoaded }]">
    <img 
      :src="currentSrc" 
      :alt="alt" 
      crossorigin="anonymous"
      @load="handleLoad" 
      @error="handleError"
      :class="{ 'loaded': isLoaded }"
    />
    <div v-if="!isLoaded" class="skeleton-loader"></div>
  </div>
</template>

<style scoped>
.image-wrapper {
  position: relative;
  overflow: hidden;
  width: 100%;
  height: 100%;
}

img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0;
  transition: opacity 0.5s ease;
}

img.loaded {
  opacity: 1;
}

.skeleton-loader {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, var(--color-bg-secondary) 25%, #2a2a2a 50%, var(--color-bg-secondary) 75%);
  background-size: 200% 100%;
  animation: loading 1.5s infinite;
}

@keyframes loading {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}
</style>