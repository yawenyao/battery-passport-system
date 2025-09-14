<template>
  <header class="top-navigation">
    <div class="nav-left">
      <!-- 侧边栏切换按钮 -->
      <el-button 
        type="text" 
        @click="$emit('toggle-sidebar')"
        class="sidebar-toggle"
      >
        <el-icon><Menu /></el-icon>
      </el-button>
      
      <!-- 面包屑导航 -->
      <el-breadcrumb separator="/" class="breadcrumb">
        <el-breadcrumb-item 
          v-for="(item, index) in breadcrumbItems" 
          :key="index"
          :to="item.path"
        >
          <el-icon v-if="item.icon" class="breadcrumb-icon">
            <component :is="item.icon" />
          </el-icon>
          {{ item.title }}
        </el-breadcrumb-item>
      </el-breadcrumb>
    </div>

    <div class="nav-center">
      <!-- 搜索框 -->
      <div class="search-container">
        <el-input
          v-model="searchQuery"
          placeholder="搜索电池护照、制造商..."
          class="search-input"
          @keyup.enter="handleSearch"
        >
          <template #prefix>
            <el-icon><Search /></el-icon>
          </template>
        </el-input>
      </div>
    </div>

    <div class="nav-right">
      <!-- 通知中心 -->
      <el-dropdown trigger="click" @command="handleNotificationCommand">
        <el-badge :value="notificationCount" :max="99" class="notification-badge">
          <el-button type="text" class="nav-action-btn">
            <el-icon><Bell /></el-icon>
          </el-button>
        </el-badge>
        <template #dropdown>
          <el-dropdown-menu class="notification-dropdown">
            <div class="dropdown-header">
              <h4>通知中心</h4>
              <el-button type="text" size="small" @click="markAllRead">全部已读</el-button>
            </div>
            <div class="notification-list">
              <div 
                v-for="notification in notifications" 
                :key="notification.id"
                class="notification-item"
                :class="{ 'unread': !notification.read }"
                @click="handleNotificationClick(notification)"
              >
                <div class="notification-icon">
                  <el-icon><component :is="notification.icon" /></el-icon>
                </div>
                <div class="notification-content">
                  <div class="notification-title">{{ notification.title }}</div>
                  <div class="notification-message">{{ notification.message }}</div>
                  <div class="notification-time">{{ formatTime(notification.time) }}</div>
                </div>
                <div v-if="!notification.read" class="notification-dot"></div>
              </div>
            </div>
            <div class="dropdown-footer">
              <el-button type="text" @click="viewAllNotifications">查看全部</el-button>
            </div>
          </el-dropdown-menu>
        </template>
      </el-dropdown>

      <!-- 主题切换 -->
      <el-tooltip content="切换主题" placement="bottom">
        <el-button type="text" @click="toggleTheme" class="nav-action-btn">
          <el-icon><component :is="themeIcon" /></el-icon>
        </el-button>
      </el-tooltip>

      <!-- 全屏切换 -->
      <el-tooltip content="全屏" placement="bottom">
        <el-button type="text" @click="toggleFullscreen" class="nav-action-btn">
          <el-icon><component :is="fullscreenIcon" /></el-icon>
        </el-button>
      </el-tooltip>

      <!-- 用户菜单 -->
      <el-dropdown trigger="click" @command="handleUserCommand">
        <div class="user-menu">
          <el-avatar :size="32" :src="userAvatar" class="user-avatar">
            <el-icon><User /></el-icon>
          </el-avatar>
          <div class="user-info">
            <div class="user-name">{{ userName }}</div>
            <div class="user-role">{{ userRole }}</div>
          </div>
          <el-icon class="dropdown-icon"><ArrowDown /></el-icon>
        </div>
        <template #dropdown>
          <el-dropdown-menu class="user-dropdown">
            <el-dropdown-item command="profile">
              <el-icon><User /></el-icon>
              个人资料
            </el-dropdown-item>
            <el-dropdown-item command="settings">
              <el-icon><Setting /></el-icon>
              账户设置
            </el-dropdown-item>
            <el-dropdown-item command="preferences">
              <el-icon><Tools /></el-icon>
              偏好设置
            </el-dropdown-item>
            <el-dropdown-item divided command="logout">
              <el-icon><SwitchButton /></el-icon>
              退出登录
            </el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { 
  Menu, 
  Search, 
  Bell, 
  User, 
  Setting, 
  Tools, 
  SwitchButton, 
  ArrowDown,
  Document,
  Warning,
  CircleCheck,
  House,
  Sunny,
  Moon,
  FullScreen,
  Aim
} from '@element-plus/icons-vue'
import { useThemeStore } from '@/stores/theme'

