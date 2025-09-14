<template>
  <div class="sidebar" :class="{ 'collapsed': collapsed }">
    <!-- 侧边栏头部 -->
    <div class="sidebar-header">
      <div class="logo">
        <div class="logo-icon">
          <el-icon><Lightning /></el-icon>
        </div>
        <div v-if="!collapsed" class="logo-text">
          <h2>电池护照系统</h2>
          <p>Battery Passport</p>
        </div>
      </div>
    </div>

    <!-- 导航菜单 -->
    <nav class="sidebar-nav">
      <ul class="nav-list">
        <li 
          v-for="item in navigationItems" 
          :key="item.key"
          class="nav-item"
          :class="{ 'active': isActiveRoute(item.route) }"
        >
          <router-link 
            :to="item.route" 
            class="nav-link"
            :class="{ 'has-children': item.children && !collapsed }"
            @click="item.children && !collapsed ? toggleSubmenu(item.key, $event) : handleNavClick()"
          >
            <div class="nav-icon">
              <el-icon><component :is="item.icon" /></el-icon>
            </div>
            <span v-if="!collapsed" class="nav-text">{{ item.label }}</span>
            <el-badge 
              v-if="!collapsed && item.badge" 
              :value="item.badge" 
              :max="99"
              class="nav-badge"
            />
            <el-icon 
              v-if="item.children && !collapsed" 
              class="nav-arrow"
              :class="{ 'expanded': isMenuExpanded(item.key) }"
            >
              <ArrowRight />
            </el-icon>
          </router-link>
          
          <!-- 子菜单 -->
          <ul v-if="item.children && !collapsed && isMenuExpanded(item.key)" class="sub-nav">
            <li 
              v-for="child in item.children" 
              :key="child.key"
              class="sub-nav-item"
              :class="{ 'active': isActiveRoute(child.route) }"
            >
              <router-link 
                :to="child.route" 
                class="sub-nav-link"
                @click="handleSubmenuClick(item.key)"
              >
                <span class="sub-nav-text">{{ child.label }}</span>
                <el-badge 
                  v-if="child.badge" 
                  :value="child.badge" 
                  :max="99"
                  class="sub-nav-badge"
                />
              </router-link>
            </li>
          </ul>
        </li>
      </ul>
    </nav>

    <!-- 侧边栏底部 -->
    <div class="sidebar-footer">
      <div class="user-info" v-if="!collapsed">
        <div class="user-avatar">
          <el-avatar :size="32" :src="userAvatar">
            <el-icon><User /></el-icon>
          </el-avatar>
        </div>
        <div class="user-details">
          <div class="user-name">{{ userName }}</div>
          <div class="user-role">{{ userRole }}</div>
        </div>
      </div>
      <div class="user-actions">
        <el-tooltip :content="collapsed ? '设置' : ''" placement="right">
          <el-button 
            type="text" 
            size="small" 
            @click="handleSettings"
            class="action-btn"
          >
            <el-icon><Setting /></el-icon>
            <span v-if="!collapsed">设置</span>
          </el-button>
        </el-tooltip>
        <el-tooltip :content="collapsed ? '退出' : ''" placement="right">
          <el-button 
            type="text" 
            size="small" 
            @click="handleLogout"
            class="action-btn logout-btn"
          >
            <el-icon><SwitchButton /></el-icon>
            <span v-if="!collapsed">退出</span>
          </el-button>
        </el-tooltip>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { 
  Lightning, 
  Document, 
  List, 
  Edit, 
  View, 
  DataAnalysis, 
  Setting, 
  User, 
  SwitchButton,
  DocumentChecked,
  Refresh,
  Tools,
  OfficeBuilding,
  ArrowRight
} from '@element-plus/icons-vue'

interface Props {
  collapsed: boolean
}

const props = defineProps<Props>()

const emit = defineEmits<{
  toggle: []
}>()

const route = useRoute()
const router = useRouter()

// 用户信息
const userName = ref('管理员')
const userRole = ref('系统管理员')
const userAvatar = ref('')

// 子菜单展开状态
const expandedMenus = ref<Set<string>>(new Set())

