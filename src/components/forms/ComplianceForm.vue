<template>
  <div class="compliance-form">
    <!-- 碳足迹信息卡片 -->
    <div class="form-card">
      <div class="card-header">
        <div class="header-icon">
          <el-icon><TrendCharts /></el-icon>
        </div>
        <div class="header-content">
          <h3>碳足迹信息</h3>
          <p>电池全生命周期的碳排放数据</p>
        </div>
      </div>
      <div class="card-body">
        <div class="form-row">
          <div class="form-group">
            <label class="form-label required">每功能单元碳足迹</label>
            <el-input-number
              v-model="formData.carbonFootprintPerUnit"
              :min="0"
              :precision="4"
              placeholder="请输入每功能单元碳足迹"
              size="large"
              controls-position="right"
            >
              <template #suffix>kg CO2/kWh</template>
            </el-input-number>
            <div class="field-tip">电池每kWh能量输出的碳排放量</div>
          </div>

          <div class="form-group">
            <label class="form-label required">原材料阶段贡献</label>
            <el-input-number
              v-model="formData.rawMaterialContribution"
              :min="0"
              :precision="4"
              placeholder="请输入原材料阶段碳排放贡献"
              size="large"
              controls-position="right"
            >
              <template #suffix>kg CO2</template>
            </el-input-number>
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label class="form-label required">生产阶段贡献</label>
            <el-input-number
              v-model="formData.productionContribution"
              :min="0"
              :precision="4"
              placeholder="请输入生产阶段碳排放贡献"
              size="large"
              controls-position="right"
            >
              <template #suffix>kg CO2</template>
            </el-input-number>
          </div>

          <div class="form-group">
            <label class="form-label required">分销阶段贡献</label>
            <el-input-number
              v-model="formData.distributionContribution"
              :min="0"
              :precision="4"
              placeholder="请输入分销阶段碳排放贡献"
              size="large"
              controls-position="right"
            >
              <template #suffix>kg CO2</template>
            </el-input-number>
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label class="form-label required">回收阶段贡献</label>
            <el-input-number
              v-model="formData.recyclingContribution"
              :min="0"
              :precision="4"
              placeholder="请输入回收阶段碳排放贡献"
              size="large"
              controls-position="right"
            >
              <template #suffix>kg CO2</template>
            </el-input-number>
          </div>

          <div class="form-group">
            <label class="form-label required">碳足迹性能等级</label>
            <el-select
              v-model="formData.carbonPerformanceClass"
              placeholder="请选择碳足迹性能等级"
              size="large"
            >
              <el-option label="A级 - 优秀" value="A" />
              <el-option label="B级 - 良好" value="B" />
              <el-option label="C级 - 一般" value="C" />
              <el-option label="D级 - 较差" value="D" />
            </el-select>
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label class="form-label required">碳足迹研究链接</label>
            <el-input
              v-model="formData.carbonStudyUrl"
              placeholder="请输入碳足迹研究网页链接"
              clearable
              size="large"
            >
              <template #prefix>
                <el-icon><Link /></el-icon>
              </template>
            </el-input>
          </div>

          <div class="form-group">
            <label class="form-label required">绝对电池碳足迹</label>
            <el-input-number
              v-model="formData.absoluteCarbonFootprint"
              :min="0"
              :precision="4"
              placeholder="请输入绝对电池碳足迹"
              size="large"
              controls-position="right"
            >
              <template #suffix>kg CO2</template>
            </el-input-number>
          </div>
        </div>
      </div>
    </div>

    <!-- 材料成分信息卡片 -->
    <div class="form-card">
      <div class="card-header">
        <div class="header-icon">
          <el-icon><Box /></el-icon>
        </div>
        <div class="header-content">
          <h3>材料成分信息</h3>
          <p>电池的材料组成和环境影响</p>
        </div>
      </div>
      <div class="card-body">
        <div class="form-group full-width">
          <label class="form-label required">关键原材料</label>
          <el-checkbox-group v-model="selectedCriticalMaterials" class="checkbox-group">
            <el-checkbox label="锂">锂 (Li)</el-checkbox>
            <el-checkbox label="钴">钴 (Co)</el-checkbox>
            <el-checkbox label="镍">镍 (Ni)</el-checkbox>
            <el-checkbox label="锰">锰 (Mn)</el-checkbox>
            <el-checkbox label="铁">铁 (Fe)</el-checkbox>
            <el-checkbox label="铝">铝 (Al)</el-checkbox>
          </el-checkbox-group>
          <div class="field-tip">选择电池中使用的关键原材料</div>
        </div>

        <div class="form-group full-width">
          <label class="form-label required">正负极电解液材料</label>
          <el-input
            v-model="formData.cathodeAnodeElectrolyte"
            type="textarea"
            :rows="3"
            placeholder="请详细描述正极、负极和电解液材料成分"
            size="large"
          />
        </div>

        <div class="form-group full-width">
          <label class="form-label required">危险物质</label>
          <el-input
            v-model="formData.hazardousSubstances"
            type="textarea"
            :rows="3"
            placeholder="请列出电池中的危险物质及其含量"
            size="large"
          />
        </div>

        <div class="form-group full-width">
          <label class="form-label required">物质环境影响</label>
          <el-input
            v-model="formData.materialImpact"
            type="textarea"
            :rows="3"
            placeholder="请描述材料对环境的影响评估"
            size="large"
          />
        </div>
      </div>
    </div>

    <!-- 供应链信息卡片 -->
    <div class="form-card">
      <div class="card-header">
        <div class="header-icon">
          <el-icon><Connection /></el-icon>
        </div>
        <div class="header-content">
          <h3>供应链信息</h3>
          <p>供应链透明度和责任信息</p>
        </div>
      </div>
      <div class="card-body">
        <div class="form-group full-width">
          <label class="form-label">尽职调查报告</label>
          <el-input
            v-model="formData.dueDiligenceReport"
            type="textarea"
            :rows="3"
            placeholder="请输入尽职调查报告信息"
            size="large"
          />
        </div>

        <div class="form-group full-width">
          <label class="form-label">第三方保证</label>
          <el-input
            v-model="formData.thirdPartyAssurance"
            type="textarea"
            :rows="3"
            placeholder="请输入第三方保证信息"
            size="large"
          />
        </div>

        <div class="form-row">
          <div class="form-group">
            <label class="form-label">供应链指数</label>
            <el-input
              v-model="formData.supplyChainIndex"
              placeholder="请输入供应链指数"
              clearable
              size="large"
            />
          </div>

          <div class="form-group">
            <!-- 占位符，保持布局平衡 -->
          </div>
        </div>

        <div class="form-group full-width">
          <label class="form-label required">电池及制造商一般信息</label>
          <el-input
            v-model="formData.generalInfo"
            type="textarea"
            :rows="4"
            placeholder="请输入电池及制造商的一般信息"
            size="large"
          />
        </div>
      </div>
    </div>

    <!-- 文件上传卡片 -->
    <div class="form-card">
      <div class="card-header">
        <div class="header-icon">
          <el-icon><Document /></el-icon>
        </div>
        <div class="header-content">
          <h3>相关文件</h3>
          <p>上传合规认证相关文件</p>
        </div>
      </div>
      <div class="card-body">
        <div class="form-row">
          <div class="form-group">
            <label class="form-label required">欧盟符合性声明</label>
            <FileUpload
              v-model="euDeclarationFiles"
              accept=".pdf"
              :max-size="10"
              :max-count="1"
              file-type="pdf"
            />
            <div class="field-tip">上传PDF格式的欧盟符合性声明文件，最大10MB</div>
          </div>

          <div class="form-group">
            <label class="form-label required">测试报告</label>
            <FileUpload
              v-model="testReportFiles"
              accept=".pdf"
              :max-size="10"
              :max-count="1"
              file-type="pdf"
            />
            <div class="field-tip">上传PDF格式的测试报告文件，最大10MB</div>
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label class="form-label required">拆解手册</label>
            <FileUpload
              v-model="dismantlingManualFiles"
              accept=".pdf"
              :max-size="10"
              :max-count="1"
              file-type="pdf"
            />
            <div class="field-tip">上传PDF格式的拆解手册文件，最大10MB</div>
          </div>

          <div class="form-group">
            <label class="form-label required">安全措施指南</label>
            <FileUpload
              v-model="safetyMeasuresFiles"
              accept=".pdf"
              :max-size="10"
              :max-count="1"
              file-type="pdf"
            />
            <div class="field-tip">上传PDF格式的安全措施指南文件，最大10MB</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, computed } from 'vue'
