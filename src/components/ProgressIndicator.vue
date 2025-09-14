<template>
  <div class="progress-indicator">
    <div class="progress-header">
      <h3>电池护照信息采集</h3>
      <div class="progress-stats">
        <span class="progress-text">进度: {{ progress }}%</span>
        <span class="step-text">步骤 {{ currentStep + 1 }}/{{ totalSteps }}</span>
      </div>
    </div>
    
    <div class="progress-bar">
      <div class="progress-fill" :style="{ width: `${progress}%` }"></div>
    </div>
    
    <div class="steps-container">
      <div 
        v-for="(step, index) in steps" 
        :key="step.id"
        class="step-item"
        :class="{
          'completed': step.completed,
          'current': step.current,
          'disabled': !step.completed && !step.current
        }"
        @click="handleStepClick(index)"
      >
        <div class="step-icon">
          <el-icon v-if="step.completed" class="completed-icon">
            <Check />
          </el-icon>
          <el-icon v-else-if="step.current" class="current-icon">
            <Loading />
          </el-icon>
          <span v-else class="step-number">{{ index + 1 }}</span>
        </div>
        
        <div class="step-content">
          <h4 class="step-title">{{ step.title }}</h4>
          <p class="step-description">{{ step.description }}</p>
          <div class="step-meta">
            <span class="step-time">{{ step.estimatedTime }}</span>
            <span class="step-fields">{{ step.requiredFields }}/{{ step.totalFields }} 必填</span>
          </div>
        </div>
        
        <div v-if="step.completed" class="step-status">
          <el-tag type="success" size="small">已完成</el-tag>
        </div>
        <div v-else-if="step.current" class="step-status">
          <el-tag type="primary" size="small">进行中</el-tag>
        </div>
        <div v-else class="step-status">
          <el-tag type="info" size="small">待填写</el-tag>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { Check, Loading } from '@element-plus/icons-vue'
import type { FormStep } from '@/types'

interface Props {
  steps: FormStep[]
  currentStep: number
}

const props = defineProps<Props>()

const emit = defineEmits<{
  stepClick: [index: number]
}>()

const totalSteps = computed(() => props.steps.length)

const progress = computed(() => {
  const completedSteps = props.steps.filter(step => step.completed).length
  return Math.round((completedSteps / totalSteps.value) * 100)
})

const handleStepClick = (index: number) => {
  const step = props.steps[index]
  // 只有已完成的步骤或当前步骤可以点击
  if (step.completed || step.current) {
    emit('stepClick', index)
  }
}
</script>

<style scoped>
.progress-indicator {
  background: white;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  margin-bottom: 24px;
}

.progress-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.progress-header h3 {
  margin: 0;
  color: #2c3e50;
  font-size: 20px;
  font-weight: 600;
}

.progress-stats {
  display: flex;
  gap: 16px;
  align-items: center;
}

.progress-text {
  color: #409EFF;
  font-weight: 600;
  font-size: 16px;
}

.step-text {
  color: #909399;
  font-size: 14px;
}

.progress-bar {
  height: 8px;
  background: #f0f2f5;
  border-radius: 4px;
  overflow: hidden;
  margin-bottom: 24px;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #409EFF 0%, #67C23A 100%);
  border-radius: 4px;
  transition: width 0.3s ease;
}

.steps-container {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--space-3);
}

.step-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: var(--space-3);
  border: 2px solid #f0f2f5;
  border-radius: var(--radius-lg);
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  text-align: center;
}

.step-item:hover:not(.disabled) {
  border-color: #409EFF;
  box-shadow: 0 2px 8px rgba(64, 158, 255, 0.15);
}

.step-item.completed {
  border-color: #67C23A;
  background: linear-gradient(135deg, #f0f9ff 0%, #e6f7ff 100%);
}

.step-item.current {
  border-color: #409EFF;
  background: linear-gradient(135deg, #f0f9ff 0%, #e6f7ff 100%);
  box-shadow: 0 4px 12px rgba(64, 158, 255, 0.2);
}

.step-item.disabled {
  cursor: not-allowed;
  opacity: 0.6;
}

.step-icon {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: var(--space-2);
  flex-shrink: 0;
}

.step-item.completed .step-icon {
  background: #67C23A;
  color: white;
}

.step-item.current .step-icon {
  background: #409EFF;
  color: white;
}

.step-item:not(.completed):not(.current) .step-icon {
  background: #f0f2f5;
  color: #909399;
}

.completed-icon,
.current-icon {
  font-size: 20px;
}

.current-icon {
  animation: rotate 2s linear infinite;
}

@keyframes rotate {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.step-number {
  font-weight: 600;
  font-size: 16px;
}

.step-content {
  flex: 1;
  min-width: 0;
  width: 100%;
}

.step-title {
  margin: 0 0 var(--space-1) 0;
  color: #2c3e50;
  font-size: var(--text-sm);
  font-weight: 600;
  line-height: var(--leading-tight);
}

.step-description {
  margin: 0 0 var(--space-1) 0;
  color: #606266;
  font-size: var(--text-xs);
  line-height: var(--leading-tight);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.step-meta {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
  font-size: var(--text-xs);
  color: #909399;
}

.step-time {
  display: flex;
  align-items: center;
  gap: 4px;
}

.step-time::before {
  content: '⏱️';
  font-size: 12px;
}

.step-fields {
  display: flex;
  align-items: center;
  gap: 4px;
}

.step-fields::before {
  content: '📝';
  font-size: 12px;
}

.step-status {
  flex-shrink: 0;
}

/* 响应式设计 */
@media (max-width: 1024px) {
  .steps-container {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .steps-container {
    grid-template-columns: 1fr;
  }
  
  .step-item {
    flex-direction: row;
    text-align: left;
  }
  
  .step-icon {
    margin-right: var(--space-3);
    margin-bottom: 0;
  }
  
  .step-meta {
    flex-direction: row;
  }
}

@media (max-width: 480px) {
  .progress-header {
    flex-direction: column;
    align-items: flex-start;
    gap: var(--space-2);
  }
  
  .progress-stats {
    gap: var(--space-2);
  }
}
</style>
