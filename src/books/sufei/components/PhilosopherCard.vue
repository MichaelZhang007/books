<script setup lang="ts">
import { computed, ref } from 'vue'
import type { Philosopher } from '../philosophers'

const props = defineProps<{
  philosopher: Philosopher
  side: 'left' | 'right'
}>()

const open = ref(false)
const portraitError = ref(false)

const gradientClass = computed(() => `g${(props.philosopher.id - 1) % 7}`)

const toggle = () => {
  open.value = !open.value
}
const onKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault()
    toggle()
  }
}
</script>

<template>
  <article
    class="p-card"
    :class="{ open }"
    role="button"
    tabindex="0"
    :aria-expanded="open"
    @click="toggle"
    @keydown="onKeydown"
  >
    <div class="p-card-body">
      <div class="p-head">
        <!-- 头像：本地历史肖像，加载失败时兜底为 emoji 渐变圆 -->
        <div class="p-avatar" :class="gradientClass">
          <img
            v-if="philosopher.portrait && !portraitError"
            :src="philosopher.portrait"
            :alt="`${philosopher.name}肖像`"
            loading="lazy"
            draggable="false"
            @error="portraitError = true"
          />
          <span v-else class="emoji">{{ philosopher.emoji }}</span>
        </div>

        <div class="p-title">
          <div class="p-name-row">
            <h3 class="font-display">{{ philosopher.name }}</h3>
            <span class="latin">{{ philosopher.foreignName }}</span>
          </div>
          <div class="p-meta-row">
            <span class="years font-display">{{ philosopher.years }}</span>
            <span class="sep">·</span>
            <span class="era-tag">{{ philosopher.era }}</span>
          </div>
        </div>

        <span class="p-chevron">▾</span>
      </div>

      <blockquote class="p-quote font-display">「{{ philosopher.quote }}」</blockquote>

      <div class="acc" :class="{ open }">
        <div>
          <div class="theory">
            <p v-for="(point, i) in philosopher.theory" :key="i">{{ point }}</p>
          </div>
        </div>
      </div>

      <p v-if="!open" class="p-hint">点击展开思想 ›</p>
    </div>
  </article>
</template>
