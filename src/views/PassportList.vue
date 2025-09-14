<template>
  <div class="passport-list">

    <!-- 搜索和筛选 -->
    <div class="search-section">
      <el-card class="search-card">
        <div class="search-form">
          <el-form :model="searchForm" inline>
            <el-form-item label="电池标识符">
              <el-input
                v-model="searchForm.batteryId"
                placeholder="请输入电池标识符"
                clearable
                @keyup.enter="handleSearch"
              />
            </el-form-item>
            <el-form-item label="制造商">
              <el-select
                v-model="searchForm.manufacturerId"
                placeholder="请选择制造商"
                clearable
                @change="handleSearch"
              >
                <el-option
                  v-for="manufacturer in manufacturers"
                  :key="manufacturer.id"
                  :label="manufacturer.name"
                  :value="manufacturer.id"
                />
              </el-select>
            </el-form-item>
            <el-form-item label="状态">
              <el-select
                v-model="searchForm.status"
                placeholder="请选择状态"
                clearable
                @change="handleSearch"
              >
                <el-option
                  v-for="status in statusOptions"
                  :key="status.value"
                  :label="status.label"
                  :value="status.value"
                />
              </el-select>
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="handleSearch">
                <el-icon><Search /></el-icon>
                搜索
              </el-button>
              <el-button @click="handleReset">
                <el-icon><Refresh /></el-icon>
                重置
              </el-button>
            </el-form-item>
          </el-form>
        </div>
      </el-card>
    </div>

    <!-- 护照列表 -->
    <div class="passport-table">
      <el-card>
        <template #header>
          <div class="table-header">
            <span>护照列表 ({{ filteredPassports.length }} 条)</span>
            <div class="table-actions">
              <el-button @click="handleRefresh">
                <el-icon><Refresh /></el-icon>
                刷新
              </el-button>
            </div>
          </div>
        </template>

        <div class="table-container">
          <el-table
            :data="paginatedPassports"
            v-loading="loading"
            stripe
            style="width: 100%; table-layout: auto;"
            @selection-change="handleSelectionChange"
          >
          <el-table-column type="selection" width="50" />
          
          <el-table-column prop="batteryId" label="电池标识符" min-width="120" fixed="left" show-overflow-tooltip>
            <template #default="{ row }">
              <el-link type="primary" @click="handleViewPassport(row)">
                {{ row.batteryId }}
              </el-link>
            </template>
          </el-table-column>

          <el-table-column prop="manufacturerName" label="制造商" min-width="180" show-overflow-tooltip>
            <template #default="{ row }">
              <div class="manufacturer-info">
                <div class="manufacturer-name">{{ row.manufacturerName }}</div>
                <div class="manufacturer-location">{{ row.manufacturerLocation }}</div>
              </div>
            </template>
          </el-table-column>

          <el-table-column prop="batteryCategory" label="电池类别" min-width="100">
            <template #default="{ row }">
              <el-tag :type="getCategoryTagType(row.batteryCategory)" size="small">
                {{ getCategoryName(row.batteryCategory) }}
              </el-tag>
            </template>
          </el-table-column>

          <el-table-column prop="chemistryType" label="化学类型" min-width="100">
            <template #default="{ row }">
              <el-tag type="info" size="small">
                {{ getChemistryTypeName(row.chemistryType) }}
              </el-tag>
            </template>
          </el-table-column>

          <el-table-column prop="status" label="状态" min-width="70">
            <template #default="{ row }">
              <el-tag :type="getStatusTagType(row.status)" size="small">
                {{ getStatusName(row.status) }}
              </el-tag>
            </template>
          </el-table-column>

          <el-table-column prop="progress" label="完成度" min-width="100">
            <template #default="{ row }">
              <div class="progress-info">
                <div class="progress-bar-wrapper">
                  <el-progress
                    :percentage="row.progress"
                    :status="row.progress === 100 ? 'success' : ''"
                    :stroke-width="6"
                    :show-text="false"
                  />
                </div>
                <span class="progress-text">{{ row.progress }}%</span>
              </div>
            </template>
          </el-table-column>

          <el-table-column prop="createdTime" label="创建时间" min-width="140" show-overflow-tooltip>
            <template #default="{ row }">
              {{ formatDate(row.createdTime) }}
            </template>
          </el-table-column>

          <el-table-column prop="updatedTime" label="更新时间" min-width="140" show-overflow-tooltip>
            <template #default="{ row }">
              {{ formatDate(row.updatedTime) }}
            </template>
          </el-table-column>

          <el-table-column label="操作" min-width="120" fixed="right">
            <template #default="{ row }">
              <div class="action-buttons">
                <el-tooltip content="预览护照" placement="top">
                  <el-button
                    type="primary"
                    size="small"
                    circle
                    @click="handlePreviewPassport(row)"
                  >
                    <el-icon><View /></el-icon>
                  </el-button>
                </el-tooltip>
                <el-tooltip content="编辑护照" placement="top">
                  <el-button
                    type="success"
                    size="small"
                    circle
                    @click="handleEditPassport(row)"
                    :disabled="row.status === 'APPROVED'"
                  >
                    <el-icon><Edit /></el-icon>
                  </el-button>
                </el-tooltip>
                <el-tooltip content="删除护照" placement="top">
                  <el-button
                    type="danger"
                    size="small"
                    circle
                    @click="handleDeletePassport(row)"
                    :disabled="row.status === 'APPROVED'"
                  >
                    <el-icon><Delete /></el-icon>
                  </el-button>
                </el-tooltip>
              </div>
            </template>
          </el-table-column>
          </el-table>
        </div>

        <!-- 分页 -->
        <div class="pagination-wrapper">
          <el-pagination
            v-model:current-page="currentPage"
            v-model:page-size="pageSize"
            :page-sizes="[10, 20, 50, 100]"
            :total="filteredPassports.length"
            layout="total, sizes, prev, pager, next, jumper"
            @size-change="handleSizeChange"
            @current-change="handleCurrentChange"
          />
        </div>
      </el-card>
    </div>

    <!-- 预览对话框 -->
    <el-dialog
      v-model="previewVisible"
      title="电池护照预览"
      width="90%"
      :before-close="handlePreviewClose"
    >
      <PassportPreview
        v-if="previewVisible && selectedPassport"
        :passport="selectedPassport"
      />
      <template #footer>
        <el-button @click="previewVisible = false">关闭</el-button>
        <el-button
          v-if="selectedPassport?.status === 'PENDING'"
          type="success"
          @click="handleApprovePassport"
        >
          通过审核
        </el-button>
        <el-button
          v-if="selectedPassport?.status === 'PENDING'"
          type="danger"
          @click="handleRejectPassport"
        >
          驳回
        </el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { 
  Plus, 
  Search, 
  Refresh, 
  View, 
  Edit, 
  Delete 
} from '@element-plus/icons-vue'
import PassportPreview from '@/components/PassportPreview.vue'
import { usePassportStore } from '@/stores/passport'
import type { BatteryPassport, PassportStatus } from '@/types'

