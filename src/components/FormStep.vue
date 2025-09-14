<template>
  <div class="form-step">
    <div class="step-header">
      <div class="step-title">
        <el-icon class="step-icon">
          <component :is="stepData.icon" />
        </el-icon>
        <h2>{{ stepData.title }}</h2>
      </div>
      <div class="step-info">
        <p class="step-description">{{ stepData.description }}</p>
        <div class="step-meta">
          <el-tag type="info" size="small">
            <el-icon><Clock /></el-icon>
            {{ stepData.estimatedTime }}
          </el-tag>
          <el-tag type="warning" size="small">
            <el-icon><Document /></el-icon>
            {{ stepData.requiredFields }}/{{ stepData.totalFields }} 必填
          </el-tag>
        </div>
      </div>
    </div>

    <div class="step-content">
      <div class="form-container">
        <el-form
          ref="formRef"
          :model="formData"
          :rules="formRules"
          label-width="140px"
          label-position="left"
          class="passport-form"
        >
          <slot name="form-content" :form-data="formData" :form-rules="formRules" />
        </el-form>
      </div>

    </div>

    <div class="step-actions">
      <div class="action-left">
        <el-button 
          :disabled="currentStep === 0"
          @click="handlePrev"
          :icon="ArrowLeft"
        >
          上一步
        </el-button>
        <el-button 
          type="info" 
          @click="handleSaveDraft"
          :loading="saving"
          :icon="Document"
        >
          保存草稿
        </el-button>
      </div>
      
      <div class="action-right">
        <el-button 
          v-if="!isLastStep"
          type="primary" 
          @click="handleNext"
          :disabled="!canProceed"
          :icon="ArrowRight"
        >
          下一步
        </el-button>
        <el-button 
          v-else
          type="success" 
          @click="handleSubmit"
          :disabled="!canProceed"
          :loading="submitting"
          :icon="Check"
        >
          提交审核
        </el-button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { 
  ArrowLeft, 
  ArrowRight, 
  Check, 
  Document, 
  Clock 
} from '@element-plus/icons-vue'
import type { FormInstance, FormRules } from 'element-plus'

interface Props {
  stepData: {
    id: string
    title: string
    description: string
    icon: string
    estimatedTime: string
    requiredFields: number
    totalFields: number
  }
  formData: Record<string, any>
  formRules: FormRules
  currentStep: number
  isLastStep: boolean
  canProceed: boolean
}

const props = defineProps<Props>()

const emit = defineEmits<{
  prev: []
  next: []
  saveDraft: []
  submit: []
}>()

const formRef = ref<FormInstance>()
const saving = ref(false)
const submitting = ref(false)

const handlePrev = () => {
  emit('prev')
}

const handleNext = async () => {
  if (!formRef.value) return
  
  try {
    await formRef.value.validate()
    emit('next')
  } catch (error) {
    ElMessage.warning('请完善必填信息后再继续')
  }
}

const handleSaveDraft = async () => {
  saving.value = true
  try {
    emit('saveDraft')
    ElMessage.success('草稿保存成功')
  } catch (error) {
    ElMessage.error('保存失败，请重试')
  } finally {
    saving.value = false
  }
}

const handleSubmit = async () => {
  if (!formRef.value) return
  
  try {
    // 先验证当前表单
    await formRef.value.validate()
    
    // 检查是否可以继续（这个检查包含了所有步骤的验证）
    if (!props.canProceed) {
      ElMessage.warning('请完善所有必填信息后再提交')
      return
    }
    
    await ElMessageBox.confirm(
      '确认提交审核吗？提交后将无法修改，请确保信息准确无误。',
      '确认提交',
      {
        confirmButtonText: '确认提交',
        cancelButtonText: '取消',
        type: 'warning',
        confirmButtonClass: 'el-button--danger'
      }
    )
    
    submitting.value = true
    emit('submit')
    ElMessage.success('提交成功，请等待审核')
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.warning('请完善必填信息后再提交')
    }
  } finally {
    submitting.value = false
  }
}

// 监听表单数据变化，自动保存草稿
let saveTimer: number | null = null
let isUpdating = false

watch(
  () => props.formData,
  () => {
    // 防止在更新过程中触发保存
    if (isUpdating) return
    
    if (saveTimer) {
      clearTimeout(saveTimer)
    }
    saveTimer = setTimeout(() => {
      // 自动保存草稿（静默保存，不显示消息）
      emit('saveDraft')
    }, 5000) // 5秒后自动保存，给用户更多时间
  },
  { deep: true }
)

// 暴露更新状态控制方法
defineExpose({
  setUpdating: (updating: boolean) => {
    isUpdating = updating
  }
})
</script>

<style scoped>
.form-step {
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  overflow: hidden;
}

.step-header {
  background: var(--bg-primary);
  color: var(--gray-900);
  padding: var(--space-6);
  border: 1px solid var(--gray-200);
  border-radius: var(--radius-lg);
  position: relative;
  overflow: hidden;
}

.step-header::before {
  content: '';
  position: absolute;
  top: 0;
  right: 0;
  width: 200px;
  height: 200px;
  background: radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%);
  border-radius: 50%;
  transform: translate(50%, -50%);
}

.step-title {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
  position: relative;
  z-index: 1;
}

.step-icon {
  font-size: 24px;
  color: var(--primary-600);
}

.step-title h2 {
  margin: 0;
  font-size: 24px;
  font-weight: 600;
  color: var(--gray-900);
}

.step-info {
  position: relative;
  z-index: 1;
}

.step-description {
  margin: 0 0 16px 0;
  font-size: 16px;
  color: var(--gray-600);
  line-height: 1.5;
}

.step-meta {
  display: flex;
  gap: 12px;
}

.step-meta .el-tag {
  background: rgba(255, 255, 255, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.3);
  color: white;
}

.step-content {
  padding: var(--space-4);
  min-height: 400px;
}

.form-container {
  background: #fafbfc;
  border-radius: 8px;
  padding: var(--space-4);
}

.passport-form {
  max-width: 100%;
}

.passport-form :deep(.el-form-item__label) {
  font-weight: 600;
  color: #2c3e50;
}

.passport-form :deep(.el-input__wrapper) {
  border-radius: 6px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.passport-form :deep(.el-input__wrapper:hover) {
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
}

.passport-form :deep(.el-input__wrapper.is-focus) {
  box-shadow: 0 0 0 2px rgba(64, 158, 255, 0.2);
}


.step-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 24px;
  background: #f8f9fa;
  border-top: 1px solid #e4e7ed;
}

.action-left,
.action-right {
  display: flex;
  gap: 12px;
}

/* 响应式设计 */
@media (max-width: 1024px) {
  .step-content {
    padding: 16px;
  }
}

@media (max-width: 768px) {
  .step-header {
    padding: 16px;
  }
  
  .step-title h2 {
    font-size: 20px;
  }
  
  .step-description {
    font-size: 14px;
  }
  
  .step-content {
    padding: 16px;
  }
  
  .form-container {
    padding: 16px;
  }
  
  .step-actions {
    flex-direction: column;
    gap: 12px;
    padding: 16px;
  }
  
  .action-left,
  .action-right {
    width: 100%;
    justify-content: center;
  }
}
</style>
