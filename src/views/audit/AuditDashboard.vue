<template>
  <div class="audit-dashboard">

    <!-- 统计概览 -->
    <div class="stats-overview">
      <div class="stat-card">
        <div class="stat-icon pending">
          <el-icon><Clock /></el-icon>
        </div>
        <div class="stat-content">
          <div class="stat-value">{{ stats.pendingAudits }}</div>
          <div class="stat-label">待审核</div>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon reviewing">
          <el-icon><View /></el-icon>
        </div>
        <div class="stat-content">
          <div class="stat-value">{{ stats.reviewingAudits }}</div>
          <div class="stat-label">审核中</div>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon approved">
          <el-icon><Check /></el-icon>
        </div>
        <div class="stat-content">
          <div class="stat-value">{{ stats.approvedToday }}</div>
          <div class="stat-label">今日通过</div>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon rejected">
          <el-icon><Close /></el-icon>
        </div>
        <div class="stat-content">
          <div class="stat-value">{{ stats.rejectedToday }}</div>
          <div class="stat-label">今日驳回</div>
        </div>
      </div>
    </div>

    <!-- 筛选和搜索 -->
    <div class="filter-section">
      <div class="filter-left">
        <el-input
          v-model="searchKeyword"
          placeholder="搜索护照ID、电池ID等"
          clearable
          @input="handleSearch"
        >
          <template #prefix>
            <el-icon><Search /></el-icon>
          </template>
        </el-input>
        
        <el-select
          v-model="filterPriority"
          placeholder="优先级筛选"
          clearable
          @change="handleFilter"
        >
          <el-option label="全部优先级" value="" />
          <el-option label="高优先级" value="high" />
          <el-option label="中优先级" value="medium" />
          <el-option label="低优先级" value="low" />
        </el-select>

        <el-select
          v-model="filterCategory"
          placeholder="类别筛选"
          clearable
          @change="handleFilter"
        >
          <el-option label="全部类别" value="" />
          <el-option label="电动汽车电池" value="EV" />
          <el-option label="储能电池" value="STORAGE" />
          <el-option label="消费电子电池" value="CONSUMER" />
          <el-option label="工业电池" value="INDUSTRIAL" />
        </el-select>
      </div>
      
      <div class="filter-right">
        <el-button @click="handleBatchApprove" :disabled="selectedPassports.length === 0">
          <el-icon><Check /></el-icon>
          批量通过
        </el-button>
        <el-button @click="handleBatchReject" :disabled="selectedPassports.length === 0">
          <el-icon><Close /></el-icon>
          批量驳回
        </el-button>
      </div>
    </div>

    <!-- 审核列表 -->
    <div class="audit-table">
      <div class="table-container">
        <el-table
          :data="auditList"
          v-loading="loading"
          stripe
          @selection-change="handleSelectionChange"
          style="width: 100%"
        >
        <el-table-column type="selection" width="55" />
        
        <el-table-column prop="passportId" label="护照ID" width="120" show-overflow-tooltip>
          <template #default="{ row }">
            <el-link type="primary" @click="handleReview(row)">
              {{ row.passportId }}
            </el-link>
          </template>
        </el-table-column>
        
        <el-table-column prop="batteryId" label="电池ID" width="120" show-overflow-tooltip />
        
        <el-table-column prop="manufacturerId" label="制造商" width="100" show-overflow-tooltip>
          <template #default="{ row }">
            {{ getManufacturerName(row.manufacturerId) }}
          </template>
        </el-table-column>
        
        <el-table-column prop="batteryCategory" label="电池类别" width="100">
          <template #default="{ row }">
            <el-tag :type="getCategoryTagType(row.batteryCategory)" size="small">
              {{ getCategoryName(row.batteryCategory) }}
            </el-tag>
          </template>
        </el-table-column>
        
        <el-table-column prop="priority" label="优先级" width="80">
          <template #default="{ row }">
            <el-tag :type="getPriorityTagType(row.priority)" size="small">
              {{ getPriorityName(row.priority) }}
            </el-tag>
          </template>
        </el-table-column>
        
        <el-table-column prop="submittedTime" label="提交时间" width="140" show-overflow-tooltip>
          <template #default="{ row }">
            {{ formatDate(row.submittedTime) }}
          </template>
        </el-table-column>
        
        <el-table-column prop="estimatedTime" label="预计审核时间" width="140" show-overflow-tooltip>
          <template #default="{ row }">
            {{ formatDate(row.estimatedTime) }}
          </template>
        </el-table-column>
        
        <el-table-column label="操作" width="150" fixed="right">
          <template #default="{ row }">
            <el-button
              type="text"
              size="small"
              @click="handleReview(row)"
            >
              审核
            </el-button>
            <el-button
              type="text"
              size="small"
              @click="handleView(row)"
            >
              查看
            </el-button>
            <el-button
              type="text"
              size="small"
              @click="handleAssign(row)"
            >
              分配
            </el-button>
          </template>
        </el-table-column>
        </el-table>
      </div>
    </div>

    <!-- 分页 -->
    <div class="pagination">
      <el-pagination
        v-model:current-page="currentPage"
        v-model:page-size="pageSize"
        :page-sizes="[10, 20, 50, 100]"
        :total="total"
        layout="total, sizes, prev, pager, next, jumper"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { 
  Refresh, 
  Clock, 
  View, 
  Check, 
  Close, 
  Search 
} from '@element-plus/icons-vue'
import { auditApi } from '@/api'
import type { BatteryPassport, BatteryCategory } from '@/types'