const router = useRouter()
const passportStore = usePassportStore()

// 响应式数据
const loading = ref(false)
const previewVisible = ref(false)
const selectedPassport = ref<BatteryPassport | null>(null)
const selectedRows = ref<BatteryPassport[]>([])

// 搜索表单
const searchForm = ref({
  batteryId: '',
  manufacturerId: '',
  status: ''
})

// 分页
const currentPage = ref(1)
const pageSize = ref(20)

// 制造商选项
const manufacturers = ref([
  { id: 'CATL', name: '宁德时代新能源科技股份有限公司', location: '中国福建' },
  { id: 'BYD', name: '比亚迪股份有限公司', location: '中国广东' },
  { id: 'LG', name: 'LG Energy Solution', location: '韩国' },
  { id: 'Panasonic', name: '松下电器', location: '日本' },
  { id: 'Tesla', name: '特斯拉', location: '美国' },
  { id: 'Samsung', name: '三星SDI', location: '韩国' }
])

// 状态选项
const statusOptions = ref([
  { value: 'DRAFT', label: '草稿' },
  { value: 'PENDING', label: '待审核' },
  { value: 'REVIEWING', label: '审核中' },
  { value: 'APPROVED', label: '已通过' },
  { value: 'REJECTED', label: '已驳回' },
  { value: 'MODIFYING', label: '待修改' },
  { value: 'GENERATED', label: '已生成' }
])

