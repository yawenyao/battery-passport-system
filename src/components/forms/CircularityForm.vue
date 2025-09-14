<template>
  <div class="circularity-form">
    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-width="140px"
      label-position="left"
      class="passport-form"
    >
      <div class="form-sections">
      <!-- 回收材料比例区域 -->
      <div class="form-section">
        <div class="section-header">
          <h3>回收材料比例</h3>
          <p>电池中回收材料的含量比例</p>
        </div>
        
        <!-- 预消费回收比例 -->
        <div class="recycling-section">
          <h4 class="recycling-title">预消费回收比例</h4>
          <p class="recycling-desc">生产前回收的材料比例</p>
          <div class="form-grid">
            <el-form-item label="镍回收比例" prop="preConsumerNickel" required>
              <el-input-number
                v-model="formData.preConsumerNickel"
                :min="0"
                :max="100"
                :precision="2"
                placeholder="请输入镍回收比例"
                style="width: 100%"
              >
                <template #suffix>%</template>
              </el-input-number>
            </el-form-item>

            <el-form-item label="钴回收比例" prop="preConsumerCobalt" required>
              <el-input-number
                v-model="formData.preConsumerCobalt"
                :min="0"
                :max="100"
                :precision="2"
                placeholder="请输入钴回收比例"
                style="width: 100%"
              >
                <template #suffix>%</template>
              </el-input-number>
            </el-form-item>

            <el-form-item label="锂回收比例" prop="preConsumerLithium" required>
              <el-input-number
                v-model="formData.preConsumerLithium"
                :min="0"
                :max="100"
                :precision="2"
                placeholder="请输入锂回收比例"
                style="width: 100%"
              >
                <template #suffix>%</template>
              </el-input-number>
            </el-form-item>

            <el-form-item label="铅回收比例" prop="preConsumerLead" required>
              <el-input-number
                v-model="formData.preConsumerLead"
                :min="0"
                :max="100"
                :precision="2"
                placeholder="请输入铅回收比例"
                style="width: 100%"
              >
                <template #suffix>%</template>
              </el-input-number>
            </el-form-item>
          </div>
        </div>

        <!-- 后消费回收比例 -->
        <div class="recycling-section">
          <h4 class="recycling-title">后消费回收比例</h4>
          <p class="recycling-desc">使用后回收的材料比例</p>
          <div class="form-grid">
            <el-form-item label="镍回收比例" prop="postConsumerNickel" required>
              <el-input-number
                v-model="formData.postConsumerNickel"
                :min="0"
                :max="100"
                :precision="2"
                placeholder="请输入镍回收比例"
                style="width: 100%"
              >
                <template #suffix>%</template>
              </el-input-number>
            </el-form-item>

            <el-form-item label="钴回收比例" prop="postConsumerCobalt" required>
              <el-input-number
                v-model="formData.postConsumerCobalt"
                :min="0"
                :max="100"
                :precision="2"
                placeholder="请输入钴回收比例"
                style="width: 100%"
              >
                <template #suffix>%</template>
              </el-input-number>
            </el-form-item>

            <el-form-item label="锂回收比例" prop="postConsumerLithium" required>
              <el-input-number
                v-model="formData.postConsumerLithium"
                :min="0"
                :max="100"
                :precision="2"
                placeholder="请输入锂回收比例"
                style="width: 100%"
              >
                <template #suffix>%</template>
              </el-input-number>
            </el-form-item>

            <el-form-item label="铅回收比例" prop="postConsumerLead" required>
              <el-input-number
                v-model="formData.postConsumerLead"
                :min="0"
                :max="100"
                :precision="2"
                placeholder="请输入铅回收比例"
                style="width: 100%"
              >
                <template #suffix>%</template>
              </el-input-number>
            </el-form-item>
          </div>
        </div>

        <!-- 可再生材料含量 -->
        <div class="renewable-section">
          <h4 class="renewable-title">可再生材料含量</h4>
          <div class="form-grid">
            <el-form-item label="可再生材料含量" prop="renewableContent" required>
              <el-input-number
                v-model="formData.renewableContent"
                :min="0"
                :max="100"
                :precision="2"
                placeholder="请输入可再生材料含量比例"
                style="width: 100%"
              >
                <template #suffix>%</template>
              </el-input-number>
              <div class="field-help">
                电池中可再生材料的总含量比例
              </div>
            </el-form-item>
          </div>
        </div>
      </div>

      <!-- 循环经济文件区域 -->
      <div class="form-section">
        <div class="section-header">
          <h3>循环经济文件</h3>
          <p>上传循环经济相关文档</p>
        </div>
        <div class="form-grid">
          <el-form-item label="废物预防信息" prop="wastePreventionInfo">
            <FileUpload
              v-model="wastePreventionFiles"
              accept=".pdf"
              :max-size="10"
              :max-count="1"
              file-type="pdf"
              @change="handleFileChange"
            />
            <div class="field-help">
              上传PDF格式的废物预防信息文件，最大10MB
            </div>
          </el-form-item>

          <el-form-item label="单独收集信息" prop="separateCollectionInfo">
            <FileUpload
              v-model="separateCollectionFiles"
              accept=".pdf"
              :max-size="10"
              :max-count="1"
              file-type="pdf"
              @change="handleFileChange"
            />
            <div class="field-help">
              上传PDF格式的单独收集信息文件，最大10MB
            </div>
          </el-form-item>

          <el-form-item label="电池收集处理信息" prop="batteryCollectionInfo">
            <FileUpload
              v-model="batteryCollectionFiles"
              accept=".pdf"
              :max-size="10"
              :max-count="1"
              file-type="pdf"
              @change="handleFileChange"
            />
            <div class="field-help">
              上传PDF格式的电池收集处理信息文件，最大10MB
            </div>
          </el-form-item>
        </div>
      </div>

      <!-- 回收比例统计 -->
      <div class="form-section">
        <div class="section-header">
          <h3>回收比例统计</h3>
          <p>自动计算的回收比例统计信息</p>
        </div>
        <div class="statistics-grid">
          <div class="stat-item">
            <div class="stat-label">预消费总回收比例</div>
            <div class="stat-value">{{ preConsumerTotal }}%</div>
          </div>
          <div class="stat-item">
            <div class="stat-label">后消费总回收比例</div>
            <div class="stat-value">{{ postConsumerTotal }}%</div>
          </div>
          <div class="stat-item">
            <div class="stat-label">总回收比例</div>
            <div class="stat-value">{{ totalRecycling }}%</div>
          </div>
          <div class="stat-item">
            <div class="stat-label">可再生材料含量</div>
            <div class="stat-value">{{ formData.renewableContent || 0 }}%</div>
          </div>
        </div>
      </div>
      </div>
    </el-form>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, computed } from 'vue'
