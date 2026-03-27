<script setup>
import { computed, ref, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import { getSiteContent } from '../api'

const route = useRoute()
const isScrolled = ref(false)
const isHidden = ref(false)
const isMenuOpen = ref(false)
const scrollProgress = ref(0)
const siteContent = ref(null)

const navItems = computed(() => siteContent.value?.site?.nav || [])
const externalLink = computed(() => siteContent.value?.site?.external || {})

let lastScrollY = 0
let ticking = false

const handleScroll = () => {
  if (!ticking) {
    window.requestAnimationFrame(() => {
      const currentScrollY = window.scrollY
      
      // 计算页面滚动进度
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      scrollProgress.value = docHeight > 0 ? (currentScrollY / docHeight) * 100 : 0
      
      // 背景模糊状态
      isScrolled.value = currentScrollY > 50

      // 向下滚动隐藏，向上滚动显示导航栏 (实现 Headroom 动态效果)
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        isHidden.value = true
        isMenuOpen.value = false // 滚动时自动关闭移动端菜单
      } else {
        isHidden.value = false
      }
      
      lastScrollY = currentScrollY
      ticking = false
    })
    ticking = true
  }
}

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
}

onMounted(() => {
  getSiteContent().then((content) => {
    siteContent.value = content
  })
  window.addEventListener('scroll', handleScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
  <header class="header" :class="{ 'scrolled': isScrolled, 'hidden': isHidden }">
    <div class="nav-container">
      <router-link to="/" class="logo">
        <span class="logo-text">NANFU</span>
        <span class="logo-dot"></span>
      </router-link>
      
      <div class="menu-toggle" @click="toggleMenu" :class="{ 'active': isMenuOpen }">
        <div class="hamburger">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>

      <nav class="nav-links" :class="{ 'active': isMenuOpen }">
        <router-link
          v-for="item in navItems"
          :key="item.path"
          :to="item.path"
          class="nav-link"
          :class="{ 'active': route.path === item.path }"
          @click="isMenuOpen = false"
        >
          <span class="link-text">{{ item.label }}</span>
        </router-link>
        
        <div class="nav-actions">
          <a :href="externalLink.url" target="_blank" class="language-btn">{{ externalLink.label }}</a>
        </div>
      </nav>
    </div>
    <!-- 顶部滚动进度条 -->
    <div class="scroll-progress-bar" :style="{ width: `${scrollProgress}%` }"></div>
  </header>
</template>

<style scoped>
.header {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 1000;
  transition: transform 0.4s cubic-bezier(0.33, 1, 0.68, 1), background-color 0.4s ease, padding 0.4s ease, backdrop-filter 0.4s ease;
  padding: 1.2rem 5%;
  background: transparent;
}

.header.scrolled {
  padding: 0.95rem 5%;
  background: rgba(8, 8, 10, 0.8);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: 0 18px 40px rgba(0, 0, 0, 0.28);
}

.header.hidden {
  transform: translateY(-100%);
}

.nav-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1400px;
  margin: 0 auto;
  padding: 0.4rem 1rem;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.06);
}

.logo {
  display: flex;
  align-items: baseline;
  text-decoration: none;
}

.logo-text {
  font-size: 1.65rem;
  font-weight: 900;
  color: var(--color-text-primary);
  letter-spacing: 0.18em;
  text-transform: uppercase;
  transition: color 0.3s ease;
}

.header.scrolled .logo-text {
  color: var(--color-brand-red);
}

.logo-dot {
  width: 6px;
  height: 6px;
  background-color: var(--color-brand-gold);
  border-radius: 50%;
  margin-left: 2px;
  transition: transform 0.3s ease;
}

.logo:hover .logo-dot {
  transform: scale(1.5);
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 2.5rem;
}

.nav-link {
  font-size: 0.95rem;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.8);
  text-transform: uppercase;
  letter-spacing: 0.08em;
  text-decoration: none;
  position: relative;
  padding: 0.7rem 0;
  overflow: hidden;
  transition: color 0.3s ease;
}

.nav-link::before {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 2px;
  background-color: var(--color-brand-gold);
  transform: translateX(-101%);
  transition: transform 0.4s cubic-bezier(0.19, 1, 0.22, 1);
}

.nav-link:hover {
  color: #fff;
}

.nav-link:hover::before {
  transform: translateX(0);
}

.nav-link.active {
  color: var(--color-brand-gold);
  text-shadow: 0 0 16px rgba(255, 192, 0, 0.18);
}

.nav-link.active::before {
  transform: translateX(0);
}

.nav-actions {
  display: flex;
  align-items: center;
  margin-left: 1rem;
  padding-left: 2rem;
  border-left: 1px solid rgba(255, 255, 255, 0.2);
}

.language-btn {
  color: var(--color-text-primary);
  font-weight: 600;
  font-size: 0.95rem;
  text-decoration: none;
  transition: color 0.3s ease;
  display: flex;
  align-items: center;
  gap: 0.3rem;
  min-height: 38px;
  padding: 0 0.9rem;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.04);
}

.language-btn::before {
  content: '🌐';
  font-size: 1.1rem;
  opacity: 0.8;
}

.language-btn:hover {
  color: var(--color-brand-gold);
}

/* 进度条 */
.scroll-progress-bar {
  position: absolute;
  bottom: 0;
  left: 0;
  height: 2px;
  background: linear-gradient(90deg, var(--color-brand-red), var(--color-brand-gold));
  transform-origin: left;
  transition: width 0.1s linear;
  z-index: 10;
}

.menu-toggle {
  display: none;
  cursor: pointer;
  z-index: 1001;
  padding: 10px;
}

.hamburger {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.hamburger span {
  width: 28px;
  height: 2px;
  background-color: var(--color-text-primary);
  transition: all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);
}

@media (max-width: 900px) {
  .nav-links {
    gap: 1.5rem;
  }
  .nav-actions {
    padding-left: 1.5rem;
  }
}

@media (max-width: 768px) {
  .menu-toggle {
    display: flex;
  }
  
  .nav-links {
    position: fixed;
    top: 0;
    right: -100%;
    width: 70%;
    height: 100vh;
    background: rgba(11, 11, 13, 0.98);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 3rem;
    transition: right 0.5s cubic-bezier(0.77, 0, 0.175, 1);
    box-shadow: -10px 0 30px rgba(0, 0, 0, 0.5);
  }

  .nav-container {
    border-radius: 22px;
  }
  
  .nav-links.active {
    right: 0;
  }

  .nav-actions {
    margin-left: 0;
    padding-left: 0;
    border-left: none;
    border-top: 1px solid rgba(255, 255, 255, 0.2);
    padding-top: 2rem;
  }
  
  .menu-toggle.active .hamburger span:nth-child(1) {
    transform: translateY(8px) rotate(45deg);
  }
  
  .menu-toggle.active .hamburger span:nth-child(2) {
    opacity: 0;
    transform: scale(0);
  }
  
  .menu-toggle.active .hamburger span:nth-child(3) {
    transform: translateY(-8px) rotate(-45deg);
  }
}
</style>