// 模拟护照数据
const mockPassports = ref<BatteryPassport[]>([
  {
    id: '1',
    passportId: 'PP2024001',
    batteryId: 'BAT2024001',
    manufacturerId: 'CATL',
    batteryCategory: 'EV',
    chemistryType: 'LFP',
    status: 'PENDING',
    version: '1.0',
    createdBy: 'admin',
    createdTime: '2024-01-15T10:30:00Z',
    updatedTime: '2024-01-15T14:20:00Z',
    identity: {
      batteryId: 'BAT2024001',
      manufacturerId: 'CATL',
      operatorId: 'OP001',
      manufacturingPlace: '中国福建宁德',
      manufacturingDate: '2024-01-10',
      serviceDate: '2024-01-15',
      warrantyPeriod: '8年或16万公里',
      batteryCategory: 'EV',
      chemistryType: 'LFP',
      batteryMass: 450.5,
      batteryStatus: 'NEW',
      batteryModel: 'CATL-LFP-450',
      remarks: '高性能磷酸铁锂电池'
    },
    specifications: {
      ratedCapacity: 150,
      capacityFade: 5,
      nominalVoltage: 3.2,
      minVoltage: 2.5,
      maxVoltage: 3.65,
      originalPower: 200,
      powerFade: 3,
      maxPermittedPower: 180,
      initialEfficiency: 95,
      efficiency50Cycle: 92,
      expectedLifetimeYears: 8,
      expectedLifetimeCycles: 3000,
      initialResistance: 0.5,
      resistanceIncrease: 15
    },
    compliance: {
      carbonFootprintPerUnit: 85.5,
      rawMaterialContribution: 45.2,
      productionContribution: 25.8,
      distributionContribution: 8.5,
      recyclingContribution: 6.0,
      carbonPerformanceClass: 'A',
      carbonStudyUrl: 'https://example.com/carbon-study',
      absoluteCarbonFootprint: 1200.5,
      criticalMaterials: ['锂', '镍', '钴'],
      cathodeAnodeElectrolyte: '磷酸铁锂正极，石墨负极，LiPF6电解液',
      hazardousSubstances: '无',
      materialImpact: '低环境影响',
      generalInfo: '符合欧盟电池法规要求'
    },
    circularity: {
      preConsumerNickel: 15,
      preConsumerCobalt: 8,
      preConsumerLithium: 12,
      preConsumerLead: 0,
      postConsumerNickel: 5,
      postConsumerCobalt: 3,
      postConsumerLithium: 4,
      postConsumerLead: 0,
      renewableContent: 25,
      wastePreventionInfo: [{ name: '废物预防计划.pdf', url: '#' }],
      separateCollectionInfo: [{ name: '收集信息.pdf', url: '#' }],
      batteryCollectionInfo: [{ name: '处理信息.pdf', url: '#' }]
    }
  },
  {
    id: '2',
    passportId: 'PP2024002',
    batteryId: 'BAT2024002',
    manufacturerId: 'BYD',
    batteryCategory: 'EV',
    chemistryType: 'NCM',
    status: 'APPROVED',
    version: '1.0',
    createdBy: 'admin',
    createdTime: '2024-01-12T09:15:00Z',
    updatedTime: '2024-01-14T16:45:00Z',
    identity: {
      batteryId: 'BAT2024002',
      manufacturerId: 'BYD',
      operatorId: 'OP002',
      manufacturingPlace: '中国广东深圳',
      manufacturingDate: '2024-01-08',
      serviceDate: '2024-01-12',
      warrantyPeriod: '10年或20万公里',
      batteryCategory: 'EV',
      chemistryType: 'NCM',
      batteryMass: 520.8,
      batteryStatus: 'NEW',
      batteryModel: 'BYD-NCM-520',
      remarks: '高能量密度三元锂电池'
    },
    specifications: {
      ratedCapacity: 180,
      capacityFade: 8,
      nominalVoltage: 3.7,
      minVoltage: 3.0,
      maxVoltage: 4.2,
      originalPower: 250,
      powerFade: 5,
      maxPermittedPower: 220,
      initialEfficiency: 93,
      efficiency50Cycle: 88,
      expectedLifetimeYears: 10,
      expectedLifetimeCycles: 2500,
      initialResistance: 0.3,
      resistanceIncrease: 20
    },
    compliance: {
      carbonFootprintPerUnit: 95.2,
      rawMaterialContribution: 50.1,
      productionContribution: 28.5,
      distributionContribution: 9.2,
      recyclingContribution: 7.4,
      carbonPerformanceClass: 'B',
      carbonStudyUrl: 'https://example.com/carbon-study-2',
      absoluteCarbonFootprint: 1350.8,
      criticalMaterials: ['锂', '镍', '钴', '锰'],
      cathodeAnodeElectrolyte: 'NCM811正极，石墨负极，LiPF6电解液',
      hazardousSubstances: '无',
      materialImpact: '中等环境影响',
      generalInfo: '符合中国电池标准要求'
    },
    circularity: {
      preConsumerNickel: 20,
      preConsumerCobalt: 12,
      preConsumerLithium: 15,
      preConsumerLead: 0,
      postConsumerNickel: 8,
      postConsumerCobalt: 5,
      postConsumerLithium: 6,
      postConsumerLead: 0,
      renewableContent: 30,
      wastePreventionInfo: [{ name: '废物预防计划-2.pdf', url: '#' }],
      separateCollectionInfo: [{ name: '收集信息-2.pdf', url: '#' }],
      batteryCollectionInfo: [{ name: '处理信息-2.pdf', url: '#' }]
    }
  }
])

