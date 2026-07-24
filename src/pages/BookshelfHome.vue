<script setup lang="ts">
import { useRouter } from 'vue-router'
import { books } from '@/books/registry'

const router = useRouter()
</script>

<template>
  <div>
    <header class="shelf-hero">
      <div class="ornament font-display">❦</div>
      <h1 class="font-display">我的书房</h1>
      <blockquote class="font-display">
        「书籍是造就灵魂的工具。」
        <cite>—— 维克多·雨果</cite>
      </blockquote>
      <p class="count">藏书 {{ books.length }} 册 · 持续阅读中</p>
    </header>

    <main class="shelf-grid">
      <article
        v-for="b in books"
        :key="b.slug"
        class="book-card"
        role="link"
        tabindex="0"
        @click="router.push(`/${b.slug}`)"
        @keydown.enter="router.push(`/${b.slug}`)"
      >
        <div class="book-cover" :class="b.coverClass">
          <span class="emoji">{{ b.emoji }}</span>
          <span class="cover-title font-display">{{ b.title }}</span>
        </div>
        <div class="book-meta">
          <h3 class="font-display">{{ b.title }}</h3>
          <p class="author">{{ b.author }}</p>
          <p class="intro">{{ b.intro }}</p>
          <span class="tag">{{ b.tag }}</span>
        </div>
      </article>
    </main>

    <footer class="site-footer">
      <div class="ornament font-display">❦</div>
      <p class="font-display">books.zhangmile.com — 一间慢慢填充的书房。</p>
    </footer>
  </div>
</template>
