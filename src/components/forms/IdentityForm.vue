<template>
  <div class="identity-form">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="140px"
      label-position="left"
      class="passport-form"
    >
      <!-- 基础信息卡片 -->
      <div class="form-card">
        <div class="card-header">
          <div class="header-icon">
            <el-icon><Key /></el-icon>
          </div>
          <div class="header-content">
            <h3>基础身份信息</h3>
            <p>电池的唯一标识和基本分类信息</p>
          </div>
        </div>
        <div class="card-body">
          <div class="form-row">
            <div class="form-group">
              <el-form-item label="电池标识符" prop="batteryId" required>
                <el-input
                  v-model="formData.batteryId"
                  placeholder="请输入8-20位大写字母和数字组合"
                  maxlength="20"
                  show-word-limit
                  clearable
                  size="large"
                >
                  <template #prefix>
                    <el-icon><Key /></el-icon>
                  </template>
                </el-input>
                <div class="field-tip">示例：BAT2024001，用于唯一标识电池</div>
              </el-form-item>
            </div>
            
            <div class="form-group">
              <el-form-item label="制造商" prop="manufacturerId" required>
                <el-select
                  v-model="formData.manufacturerId"
                  placeholder="请选择制造商"
                  filterable
                  clearable
                  size="large"
                  style="width: 100%"
                >
                  <el-option
                    v-for="manufacturer in manufacturers"
                    :key="manufacturer.id"
                    :label="manufacturer.name"
                    :value="manufacturer.id"
                  >
                    <div class="option-content">
                      <div class="option-title">{{ manufacturer.name }}</div>
                      <div class="option-subtitle">{{ manufacturer.location }}</div>
                    </div>
                  </el-option>
                </el-select>
                <div class="field-tip">选择电池制造商，支持搜索</div>
              </el-form-item>
            </div>
          </div>

        <div class="form-row">
          <div class="form-group">
            <el-form-item label="电池类别" prop="batteryCategory" required>
              <el-select
                v-model="formData.batteryCategory"
                placeholder="请选择电池类别"
                size="large"
                style="width: 100%"
              >
                <el-option
                  v-for="category in batteryCategories"
                  :key="category.value"
                  :label="category.label"
                  :value="category.value"
                >
                  <div class="option-content">
                    <el-icon class="option-icon">
                      <component :is="category.icon" />
                    </el-icon>
                    <div class="option-text">
                      <div class="option-title">{{ category.label }}</div>
                      <div class="option-subtitle">{{ category.description }}</div>
                    </div>
                  </div>
                </el-option>
              </el-select>
            </el-form-item>
          </div>

          <div class="form-group">
            <el-form-item label="化学类型" prop="chemistryType" required>
              <el-select
                v-model="formData.chemistryType"
                placeholder="请选择化学类型"
                size="large"
                style="width: 100%"
              >
                <el-option
                  v-for="chemistry in chemistryTypes"
                  :key="chemistry.value"
                  :label="chemistry.label"
                  :value="chemistry.value"
                >
                  <div class="option-content">
                    <div class="option-title">{{ chemistry.label }}</div>
                    <div class="option-subtitle">{{ chemistry.description }}</div>
                  </div>
                </el-option>
              </el-select>
            </el-form-item>
          </div>
        </div>
      </div>
    </div>

    <!-- 生产信息卡片 -->
    <div class="form-card">
      <div class="card-header">
        <div class="header-icon">
          <el-icon><Location /></el-icon>
        </div>
        <div class="header-content">
          <h3>生产信息</h3>
          <p>电池的生产和投入使用信息</p>
        </div>
      </div>
      <div class="card-body">
        <div class="form-row">
          <div class="form-group">
            <el-form-item label="生产地点" prop="manufacturingPlace" required>
              <el-input
                v-model="formData.manufacturingPlace"
                placeholder="请输入生产地点"
                clearable
                size="large"
              >
                <template #prefix>
                  <el-icon><Location /></el-icon>
                </template>
              </el-input>
            </el-form-item>
          </div>

          <div class="form-group">
            <el-form-item label="生产日期" prop="manufacturingDate" required>
              <el-date-picker
                v-model="formData.manufacturingDate"
                type="date"
                placeholder="请选择生产日期"
                format="YYYY-MM-DD"
                value-format="YYYY-MM-DD"
                size="large"
                :disabled-date="disabledDate"
              />
            </el-form-item>
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <el-form-item label="投入使用日期" prop="serviceDate">
              <el-date-picker
                v-model="formData.serviceDate"
                type="date"
                placeholder="请选择投入使用日期"
                format="YYYY-MM-DD"
                value-format="YYYY-MM-DD"
                size="large"
                :disabled-date="disabledServiceDate"
              />
            </el-form-item>
          </div>

          <div class="form-group">
            <el-form-item label="保修期" prop="warrantyPeriod" required>
              <el-input
                v-model="formData.warrantyPeriod"
                placeholder="如：3年或1000次循环"
                clearable
                size="large"
              >
                <template #suffix>
                  <el-icon><Calendar /></el-icon>
                </template>
              </el-input>
            </el-form-item>
          </div>
        </div>
      </div>
    </div>

    <!-- 技术规格预览卡片 -->
    <div class="form-card">
      <div class="card-header">
        <div class="header-icon">
          <el-icon><Tools /></el-icon>
        </div>
        <div class="header-content">
          <h3>技术规格预览</h3>
          <p>快速填写关键技术参数</p>
        </div>
      </div>
      <div class="card-body">
        <div class="form-row">
          <div class="form-group">
            <el-form-item label="电池质量" prop="batteryMass" required>
              <el-input-number
                v-model="formData.batteryMass"
                :min="0"
                :precision="2"
                placeholder="请输入电池质量"
                size="large"
                controls-position="right"
                style="width: 100%"
              >
                <template #suffix>kg</template>
              </el-input-number>
            </el-form-item>
          </div>

          <div class="form-group">
            <el-form-item label="电池状态" prop="batteryStatus" required>
              <el-select
                v-model="formData.batteryStatus"
                placeholder="请选择电池状态"
                size="large"
                style="width: 100%"
              >
                <el-option
                  v-for="status in batteryStatuses"
                  :key="status.value"
                  :label="status.label"
                  :value="status.value"
                >
                  <div class="option-content">
                    <el-icon class="option-icon" :class="status.iconClass">
                      <component :is="status.icon" />
                    </el-icon>
                    <span>{{ status.label }}</span>
                  </div>
                </el-option>
              </el-select>
            </el-form-item>
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <el-form-item label="运营商" prop="operatorId">
              <el-input
                v-model="formData.operatorId"
                placeholder="请输入运营商信息（可选）"
                clearable
                size="large"
              >
                <template #prefix>
                  <el-icon><OfficeBuilding /></el-icon>
                </template>
              </el-input>
            </el-form-item>
          </div>

          <div class="form-group">
            <el-form-item label="电池型号" prop="batteryModel">
              <el-input
                v-model="formData.batteryModel"
                placeholder="请输入电池型号"
                clearable
                size="large"
              >
                <template #prefix>
                  <el-icon><Box /></el-icon>
                </template>
              </el-input>
            </el-form-item>
          </div>
        </div>
      </div>
    </div>

    <!-- 附加信息卡片 -->
    <div class="form-card">
      <div class="card-header">
        <div class="header-icon">
          <el-icon><Document /></el-icon>
        </div>
        <div class="header-content">
          <h3>附加信息</h3>
          <p>电池的补充说明和备注信息</p>
        </div>
      </div>
      <div class="card-body">
        <div class="form-group full-width">
          <el-form-item label="备注信息" prop="remarks">
            <el-input
              v-model="formData.remarks"
              type="textarea"
              :rows="4"
              placeholder="请输入电池的备注信息（可选）"
              maxlength="500"
              show-word-limit
            />
          </el-form-item>
        </div>
      </div>
    </div>
    </el-form>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import type { FormInstance } from 'element-plus'