// 计算属性
const filteredPassports = computed(() => {
  let result = mockPassports.value

  // 应用搜索过滤
  if (searchForm.value.batteryId) {
    result = result.filter(p => 
      p.batteryId.toLowerCase().includes(searchForm.value.batteryId.toLowerCase())
    )
  }

  if (searchForm.value.manufacturerId) {
    result = result.filter(p => p.manufacturerId === searchForm.value.manufacturerId)
  }

  if (searchForm.value.status) {
    result = result.filter(p => p.status === searchForm.value.status)
  }

  // 添加制造商名称和位置信息
  return result.map(passport => ({
    ...passport,
    manufacturerName: manufacturers.value.find(m => m.id === passport.manufacturerId)?.name || '未知',
    manufacturerLocation: manufacturers.value.find(m => m.id === passport.manufacturerId)?.location || '',
    progress: calculateProgress(passport)
  }))
})

const paginatedPassports = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  const end = start + pageSize.value
  return filteredPassports.value.slice(start, end)
})

// 方法
const calculateProgress = (passport: BatteryPassport): number => {
  let completedFields = 0
  let totalFields = 0

  // 身份信息字段
  const identityFields = ['batteryId', 'manufacturerId', 'batteryCategory', 'chemistryType', 'manufacturingPlace', 'manufacturingDate', 'warrantyPeriod', 'batteryMass', 'batteryStatus']
  identityFields.forEach(field => {
    totalFields++
    if (passport.identity?.[field as keyof typeof passport.identity]) {
      completedFields++
    }
  })

  // 技术规格字段
  const specFields = ['ratedCapacity', 'capacityFade', 'nominalVoltage', 'minVoltage', 'maxVoltage', 'originalPower', 'powerFade', 'maxPermittedPower', 'initialEfficiency', 'efficiency50Cycle', 'expectedLifetimeYears', 'expectedLifetimeCycles', 'initialResistance', 'resistanceIncrease']
  specFields.forEach(field => {
    totalFields++
    if (passport.specifications?.[field as keyof typeof passport.specifications] !== undefined) {
      completedFields++
    }
  })

  // 合规认证字段
  const complianceFields = ['carbonFootprintPerUnit', 'rawMaterialContribution', 'productionContribution', 'distributionContribution', 'recyclingContribution', 'carbonPerformanceClass', 'carbonStudyUrl', 'absoluteCarbonFootprint', 'criticalMaterials', 'cathodeAnodeElectrolyte', 'hazardousSubstances', 'materialImpact', 'generalInfo']
  complianceFields.forEach(field => {
    totalFields++
    if (passport.compliance?.[field as keyof typeof passport.compliance]) {
      completedFields++
    }
  })

  // 循环经济字段
  const circularityFields = ['preConsumerNickel', 'preConsumerCobalt', 'preConsumerLithium', 'preConsumerLead', 'postConsumerNickel', 'postConsumerCobalt', 'postConsumerLithium', 'postConsumerLead', 'renewableContent', 'wastePreventionInfo', 'separateCollectionInfo', 'batteryCollectionInfo']
  circularityFields.forEach(field => {
    totalFields++
    if (field.includes('Info')) {
      if (passport.circularity?.[field as keyof typeof passport.circularity] && 
          Array.isArray(passport.circularity[field as keyof typeof passport.circularity]) &&
          (passport.circularity[field as keyof typeof passport.circularity] as any[]).length > 0) {
        completedFields++
      }
    } else {
      if (passport.circularity?.[field as keyof typeof passport.circularity] !== undefined) {
        completedFields++
      }
    }
  })

  return Math.round((completedFields / totalFields) * 100)
}