import type { FormInstance } from 'element-plus'
import FileUpload from '@/components/FileUpload.vue'
import type { BatteryCircularity } from '@/types'

interface Props {
  formData: Partial<BatteryCircularity>
  formRules: any
}

const props = defineProps<Props>()

const emit = defineEmits<{
  update: [data: Partial<BatteryCircularity>]
}>()

const formRef = ref<FormInstance>()

// 计算预消费总回收比例
const preConsumerTotal = computed(() => {
  const { preConsumerNickel = 0, preConsumerCobalt = 0, preConsumerLithium = 0, preConsumerLead = 0 } = props.formData
  return (preConsumerNickel + preConsumerCobalt + preConsumerLithium + preConsumerLead).toFixed(2)
})

// 计算后消费总回收比例
const postConsumerTotal = computed(() => {
  const { postConsumerNickel = 0, postConsumerCobalt = 0, postConsumerLithium = 0, postConsumerLead = 0 } = props.formData
  return (postConsumerNickel + postConsumerCobalt + postConsumerLithium + postConsumerLead).toFixed(2)
})

// 计算总回收比例
const totalRecycling = computed(() => {
  return (parseFloat(preConsumerTotal.value) + parseFloat(postConsumerTotal.value)).toFixed(2)
})

// 文件上传的默认值
const wastePreventionFiles = computed({
  get: () => props.formData.wastePreventionInfo || [],
  set: (value) => {
    const updatedData = { ...props.formData, wastePreventionInfo: value }
    emit('update', updatedData)
  }
})

const separateCollectionFiles = computed({
  get: () => props.formData.separateCollectionInfo || [],
  set: (value) => {
    const updatedData = { ...props.formData, separateCollectionInfo: value }
    emit('update', updatedData)
  }
})

const batteryCollectionFiles = computed({
  get: () => props.formData.batteryCollectionInfo || [],
  set: (value) => {
    const updatedData = { ...props.formData, batteryCollectionInfo: value }
    emit('update', updatedData)
  }
})

// 处理文件变化
const handleFileChange = () => {
  // 立即更新数据到父组件
  const updatedData = {
    ...props.formData,
    wastePreventionInfo: wastePreventionFiles.value,
    separateCollectionInfo: separateCollectionFiles.value,
    batteryCollectionInfo: batteryCollectionFiles.value
  }
  
  console.log('文件变化，更新数据:', {
    wastePreventionInfo: wastePreventionFiles.value,
    separateCollectionInfo: separateCollectionFiles.value,
    batteryCollectionInfo: batteryCollectionFiles.value
  })
  
  emit('update', updatedData)
  
  // 文件上传字段已设为非必填，不需要触发表单验证
}

