// 电池护照系统核心类型定义

// 电池护照状态枚举
export enum PassportStatus {
  DRAFT = 'DRAFT',           // 草稿
  PENDING = 'PENDING',       // 待审核
  REVIEWING = 'REVIEWING',   // 审核中
  APPROVED = 'APPROVED',     // 已通过
  REJECTED = 'REJECTED',     // 已驳回
  MODIFYING = 'MODIFYING',   // 待修改
  GENERATED = 'GENERATED'    // 已生成
}

// 电池类别枚举
export enum BatteryCategory {
  EV = 'EV',                 // 电动汽车电池
  STORAGE = 'STORAGE',       // 储能电池
  CONSUMER = 'CONSUMER',     // 消费电子电池
  INDUSTRIAL = 'INDUSTRIAL'  // 工业电池
}

// 化学类型枚举
export enum ChemistryType {
  LFP = 'LFP',               // 磷酸铁锂
  NCM = 'NCM',               // 镍钴锰
  NCA = 'NCA',               // 镍钴铝
  LCO = 'LCO',               // 钴酸锂
  LMO = 'LMO',               // 锰酸锂
  LTO = 'LTO'                // 钛酸锂
}

// 电池状态枚举
export enum BatteryStatus {
  NEW = 'NEW',               // 全新
  USED = 'USED',             // 已使用
  REFURBISHED = 'REFURBISHED', // 翻新
  RECYCLED = 'RECYCLED'      // 已回收
}

// 业务域枚举
export enum BusinessDomain {
  IDENTITY = 'identity',           // 身份信息
  SPECIFICATIONS = 'specifications', // 技术规格
  COMPLIANCE = 'compliance',       // 合规认证
  CIRCULARITY = 'circularity',     // 循环经济
  SAFETY = 'safety',              // 安全监控
  LIFECYCLE = 'lifecycle'         // 生命周期
}

// 属性类型枚举
export enum AttributeType {
  TEXT = 'text',
  NUMBER = 'number',
  DATE = 'date',
  SELECT = 'select',
  FILE = 'file',
  TEXTAREA = 'textarea',
  CHECKBOX = 'checkbox'
}

// 电池身份信息接口
export interface BatteryIdentity {
  batteryId: string
  manufacturerId: string
  operatorId?: string
  manufacturingPlace: string
  manufacturingDate: string
  serviceDate?: string
  warrantyPeriod: string
  batteryCategory: BatteryCategory
  chemistryType: ChemistryType
  batteryMass: number
  batteryStatus: BatteryStatus
  batteryModel?: string
  remarks?: string
}

// 技术规格接口
export interface BatterySpecifications {
  // 容量与电压
  ratedCapacity: number
  remainingCapacity?: number
  capacityFade: number
  certifiedEnergy?: number
  remainingEnergy?: number
  socCertified?: number
  socCurrent?: number
  
  // 电压规格
  minVoltage: number
  maxVoltage: number
  nominalVoltage: number
  
  // 功率规格
  originalPower: number
  remainingPower?: number
  powerFade: number
  maxPermittedPower: number
  powerEnergyRatio?: number
  
  // 效率规格
  initialEfficiency: number
  efficiency50Cycle: number
  remainingEfficiency?: number
  efficiencyFade: number
  
  // 自放电
  initialSelfDischarge?: number
  currentSelfDischarge?: number
  selfDischargeEvolution?: number
  
  // 内阻
  initialResistance: number
  resistanceIncrease: number
  
  // 寿命
  expectedLifetimeYears: number
  expectedLifetimeCycles: number
  cycleLifeReferenceTest?: string
  cRateTest?: number
}

// 合规认证接口
export interface BatteryCompliance {
  // 碳足迹信息
  carbonFootprintPerUnit: number
  rawMaterialContribution: number
  productionContribution: number
  distributionContribution: number
  recyclingContribution: number
  carbonPerformanceClass: string
  carbonStudyUrl: string
  generalInfo: string
  absoluteCarbonFootprint: number
  