const getCategoryName = (category: string) => {
  const categories: Record<string, string> = {
    'EV': '电动汽车电池',
    'STORAGE': '储能电池',
    'CONSUMER': '消费电子电池',
    'INDUSTRIAL': '工业电池'
  }
  return categories[category] || category
}

const getCategoryTagType = (category: string) => {
  const types: Record<string, string> = {
    'EV': 'success',
    'STORAGE': 'primary',
    'CONSUMER': 'warning',
    'INDUSTRIAL': 'info'
  }
  return types[category] || 'info'
}

const getChemistryTypeName = (type: string) => {
  const types: Record<string, string> = {
    'LFP': '磷酸铁锂',
    'NCM': '镍钴锰',
    'NCA': '镍钴铝',
    'LCO': '钴酸锂',
    'LMO': '锰酸锂',
    'LTO': '钛酸锂'
  }
  return types[type] || type
}

const getStatusName = (status: PassportStatus) => {
  const statusMap: Record<PassportStatus, string> = {
    'DRAFT': '草稿',
    'PENDING': '待审核',
    'REVIEWING': '审核中',
    'APPROVED': '已通过',
    'REJECTED': '已驳回',
    'MODIFYING': '待修改',
    'GENERATED': '已生成'
  }
  return statusMap[status] || status
}

const getStatusTagType = (status: PassportStatus) => {
  const types: Record<PassportStatus, string> = {
    'DRAFT': 'info',
    'PENDING': 'warning',
    'REVIEWING': 'primary',
    'APPROVED': 'success',
    'REJECTED': 'danger',
    'MODIFYING': 'warning',
    'GENERATED': 'success'
  }
  return types[status] || 'info'
}

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleString('zh-CN')
}

// 事件处理
const handleCreatePassport = () => {
  router.push('/passport/create')
}

const handleSearch = () => {
  currentPage.value = 1
}

const handleReset = () => {
  searchForm.value = {
    batteryId: '',
    manufacturerId: '',
    status: ''
  }
  currentPage.value = 1
}

const handleRefresh = () => {
  loading.value = true
  setTimeout(() => {
    loading.value = false
    ElMessage.success('刷新成功')
  }, 1000)
}

const handleSelectionChange = (selection: BatteryPassport[]) => {
  selectedRows.value = selection
}

