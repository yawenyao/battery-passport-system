<template>
  <div class="passport-create">

    <!-- 进度指示器 -->
    <ProgressIndicator
      :steps="formSteps"
      :current-step="currentStep"
      @step-click="handleStepClick"
    />

    <!-- 表单步骤内容 -->
    <FormStep
      :step-data="currentStepData"
      :form-data="currentFormData"
      :form-rules="currentFormRules"
      :current-step="currentStep"
      :is-last-step="isLastStep"
      :can-proceed="canProceed"
      @prev="handlePrev"
      @next="handleNext"
      @save-draft="handleSaveDraft"
      @submit="handleSubmit"
    >
      <template #form-content="{ formData, formRules }">
        <!-- 身份信息表单 -->
        <IdentityForm
          v-if="currentStep === 0"
          :form-data="formData"
          :form-rules="formRules"
          @update="handleFormUpdate"
        />

        <!-- 技术规格表单 -->
        <SpecificationsForm
          v-else-if="currentStep === 1"
          :form-data="formData"
          :form-rules="formRules"
          @update="handleFormUpdate"
        />

        <!-- 合规认证表单 -->
        <ComplianceForm
          v-else-if="currentStep === 2"
          :form-data="formData"
          :form-rules="formRules"
          @update="handleFormUpdate"
        />

        <!-- 循环经济表单 -->
        <CircularityForm
          v-else-if="currentStep === 3"
          :form-data="formData"
          :form-rules="formRules"
          @update="handleFormUpdate"
        />
      </template>

    </FormStep>

    <!-- 预览对话框 -->
    <el-dialog
      v-model="previewVisible"
      title="电池护照预览"
      width="80%"
      :before-close="handlePreviewClose"
    >
      <div class="passport-preview">
        <div class="preview-header">
          <h2>电池护照</h2>
          <p>Battery Passport</p>
        </div>
        <div class="preview-content">
          <!-- 这里可以添加完整的护照预览内容 -->
          <p>护照预览功能开发中...</p>
        </div>
      </div>
      <template #footer>
        <el-button @click="previewVisible = false">关闭</el-button>
        <el-button type="primary" @click="handleSubmit">提交</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Document, View } from '@element-plus/icons-vue'
import { usePassportStore } from '@/stores/passport'
import ProgressIndicator from '@/components/ProgressIndicator.vue'
import FormStep from '@/components/FormStep.vue'
import IdentityForm from '@/components/forms/IdentityForm.vue'
import SpecificationsForm from '@/components/forms/SpecificationsForm.vue'
import ComplianceForm from '@/components/forms/ComplianceForm.vue'
import CircularityForm from '@/components/forms/CircularityForm.vue'
import type { BatteryIdentity, BatterySpecifications, BatteryCompliance, BatteryCircularity } from '@/types'

const router = useRouter()
const passportStore = usePassportStore()

// 响应式数据
const saving = ref(false)
const previewVisible = ref(false)

// 从store获取数据
const currentPassport = computed(() => passportStore.currentPassport)
const currentStep = computed(() => passportStore.currentStep)
const formSteps = computed(() => passportStore.formSteps)
const progress = computed(() => passportStore.progress)
const currentStepData = computed(() => passportStore.currentStepData)
const canProceed = computed(() => passportStore.canProceed)
const isLastStep = computed(() => passportStore.isLastStep)

// 当前表单数据
const currentFormData = computed(() => {
  if (!currentPassport.value) return {}
  
  switch (currentStep.value) {
    case 0:
      return currentPassport.value.identity || {}
    case 1:
      return currentPassport.value.specifications || {}
    case 2:
      return currentPassport.value.compliance || {}
    case 3:
      return currentPassport.value.circularity || {}
    default:
      return {}
  }
})

