<script setup lang="ts">
import ReadingProgress from './components/ReadingProgress.vue'
import HeroSection from './components/HeroSection.vue'
import TimelineSection from './components/TimelineSection.vue'
import FooterSection from './components/FooterSection.vue'
</script>

<template>
  <div>
    <ReadingProgress />
    <router-link to="/" class="back-link">← 返回书架</router-link>
    <HeroSection />
    <main id="timeline">
      <TimelineSection />
    </main>
    <FooterSection />
  </div>
</template>
