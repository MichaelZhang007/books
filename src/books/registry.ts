import type { Component } from 'vue'

/**
 * 书籍注册表 —— 加一本新书的步骤：
 * 1. 在 src/books/ 下新建 <slug>/ 目录，写一个页面组件（如 MyBook.vue）和数据文件
 * 2. 在下面数组里加一条记录（component 用懒加载）
 * 3. 路由 /书架卡片 会自动出现 /xxx 路由与首页卡片，无需改其他代码
 */
export interface BookEntry {
  /** URL 路径，如 'sufei' → /sufei */
  slug: string
  title: string
  author: string
  /** 书架卡片上的简介（一两句话） */
  intro: string
  /** 状态标签，如 '哲学启蒙 · 已读' */
  tag: string
  /** 封面 emoji */
  emoji: string
  /** 封面渐变样式类（在 style.css 里定义 .cover-<slug>） */
  coverClass: string
  /** 页面组件（懒加载） */
  component: () => Promise<Component>
}

export const books: BookEntry[] = [
  {
    slug: 'sufei',
    title: '苏菲的世界',
    author: '乔斯坦·贾德 Jostein Gaarder',
    intro:
      '一封神秘来信开启了少女的哲学之旅。从泰勒斯到萨特，25 位哲学家、两千六百年思想史的长廊。',
    tag: '哲学启蒙 · 已读',
    emoji: '📜',
    coverClass: 'cover-sufei',
    component: () => import('./sufei/SophiesWorld.vue'),
  },
]
