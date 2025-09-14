<template>
  <div class="dashboard">

    <!-- 统计卡片 -->
    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-icon">
          <el-icon><Document /></el-icon>
        </div>
        <div class="stat-content">
          <div class="stat-value">{{ stats.totalPassports }}</div>
          <div class="stat-label">总护照数</div>
          <div class="stat-change positive">+12.5%</div>
        </div>
      </div>

      <div class="stat-card">
        <div class="stat-icon pending">
          <el-icon><Clock /></el-icon>
        </div>
        <div class="stat-content">
          <div class="stat-value">{{ stats.pendingAudits }}</div>
          <div class="stat-label">待审核</div>
          <div class="stat-change warning">+3</div>
        </div>
      </div>

      <div class="stat-card">
        <div class="stat-icon success">
          <el-icon><Check /></el-icon>
        </div>
        <div class="stat-content">
          <div class="stat-value">{{ stats.approvedToday }}</div>
          <div class="stat-label">今日通过</div>
          <div class="stat-change positive">+8.2%</div>
        </div>
      </div>

      <div class="stat-card">
        <div class="stat-icon error">
          <el-icon><Close /></el-icon>
        </div>
        <div class="stat-content">
          <div class="stat-value">{{ stats.rejectedToday }}</div>
          <div class="stat-label">今日驳回</div>
          <div class="stat-change negative">-2.1%</div>
        </div>
      </div>
    </div>

    <!-- 图表区域 -->
    <div class="charts-grid">
      <!-- 护照状态分布 -->
      <div class="chart-card">
        <div class="chart-header">
          <h3>护照状态分布</h3>
          <el-button type="text" size="small">查看详情</el-button>
        </div>
        <div class="chart-content">
          <div ref="statusChartRef" class="chart-container"></div>
        </div>
      </div>

      <!-- 电池类别分布 -->
      <div class="chart-card">
        <div class="chart-header">
          <h3>电池类别分布</h3>
          <el-button type="text" size="small">查看详情</el-button>
        </div>
        <div class="chart-content">
          <div ref="categoryChartRef" class="chart-container"></div>
        </div>
      </div>
    </div>

    <!-- 最近活动 -->
    <div class="recent-activities">
      <div class="activity-header">
        <h3>最近活动</h3>
        <el-button type="text" size="small">查看全部</el-button>
      </div>
      <div class="activity-list">
        <div 
          v-for="activity in recentActivities" 
          :key="activity.id"
          class="activity-item"
        >
          <div class="activity-icon" :class="activity.type">
            <el-icon><component :is="activity.icon" /></el-icon>
          </div>
          <div class="activity-content">
            <div class="activity-title">{{ activity.title }}</div>
            <div class="activity-description">{{ activity.description }}</div>
            <div class="activity-time">{{ formatTime(activity.time) }}</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import { Plus, Document, Clock, Check, Close } from '@element-plus/icons-vue'
import * as echarts from 'echarts'

const router = useRouter()

// 响应式数据
const statusChartRef = ref()
const categoryChartRef = ref()

// 统计数据
const stats = ref({
  totalPassports: 1247,
  pendingAudits: 23,
  approvedToday: 15,
  rejectedToday: 3
})

// 最近活动
const recentActivities = ref([
  {
    id: 1,
    type: 'success',
    icon: 'Check',
    title: '护照审核通过',
    description: '电池护照 BAT2024001 已通过审核',
    time: new Date(Date.now() - 5 * 60 * 1000)
  },
  {
    id: 2,
    type: 'warning',
    icon: 'Clock',
    title: '新护照待审核',
    description: '电池护照 BAT2024002 等待审核',
    time: new Date(Date.now() - 15 * 60 * 1000)
  },
  {
    id: 3,
    type: 'info',
    icon: 'Document',
    title: '护照创建',
    description: '用户创建了新的电池护照',
    time: new Date(Date.now() - 30 * 60 * 1000)
  },
  {
    id: 4,
    type: 'error',
    icon: 'Close',
    title: '护照驳回',
    description: '电池护照 BAT2024003 被驳回',
    time: new Date(Date.now() - 45 * 60 * 1000)
  }
])

// 创建护照
const handleCreatePassport = () => {
  router.push('/passport/create')
}