const handleViewPassport = (passport: BatteryPassport) => {
  router.push(`/passport/detail/${passport.id}`)
}

const handlePreviewPassport = (passport: BatteryPassport) => {
  selectedPassport.value = passport
  previewVisible.value = true
}

const handleEditPassport = (passport: BatteryPassport) => {
  router.push(`/passport/edit/${passport.id}`)
}

const handleDeletePassport = async (passport: BatteryPassport) => {
  try {
    await ElMessageBox.confirm(
      `确定要删除电池护照 ${passport.batteryId} 吗？`,
      '确认删除',
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }
    )
    
    const index = mockPassports.value.findIndex(p => p.id === passport.id)
    if (index > -1) {
      mockPassports.value.splice(index, 1)
      ElMessage.success('删除成功')
    }
  } catch {
    // 用户取消删除
  }
}

const handlePreviewClose = () => {
  previewVisible.value = false
  selectedPassport.value = null
}

const handleApprovePassport = async () => {
  if (!selectedPassport.value) return
  
  try {
    await ElMessageBox.confirm(
      `确定要通过电池护照 ${selectedPassport.value.batteryId} 的审核吗？`,
      '确认通过',
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'success'
      }
    )
    
    selectedPassport.value.status = 'APPROVED'
    ElMessage.success('审核通过')
    previewVisible.value = false
  } catch {
    // 用户取消操作
  }
}

const handleRejectPassport = async () => {
  if (!selectedPassport.value) return
  
  try {
    await ElMessageBox.confirm(
      `确定要驳回电池护照 ${selectedPassport.value.batteryId} 吗？`,
      '确认驳回',
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }
    )
    
    selectedPassport.value.status = 'REJECTED'
    ElMessage.success('已驳回')
    previewVisible.value = false
  } catch {
    // 用户取消操作
  }
}

const handleSizeChange = (val: number) => {
  pageSize.value = val
  currentPage.value = 1
}

const handleCurrentChange = (val: number) => {
  currentPage.value = val
}

// 初始化
onMounted(() => {
  loadPassportsFromStorage()
})

// 从本地存储加载护照数据
const loadPassportsFromStorage = () => {
  try {
    const savedPassports = JSON.parse(localStorage.getItem('batteryPassports') || '[]')
    if (savedPassports.length > 0) {
      mockPassports.value = savedPassports
    }
  } catch (error) {
    console.error('加载护照数据失败:', error)
  }
}
</script>

<style scoped>
.passport-list {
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

.search-section {
  margin-bottom: var(--space-6);
  animation: fadeInUp 0.8s cubic-bezier(0.4, 0, 0.2, 1);
}

.search-card {
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-lg);
  border: 1px solid var(--gray-200);
  background: var(--bg-primary);
}

.search-form {
  padding: var(--space-4) 0;
}

.passport-table {
  background: var(--bg-primary);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-lg);
  border: 1px solid var(--gray-200);
  overflow: hidden;
  animation: fadeInUp 1s cubic-bezier(0.4, 0, 0.2, 1);
}

.passport-table .el-table {
  table-layout: auto;
  width: 100% !important;
  max-width: 100%;
}

/* 表格容器样式优化 */
.table-container {
  width: 100%;
  max-width: 100%;
  overflow-x: auto;
  min-width: 0;
}

/* 确保表格列能够合理分配空间 */
.table-container .el-table {
  min-width: 100%;
}

/* 表格列宽度分配策略 */
.table-container .el-table .el-table__header th,
.table-container .el-table .el-table__body td {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.table-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-weight: var(--font-semibold);
  color: var(--gray-800);
  font-size: var(--text-lg);
}

.manufacturer-info {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
  width: 100%;
  padding: var(--space-1);
}

