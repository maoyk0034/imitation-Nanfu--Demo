<script setup>
defineProps({
  content: {
    type: Object,
    default: () => ({})
  }
})
</script>

<template>
  <section class="hero-section">
    <div class="hero-bg">
      <div class="power-ring-glow"></div>
    </div>
    <div class="hero-content fade-in-up visible">
      <div class="brand-tag">{{ content.brandTag }}</div>
      <h1 class="hero-title">
        <span class="highlight-red">{{ content.titleHighlight }}</span><br />
        {{ content.titleSuffix }}
      </h1>
      <p class="hero-subtitle">
        {{ content.subtitle }}
      </p>
      <div class="scroll-indicator">
        <span class="mouse">
          <span class="wheel"></span>
        </span>
        <span class="scroll-text">{{ content.scrollText }}</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero-section {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 5%;
  overflow: hidden;
  background:
    radial-gradient(circle at 50% 115%, rgba(227, 0, 27, 0.18) 0%, transparent 34%),
    radial-gradient(circle at 50% 50%, rgba(255, 192, 0, 0.08) 0%, transparent 32%),
    linear-gradient(180deg, #060608 0%, #09090b 34%, #101014 100%);
}

.hero-bg {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  pointer-events: none;
}

.hero-bg::before,
.hero-bg::after {
  content: '';
  position: absolute;
  inset: 0;
}

.hero-bg::before {
  background:
    linear-gradient(90deg, rgba(255, 255, 255, 0.018) 1px, transparent 1px),
    linear-gradient(rgba(255, 255, 255, 0.018) 1px, transparent 1px);
  background-size: 120px 120px;
  mask-image: radial-gradient(circle at center, black 36%, transparent 100%);
  opacity: 0.28;
}

.hero-bg::after {
  background:
    radial-gradient(circle at 50% 50%, rgba(255, 192, 0, 0.08), transparent 26%),
    radial-gradient(circle at 50% 50%, rgba(227, 0, 27, 0.1), transparent 45%);
}

.power-ring-glow {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 80vw;
  height: 80vw;
  max-width: 800px;
  max-height: 800px;
  border-radius: 50%;
  border: 28px solid rgba(255, 192, 0, 0.08);
  background: radial-gradient(circle, rgba(255, 192, 0, 0.08) 0%, transparent 58%);
  box-shadow:
    0 0 0 1px rgba(255, 192, 0, 0.1),
    0 0 140px rgba(227, 0, 27, 0.18),
    inset 0 0 120px rgba(227, 0, 27, 0.08);
  animation: pulse 6s infinite alternate;
}

@keyframes pulse {
  0% { transform: translate(-50%, -50%) scale(0.95); opacity: 0.8; }
  100% { transform: translate(-50%, -50%) scale(1.05); opacity: 1; }
}

.hero-content {
  position: relative;
  z-index: 1;
  text-align: center;
  max-width: 1080px;
}

.brand-tag {
  display: inline-flex;
  align-items: center;
  min-height: 42px;
  font-size: 0.88rem;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--color-brand-gold);
  margin-bottom: 2.4rem;
  border: 1px solid rgba(255, 192, 0, 0.24);
  padding: 0 1.3rem;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.03);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.04);
}

.hero-title {
  font-size: clamp(3rem, 6vw, 6.5rem);
  font-weight: 900;
  line-height: 0.98;
  margin-bottom: 1.8rem;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  text-shadow: 0 16px 40px rgba(0, 0, 0, 0.35);
}

.highlight-red {
  color: var(--color-brand-red);
}

.hero-subtitle {
  font-size: clamp(1.1rem, 2vw, 1.5rem);
  color: var(--color-text-secondary);
  max-width: 760px;
  margin: 0 auto 4.5rem;
  font-weight: 400;
  line-height: 1.9;
}

.scroll-indicator {
  position: absolute;
  bottom: 2rem;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  opacity: 0.78;
  animation: bounce 2s infinite;
}

.mouse {
  width: 30px;
  height: 46px;
  border: 2px solid rgba(255, 255, 255, 0.32);
  border-radius: 15px;
  position: relative;
  background: rgba(255, 255, 255, 0.02);
}

.wheel {
  position: absolute;
  top: 8px;
  left: 50%;
  transform: translateX(-50%);
  width: 4px;
  height: 8px;
  background: var(--color-brand-gold);
  border-radius: 2px;
  animation: scroll 1.5s infinite;
}

.scroll-text {
  font-size: 0.8rem;
  text-transform: uppercase;
  letter-spacing: 1px;
  color: var(--color-text-secondary);
}

@keyframes bounce {
  0%, 20%, 50%, 80%, 100% { transform: translateY(0) translateX(-50%); }
  40% { transform: translateY(-10px) translateX(-50%); }
  60% { transform: translateY(-5px) translateX(-50%); }
}

@keyframes scroll {
  0% { transform: translate(-50%, 0); opacity: 1; }
  100% { transform: translate(-50%, 15px); opacity: 0; }
}

@media (max-width: 768px) {
  .hero-title {
    font-size: 2.6rem;
  }

  .brand-tag {
    letter-spacing: 0.1em;
  }

  .power-ring-glow {
    width: 92vw;
    height: 92vw;
    border-width: 18px;
  }
}
</style>