// 当前表单验证规则
const currentFormRules = computed(() => {
  switch (currentStep.value) {
    case 0: // 身份信息验证规则
      return {
        batteryId: [
          { required: true, message: '请输入电池标识符', trigger: 'blur' },
          { min: 8, max: 20, message: '电池标识符长度为8-20位', trigger: 'blur' },
          { 
            validator: (rule: any, value: string, callback: any) => {
              if (value && !/^[A-Z0-9]+$/.test(value)) {
                callback(new Error('电池标识符只能包含大写字母和数字'))
              } else {
                callback()
              }
            }, 
            trigger: 'blur' 
          }
        ],
        manufacturerId: [
          { required: true, message: '请选择制造商', trigger: 'change' }
        ],
        batteryCategory: [
          { required: true, message: '请选择电池类别', trigger: 'change' }
        ],
        chemistryType: [
          { required: true, message: '请选择化学类型', trigger: 'change' }
        ],
        manufacturingPlace: [
          { required: true, message: '请输入生产地点', trigger: 'blur' }
        ],
        manufacturingDate: [
          { required: true, message: '请选择生产日期', trigger: 'change' }
        ],
        warrantyPeriod: [
          { required: true, message: '请输入保修期', trigger: 'blur' }
        ],
        batteryMass: [
          { required: true, message: '请输入电池质量', trigger: 'blur' },
          { type: 'number' as const, min: 0, message: '电池质量必须大于0', trigger: 'blur' }
        ],
        batteryStatus: [
          { required: true, message: '请选择电池状态', trigger: 'change' }
        ]
      }
    
    case 1: // 技术规格验证规则
      return {
        ratedCapacity: [
          { required: true, message: '请输入额定容量', trigger: 'blur' },
          { type: 'number' as const, min: 0, message: '额定容量必须大于0', trigger: 'blur' }
        ],
        capacityFade: [
          { required: true, message: '请输入容量衰减', trigger: 'blur' },
          { type: 'number' as const, min: 0, max: 100, message: '容量衰减范围为0-100%', trigger: 'blur' }
        ],
        nominalVoltage: [
          { required: true, message: '请输入标称电压', trigger: 'blur' },
          { type: 'number' as const, min: 0, message: '标称电压必须大于0', trigger: 'blur' }
        ],
        minVoltage: [
          { required: true, message: '请输入最低电压', trigger: 'blur' },
          { type: 'number' as const, min: 0, message: '最低电压必须大于0', trigger: 'blur' }
        ],
        maxVoltage: [
          { required: true, message: '请输入最高电压', trigger: 'blur' },
          { type: 'number' as const, min: 0, message: '最高电压必须大于0', trigger: 'blur' }
        ],
        originalPower: [
          { required: true, message: '请输入原始功率能力', trigger: 'blur' },
          { type: 'number' as const, min: 0, message: '原始功率能力必须大于0', trigger: 'blur' }
        ],
        powerFade: [
          { required: true, message: '请输入功率衰减', trigger: 'blur' },
          { type: 'number' as const, min: 0, max: 100, message: '功率衰减范围为0-100%', trigger: 'blur' }
        ],
        maxPermittedPower: [
          { required: true, message: '请输入最大允许功率', trigger: 'blur' },
          { type: 'number' as const, min: 0, message: '最大允许功率必须大于0', trigger: 'blur' }
        ],
        initialEfficiency: [
          { required: true, message: '请输入初始循环效率', trigger: 'blur' },
          { type: 'number' as const, min: 0, max: 100, message: '初始循环效率范围为0-100%', trigger: 'blur' }
        ],
        efficiency50Cycle: [
          { required: true, message: '请输入50%循环效率', trigger: 'blur' },
          { type: 'number' as const, min: 0, max: 100, message: '50%循环效率范围为0-100%', trigger: 'blur' }
        ],
        expectedLifetimeYears: [
          { required: true, message: '请输入预期寿命年数', trigger: 'blur' },
          { type: 'number' as const, min: 0, message: '预期寿命年数必须大于0', trigger: 'blur' }
        ],
        expectedLifetimeCycles: [
          { required: true, message: '请输入预期循环次数', trigger: 'blur' },
          { type: 'number' as const, min: 0, message: '预期循环次数必须大于0', trigger: 'blur' }
        ],
        initialResistance: [
          { required: true, message: '请输入初始内阻', trigger: 'blur' },
          { type: 'number' as const, min: 0, message: '初始内阻必须大于0', trigger: 'blur' }
        ],
        resistanceIncrease: [
          { required: true, message: '请输入内阻增加', trigger: 'blur' },
          { type: 'number' as const, min: 0, max: 100, message: '内阻增加范围为0-100%', trigger: 'blur' }
        ]
      }
    
    case 2: // 合规认证验证规则
      return {
        carbonFootprintPerUnit: [
          { required: true, message: '请输入每功能单元碳足迹', trigger: 'blur' },
          { type: 'number' as const, min: 0, message: '每功能单元碳足迹必须大于0', trigger: 'blur' }
        ],
        rawMaterialContribution: [
          { required: true, message: '请输入原材料阶段贡献', trigger: 'blur' },
          { type: 'number' as const, min: 0, message: '原材料阶段贡献必须大于0', trigger: 'blur' }
        ],
        productionContribution: [
          { required: true, message: '请输入生产阶段贡献', trigger: 'blur' },
          { type: 'number' as const, min: 0, message: '生产阶段贡献必须大于0', trigger: 'blur' }
        ],
        distributionContribution: [
          { required: true, message: '请输入分销阶段贡献', trigger: 'blur' },
          { type: 'number' as const, min: 0, message: '分销阶段贡献必须大于0', trigger: 'blur' }
        ],
        recyclingContribution: [
          { required: true, message: '请输入回收阶段贡献', trigger: 'blur' },
          { type: 'number' as const, min: 0, message: '回收阶段贡献必须大于0', trigger: 'blur' }
        ],
        carbonPerformanceClass: [
          { required: true, message: '请选择碳足迹性能等级', trigger: 'change' }
        ],
        carbonStudyUrl: [
          { required: true, message: '请输入碳足迹研究链接', trigger: 'blur' },
          { type: 'url' as const, message: '请输入有效的URL地址', trigger: 'blur' }
        ],
        absoluteCarbonFootprint: [
          { required: true, message: '请输入绝对电池碳足迹', trigger: 'blur' },
          { type: 'number' as const, min: 0, message: '绝对电池碳足迹必须大于0', trigger: 'blur' }
        ],
        criticalMaterials: [
          { required: true, message: '请选择关键原材料', trigger: 'change' }
        ],
        cathodeAnodeElectrolyte: [
          { required: true, message: '请输入正负极电解液材料', trigger: 'blur' }
        ],
        hazardousSubstances: [
          { required: true, message: '请输入危险物质信息', trigger: 'blur' }
        ],
        materialImpact: [
          { required: true, message: '请输入物质环境影响', trigger: 'blur' }
        ],
        generalInfo: [
          { required: true, message: '请输入电池及制造商一般信息', trigger: 'blur' }
        ]
      }
    
    case 3: // 循环经济验证规则
      return {
        preConsumerNickel: [
          { required: true, message: '请输入预消费镍回收比例', trigger: 'blur' },
          { type: 'number' as const, min: 0, max: 100, message: '回收比例范围为0-100%', trigger: 'blur' }
        ],
        preConsumerCobalt: [
          { required: true, message: '请输入预消费钴回收比例', trigger: 'blur' },
          { type: 'number' as const, min: 0, max: 100, message: '回收比例范围为0-100%', trigger: 'blur' }
        ],
        preConsumerLithium: [
          { required: true, message: '请输入预消费锂回收比例', trigger: 'blur' },
          { type: 'number' as const, min: 0, max: 100, message: '回收比例范围为0-100%', trigger: 'blur' }
        ],
        preConsumerLead: [
          { required: true, message: '请输入预消费铅回收比例', trigger: 'blur' },
          { type: 'number' as const, min: 0, max: 100, message: '回收比例范围为0-100%', trigger: 'blur' }
        ],
        postConsumerNickel: [
          { required: true, message: '请输入后消费镍回收比例', trigger: 'blur' },
          { type: 'number' as const, min: 0, max: 100, message: '回收比例范围为0-100%', trigger: 'blur' }
        ],
        postConsumerCobalt: [
          { required: true, message: '请输入后消费钴回收比例', trigger: 'blur' },
          { type: 'number' as const, min: 0, max: 100, message: '回收比例范围为0-100%', trigger: 'blur' }
        ],
        postConsumerLithium: [
          { required: true, message: '请输入后消费锂回收比例', trigger: 'blur' },
          { type: 'number' as const, min: 0, max: 100, message: '回收比例范围为0-100%', trigger: 'blur' }
        ],
        postConsumerLead: [
          { required: true, message: '请输入后消费铅回收比例', trigger: 'blur' },
          { type: 'number' as const, min: 0, max: 100, message: '回收比例范围为0-100%', trigger: 'blur' }
        ],
        renewableContent: [
          { required: true, message: '请输入可再生材料含量', trigger: 'blur' },
          { type: 'number' as const, min: 0, max: 100, message: '可再生材料含量范围为0-100%', trigger: 'blur' }
        ],
        wastePreventionInfo: [],
        separateCollectionInfo: [],
        batteryCollectionInfo: []
      }
    
    default:
      return {}
  }
})