import { Link, TrendCharts, Box, Connection, Document } from '@element-plus/icons-vue'
import FileUpload from '@/components/FileUpload.vue'
import type { BatteryCompliance } from '@/types'

interface Props {
  formData: Partial<BatteryCompliance>
  formRules: any
}

const props = defineProps<Props>()

const emit = defineEmits<{
  update: [data: Partial<BatteryCompliance>]
}>()

// 选中的关键原材料
const selectedCriticalMaterials = ref<string[]>([])

// 计算关键原材料字符串
const criticalMaterialsString = computed(() => {
  return selectedCriticalMaterials.value.join('、')
})

// 文件上传的默认值
const euDeclarationFiles = computed({
  get: () => props.formData.euDeclaration || [],
  set: (value) => {
    emit('update', { ...props.formData, euDeclaration: value })
  }
})

const testReportFiles = computed({
  get: () => props.formData.testReport || [],
  set: (value) => {
    emit('update', { ...props.formData, testReport: value })
  }
})

const dismantlingManualFiles = computed({
  get: () => props.formData.dismantlingManual || [],
  set: (value) => {
    emit('update', { ...props.formData, dismantlingManual: value })
  }
})

const safetyMeasuresFiles = computed({
  get: () => props.formData.safetyMeasures || [],
  set: (value) => {
    emit('update', { ...props.formData, safetyMeasures: value })
  }
})