  // 供应链信息
  dueDiligenceReport?: string
  thirdPartyAssurance?: string
  supplyChainIndex?: string
  
  // 材料成分
  criticalMaterials: string
  cathodeAnodeElectrolyte: string
  hazardousSubstances: string
  materialImpact: string
  
  // 文件信息
  euDeclaration?: string[] | any[]
  testReport?: string[] | any[]
  dismantlingManual?: string[] | any[]
  safetyMeasures?: string[] | any[]
}

// 循环经济接口
export interface BatteryCircularity {
  // 预消费回收比例
  preConsumerNickel: number
  preConsumerCobalt: number
  preConsumerLithium: number
  preConsumerLead: number
  
  // 后消费回收比例
  postConsumerNickel: number
  postConsumerCobalt: number
  postConsumerLithium: number
  postConsumerLead: number
  
  // 可再生材料
  renewableContent: number
  
  // 文件信息
  wastePreventionInfo?: string[] | any[]
  separateCollectionInfo?: string[] | any[]
  batteryCollectionInfo?: string[] | any[]
}

// 安全监控接口
export interface BatterySafety {
  temperatureInfo?: number
  tempRangeLower: number
  tempRangeUpper: number
  extremeTempHighTime?: number
  extremeTempLowTime?: number
  extremeTempChargeHigh?: number
  extremeTempChargeLow?: number
  deepDischargeEvents?: number
  overchargeEvents?: number
  accidentInfo?: string
}

// 生命周期接口
export interface BatteryLifecycle {
  fullChargeCycles?: number
  energyThroughput?: number
  capacityThroughput?: number
  capacityThreshold?: number
}

// 文件附件接口
export interface BatteryAttachment {
  id: string
  passportId: string
  attachmentType: string
  fileName: string
  filePath: string
  fileSize: number
  mimeType: string
  uploadTime: string
}

// 电池护照主接口
export interface BatteryPassport {
  id: string
  passportId: string
  batteryId: string
  manufacturerId: string
  operatorId?: string
  batteryCategory: BatteryCategory
  chemistryType: ChemistryType
  status: PassportStatus
  version: string
  createdBy: string
  createdTime: string
  updatedTime: string
  
  // 审核相关字段
  priority?: 'high' | 'medium' | 'low'
  submittedTime?: string
  estimatedTime?: string
  reviewerId?: string
  reviewTime?: string
  reviewComment?: string
  
  // 各业务域数据
  identity?: BatteryIdentity
  specifications?: BatterySpecifications
  compliance?: BatteryCompliance
  circularity?: BatteryCircularity
  safety?: BatterySafety
  lifecycle?: BatteryLifecycle
  attachments?: BatteryAttachment[]
}

// 属性配置接口
export interface AttributeConfig {
  id: string
  attributeCode: string
  attributeNameCn: string
  attributeNameEn: string
  domain: BusinessDomain
  attributeType: AttributeType
  dataFormat?: string
  unit?: string
  isRequired: boolean
  isVisible: boolean
  validationRule?: any
  displayOrder: number
  helpTextCn?: string
  helpTextEn?: string
}

// 审核记录接口
export interface AuditRecord {
  id: string
  passportId: string
  auditorId: string
  auditorName: string
  auditTime: string
  auditResult: 'APPROVED' | 'REJECTED' | 'MODIFY'
  auditComment: string
  previousStatus: PassportStatus
  newStatus: PassportStatus
}

// 表单步骤接口
export interface FormStep {
  id: string
  title: string
  description: string
  icon: string
  domain: BusinessDomain
  priority: number
  estimatedTime: string
  requiredFields: number
  totalFields: number
  completed: boolean
  current: boolean
}

// API响应接口
export interface ApiResponse<T = any> {
  code: number
  message: string
  data: T
  success: boolean
}

// 分页接口
export interface Pagination {
  page: number
  pageSize: number
  total: number
  totalPages: number
}

// 分页响应接口
export interface PaginatedResponse<T = any> extends ApiResponse<T[]> {
  pagination: Pagination
}
