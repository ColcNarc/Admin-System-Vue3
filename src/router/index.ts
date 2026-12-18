import { createRouter, createWebHistory } from 'vue-router'
import { getToken } from '@/utils/auth'
import Layout from '@/layout/index.vue'

const router = createRouter({
    history: createWebHistory(),
    routes: [
        { path: '/login', component: () => import('@/views/login/index.vue')},
        { path: '/',
            component: Layout,
            redirect: '/dashboard',
            children: [
                { path: 'dashboard', component: () => import('@/views/dashboard/index.vue'),
                    meta: { title: '首页' }
                },
                { path: 'user', component: () => import('@/views/user/list.vue'),
                    meta: { title: '用户管理' }
                },
            ],
        },
    ],
})

router.beforeEach((to) => {
    const token = getToken()
    if (!token && to.path !== '/login') return '/login'
    if (token && to.path == '/login') return '/'
    return true
})

export default router