.manufacturer-name {
  font-weight: var(--font-semibold);
  color: var(--gray-800);
  font-size: var(--text-sm);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.manufacturer-location {
  font-size: var(--text-xs);
  color: var(--gray-500);
  font-weight: var(--font-normal);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.progress-info {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  align-items: center;
  width: 100%;
  padding: var(--space-1);
}

.progress-bar-wrapper {
  width: 100%;
  position: relative;
  min-width: 60px;
}

.progress-text {
  font-size: var(--text-xs);
  color: var(--gray-700);
  font-weight: var(--font-semibold);
  text-align: center;
  white-space: nowrap;
}

.action-buttons {
  display: flex;
  gap: var(--space-3);
  justify-content: center;
  align-items: center;
  padding: var(--space-1) 0;
}

.action-buttons .el-button {
  width: 36px;
  height: 36px;
  padding: 0;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  flex-shrink: 0;
}

.action-buttons .el-button:hover {
  transform: scale(1.1);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
}

.action-buttons .el-button:disabled {
  opacity: 0.5;
  transform: none;
  box-shadow: none;
}

.pagination-wrapper {
  display: flex;
  justify-content: center;
  padding: var(--space-6) 0;
  background: var(--gray-50);
  border-top: 1px solid var(--gray-200);
}

/* 表格行悬停效果 */
:deep(.el-table__body tr:hover > td) {
  background-color: var(--primary-50) !important;
}

/* 表格选中行样式 */
:deep(.el-table__body tr.current-row > td) {
  background-color: var(--primary-100) !important;
}

/* 状态标签样式增强 */
:deep(.el-tag) {
  border-radius: var(--radius-full);
  font-weight: var(--font-medium);
  font-size: var(--text-xs);
  padding: var(--space-1) var(--space-3);
  border: none;
}

/* 进度条样式优化 */
:deep(.el-progress) {
  width: 100%;
}

:deep(.el-progress__text) {
  display: none !important;
}

:deep(.el-progress-bar__outer) {
  background-color: var(--gray-200);
  border-radius: var(--radius-full);
  height: 8px !important;
}

:deep(.el-progress-bar__inner) {
  border-radius: var(--radius-full);
  transition: width 0.3s ease;
}


/* 响应式设计 */
@media (max-width: 1024px) {
  .passport-list {
    padding: var(--space-4);
  }
  
}

@media (max-width: 1024px) {
  .passport-table {
    overflow-x: auto;
  }
}

@media (max-width: 768px) {
  .passport-list {
    padding: var(--space-3);
  }
  
  .header-content {
    flex-direction: column;
    align-items: flex-start;
    gap: var(--space-4);
  }
  
  .header-title h1 {
    font-size: var(--text-2xl);
  }
  
  .header-title p {
    font-size: var(--text-base);
  }
  
  .search-form .el-form {
    flex-direction: column;
  }
  
  .passport-table {
    overflow-x: auto;
  }
  
  .action-buttons {
    flex-direction: row;
    justify-content: center;
    gap: var(--space-2);
  }
  
  .action-buttons .el-button {
    width: 32px;
    height: 32px;
  }
  
  /* 隐藏一些非关键列 */
  .passport-table .el-table__header th:nth-child(6),
  .passport-table .el-table__body td:nth-child(6) {
    display: none;
  }
}

@media (max-width: 480px) {
  .passport-list {
    padding: var(--space-2);
  }
  
  .page-header {
    padding: var(--space-4);
  }
  
  .header-title h1 {
    font-size: var(--text-xl);
  }
  
  .header-actions {
    width: 100%;
    justify-content: center;
  }
  
  .passport-table {
    font-size: var(--text-sm);
    overflow-x: auto;
  }
  
  /* 隐藏更多列 */
  .passport-table .el-table__header th:nth-child(4),
  .passport-table .el-table__body td:nth-child(4),
  .passport-table .el-table__header th:nth-child(7),
  .passport-table .el-table__body td:nth-child(7) {
    display: none;
  }
  
  .action-buttons .el-button {
    width: 28px;
    height: 28px;
    font-size: 12px;
  }
  
  .manufacturer-info {
    font-size: var(--text-xs);
  }
  
  .progress-info {
    min-width: 80px;
  }
  
  .progress-text {
    font-size: 10px;
  }
}
</style>