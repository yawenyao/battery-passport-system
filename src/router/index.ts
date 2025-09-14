import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    redirect: '/dashboard'
  },
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: () => import('@/views/DashboardView.vue'),
    meta: {
      title: '仪表板',
      requiresAuth: false
    }
  },
  {
    path: '/passport',
    name: 'Passport',
    children: [
      {
        path: 'list',
        name: 'PassportList',
        component: () => import('@/views/PassportList.vue'),
        meta: {
          title: '电池护照列表',
          requiresAuth: false
        }
      },
      {
        path: 'create',
        name: 'PassportCreate',
        component: () => import('@/views/PassportCreate.vue'),
        meta: {
          title: '创建电池护照',
          requiresAuth: false
        }
      },
      {
        path: 'edit/:id',
        name: 'PassportEdit',
        component: () => import('@/views/PassportEdit.vue'),
        meta: {
          title: '编辑电池护照',
          requiresAuth: false
        }
      },
      {
        path: 'detail/:id',
        name: 'PassportDetail',
        component: () => import('@/views/PassportDetail.vue'),
        meta: {
          title: '电池护照详情',
          requiresAuth: false
        }
      }
    ]
  },
  {
    path: '/audit',
    name: 'Audit',
    children: [
      {
        path: 'dashboard',
        name: 'AuditDashboard',
        component: () => import('@/views/audit/AuditDashboard.vue'),
        meta: {
          title: '审核工作台',
          requiresAuth: false
        }
      },
      {
        path: 'review/:id',
        name: 'AuditReview',
        component: () => import('@/views/audit/AuditReview.vue'),
        meta: {
          title: '审核详情',
          requiresAuth: false
        }
      }
    ]
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('@/views/NotFound.vue'),
    meta: {
      title: '页面未找到'
    }
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

// 路由守卫
router.beforeEach((to, from, next) => {
  // 设置页面标题
  if (to.meta.title) {
    document.title = `${to.meta.title} - 电池护照系统`
  }
  
  // 这里可以添加认证逻辑
  next()
})

export default router