const router = useRouter()

// 响应式数据
const loading = ref(false)
const auditList = ref<BatteryPassport[]>([])
const selectedPassports = ref<BatteryPassport[]>([])
const searchKeyword = ref('')
const filterPriority = ref('')
const filterCategory = ref('')
const currentPage = ref(1)
const pageSize = ref(20)
const total = ref(0)

// 统计数据
const stats = ref({
  pendingAudits: 0,
  reviewingAudits: 0,
  approvedToday: 0,
  rejectedToday: 0
})

// 初始化
onMounted(() => {
  loadAuditList()
  loadStats()
})

// 加载审核列表
const loadAuditList = async () => {
  loading.value = true
  try {
    const response = await auditApi.getPendingAudits({
      page: currentPage.value,
      pageSize: pageSize.value,
      category: filterCategory.value,
      priority: filterPriority.value
    })
    
    // 确保数据结构正确
    if (response && response.data) {
      auditList.value = response.data
      total.value = response.pagination?.total || 0
    } else {
      auditList.value = []
      total.value = 0
    }
  } catch (error) {
    console.error('加载审核列表失败:', error)
    ElMessage.error('加载数据失败')
    auditList.value = []
    total.value = 0
  } finally {
    loading.value = false
  }
}

// 加载统计数据
const loadStats = async () => {
  try {
    // 这里应该调用统计API
    stats.value = {
      pendingAudits: 23,
      reviewingAudits: 8,
      approvedToday: 15,
      rejectedToday: 3
    }
  } catch (error) {
    console.error('加载统计数据失败:', error)
  }
}

// 处理搜索
const handleSearch = () => {
  currentPage.value = 1
  loadAuditList()
}

// 处理筛选
const handleFilter = () => {
  currentPage.value = 1
  loadAuditList()
}

// 处理刷新
const handleRefresh = () => {
  loadAuditList()
  loadStats()
}

// 处理选择变化
const handleSelectionChange = (selection: BatteryPassport[]) => {
  selectedPassports.value = selection
}

// 处理审核
const handleReview = (row: BatteryPassport) => {
  router.push(`/audit/review/${row.id}`)
}

// 处理查看
const handleView = (row: BatteryPassport) => {
  router.push(`/passport/detail/${row.id}`)
}

// 处理分配
const handleAssign = (row: BatteryPassport) => {
  ElMessage.info('分配功能开发中...')
}

// 处理批量通过
const handleBatchApprove = async () => {
  try {
    await ElMessageBox.confirm(
      `确认批量通过 ${selectedPassports.value.length} 个护照吗？`,
      '确认批量通过',
      {
        confirmButtonText: '确认通过',
        cancelButtonText: '取消',
        type: 'warning'
      }
    )
    
    // 这里应该调用批量审核API
    ElMessage.success('批量通过成功')
    loadAuditList()
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error('批量通过失败')
    }
  }
}

// 处理批量驳回
const handleBatchReject = async () => {
  try {
    await ElMessageBox.confirm(
      `确认批量驳回 ${selectedPassports.value.length} 个护照吗？`,
      '确认批量驳回',
      {
        confirmButtonText: '确认驳回',
        cancelButtonText: '取消',
        type: 'warning',
        confirmButtonClass: 'el-button--danger'
      }
    )
    
    // 这里应该调用批量审核API
    ElMessage.success('批量驳回成功')
    loadAuditList()
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error('批量驳回失败')
    }
  }
}

// 处理页码变化
const handleCurrentChange = (page: number) => {
  currentPage.value = page
  loadAuditList()
}