// 是否可以预览
const canPreview = computed(() => {
  return progress.value > 0
})

// 初始化
onMounted(() => {
  passportStore.initPassport()
})

// 处理步骤点击
const handleStepClick = (stepIndex: number) => {
  passportStore.setCurrentStep(stepIndex)
}

// 处理上一步
const handlePrev = () => {
  passportStore.prevStep()
}

// 处理下一步
const handleNext = () => {
  passportStore.nextStep()
}

// 处理表单更新
const handleFormUpdate = (data: any) => {
  if (!currentPassport.value) return
  
  console.log('表单更新 - 当前步骤:', currentStep.value, '数据:', data)
  
  // 防止循环更新
  const currentData = currentFormData.value
  if (JSON.stringify(currentData) === JSON.stringify(data)) {
    console.log('数据相同，跳过更新')
    return
  }
  
  const updateData: any = {}
  
  switch (currentStep.value) {
    case 0:
      updateData.identity = { ...currentPassport.value.identity, ...data }
      break
    case 1:
      updateData.specifications = { ...currentPassport.value.specifications, ...data }
      break
    case 2:
      updateData.compliance = { ...currentPassport.value.compliance, ...data }
      break
    case 3:
      updateData.circularity = { ...currentPassport.value.circularity, ...data }
      console.log('循环经济数据更新:', updateData.circularity)
      break
  }
  
  passportStore.updatePassport(updateData)
}