import { 
  Key, 
  Location, 
  Calendar, 
  OfficeBuilding,
  Van,
  House,
  Iphone,
  Tools,
  Box,
  Document,
  Star,
  Clock,
  Refresh,
  Delete
} from '@element-plus/icons-vue'
import type { BatteryIdentity, BatteryCategory, ChemistryType, BatteryStatus } from '@/types'

interface Props {
  formData: Partial<BatteryIdentity>
  formRules: any
}

const props = defineProps<Props>()

const emit = defineEmits<{
  update: [data: Partial<BatteryIdentity>]
}>()

const formRef = ref<FormInstance>()

// 制造商数据
const manufacturers = ref([
  { id: 'CATL', name: '宁德时代新能源科技股份有限公司', location: '中国福建' },
  { id: 'BYD', name: '比亚迪股份有限公司', location: '中国广东' },
  { id: 'LG', name: 'LG Energy Solution', location: '韩国' },
  { id: 'Panasonic', name: '松下电器', location: '日本' },
  { id: 'Tesla', name: '特斯拉', location: '美国' },
  { id: 'Samsung', name: '三星SDI', location: '韩国' },
  { id: 'SK', name: 'SK Innovation', location: '韩国' },
  { id: 'Northvolt', name: 'Northvolt', location: '瑞典' }
])