// 监听文件列表变化，确保数据同步
watch([wastePreventionFiles, separateCollectionFiles, batteryCollectionFiles], () => {
  const updatedData = {
    ...props.formData,
    wastePreventionInfo: wastePreventionFiles.value,
    separateCollectionInfo: separateCollectionFiles.value,
    batteryCollectionInfo: batteryCollectionFiles.value
  }
  console.log('文件列表变化，更新数据:', updatedData)
  emit('update', updatedData)
}, { deep: true })

// 监听表单数据变化
watch(
  () => props.formData,
  (newData) => {
    emit('update', newData)
  },
  { deep: true }
)
</script>

<style scoped>
.circularity-form {
  max-width: 100%;
  display: flex;
  flex-direction: column;
  gap: var(--space-6);
  padding: var(--space-2);
}

.form-sections {
  display: flex;
  flex-direction: column;
  gap: var(--space-6);
}

.form-section {
  background: linear-gradient(135deg, #ffffff 0%, #f8fafc 100%);
  border: 1px solid var(--gray-200);
  border-radius: var(--radius-lg);
  padding: var(--space-6);
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
  animation: fadeInUp 0.8s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  backdrop-filter: blur(10px);
  margin-bottom: var(--space-2);
  overflow: hidden;
}

.form-section::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, var(--primary-500), var(--primary-300), var(--primary-500));
  opacity: 0;
  transition: opacity 0.3s ease;
  border-radius: var(--radius-2xl) var(--radius-2xl) 0 0;
}

.form-section:hover {
  border-color: var(--primary-300);
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
  transform: translateY(-8px);
}

.form-section:hover::before {
  opacity: 1;
}

.section-header {
  background: var(--bg-primary);
  border-bottom: 2px solid var(--gray-200);
  padding: var(--space-6) var(--space-8);
  display: flex;
  align-items: center;
  gap: var(--space-4);
  position: relative;
  margin-left: calc(-1 * var(--space-6));
  margin-right: calc(-1 * var(--space-6));
  margin-top: calc(-1 * var(--space-6));
  margin-bottom: var(--space-6);
}

.section-header::before {
  content: '';
  width: 3px;
  height: 24px;
  background: var(--primary-600);
  border-radius: var(--radius-sm);
  flex-shrink: 0;
}

.section-header::after {
  content: '';
  position: absolute;
  bottom: -2px;
  left: 0;
  right: 0;
  height: 2px;
  background: var(--primary-600);
  opacity: 0.3;
}

.section-header h3 {
  margin: 0 0 var(--space-1) 0;
  color: var(--gray-900);
  font-size: var(--text-xl);
  font-weight: var(--font-bold);
  line-height: var(--leading-tight);
  letter-spacing: -0.025em;
}

.section-header p {
  margin: 0;
  color: var(--gray-500);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.recycling-section {
  margin-bottom: 32px;
  padding: 20px;
  background: #f8f9fa;
  border-radius: 8px;
  border: 1px solid #e9ecef;
}

.recycling-title {
  margin: 0 0 8px 0;
  color: #2c3e50;
  font-size: 16px;
  font-weight: 600;
}

.recycling-desc {
  margin: 0 0 20px 0;
  color: #606266;
  font-size: 14px;
}

.renewable-section {
  padding: 20px;
  background: linear-gradient(135deg, #e8f5e8 0%, #f0f9ff 100%);
  border-radius: 8px;
  border: 1px solid #c3e6c3;
}

.renewable-title {
  margin: 0 0 20px 0;
  color: #2c3e50;
  font-size: 16px;
  font-weight: 600;
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
}

.field-help {
  font-size: 12px;
  color: #909399;
  margin-top: 4px;
  line-height: 1.4;
}

.statistics-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
}

.stat-item {
  background: var(--bg-primary);
  color: var(--gray-900);
  padding: var(--space-5);
  border: 1px solid var(--gray-200);
  border-radius: var(--radius-lg);
  text-align: center;
  transition: transform 0.3s ease;
}

.stat-item:hover {
  transform: translateY(-2px);
}

.stat-label {
  font-size: 14px;
  margin-bottom: 8px;
  opacity: 0.9;
}

.stat-value {
  font-size: 24px;
  font-weight: 600;
  margin: 0;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .form-grid {
    grid-template-columns: 1fr;
    gap: 16px;
  }
  
  .statistics-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }
  
  .form-section {
    padding: 16px;
  }
  
  .recycling-section,
  .renewable-section {
    padding: 16px;
  }
  
  .section-header {
    margin-bottom: 16px;
    padding-bottom: 12px;
  }
  
  .section-header h3 {
    font-size: 16px;
  }
  
  .stat-item {
    padding: 16px;
  }
  
  .stat-value {
    font-size: 20px;
  }
}

/* 统一表单行布局 */
.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-6);
  margin-bottom: var(--space-6);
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

@media (max-width: 480px) {
  .statistics-grid {
    grid-template-columns: 1fr;
  }
}
</style>
