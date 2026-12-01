import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import PostView from '../views/PostView.vue'
import NotFoundView from '../views/NotFoundView.vue'
import { getPost } from '../lib/posts'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: HomeView },
    { path: '/posts/:date', component: PostView },
    { path: '/:pathMatch(.*)*', component: NotFoundView },
  ],
  scrollBehavior: () => ({ top: 0 }),
})

router.afterEach((to) => {
  const post = getPost(String(to.params.date ?? ''))
  document.title = to.path === '/'
    ? 'jdkfx-advent-calendar-2026'
    : `${post?.title ?? 'ページが見つかりません'} | jdkfx`
})

export default router