interface Props {
  sidebarCollapsed: boolean
}

const props = defineProps<Props>()

const emit = defineEmits<{
  'toggle-sidebar': []
}>()

const route = useRoute()
const router = useRouter()
const themeStore = useThemeStore()

// 响应式数据
const searchQuery = ref('')
const isFullscreen = ref(false)
const notificationCount = ref(3)

// 用户信息
const userName = ref('管理员')
const userRole = ref('系统管理员')
const userAvatar = ref('')

// 通知数据
const notifications = ref([
  {
    id: 1,
    title: '新护照待审核',
    message: '电池护照 BAT2024001 等待您的审核',
    icon: 'Document',
    time: new Date(Date.now() - 5 * 60 * 1000),
    read: false
  },
  {
    id: 2,
    title: '审核完成',
    message: '电池护照 BAT2024002 已通过审核',
    icon: 'CircleCheck',
    time: new Date(Date.now() - 30 * 60 * 1000),
    read: false
  },
  {
    id: 3,
    title: '系统维护提醒',
    message: '系统将于今晚 2:00-4:00 进行维护',
    icon: 'Warning',
    time: new Date(Date.now() - 2 * 60 * 60 * 1000),
    read: true
  }
])

// 面包屑导航
const breadcrumbItems = computed(() => {
  const pathArray = route.path.split('/').filter(Boolean)
  const items = []
  
  // 添加首页
  items.push({
    title: '首页',
    path: '/',
    icon: 'House'
  })
  
  // 根据路径生成面包屑
  let currentPath = ''
  pathArray.forEach((segment, index) => {
    currentPath += `/${segment}`
    
    const routeConfig = getRouteConfig(segment, currentPath)
    if (routeConfig) {
      items.push({
        title: routeConfig.title,
        path: currentPath,
        icon: routeConfig.icon
      })
    }
  })
  
  return items
})

// 主题图标
const themeIcon = computed(() => {
  return themeStore.isDark ? 'Sunny' : 'Moon'
})

// 全屏图标
const fullscreenIcon = computed(() => {
  return isFullscreen.value ? 'Aim' : 'FullScreen'
})

// 获取路由配置
const getRouteConfig = (segment: string, fullPath: string) => {
  const configs: Record<string, any> = {
    'passport': { title: '电池护照', icon: 'Document' },
    'list': { title: '护照列表', icon: 'List' },
    'create': { title: '创建护照', icon: 'Edit' },
    'edit': { title: '编辑护照', icon: 'Edit' },
    'detail': { title: '护照详情', icon: 'View' },
    'audit': { title: '审核管理', icon: 'Audit' },
    'dashboard': { title: '审核工作台', icon: 'DataAnalysis' },
    'review': { title: '审核详情', icon: 'View' },
    'settings': { title: '系统设置', icon: 'Setting' }
  }
  
  return configs[segment]
}

// 处理搜索
const handleSearch = () => {
  if (searchQuery.value.trim()) {
    // 实现搜索逻辑
    ElMessage.info(`搜索: ${searchQuery.value}`)
  }
}

// 处理通知命令
const handleNotificationCommand = (command: string) => {
  console.log('Notification command:', command)
}

// 处理通知点击
const handleNotificationClick = (notification: any) => {
  notification.read = true
  updateNotificationCount()
  // 根据通知类型跳转到相应页面
  ElMessage.info(`查看通知: ${notification.title}`)
}

