import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { 
  BatteryPassport, 
  FormStep, 
  BusinessDomain, 
  PassportStatus,
  BatteryCategory,
  ChemistryType,
  BatteryStatus
} from '@/types'

export const usePassportStore = defineStore('passport', () => {
  // 当前护照数据
  const currentPassport = ref<BatteryPassport | null>(null)
  
  // 当前步骤
  const currentStep = ref(0)
  
  // 表单步骤配置
  const formSteps = ref<FormStep[]>([
    {
      id: 'identity',
      title: '电池身份信息',
      description: '电池的基本身份标识和制造商信息',
      icon: 'User',
      domain: 'identity' as BusinessDomain,
      priority: 1,
      estimatedTime: '3-5分钟',
      requiredFields: 8,
      totalFields: 12,
      completed: false,
      current: true
    },
    {
      id: 'specifications',
      title: '技术规格',
      description: '电池的性能参数和技术规格',
      icon: 'Setting',
      domain: 'specifications' as BusinessDomain,
      priority: 2,
      estimatedTime: '8-12分钟',
      requiredFields: 15,
      totalFields: 25,
      completed: false,
      current: false
    },
    {
      id: 'compliance',
      title: '合规认证',
      description: '电池的法规合规和认证信息',
      icon: 'DocumentChecked',
      domain: 'compliance' as BusinessDomain,
      priority: 3,
      estimatedTime: '10-15分钟',
      requiredFields: 20,
      totalFields: 28,
      completed: false,
      current: false
    },
    {
      id: 'circularity',
      title: '循环经济',
      description: '电池的循环利用和可持续发展信息',
      icon: 'Refresh',
      domain: 'circularity' as BusinessDomain,
      priority: 4,
      estimatedTime: '5-8分钟',
      requiredFields: 9,
      totalFields: 16,
      completed: false,
      current: false
    }
  ])

  // 计算属性
  const progress = computed(() => {
    const completedSteps = formSteps.value.filter(step => step.completed).length
    return Math.round((completedSteps / formSteps.value.length) * 100)
  })

  const currentStepData = computed(() => {
    return formSteps.value[currentStep.value]
  })

  const canProceed = computed(() => {
    if (!currentPassport.value) return false
    
    // 根据当前步骤检查必填字段
    switch (currentStep.value) {
      case 0: // 身份信息
        const identity = currentPassport.value.identity
        return !!(
          identity?.batteryId &&
          identity?.manufacturerId &&
          identity?.batteryCategory &&
          identity?.chemistryType &&
          identity?.manufacturingPlace &&
          identity?.manufacturingDate &&
          identity?.warrantyPeriod &&
          identity?.batteryMass &&
          identity?.batteryStatus
        )
      
      case 1: // 技术规格
        const specs = currentPassport.value.specifications
        return !!(
          specs?.ratedCapacity &&
          specs?.capacityFade &&
          specs?.nominalVoltage &&
          specs?.minVoltage &&
          specs?.maxVoltage &&
          specs?.originalPower &&
          specs?.powerFade &&
          specs?.maxPermittedPower &&
          specs?.initialEfficiency &&
          specs?.efficiency50Cycle &&
          specs?.expectedLifetimeYears &&
          specs?.expectedLifetimeCycles &&
          specs?.initialResistance &&
          specs?.resistanceIncrease
        )
      
      case 2: // 合规认证
        const compliance = currentPassport.value.compliance
        return !!(
          compliance?.carbonFootprintPerUnit &&
          compliance?.rawMaterialContribution &&
          compliance?.productionContribution &&
          compliance?.distributionContribution &&
          compliance?.recyclingContribution &&
          compliance?.carbonPerformanceClass &&
          compliance?.carbonStudyUrl &&
          compliance?.absoluteCarbonFootprint &&
          compliance?.criticalMaterials &&
          compliance?.cathodeAnodeElectrolyte &&
          compliance?.hazardousSubstances &&
          compliance?.materialImpact &&
          compliance?.generalInfo
        )
      
      case 3: // 循环经济
        const circularity = currentPassport.value.circularity
        if (!circularity) return false
        
        // 检查必填的数值字段
        const requiredFields = [
          'preConsumerNickel',
          'preConsumerCobalt', 
          'preConsumerLithium',
          'preConsumerLead',
          'postConsumerNickel',
          'postConsumerCobalt',
          'postConsumerLithium', 
          'postConsumerLead',
          'renewableContent'
        ]
        
        const allRequiredFieldsValid = requiredFields.every(field => {
          const value = circularity[field as keyof typeof circularity]
          return value !== undefined && value !== null && value >= 0
        })
        
        // 调试信息
        console.log('循环经济步骤验证检查:', {
          circularity,
          requiredFields,
          allRequiredFieldsValid,
          fieldValues: requiredFields.map(field => ({
            field,
            value: circularity[field as keyof typeof circularity],
            valid: circularity[field as keyof typeof circularity] !== undefined && 
                   circularity[field as keyof typeof circularity] !== null && 
                   circularity[field as keyof typeof circularity] >= 0
          }))
        })
        
        return allRequiredFieldsValid
      
      default:
        return false
    }
  })

  const isLastStep = computed(() => {
    return currentStep.value === formSteps.value.length - 1
  })

  // 动作方法
  const initPassport = (passportData?: Partial<BatteryPassport>) => {
    currentPassport.value = {
      id: '',
      passportId: '',
      batteryId: '',
      manufacturerId: '',
      batteryCategory: 'EV' as BatteryCategory,
      chemistryType: 'LFP' as ChemistryType,
      status: 'DRAFT' as PassportStatus,
      version: '1.0',
      createdBy: '',
      createdTime: new Date().toISOString(),
      updatedTime: new Date().toISOString(),
      identity: {
        batteryId: '',
        manufacturerId: '',
        operatorId: '',
        manufacturingPlace: '',
        manufacturingDate: '',
        serviceDate: '',
        warrantyPeriod: '',
        batteryCategory: 'EV' as BatteryCategory,
        chemistryType: 'LFP' as ChemistryType,
        batteryMass: 0,
        batteryStatus: 'NEW' as BatteryStatus,
        batteryModel: '',
        remarks: ''
      },
      specifications: {},
      compliance: {},
      circularity: {},
      ...passportData
    }
  }

  const updatePassport = (data: Partial<BatteryPassport>) => {
    if (currentPassport.value) {
      Object.assign(currentPassport.value, data)
      currentPassport.value.updatedTime = new Date().toISOString()
    }
  }

  const setCurrentStep = (stepIndex: number) => {
    if (stepIndex >= 0 && stepIndex < formSteps.value.length) {
      // 重置所有步骤的current状态
      formSteps.value.forEach((step, index) => {
        step.current = index === stepIndex
      })
      currentStep.value = stepIndex
    }
  }

  const nextStep = () => {
    if (currentStep.value < formSteps.value.length - 1) {
      // 标记当前步骤为完成
      formSteps.value[currentStep.value].completed = true
      formSteps.value[currentStep.value].current = false
      
      // 移动到下一步
      currentStep.value++
      formSteps.value[currentStep.value].current = true
    }
  }

  const prevStep = () => {
    if (currentStep.value > 0) {
      // 重置当前步骤状态
      formSteps.value[currentStep.value].completed = false
      formSteps.value[currentStep.value].current = false
      
      // 移动到上一步
      currentStep.value--
      formSteps.value[currentStep.value].current = true
    }
  }

  const markStepCompleted = (stepIndex: number) => {
    if (stepIndex >= 0 && stepIndex < formSteps.value.length) {
      formSteps.value[stepIndex].completed = true
    }
  }

  const resetSteps = () => {
    formSteps.value.forEach((step, index) => {
      step.completed = false
      step.current = index === 0
    })
    currentStep.value = 0
  }

  const saveDraft = async () => {
    if (!currentPassport.value) return false
    
    try {
      // 生成护照ID（如果还没有）
      if (!currentPassport.value.id) {
        currentPassport.value.id = Date.now().toString()
        currentPassport.value.passportId = `PP${Date.now()}`
      }
      
      // 保存到本地存储（模拟API调用）
      const savedPassports = JSON.parse(localStorage.getItem('batteryPassports') || '[]')
      const existingIndex = savedPassports.findIndex((p: any) => p.id === currentPassport.value!.id)
      
      if (existingIndex >= 0) {
        savedPassports[existingIndex] = { ...currentPassport.value }
      } else {
        savedPassports.push({ ...currentPassport.value })
      }
      
      localStorage.setItem('batteryPassports', JSON.stringify(savedPassports))
      console.log('保存草稿:', currentPassport.value)
      return true
    } catch (error) {
      console.error('保存草稿失败:', error)
      return false
    }
  }

  const submitForReview = async () => {
    if (!currentPassport.value) return false
    
    try {
      // 标记所有步骤为完成
      formSteps.value.forEach(step => {
        step.completed = true
      })
      
      // 更新护照状态
      updatePassport({ status: 'PENDING' as PassportStatus })
      
      // 这里应该调用API提交审核
      console.log('提交审核:', currentPassport.value)
      return true
    } catch (error) {
      console.error('提交审核失败:', error)
      return false
    }
  }

  return {
    // 状态
    currentPassport,
    currentStep,
    formSteps,
    
    // 计算属性
    progress,
    currentStepData,
    canProceed,
    isLastStep,
    
    // 动作
    initPassport,
    updatePassport,
    setCurrentStep,
    nextStep,
    prevStep,
    markStepCompleted,
    resetSteps,
    saveDraft,
    submitForReview
  }
})