// 处理保存草稿
const handleSaveDraft = async () => {
  saving.value = true
  try {
    const success = await passportStore.saveDraft()
    if (success) {
      ElMessage.success('草稿保存成功')
    }
  } catch (error) {
    ElMessage.error('保存失败，请重试')
  } finally {
    saving.value = false
  }
}

// 处理提交审核
const handleSubmit = async () => {
  try {
    const success = await passportStore.submitForReview()
    if (success) {
      ElMessage.success('提交成功')
      router.push('/passport/list')
    }
  } catch (error) {
    ElMessage.error('提交失败，请重试')
  }
}

// 处理预览
const handlePreview = () => {
  previewVisible.value = true
}

// 处理预览关闭
const handlePreviewClose = () => {
  previewVisible.value = false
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
  return manufacturers.find(m => m.id === id)?.name
}

// 获取电池类别名称
const getBatteryCategoryName = (category: string) => {
  const categories = [
    { value: 'EV', name: '电动汽车电池' },
    { value: 'STORAGE', name: '储能电池' },
    { value: 'CONSUMER', name: '消费电子电池' },
    { value: 'INDUSTRIAL', name: '工业电池' }
  ]
  return categories.find(c => c.value === category)?.name
}

// 获取化学类型名称
const getChemistryTypeName = (type: string) => {
  const types = [
    { value: 'LFP', name: '磷酸铁锂' },
    { value: 'NCM', name: '镍钴锰' },
    { value: 'NCA', name: '镍钴铝' },
    { value: 'LCO', name: '钴酸锂' },
    { value: 'LMO', name: '锰酸锂' },
    { value: 'LTO', name: '钛酸锂' }
  ]
  return types.find(t => t.value === type)?.name
}

</script>

<style scoped>
.passport-create {
  min-height: 100vh;
  background: var(--bg-gradient);
  padding: var(--space-2);
}


.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: var(--space-3);
}

.header-title h1 {
  margin: 0 0 var(--space-1) 0;
  color: var(--gray-900);
  font-size: var(--text-3xl);
  font-weight: var(--font-bold);
  line-height: var(--leading-tight);
}

.header-title p {
  margin: 0;
  color: var(--gray-600);
  font-size: var(--text-base);
  font-weight: var(--font-normal);
}

.header-actions {
  display: flex;
  gap: var(--space-3);
  flex-shrink: 0;
}


.passport-preview {
  max-height: 600px;
  overflow-y: auto;
  border-radius: var(--radius-xl);
}

.preview-header {
  text-align: center;
  margin-bottom: var(--space-8);
  padding-bottom: var(--space-5);
  border-bottom: 2px solid var(--gray-200);
}

.preview-header h2 {
  margin: 0 0 var(--space-2) 0;
  color: var(--gray-900);
  font-size: var(--text-3xl);
  font-weight: var(--font-bold);
  background: linear-gradient(135deg, var(--primary-600), var(--primary-800));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.preview-header p {
  margin: 0;
  color: var(--gray-500);
  font-size: var(--text-lg);
  font-weight: var(--font-medium);
}

/* 响应式设计 */
@media (max-width: 1024px) {
  .passport-create {
    padding: var(--space-4);
  }
  
}

@media (max-width: 768px) {
  .passport-create {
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
  
  .header-actions {
    width: 100%;
    justify-content: center;
  }
}

@media (max-width: 480px) {
  .passport-create {
    padding: var(--space-2);
  }
  
  
  .header-actions {
    flex-direction: column;
  }
}
</style>
