<script setup lang="ts">
import PhilosopherCard from './PhilosopherCard.vue'
import { philosophers } from '../philosophers'

interface TimelineEntry {
  type: 'era' | 'philosopher'
  label?: string
  philosopher?: (typeof philosophers)[number]
  side?: 'left' | 'right'
  key: string
}

// 把哲学家数组展开成「时代分节 + 人物卡片」的渲染序列
const entries: TimelineEntry[] = []
let lastGroup = ''
philosophers.forEach((p, index) => {
  if (p.group !== lastGroup) {
    entries.push({ type: 'era', label: p.group, key: `era-${p.group}` })
    lastGroup = p.group
  }
  entries.push({
    type: 'philosopher',
    philosopher: p,
    side: index % 2 === 0 ? 'left' : 'right',
    key: `p-${p.id}`,
  })
})
</script>

<template>
  <section class="timeline">
    <div class="timeline-inner">
      <div class="timeline-line" aria-hidden="true" />

      <template v-for="entry in entries" :key="entry.key">
        <!-- 时代分节 -->
        <div v-if="entry.type === 'era'" class="era-divider">
          <div class="era-label">
            <span>
              <i class="dash" />
              <i class="diamond" />
              {{ entry.label }}
              <i class="diamond" />
              <i class="dash" />
            </span>
          </div>
        </div>

        <!-- 哲学家节点 -->
        <div v-else class="t-item" :class="entry.side">
          <div class="t-node" aria-hidden="true">
            <span class="glow" />
            <span class="dot" />
          </div>
          <div class="t-card-wrap">
            <PhilosopherCard
              :philosopher="entry.philosopher!"
              :side="entry.side!"
            />
          </div>
        </div>
      </template>

      <!-- 时间轴终点 -->
      <div class="timeline-end">
        <span class="end-diamond" aria-hidden="true" />
        <p class="font-display">— 思考仍在继续 —</p>
      </div>
    </div>
  </section>
</template>