// 电池类别选项
const batteryCategories = ref([
  {
    value: 'EV',
    label: '电动汽车电池',
    description: '用于纯电动、混合动力汽车',
    icon: 'Van'
  },
  {
    value: 'STORAGE',
    label: '储能电池',
    description: '用于电网储能、家庭储能',
    icon: 'House'
  },
  {
    value: 'CONSUMER',
    label: '消费电子电池',
    description: '用于手机、笔记本等设备',
    icon: 'Iphone'
  },
  {
    value: 'INDUSTRIAL',
    label: '工业电池',
    description: '用于工业设备、叉车等',
    icon: 'Tools'
  }
])

// 化学类型选项
const chemistryTypes = ref([
  { value: 'LFP', label: '磷酸铁锂 (LFP)', description: '安全性高，循环寿命长' },
  { value: 'NCM', label: '镍钴锰 (NCM)', description: '能量密度高，成本适中' },
  { value: 'NCA', label: '镍钴铝 (NCA)', description: '能量密度最高，成本较高' },
  { value: 'LCO', label: '钴酸锂 (LCO)', description: '能量密度高，主要用于消费电子' },
  { value: 'LMO', label: '锰酸锂 (LMO)', description: '成本低，安全性好' },
  { value: 'LTO', label: '钛酸锂 (LTO)', description: '超长循环寿命，快充性能好' },
  { value: 'NCM811', label: 'NCM811', description: '高镍含量，能量密度极高' },
  { value: 'NCM622', label: 'NCM622', description: '平衡性能，成本适中' }
])

// 电池状态选项
const batteryStatuses = ref([
  { value: 'NEW', label: '全新', icon: 'Star', iconClass: 'status-new' },
  { value: 'USED', label: '已使用', icon: 'Clock', iconClass: 'status-used' },
  { value: 'REFURBISHED', label: '翻新', icon: 'Refresh', iconClass: 'status-refurbished' },
  { value: 'RECYCLED', label: '已回收', icon: 'Delete', iconClass: 'status-recycled' }
])

// 禁用日期：不能选择未来日期
const disabledDate = (time: Date) => {
  return time.getTime() > Date.now()
}

// 禁用投入使用日期：不能早于生产日期
const disabledServiceDate = (time: Date) => {
  if (!props.formData.manufacturingDate) return false
  const manufacturingDate = new Date(props.formData.manufacturingDate)
  return time.getTime() < manufacturingDate.getTime()
}

// 监听表单数据变化
watch(
  () => props.formData,
  (newData, oldData) => {
    // 防止循环更新
    if (JSON.stringify(newData) === JSON.stringify(oldData)) {
      return
    }
    emit('update', newData)
  },
  { deep: true }
)
</script>

<style scoped>
.identity-form {
  max-width: 100%;
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  padding: var(--space-1);
}

