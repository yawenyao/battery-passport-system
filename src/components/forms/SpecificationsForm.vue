<template>
  <div class="specifications-form">
    <!-- 容量与电压卡片 -->
    <div class="form-card">
      <div class="card-header">
        <div class="header-icon">
          <el-icon><DataBoard /></el-icon>
        </div>
        <div class="header-content">
          <h3>容量与电压</h3>
          <p>电池的基本电气参数</p>
        </div>
      </div>
      <div class="card-body">
        <div class="form-row">
          <div class="form-group">
            <label class="form-label required">额定容量</label>
            <el-input-number
              v-model="formData.ratedCapacity"
              :min="0"
              :precision="2"
              placeholder="请输入额定容量"
              size="large"
              controls-position="right"
            >
              <template #suffix>Ah</template>
            </el-input-number>
            <div class="field-tip">电池在标准条件下的额定容量</div>
          </div>

          <div class="form-group">
            <label class="form-label">剩余容量</label>
            <el-input-number
              v-model="formData.remainingCapacity"
              :min="0"
              :precision="2"
              placeholder="请输入剩余容量"
              size="large"
              controls-position="right"
            >
              <template #suffix>Ah</template>
            </el-input-number>
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label class="form-label required">容量衰减</label>
            <el-input-number
              v-model="formData.capacityFade"
              :min="0"
              :max="100"
              :precision="2"
              placeholder="请输入容量衰减百分比"
              size="large"
              controls-position="right"
            >
              <template #suffix>%</template>
            </el-input-number>
          </div>

          <div class="form-group">
            <label class="form-label required">标称电压</label>
            <el-input-number
              v-model="formData.nominalVoltage"
              :min="0"
              :precision="2"
              placeholder="请输入标称电压"
              size="large"
              controls-position="right"
            >
              <template #suffix>V</template>
            </el-input-number>
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label class="form-label required">最低电压</label>
            <el-input-number
              v-model="formData.minVoltage"
              :min="0"
              :precision="2"
              placeholder="请输入最低电压"
              size="large"
              controls-position="right"
            >
              <template #suffix>V</template>
            </el-input-number>
          </div>

          <div class="form-group">
            <label class="form-label required">最高电压</label>
            <el-input-number
              v-model="formData.maxVoltage"
              :min="0"
              :precision="2"
              placeholder="请输入最高电压"
              size="large"
              controls-position="right"
            >
              <template #suffix>V</template>
            </el-input-number>
          </div>
        </div>
      </div>
    </div>

    <!-- 功率与效率卡片 -->
    <div class="form-card">
      <div class="card-header">
        <div class="header-icon">
          <el-icon><Lightning /></el-icon>
        </div>
        <div class="header-content">
          <h3>功率与效率</h3>
          <p>电池的功率特性和效率参数</p>
        </div>
      </div>
      <div class="card-body">
        <div class="form-row">
          <div class="form-group">
            <label class="form-label required">原始功率能力</label>
            <el-input-number
              v-model="formData.originalPower"
              :min="0"
              :precision="2"
              placeholder="请输入原始功率能力"
              size="large"
              controls-position="right"
            >
              <template #suffix>W</template>
            </el-input-number>
          </div>

          <div class="form-group">
            <label class="form-label">剩余功率能力</label>
            <el-input-number
              v-model="formData.remainingPower"
              :min="0"
              :precision="2"
              placeholder="请输入剩余功率能力"
              size="large"
              controls-position="right"
            >
              <template #suffix>W</template>
            </el-input-number>
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label class="form-label required">功率衰减</label>
            <el-input-number
              v-model="formData.powerFade"
              :min="0"
              :max="100"
              :precision="2"
              placeholder="请输入功率衰减百分比"
              size="large"
              controls-position="right"
            >
              <template #suffix>%</template>
            </el-input-number>
          </div>

          <div class="form-group">
            <label class="form-label required">最大允许功率</label>
            <el-input-number
              v-model="formData.maxPermittedPower"
              :min="0"
              :precision="2"
              placeholder="请输入最大允许功率"
              size="large"
              controls-position="right"
            >
              <template #suffix>W</template>
            </el-input-number>
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label class="form-label required">初始循环效率</label>
            <el-input-number
              v-model="formData.initialEfficiency"
              :min="0"
              :max="100"
              :precision="2"
              placeholder="请输入初始循环效率"
              size="large"
              controls-position="right"
            >
              <template #suffix>%</template>
            </el-input-number>
          </div>

          <div class="form-group">
            <label class="form-label required">50%循环效率</label>
            <el-input-number
              v-model="formData.efficiency50Cycle"
              :min="0"
              :max="100"
              :precision="2"
              placeholder="请输入50%循环寿命时的效率"
              size="large"
              controls-position="right"
            >
              <template #suffix>%</template>
            </el-input-number>
          </div>
        </div>
      </div>
    </div>

    <!-- 寿命与耐久性卡片 -->
    <div class="form-card">
      <div class="card-header">
        <div class="header-icon">
          <el-icon><Timer /></el-icon>
        </div>
        <div class="header-content">
          <h3>寿命与耐久性</h3>
          <p>电池的寿命预期和耐久性参数</p>
        </div>
      </div>
      <div class="card-body">
        <div class="form-row">
          <div class="form-group">
            <label class="form-label required">预期寿命(年)</label>
            <el-input-number
              v-model="formData.expectedLifetimeYears"
              :min="0"
              :precision="1"
              placeholder="请输入预期寿命年数"
              size="large"
              controls-position="right"
            >
              <template #suffix>年</template>
            </el-input-number>
          </div>

          <div class="form-group">
            <label class="form-label required">预期循环次数</label>
            <el-input-number
              v-model="formData.expectedLifetimeCycles"
              :min="0"
              placeholder="请输入预期循环次数"
              size="large"
              controls-position="right"
            >
              <template #suffix>次</template>
            </el-input-number>
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label class="form-label required">初始内阻</label>
            <el-input-number
              v-model="formData.initialResistance"
              :min="0"
              :precision="4"
              placeholder="请输入初始内阻"
              size="large"
              controls-position="right"
            >
              <template #suffix>Ω</template>
            </el-input-number>
          </div>

          <div class="form-group">
            <label class="form-label required">内阻增加</label>
            <el-input-number
              v-model="formData.resistanceIncrease"
              :min="0"
              :max="100"
              :precision="2"
              placeholder="请输入内阻增加百分比"
              size="large"
              controls-position="right"
            >
              <template #suffix>%</template>
            </el-input-number>
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label class="form-label">循环寿命测试</label>
            <el-input
              v-model="formData.cycleLifeReferenceTest"
              placeholder="请输入循环寿命参考测试信息"
              clearable
              size="large"
            />
          </div>

          <div class="form-group">
            <label class="form-label">C率测试</label>
            <el-input-number
              v-model="formData.cRateTest"
              :min="0"
              :precision="2"
              placeholder="请输入C率测试值"
              size="large"
              controls-position="right"
            >
              <template #suffix>A/Ah</template>
            </el-input-number>
          </div>
        </div>
      </div>
    </div>

    <!-- 自放电特性卡片 -->
    <div class="form-card">
      <div class="card-header">
        <div class="header-icon">
          <el-icon><TrendCharts /></el-icon>
        </div>
        <div class="header-content">
          <h3>自放电特性</h3>
          <p>电池的自放电相关参数</p>
        </div>
      </div>
      <div class="card-body">
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">初始自放电率</label>
            <el-input-number
              v-model="formData.initialSelfDischarge"
              :min="0"
              :precision="2"
              placeholder="请输入初始自放电率"
              size="large"
              controls-position="right"
            >
              <template #suffix>%/月</template>
            </el-input-number>
          </div>

          <div class="form-group">
            <label class="form-label">当前自放电率</label>
            <el-input-number
              v-model="formData.currentSelfDischarge"
              :min="0"
              :precision="2"
              placeholder="请输入当前自放电率"
              size="large"
              controls-position="right"
            >
              <template #suffix>%/月</template>
            </el-input-number>
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label class="form-label">自放电率变化</label>
            <el-input-number
              v-model="formData.selfDischargeEvolution"
              :min="-100"
              :max="100"
              :precision="2"
              placeholder="请输入自放电率变化"
              size="large"
              controls-position="right"
            >
              <template #suffix>%</template>
            </el-input-number>
          </div>

          <div class="form-group">
            <!-- 占位符，保持布局平衡 -->
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { watch } from 'vue'
import { Lightning, Timer, TrendCharts, DataBoard } from '@element-plus/icons-vue'
import type { BatterySpecifications } from '@/types'

interface Props {
  formData: Partial<BatterySpecifications>
  formRules: any
}

const props = defineProps<Props>()

const emit = defineEmits<{
  update: [data: Partial<BatterySpecifications>]
}>()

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
.specifications-form {
  max-width: 100%;
  display: flex;
  flex-direction: column;
  gap: var(--space-6);
  padding: var(--space-2);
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
  padding: var(--space-6);
  background: var(--bg-primary);
  position: relative;
}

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

/* 动画效果 */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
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