// 监听关键原材料选择变化
watch(selectedCriticalMaterials, (newValue) => {
  emit('update', {
    ...props.formData,
    criticalMaterials: criticalMaterialsString.value
  })
})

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
.compliance-form {
  max-width: 100%;
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  padding: var(--space-1);
}

.form-card {
  background: var(--bg-primary);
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

.form-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, var(--primary-500), var(--primary-300), var(--primary-500));
  opacity: 0;
  transition: opacity 0.3s ease;
}

.form-card:hover {
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
  transform: translateY(-8px);
  border-color: var(--primary-300);
}

.form-card:hover::before {
  opacity: 1;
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
  gap: 8px;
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
  font-weight: 600;
  color: #2c3e50;
  font-size: 14px;
  display: flex;
  align-items: center;
  gap: 4px;
}

.form-label.required::after {
  content: '*';
  color: #f56565;
  font-size: 16px;
}

.field-tip {
  font-size: 12px;
  color: #909399;
  line-height: 1.4;
  margin-top: 4px;
}

.checkbox-group {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

:deep(.el-checkbox-group) {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

:deep(.el-checkbox) {
  margin-right: 0;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .form-row {
    grid-template-columns: 1fr;
    gap: 16px;
  }
  
  .card-header {
    padding: 20px;
  }
  
  .card-body {
    padding: 24px;
  }
  
  .header-content h3 {
    font-size: 18px;
  }
  
  .checkbox-group {
    flex-direction: column;
    gap: 8px;
  }
  
  :deep(.el-checkbox-group) {
    flex-direction: column;
    gap: 8px;
  }
}

@media (max-width: 480px) {
  .card-header {
    flex-direction: column;
    text-align: center;
    gap: 12px;
  }
  
  .header-icon {
    width: 40px;
    height: 40px;
    font-size: 20px;
  }
}
</style>
