import { createRouter, createWebHistory } from 'vue-router'
import BookshelfHome from '@/pages/BookshelfHome.vue'
import { books } from '@/books/registry'

// 路由由书籍注册表半自动生成：一本书 = 一个 /<slug> 路由
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior: () => ({ top: 0 }),
  routes: [
    { path: '/', name: 'bookshelf', component: BookshelfHome },
    ...books.map((b) => ({
      path: `/${b.slug}`,
      name: `book-${b.slug}`,
      component: b.component,
    })),
    // 兜底回书架
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
})

export default router