// 标记所有通知为已读
const markAllRead = () => {
  notifications.value.forEach(notification => {
    notification.read = true
  })
  updateNotificationCount()
  ElMessage.success('所有通知已标记为已读')
}

// 查看所有通知
const viewAllNotifications = () => {
  ElMessage.info('跳转到通知中心')
}

// 更新通知数量
const updateNotificationCount = () => {
  notificationCount.value = notifications.value.filter(n => !n.read).length
}

// 切换主题
const toggleTheme = () => {
  themeStore.toggleDarkMode()
}

// 切换全屏
const toggleFullscreen = () => {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen()
    isFullscreen.value = true
  } else {
    document.exitFullscreen()
    isFullscreen.value = false
  }
}

// 处理用户命令
const handleUserCommand = async (command: string) => {
  switch (command) {
    case 'profile':
      router.push('/profile')
      break
    case 'settings':
      router.push('/settings')
      break
    case 'preferences':
      router.push('/preferences')
      break
    case 'logout':
      await handleLogout()
      break
  }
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
    router.push('/login')
  } catch {
    // 用户取消退出
  }
}

// 格式化时间
const formatTime = (time: Date) => {
  const now = new Date()
  const diff = now.getTime() - time.getTime()
  
  if (diff < 60 * 1000) {
    return '刚刚'
  } else if (diff < 60 * 60 * 1000) {
    return `${Math.floor(diff / (60 * 1000))}分钟前`
  } else if (diff < 24 * 60 * 60 * 1000) {
    return `${Math.floor(diff / (60 * 60 * 1000))}小时前`
  } else {
    return time.toLocaleDateString()
  }
}

// 监听全屏状态变化
const handleFullscreenChange = () => {
  isFullscreen.value = !!document.fullscreenElement
}

onMounted(() => {
  document.addEventListener('fullscreenchange', handleFullscreenChange)
  updateNotificationCount()
})
</script>

<style scoped>
.top-navigation {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 64px;
  padding: 0 var(--space-4);
  background: var(--bg-primary);
  border-bottom: 1px solid var(--gray-200);
  box-shadow: var(--shadow-sm);
  position: sticky;
  top: 0;
  z-index: 100;
  backdrop-filter: blur(20px);
}

.nav-left {
  display: flex;
  align-items: center;
  gap: var(--space-4);
  flex: 1;
}

.sidebar-toggle {
  color: var(--gray-600);
  font-size: 18px;
  padding: var(--space-2);
  border-radius: var(--radius-lg);
  transition: all 0.2s ease;
}

.sidebar-toggle:hover {
  background: var(--gray-100);
  color: var(--gray-800);
}

.breadcrumb {
  font-size: var(--text-sm);
}

.breadcrumb-icon {
  margin-right: var(--space-1);
  font-size: 14px;
}

.nav-center {
  flex: 1;
  max-width: 400px;
  margin: 0 var(--space-8);
}

.search-container {
  width: 100%;
}

.search-input {
  width: 100%;
}

.search-input :deep(.el-input__wrapper) {
  border-radius: var(--radius-full);
  box-shadow: var(--shadow-sm);
  border: 1px solid var(--gray-300);
  transition: all 0.2s ease;
}

.search-input :deep(.el-input__wrapper:hover) {
  border-color: var(--primary-400);
  box-shadow: var(--shadow-md);
}

.search-input :deep(.el-input__wrapper.is-focus) {
  border-color: var(--primary-500);
  box-shadow: 0 0 0 3px var(--primary-100);
}

.nav-right {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  flex: 1;
  justify-content: flex-end;
}

.nav-action-btn {
  color: var(--gray-600);
  font-size: 18px;
  padding: var(--space-2);
  border-radius: var(--radius-lg);
  transition: all 0.2s ease;
}

.nav-action-btn:hover {
  background: var(--gray-100);
  color: var(--gray-800);
}

.notification-badge {
  margin-right: var(--space-1);
}