// 初始化图表
const initCharts = async () => {
  await nextTick()
  
  // 护照状态分布图表
  if (statusChartRef.value) {
    const statusChart = echarts.init(statusChartRef.value)
    const statusOption = {
      tooltip: {
        trigger: 'item',
        formatter: '{a} <br/>{b}: {c} ({d}%)'
      },
      legend: {
        orient: 'vertical',
        left: 'left',
        data: ['草稿', '待审核', '审核中', '已通过', '已驳回']
      },
      series: [
        {
          name: '护照状态',
          type: 'pie',
          radius: ['40%', '70%'],
          center: ['60%', '50%'],
          avoidLabelOverlap: false,
          itemStyle: {
            borderRadius: 10,
            borderColor: '#fff',
            borderWidth: 2
          },
          label: {
            show: false,
            position: 'center'
          },
          emphasis: {
            label: {
              show: true,
              fontSize: '18',
              fontWeight: 'bold'
            }
          },
          labelLine: {
            show: false
          },
          data: [
            { value: 156, name: '草稿', itemStyle: { color: '#909399' } },
            { value: 23, name: '待审核', itemStyle: { color: '#E6A23C' } },
            { value: 8, name: '审核中', itemStyle: { color: '#409EFF' } },
            { value: 1023, name: '已通过', itemStyle: { color: '#67C23A' } },
            { value: 37, name: '已驳回', itemStyle: { color: '#F56C6C' } }
          ]
        }
      ]
    }
    statusChart.setOption(statusOption)
    
    // 响应式调整
    window.addEventListener('resize', () => {
      statusChart.resize()
    })
  }

  // 电池类别分布图表
  if (categoryChartRef.value) {
    const categoryChart = echarts.init(categoryChartRef.value)
    const categoryOption = {
      tooltip: {
        trigger: 'axis',
        axisPointer: {
          type: 'shadow'
        }
      },
      grid: {
        left: '3%',
        right: '4%',
        bottom: '3%',
        containLabel: true
      },
      xAxis: {
        type: 'category',
        data: ['电动汽车', '储能电池', '消费电子', '工业电池'],
        axisLabel: {
          rotate: 45
        }
      },
      yAxis: {
        type: 'value'
      },
      series: [
        {
          name: '数量',
          type: 'bar',
          data: [456, 234, 345, 212],
          itemStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: '#83bff6' },
              { offset: 0.5, color: '#188df0' },
              { offset: 1, color: '#188df0' }
            ])
          },
          emphasis: {
            itemStyle: {
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                { offset: 0, color: '#2378f7' },
                { offset: 0.7, color: '#2378f7' },
                { offset: 1, color: '#83bff6' }
              ])
            }
          }
        }
      ]
    }
    categoryChart.setOption(categoryOption)
    
    // 响应式调整
    window.addEventListener('resize', () => {
      categoryChart.resize()
    })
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

onMounted(() => {
  initCharts()
})
</script>

<style scoped>
.dashboard {
  min-height: 100vh;
  background: var(--bg-gradient);
  padding: var(--space-2);
}


.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: var(--space-6);
}

.header-title h1 {
  margin: 0 0 var(--space-2) 0;
  color: var(--gray-900);
  font-size: var(--text-4xl);
  font-weight: var(--font-bold);
  line-height: var(--leading-tight);
}

.header-title p {
  margin: 0;
  color: var(--gray-600);
  font-size: var(--text-lg);
  font-weight: var(--font-normal);
}

.header-actions {
  display: flex;
  gap: var(--space-3);
  flex-shrink: 0;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: var(--space-6);
  margin-bottom: var(--space-8);
  animation: fadeInUp 0.8s cubic-bezier(0.4, 0, 0.2, 1);
}

.stat-card {
  background: var(--bg-primary);
  border-radius: var(--radius-xl);
  padding: var(--space-6);
  box-shadow: var(--shadow-lg);
  border: 1px solid var(--gray-200);
  display: flex;
  align-items: center;
  gap: var(--space-4);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;
}

.stat-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, var(--primary-500), var(--primary-300));
  opacity: 0;
  transition: opacity 0.3s ease;
}

.stat-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-xl);
}

.stat-card:hover::before {
  opacity: 1;
}

.stat-icon {
  width: 60px;
  height: 60px;
  border-radius: var(--radius-xl);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  color: white;
  background: var(--bg-gradient-dark);
  flex-shrink: 0;
  box-shadow: 0 4px 12px rgba(14, 43, 104, 0.3);
}

.stat-icon.pending {
  background: linear-gradient(135deg, var(--warning-color), var(--warning-dark));
  box-shadow: 0 4px 12px rgba(217, 119, 6, 0.3);
}

.stat-icon.success {
  background: linear-gradient(135deg, var(--success-color), var(--success-dark));
  box-shadow: 0 4px 12px rgba(5, 150, 105, 0.3);
}