.form-card {
  background: linear-gradient(135deg, #ffffff 0%, #f8fafc 100%);
  border-radius: var(--radius-lg);
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
  border: 1px solid var(--gray-200);
  overflow: hidden;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  animation: fadeInUp 0.8s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  backdrop-filter: blur(10px);
  margin-bottom: var(--space-2);
}

.form-card:hover {
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
  border-color: var(--primary-300);
}

.card-header {
  background: var(--bg-primary);
  border-bottom: 2px solid var(--gray-200);
  padding: var(--space-6) var(--space-8);
  display: flex;
  align-items: center;
  gap: var(--space-4);
  position: relative;
}

.card-header::after {
  content: '';
  position: absolute;
  bottom: -2px;
  left: 0;
  right: 0;
  height: 2px;
  background: var(--primary-600);
  opacity: 0.3;
}

.header-icon {
  width: 40px;
  height: 40px;
  background: var(--primary-600);
  border-radius: var(--radius-lg);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  color: var(--bg-primary);
  transition: all 0.3s ease;
}

.form-card:hover .header-icon {
  background: var(--primary-700);
}

.header-content h3 {
  margin: 0 0 var(--space-1) 0;
  font-size: var(--text-xl);
  font-weight: var(--font-bold);
  line-height: var(--leading-tight);
  color: var(--gray-900);
  letter-spacing: -0.025em;
}

.header-content p {
  margin: 0;
  font-size: var(--text-sm);
  color: var(--gray-500);
  font-weight: var(--font-medium);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.card-body {
  padding: var(--space-4);
  background: transparent;
  position: relative;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-4);
  margin-bottom: var(--space-4);
}

.form-row:last-child {
  margin-bottom: 0;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.form-group .el-date-picker,
.form-group .el-input,
.form-group .el-select,
.form-group .el-input-number {
  width: 100%;
}

/* 统一label样式 */
.form-group label {
  display: block;
  margin-bottom: var(--space-2);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: var(--gray-700);
  line-height: var(--leading-tight);
}

.form-group.full-width {
  grid-column: 1 / -1;
}

.form-label {
  font-weight: var(--font-semibold);
  color: var(--gray-700);
  font-size: var(--text-sm);
  display: flex;
  align-items: center;
  gap: var(--space-1);
  margin-bottom: var(--space-1);
}

.form-label.required::after {
  content: '*';
  color: var(--error-color);
  font-size: var(--text-base);
  margin-left: var(--space-1);
}

.field-tip {
  font-size: var(--text-xs);
  color: var(--gray-500);
  line-height: var(--leading-relaxed);
  margin-top: var(--space-1);
  font-weight: var(--font-normal);
}

.option-content {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-2) 0;
}

.option-icon {
  font-size: 20px;
  color: var(--primary-500);
  flex-shrink: 0;
}

.option-text {
  flex: 1;
  min-width: 0;
}

.option-title {
  font-weight: var(--font-semibold);
  color: var(--gray-800);
  margin-bottom: var(--space-1);
  font-size: var(--text-sm);
}

.option-subtitle {
  font-size: var(--text-xs);
  color: var(--gray-500);
  line-height: var(--leading-snug);
}

.status-new {
  color: var(--success-color);
}

.status-used {
  color: var(--warning-color);
}

.status-refurbished {
  color: var(--primary-500);
}

.status-recycled {
  color: var(--error-color);
}

/* 表单输入框样式增强 */
:deep(.el-input__wrapper) {
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
  border: 1px solid var(--gray-300);
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  background: var(--bg-primary);
}

:deep(.el-input__wrapper:hover) {
  border-color: var(--primary-400);
  box-shadow: var(--shadow-md);
}

:deep(.el-input__wrapper.is-focus) {
  border-color: var(--primary-500);
  box-shadow: 0 0 0 3px var(--primary-100);
}

:deep(.el-select .el-input__wrapper) {
  border-radius: var(--radius-lg);
}

:deep(.el-input-number .el-input__wrapper) {
  border-radius: var(--radius-lg);
}

:deep(.el-date-editor .el-input__wrapper) {
  border-radius: var(--radius-lg);
}

/* 卡片动画延迟 */
.form-card:nth-child(1) {
  animation-delay: 0.1s;
}

.form-card:nth-child(2) {
  animation-delay: 0.2s;
}

.form-card:nth-child(3) {
  animation-delay: 0.3s;
}

.form-card:nth-child(4) {
  animation-delay: 0.4s;
}

/* 响应式设计 */
@media (max-width: 1024px) {
  .form-row {
    gap: var(--space-4);
  }
  
  .card-body {
    padding: var(--space-6);
  }
}

@media (max-width: 768px) {
  .form-row {
    grid-template-columns: 1fr;
    gap: var(--space-4);
  }
  
  .card-header {
    padding: var(--space-5);
  }
  
  .card-body {
    padding: var(--space-5);
  }
  
  .header-content h3 {
    font-size: var(--text-xl);
  }
  
  .header-icon {
    width: 48px;
    height: 48px;
    font-size: 24px;
  }
}

@media (max-width: 480px) {
  .card-header {
    flex-direction: column;
    text-align: center;
    gap: var(--space-3);
  }
  
  .header-icon {
    width: 44px;
    height: 44px;
    font-size: 22px;
  }
  
  .header-content h3 {
    font-size: var(--text-lg);
  }
  
  .card-body {
    padding: var(--space-4);
  }
}
</style>