.notification-dropdown {
  width: 320px;
  padding: 0;
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-xl);
  border: 1px solid var(--gray-200);
  overflow: hidden;
}

.dropdown-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--space-4);
  background: var(--gray-50);
  border-bottom: 1px solid var(--gray-200);
}

.dropdown-header h4 {
  margin: 0;
  font-size: var(--text-sm);
  font-weight: var(--font-semibold);
  color: var(--gray-800);
}

.notification-list {
  max-height: 300px;
  overflow-y: auto;
}

.notification-item {
  display: flex;
  align-items: flex-start;
  gap: var(--space-3);
  padding: var(--space-4);
  border-bottom: 1px solid var(--gray-100);
  cursor: pointer;
  transition: all 0.2s ease;
  position: relative;
}

.notification-item:hover {
  background: var(--gray-50);
}

.notification-item.unread {
  background: var(--primary-50);
}

.notification-icon {
  width: 32px;
  height: 32px;
  background: var(--primary-100);
  border-radius: var(--radius-lg);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--primary-600);
  font-size: 16px;
  flex-shrink: 0;
}

.notification-content {
  flex: 1;
  min-width: 0;
}

.notification-title {
  font-size: var(--text-sm);
  font-weight: var(--font-semibold);
  color: var(--gray-800);
  margin-bottom: var(--space-1);
  line-height: var(--leading-tight);
}

.notification-message {
  font-size: var(--text-xs);
  color: var(--gray-600);
  line-height: var(--leading-snug);
  margin-bottom: var(--space-1);
}

.notification-time {
  font-size: var(--text-xs);
  color: var(--gray-500);
}

.notification-dot {
  position: absolute;
  top: var(--space-3);
  right: var(--space-3);
  width: 8px;
  height: 8px;
  background: var(--primary-500);
  border-radius: 50%;
}

.dropdown-footer {
  padding: var(--space-3);
  background: var(--gray-50);
  border-top: 1px solid var(--gray-200);
  text-align: center;
}

.user-menu {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-2) var(--space-3);
  border-radius: var(--radius-lg);
  cursor: pointer;
  transition: all 0.2s ease;
}

.user-menu:hover {
  background: var(--gray-100);
}

.user-avatar {
  flex-shrink: 0;
}

.user-info {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.user-name {
  font-size: var(--text-sm);
  font-weight: var(--font-semibold);
  color: var(--gray-800);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  line-height: var(--leading-tight);
}

.user-role {
  font-size: var(--text-xs);
  color: var(--gray-500);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.dropdown-icon {
  font-size: 12px;
  color: var(--gray-400);
  transition: transform 0.2s ease;
}

.user-menu:hover .dropdown-icon {
  transform: rotate(180deg);
}

.user-dropdown {
  width: 200px;
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-xl);
  border: 1px solid var(--gray-200);
  padding: var(--space-2) 0;
}

.user-dropdown :deep(.el-dropdown-menu__item) {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-3) var(--space-4);
  font-size: var(--text-sm);
  transition: all 0.2s ease;
}

.user-dropdown :deep(.el-dropdown-menu__item:hover) {
  background: var(--gray-50);
  color: var(--primary-600);
}

.user-dropdown :deep(.el-dropdown-menu__item--divided) {
  border-top: 1px solid var(--gray-200);
  margin-top: var(--space-2);
  padding-top: var(--space-3);
}

/* 响应式设计 */
@media (max-width: 1024px) {
  .nav-center {
    display: none;
  }
  
  .nav-right {
    gap: var(--space-1);
  }
  
  .user-info {
    display: none;
  }
  
  .dropdown-icon {
    display: none;
  }
}

@media (max-width: 768px) {
  .top-navigation {
    padding: 0 var(--space-4);
  }
  
  .breadcrumb {
    display: none;
  }
  
  .notification-dropdown {
    width: 280px;
  }
}

@media (max-width: 480px) {
  .top-navigation {
    padding: 0 var(--space-3);
  }
  
  .nav-right {
    gap: 0;
  }
  
  .nav-action-btn {
    padding: var(--space-1);
  }
}
</style>