// 导航菜单配置
const navigationItems = ref([
  {
    key: 'dashboard',
    label: '仪表板',
    icon: 'DataAnalysis',
    route: '/dashboard',
    badge: null
  },
  {
    key: 'passport',
    label: '电池护照',
    icon: 'Document',
    route: '/passport',
    badge: null,
    children: [
      {
        key: 'passport-list',
        label: '护照列表',
        icon: 'List',
        route: '/passport/list',
        badge: null
      },
      {
        key: 'passport-create',
        label: '创建护照',
        icon: 'Edit',
        route: '/passport/create',
        badge: null
      }
    ]
  },
  {
    key: 'audit',
    label: '审核管理',
    icon: 'Audit',
    route: '/audit',
    badge: 3,
    children: [
      {
        key: 'audit-dashboard',
        label: '审核工作台',
        icon: 'DocumentChecked',
        route: '/audit/dashboard',
        badge: 3
      },
      {
        key: 'audit-review',
        label: '审核详情',
        icon: 'View',
        route: '/audit/review',
        badge: null
      }
    ]
  },
  {
    key: 'analytics',
    label: '数据分析',
    icon: 'DataAnalysis',
    route: '/analytics',
    badge: null
  },
  {
    key: 'settings',
    label: '系统设置',
    icon: 'Setting',
    route: '/settings',
    badge: null
  }
])

// 检查当前路由是否激活
const isActiveRoute = (targetRoute: string) => {
  if (targetRoute === '/') return route.path === '/'
  return route.path.startsWith(targetRoute)
}

// 检查菜单是否展开
const isMenuExpanded = (menuKey: string) => {
  return expandedMenus.value.has(menuKey)
}

// 切换子菜单展开状态
const toggleSubmenu = (menuKey: string, event: Event) => {
  event.preventDefault()
  event.stopPropagation()
  
  if (expandedMenus.value.has(menuKey)) {
    expandedMenus.value.delete(menuKey)
  } else {
    expandedMenus.value.add(menuKey)
  }
}

// 处理导航点击
const handleNavClick = () => {
  // 在移动端点击导航后自动收起侧边栏
  if (window.innerWidth < 1024) {
    emit('toggle')
  }
}

// 处理子菜单点击
const handleSubmenuClick = (parentKey: string) => {
  // 确保父菜单是展开的
  if (!expandedMenus.value.has(parentKey)) {
    expandedMenus.value.add(parentKey)
  }
  
  // 在移动端点击子菜单后自动收起侧边栏
  if (window.innerWidth < 1024) {
    emit('toggle')
  }
}

// 处理设置
const handleSettings = () => {
  router.push('/settings')
}

// 处理退出登录
const handleLogout = async () => {
  try {
    await ElMessageBox.confirm(
      '确定要退出登录吗？',
      '确认退出',
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }
    )
    
    // 清除用户数据
    localStorage.removeItem('auth-token')
    localStorage.removeItem('user-info')
    
    ElMessage.success('已退出登录')
    
    // 跳转到登录页
    router.push('/login')
  } catch {
    // 用户取消退出
  }
}

// 监听路由变化，自动展开包含当前路由的父菜单
watch(() => route.path, (newPath) => {
  navigationItems.value.forEach(item => {
    if (item.children) {
      const hasActiveChild = item.children.some(child => 
        newPath.startsWith(child.route)
      )
      if (hasActiveChild) {
        expandedMenus.value.add(item.key)
      }
    }
  })
}, { immediate: true })
</script>

<style scoped>
.sidebar {
  position: fixed;
  top: 0;
  left: 0;
  width: 240px;
  height: 100vh;
  background: var(--bg-gradient-dark);
  border-right: 1px solid rgba(255, 255, 255, 0.1);
  display: flex;
  flex-direction: column;
  z-index: 1000;
  transition: width 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  backdrop-filter: blur(20px);
  box-shadow: 4px 0 24px rgba(14, 43, 104, 0.3);
}

.sidebar.collapsed {
  width: 60px;
}

.sidebar-header {
  padding: var(--space-4);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(255, 255, 255, 0.05);
}

.logo {
  display: flex;
  align-items: center;
  gap: var(--space-3);
}

.logo-icon {
  width: 40px;
  height: 40px;
  background: var(--bg-gradient-accent);
  border-radius: var(--radius-lg);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  color: white;
  flex-shrink: 0;
  box-shadow: 0 4px 12px rgba(189, 72, 36, 0.3);
}

.logo-text h2 {
  margin: 0;
  color: white;
  font-size: var(--text-lg);
  font-weight: var(--font-bold);
  line-height: var(--leading-tight);
}

.logo-text p {
  margin: 0;
  color: rgba(255, 255, 255, 0.7);
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.sidebar-nav {
  flex: 1;
  padding: var(--space-3) 0;
  overflow-y: auto;
}

.nav-list {
  list-style: none;
  margin: 0;
  padding: 0;
}

.nav-item {
  margin: 0;
  position: relative;
}

.nav-link {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-4) var(--space-6);
  color: rgba(255, 255, 255, 0.8);
  text-decoration: none;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  font-weight: var(--font-medium);
  font-size: var(--text-sm);
}

.nav-link:hover {
  background: rgba(255, 255, 255, 0.1);
  color: white;
  transform: translateX(4px);
}