.stat-icon.error {
  background: var(--bg-gradient-accent);
  box-shadow: 0 4px 12px rgba(189, 72, 36, 0.3);
}

.stat-content {
  flex: 1;
  min-width: 0;
}

.stat-value {
  font-size: var(--text-3xl);
  font-weight: var(--font-bold);
  color: var(--gray-900);
  line-height: var(--leading-tight);
  margin-bottom: var(--space-1);
}

.stat-label {
  font-size: var(--text-sm);
  color: var(--gray-600);
  font-weight: var(--font-medium);
  margin-bottom: var(--space-1);
}

.stat-change {
  font-size: var(--text-xs);
  font-weight: var(--font-semibold);
  padding: var(--space-1) var(--space-2);
  border-radius: var(--radius-full);
  display: inline-block;
}

.stat-change.positive {
  background: var(--success-color);
  color: white;
}

.stat-change.negative {
  background: var(--error-color);
  color: white;
}

.stat-change.warning {
  background: var(--warning-color);
  color: white;
}

.charts-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-6);
  margin-bottom: var(--space-8);
  animation: fadeInUp 1s cubic-bezier(0.4, 0, 0.2, 1);
}

.chart-card {
  background: var(--bg-primary);
  border-radius: var(--radius-xl);
  padding: var(--space-6);
  box-shadow: var(--shadow-lg);
  border: 1px solid var(--gray-200);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.chart-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-xl);
}

.chart-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--space-6);
  padding-bottom: var(--space-4);
  border-bottom: 1px solid var(--gray-200);
}

.chart-header h3 {
  margin: 0;
  color: var(--gray-900);
  font-size: var(--text-xl);
  font-weight: var(--font-bold);
}

.chart-content {
  height: 300px;
}

.chart-container {
  width: 100%;
  height: 100%;
}

.recent-activities {
  background: var(--bg-primary);
  border-radius: var(--radius-xl);
  padding: var(--space-6);
  box-shadow: var(--shadow-lg);
  border: 1px solid var(--gray-200);
  animation: fadeInUp 1.2s cubic-bezier(0.4, 0, 0.2, 1);
}

.activity-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--space-6);
  padding-bottom: var(--space-4);
  border-bottom: 1px solid var(--gray-200);
}

.activity-header h3 {
  margin: 0;
  color: var(--gray-900);
  font-size: var(--text-xl);
  font-weight: var(--font-bold);
}

.activity-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.activity-item {
  display: flex;
  align-items: flex-start;
  gap: var(--space-4);
  padding: var(--space-4);
  border-radius: var(--radius-lg);
  transition: all 0.2s ease;
  cursor: pointer;
}

.activity-item:hover {
  background: var(--gray-50);
}

.activity-icon {
  width: 40px;
  height: 40px;
  border-radius: var(--radius-lg);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  color: white;
  flex-shrink: 0;
}

.activity-icon.success {
  background: var(--success-color);
}

.activity-icon.warning {
  background: var(--warning-color);
}

.activity-icon.info {
  background: var(--info-color);
}

.activity-icon.error {
  background: var(--error-color);
}

.activity-content {
  flex: 1;
  min-width: 0;
}

.activity-title {
  font-size: var(--text-sm);
  font-weight: var(--font-semibold);
  color: var(--gray-800);
  margin-bottom: var(--space-1);
  line-height: var(--leading-tight);
}

.activity-description {
  font-size: var(--text-xs);
  color: var(--gray-600);
  line-height: var(--leading-snug);
  margin-bottom: var(--space-1);
}

.activity-time {
  font-size: var(--text-xs);
  color: var(--gray-500);
}

/* 响应式设计 */
@media (max-width: 1024px) {
  .charts-grid {
    grid-template-columns: 1fr;
  }
  
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .dashboard {
    padding: var(--space-4);
  }
  
  
  .header-title h1 {
    font-size: var(--text-3xl);
  }
  
  .stats-grid {
    grid-template-columns: 1fr;
    gap: var(--space-4);
  }
  
  .stat-card {
    padding: var(--space-4);
  }
  
  .chart-content {
    height: 250px;
  }
}

@media (max-width: 480px) {
  .dashboard {
    padding: var(--space-3);
  }
  
  
  .stat-card {
    flex-direction: column;
    text-align: center;
  }
  
  .stat-icon {
    width: 50px;
    height: 50px;
    font-size: 20px;
  }
  
  .chart-content {
    height: 200px;
  }
}
</style>