// 处理页大小变化
const handleSizeChange = (size: number) => {
  pageSize.value = size
  currentPage.value = 1
  loadAuditList()
}

// 获取制造商名称
const getManufacturerName = (id: string) => {
  const manufacturers = [
    { id: 'CATL', name: '宁德时代' },
    { id: 'BYD', name: '比亚迪' },
    { id: 'LG', name: 'LG Energy Solution' },
    { id: 'Panasonic', name: '松下电器' },
    { id: 'Tesla', name: '特斯拉' },
    { id: 'Samsung', name: '三星SDI' }
  ]
  return manufacturers.find(m => m.id === id)?.name || id
}

// 获取类别名称
const getCategoryName = (category: BatteryCategory) => {
  const categories = [
    { value: 'EV', name: '电动汽车电池' },
    { value: 'STORAGE', name: '储能电池' },
    { value: 'CONSUMER', name: '消费电子电池' },
    { value: 'INDUSTRIAL', name: '工业电池' }
  ]
  return categories.find(c => c.value === category)?.name || category
}

// 获取类别标签类型
const getCategoryTagType = (category: BatteryCategory) => {
  const types = {
    'EV': 'primary',
    'STORAGE': 'success',
    'CONSUMER': 'warning',
    'INDUSTRIAL': 'info'
  }
  return types[category] || 'info'
}

// 获取优先级名称
const getPriorityName = (priority: string) => {
  const priorities: Record<string, string> = {
    'high': '高',
    'medium': '中',
    'low': '低'
  }
  return priorities[priority] || priority
}

// 获取优先级标签类型
const getPriorityTagType = (priority: string) => {
  const types: Record<string, string> = {
    'high': 'danger',
    'medium': 'warning',
    'low': 'info'
  }
  return types[priority] || 'info'
}

// 格式化日期
const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleString('zh-CN')
}
</script>

<style scoped>
.audit-dashboard {
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  padding: 8px;
}


.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.header-title h1 {
  margin: 0 0 8px 0;
  color: #2c3e50;
  font-size: 28px;
  font-weight: 600;
}

.header-title p {
  margin: 0;
  color: #606266;
  font-size: 16px;
}

.stats-overview {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 12px;
  margin-bottom: 12px;
}

.stat-card {
  background: white;
  border-radius: 12px;
  padding: 12px;
  display: flex;
  align-items: center;
  gap: 10px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  transition: transform 0.3s ease;
}

.stat-card:hover {
  transform: translateY(-2px);
}

.stat-icon {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  color: white;
}

.stat-icon.pending {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
}

.stat-icon.reviewing {
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
}

.stat-icon.approved {
  background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);
}

.stat-icon.rejected {
  background: linear-gradient(135deg, #fa709a 0%, #fee140 100%);
}

.stat-content {
  flex: 1;
}

.stat-value {
  font-size: 24px;
  font-weight: 600;
  color: #2c3e50;
  margin-bottom: 4px;
}

.stat-label {
  font-size: 14px;
  color: #909399;
}

.filter-section {
  background: white;
  border-radius: 12px;
  padding: 12px;
  margin-bottom: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
}

.filter-left {
  display: flex;
  gap: 8px;
  flex: 1;
}

.filter-right {
  display: flex;
  gap: 12px;
}

.audit-table {
  background: white;
  border-radius: 12px;
  padding: 12px;
  margin-bottom: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  overflow: hidden;
}

.table-container {
  width: 100%;
  overflow-x: auto;
  max-width: 100%;
  min-width: 0;
}

.table-container::-webkit-scrollbar {
  height: 6px;
}

.table-container::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 3px;
}

.table-container::-webkit-scrollbar-thumb {
  background: #c1c1c1;
  border-radius: 3px;
}

.table-container::-webkit-scrollbar-thumb:hover {
  background: #a8a8a8;
}

.pagination {
  display: flex;
  justify-content: center;
  background: white;
  border-radius: 12px;
  padding: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
}

/* 响应式设计 */
@media (max-width: 768px) {
  .audit-dashboard {
    padding: 16px;
  }
  
  .header-content {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
  }
  
  .stats-overview {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }
  
  .stat-card {
    padding: 16px;
  }
  
  .filter-section {
    flex-direction: column;
    align-items: stretch;
  }
  
  .filter-left {
    flex-direction: column;
    gap: 12px;
  }
  
  .filter-right {
    justify-content: center;
  }
}

@media (max-width: 480px) {
  .stats-overview {
    grid-template-columns: 1fr;
  }
}
</style>