.nav-item.active .nav-link {
  background: linear-gradient(90deg, rgba(189, 72, 36, 0.2) 0%, rgba(189, 72, 36, 0.1) 100%);
  color: white;
  border-right: 3px solid var(--secondary-color);
}

.nav-item.active .nav-link::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 3px;
  background: var(--bg-gradient-accent);
  border-radius: 0 2px 2px 0;
}

.nav-icon {
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  font-size: 18px;
}

.nav-text {
  flex: 1;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.nav-badge {
  margin-left: auto;
}

.nav-arrow {
  margin-left: auto;
  font-size: 12px;
  transition: transform 0.2s ease;
  opacity: 0.6;
}

.nav-arrow.expanded {
  transform: rotate(90deg);
  opacity: 1;
}

.nav-link.has-children:hover .nav-arrow {
  opacity: 1;
}

.sub-nav {
  list-style: none;
  margin: 0;
  padding: 0;
  background: rgba(0, 0, 0, 0.15);
  border-left: 2px solid rgba(189, 72, 36, 0.4);
  margin-left: var(--space-4);
  margin-top: var(--space-1);
  border-radius: 0 var(--radius-md) var(--radius-md) 0;
  overflow: hidden;
  animation: slideDown 0.3s ease-out;
}

@keyframes slideDown {
  from {
    opacity: 0;
    max-height: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    max-height: 200px;
    transform: translateY(0);
  }
}

.sub-nav-item {
  margin: 0;
}

.sub-nav-link {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-2) var(--space-3);
  color: rgba(255, 255, 255, 0.6);
  text-decoration: none;
  transition: all 0.2s ease;
  font-size: var(--text-xs);
  font-weight: var(--font-normal);
  position: relative;
}

.sub-nav-link:hover {
  background: rgba(255, 255, 255, 0.08);
  color: rgba(255, 255, 255, 0.9);
}

.sub-nav-item.active .sub-nav-link {
  background: rgba(189, 72, 36, 0.25);
  color: white;
  font-weight: var(--font-medium);
}

.sub-nav-item.active .sub-nav-link::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 3px;
  background: var(--primary-500);
  border-radius: 0 2px 2px 0;
}

.sub-nav-text {
  flex: 1;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.sub-nav-badge {
  margin-left: auto;
}

.sidebar-footer {
  padding: var(--space-3);
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(0, 0, 0, 0.2);
}

.user-info {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  margin-bottom: var(--space-3);
  padding: var(--space-3);
  background: rgba(255, 255, 255, 0.05);
  border-radius: var(--radius-lg);
  transition: all 0.2s ease;
}

.user-info:hover {
  background: rgba(255, 255, 255, 0.1);
}

.user-avatar {
  flex-shrink: 0;
}

.user-details {
  flex: 1;
  min-width: 0;
}

.user-name {
  color: white;
  font-size: var(--text-sm);
  font-weight: var(--font-semibold);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  margin-bottom: 2px;
}

.user-role {
  color: rgba(255, 255, 255, 0.6);
  font-size: var(--text-xs);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.user-actions {
  display: flex;
  gap: var(--space-1);
}

.action-btn {
  flex: 1;
  color: rgba(255, 255, 255, 0.7) !important;
  padding: var(--space-2) var(--space-3);
  border-radius: var(--radius-md);
  transition: all 0.2s ease;
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
}

.action-btn:hover {
  background: rgba(255, 255, 255, 0.1);
  color: white !important;
}

.logout-btn:hover {
  background: rgba(239, 68, 68, 0.2);
  color: #f87171 !important;
}

/* 折叠状态样式 */
.sidebar.collapsed .logo-text,
.sidebar.collapsed .nav-text,
.sidebar.collapsed .sub-nav,
.sidebar.collapsed .user-details,
.sidebar.collapsed .action-btn span {
  display: none;
}

.sidebar.collapsed .logo {
  justify-content: center;
}

.sidebar.collapsed .nav-link {
  justify-content: center;
  padding: var(--space-4);
}

.sidebar.collapsed .user-info {
  justify-content: center;
  padding: var(--space-2);
}

.sidebar.collapsed .user-actions {
  flex-direction: column;
}

/* 滚动条样式 */
.sidebar-nav::-webkit-scrollbar {
  width: 4px;
}

.sidebar-nav::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.1);
}

.sidebar-nav::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.3);
  border-radius: var(--radius-full);
}

.sidebar-nav::-webkit-scrollbar-thumb:hover {
  background: rgba(255, 255, 255, 0.5);
}

/* 响应式设计 */
@media (max-width: 1024px) {
  .sidebar {
    transform: translateX(-100%);
    transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  }
  
  .sidebar:not(.collapsed) {
    transform: translateX(0);
  }
  
  .sidebar.collapsed {
    width: 280px;
    transform: translateX(-100%);
  }
}
</style>
