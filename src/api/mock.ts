import type { 
  ApiResponse, 
  PaginatedResponse, 
  BatteryPassport, 
  AttributeConfig,
  AuditRecord,
  BatteryCategory,
  ChemistryType,
  BatteryStatus,
  PassportStatus,
  BusinessDomain,
  AttributeType
} from '@/types'

// Mock数据生成器
class MockDataGenerator {
  // 生成随机ID
  static generateId(): string {
    return Math.random().toString(36).substr(2, 9)
  }

  // 生成电池护照数据
  static generatePassport(overrides: Partial<BatteryPassport> = {}): BatteryPassport {
    const id = this.generateId()
    const now = new Date()
    const nowISO = now.toISOString()
    const submittedTime = new Date(now.getTime() - Math.random() * 7 * 24 * 60 * 60 * 1000) // 随机过去7天内
    const estimatedTime = new Date(submittedTime.getTime() + (1 + Math.random() * 2) * 24 * 60 * 60 * 1000) // 1-3天后
    
    return {
      id,
      passportId: `BAT${Date.now()}`,
      batteryId: `BATTERY_${id}`,
      manufacturerId: 'MANUFACTURER_001',
      operatorId: 'OPERATOR_001',
      batteryCategory: 'EV' as BatteryCategory,
      chemistryType: 'LFP' as ChemistryType,
      status: 'DRAFT' as PassportStatus,
      version: '1.0',
      createdBy: 'user@example.com',
      createdTime: nowISO,
      updatedTime: nowISO,
      
      // 审核相关字段
      priority: (['high', 'medium', 'low'] as const)[Math.floor(Math.random() * 3)],
      submittedTime: submittedTime.toISOString(),
      estimatedTime: estimatedTime.toISOString(),
      
      ...overrides
    }
  }

  // 生成属性配置数据
  static generateAttributeConfig(overrides: Partial<AttributeConfig> = {}): AttributeConfig {
    return {
      id: this.generateId(),
      attributeCode: 'battery_id',
      attributeNameCn: '电池标识符',
      attributeNameEn: 'Battery ID',
      domain: 'identity' as BusinessDomain,
      attributeType: 'text' as AttributeType,
      isRequired: true,
      isVisible: true,
      displayOrder: 1,
      helpTextCn: '请输入8-20位大写字母和数字组合',
      ...overrides
    }
  }

  // 生成审核记录数据
  static generateAuditRecord(overrides: Partial<AuditRecord> = {}): AuditRecord {
    return {
      id: this.generateId(),
      passportId: this.generateId(),
      auditorId: 'AUDITOR_001',
      auditorName: '张三',
      auditTime: new Date().toISOString(),
      auditResult: 'APPROVED',
      auditComment: '审核通过',
      previousStatus: 'PENDING' as PassportStatus,
      newStatus: 'APPROVED' as PassportStatus,
      ...overrides
    }
  }
}

// Mock API实现
export const mockApi = {
  // 模拟网络延迟
  delay: (ms: number = 500) => new Promise(resolve => setTimeout(resolve, ms)),

  // 电池护照相关Mock API
  passport: {
    create: async (data: Partial<BatteryPassport>): Promise<ApiResponse<BatteryPassport>> => {
      await mockApi.delay(800)
      const passport = MockDataGenerator.generatePassport(data)
      return {
        code: 200,
        message: '创建成功',
        data: passport,
        success: true
      }
    },

    update: async (id: string, data: Partial<BatteryPassport>): Promise<ApiResponse<BatteryPassport>> => {
      await mockApi.delay(600)
      const passport = MockDataGenerator.generatePassport({ id, ...data })
      return {
        code: 200,
        message: '更新成功',
        data: passport,
        success: true
      }
    },

    get: async (id: string): Promise<ApiResponse<BatteryPassport>> => {
      await mockApi.delay(400)
      const passport = MockDataGenerator.generatePassport({ id })
      return {
        code: 200,
        message: '获取成功',
        data: passport,
        success: true
      }
    },

    list: async (params: {
      page?: number
      pageSize?: number
      status?: string
      category?: string
      keyword?: string
    } = {}): Promise<PaginatedResponse<BatteryPassport>> => {
      await mockApi.delay(600)
      
      const { page = 1, pageSize = 10 } = params
      const total = 156
      const totalPages = Math.ceil(total / pageSize)
      
      // 生成模拟数据列表
      const data: BatteryPassport[] = Array.from({ length: pageSize }, (_, index) => {
        const id = `passport_${(page - 1) * pageSize + index + 1}`
        return MockDataGenerator.generatePassport({
          id,
          passportId: `BAT${Date.now()}_${index}`,
          batteryId: `BATTERY_${id}`,
          status: (['DRAFT', 'PENDING', 'APPROVED', 'REJECTED'] as PassportStatus[])[index % 4],
          batteryCategory: (['EV', 'STORAGE', 'CONSUMER', 'INDUSTRIAL'] as BatteryCategory[])[index % 4],
          chemistryType: (['LFP', 'NCM', 'NCA', 'LCO'] as ChemistryType[])[index % 4]
        })
      })

      return {
        code: 200,
        message: '获取成功',
        data,
        success: true,
        pagination: {
          page,
          pageSize,
          total,
          totalPages
        }
      }
    },

    saveDraft: async (id: string, data: Partial<BatteryPassport>): Promise<ApiResponse<boolean>> => {
      await mockApi.delay(300)
      return {
        code: 200,
        message: '草稿保存成功',
        data: true,
        success: true
      }
    },

    submitForReview: async (id: string): Promise<ApiResponse<boolean>> => {
      await mockApi.delay(800)
      return {
        code: 200,
        message: '提交审核成功',
        data: true,
        success: true
      }
    },

    delete: async (id: string): Promise<ApiResponse<boolean>> => {
      await mockApi.delay(400)
      return {
        code: 200,
        message: '删除成功',
        data: true,
        success: true
      }
    }
  },

  // 属性配置相关Mock API
  attributes: {
    list: async (domain?: string): Promise<ApiResponse<AttributeConfig[]>> => {
      await mockApi.delay(400)
      
      const mockAttributes: AttributeConfig[] = [
        {
          id: 'attr_001',
          attributeCode: 'battery_id',
          attributeNameCn: '电池标识符',
          attributeNameEn: 'Battery ID',
          domain: 'identity' as BusinessDomain,
          attributeType: 'text' as AttributeType,
          isRequired: true,
          isVisible: true,
          displayOrder: 1,
          helpTextCn: '请输入8-20位大写字母和数字组合'
        },
        {
          id: 'attr_002',
          attributeCode: 'manufacturer_id',
          attributeNameCn: '制造商',
          attributeNameEn: 'Manufacturer',
          domain: 'identity' as BusinessDomain,
          attributeType: 'select' as AttributeType,
          isRequired: true,
          isVisible: true,
          displayOrder: 2,
          helpTextCn: '请选择电池制造商'
        },
        {
          id: 'attr_003',
          attributeCode: 'battery_category',
          attributeNameCn: '电池类别',
          attributeNameEn: 'Battery Category',
          domain: 'identity' as BusinessDomain,
          attributeType: 'select' as AttributeType,
          isRequired: true,
          isVisible: true,
          displayOrder: 3,
          helpTextCn: '请选择电池应用类别'
        },
        {
          id: 'attr_004',
          attributeCode: 'rated_capacity',
          attributeNameCn: '额定容量',
          attributeNameEn: 'Rated Capacity',
          domain: 'specifications' as BusinessDomain,
          attributeType: 'number' as AttributeType,
          unit: 'Ah',
          isRequired: true,
          isVisible: true,
          displayOrder: 1,
          helpTextCn: '请输入电池的额定容量'
        },
        {
          id: 'attr_005',
          attributeCode: 'nominal_voltage',
          attributeNameCn: '标称电压',
          attributeNameEn: 'Nominal Voltage',
          domain: 'specifications' as BusinessDomain,
          attributeType: 'number' as AttributeType,
          unit: 'V',
          isRequired: true,
          isVisible: true,
          displayOrder: 2,
          helpTextCn: '请输入电池的标称电压'
        }
      ]

      const filteredAttributes = domain 
        ? mockAttributes.filter(attr => attr.domain === domain)
        : mockAttributes

      return {
        code: 200,
        message: '获取成功',
        data: filteredAttributes,
        success: true
      }
    }
  },

  // 审核相关Mock API
  audit: {
    getPendingList: async (params: {
      page?: number
      pageSize?: number
      category?: string
      priority?: string
    } = {}): Promise<PaginatedResponse<BatteryPassport>> => {
      await mockApi.delay(600)
      
      const { page = 1, pageSize = 10 } = params
      const total = 23
      const totalPages = Math.ceil(total / pageSize)
      
      const data: BatteryPassport[] = Array.from({ length: pageSize }, (_, index) => {
        const id = `audit_${(page - 1) * pageSize + index + 1}`
        return MockDataGenerator.generatePassport({
          id,
          passportId: `BAT_AUDIT_${Date.now()}_${index}`,
          batteryId: `BATTERY_AUDIT_${id}`,
          status: 'PENDING' as PassportStatus,
          batteryCategory: (['EV', 'STORAGE', 'CONSUMER', 'INDUSTRIAL'] as BatteryCategory[])[index % 4]
        })
      })

      return {
        code: 200,
        message: '获取成功',
        data,
        success: true,
        pagination: {
          page,
          pageSize,
          total,
          totalPages
        }
      }
    },

    auditPassport: async (id: string, data: {
      result: 'APPROVED' | 'REJECTED' | 'MODIFY'
      comment: string
    }): Promise<ApiResponse<boolean>> => {
      await mockApi.delay(1000)
      return {
        code: 200,
        message: '审核完成',
        data: true,
        success: true
      }
    },

    getRecords: async (passportId: string): Promise<ApiResponse<AuditRecord[]>> => {
      await mockApi.delay(400)
      
      const records: AuditRecord[] = [
        MockDataGenerator.generateAuditRecord({
          passportId,
          auditResult: 'APPROVED',
          auditComment: '数据完整，符合要求',
          previousStatus: 'PENDING' as PassportStatus,
          newStatus: 'APPROVED' as PassportStatus
        }),
        MockDataGenerator.generateAuditRecord({
          passportId,
          auditResult: 'MODIFY',
          auditComment: '需要补充技术规格信息',
          previousStatus: 'DRAFT' as PassportStatus,
          newStatus: 'MODIFYING' as PassportStatus
        })
      ]

      return {
        code: 200,
        message: '获取成功',
        data: records,
        success: true
      }
    }
  },

  // 文件上传相关Mock API
  file: {
    upload: async (file: File, type: string): Promise<ApiResponse<{
      id: string
      fileName: string
      filePath: string
      fileSize: number
      mimeType: string
    }>> => {
      await mockApi.delay(2000) // 模拟上传时间
      
      return {
        code: 200,
        message: '上传成功',
        data: {
          id: MockDataGenerator.generateId(),
          fileName: file.name,
          filePath: `/uploads/${type}/${file.name}`,
          fileSize: file.size,
          mimeType: file.type
        },
        success: true
      }
    },

    delete: async (id: string): Promise<ApiResponse<boolean>> => {
      await mockApi.delay(300)
      return {
        code: 200,
        message: '删除成功',
        data: true,
        success: true
      }
    }
  },

  // 统计数据相关Mock API
  statistics: {
    getDashboardStats: async (): Promise<ApiResponse<{
      totalPassports: number
      pendingAudits: number
      approvedToday: number
      rejectedToday: number
    }>> => {
      await mockApi.delay(400)
      
      return {
        code: 200,
        message: '获取成功',
        data: {
          totalPassports: 1247,
          pendingAudits: 23,
          approvedToday: 15,
          rejectedToday: 3
        },
        success: true
      }
    },

    getCategoryStats: async (): Promise<ApiResponse<{
      category: string
      count: number
      percentage: number
    }[]>> => {
      await mockApi.delay(300)
      
      return {
        code: 200,
        message: '获取成功',
        data: [
          { category: '电动汽车电池', count: 456, percentage: 36.6 },
          { category: '储能电池', count: 234, percentage: 18.8 },
          { category: '消费电子电池', count: 345, percentage: 27.7 },
          { category: '工业电池', count: 212, percentage: 17.0 }
        ],
        success: true
      }
    },

    getStatusStats: async (): Promise<ApiResponse<{
      status: string
      count: number
      percentage: number
    }[]>> => {
      await mockApi.delay(300)
      
      return {
        code: 200,
        message: '获取成功',
        data: [
          { status: '草稿', count: 156, percentage: 12.5 },
          { status: '待审核', count: 23, percentage: 1.8 },
          { status: '审核中', count: 8, percentage: 0.6 },
          { status: '已通过', count: 1023, percentage: 82.0 },
          { status: '已驳回', count: 37, percentage: 3.0 }
        ],
        success: true
      }
    }
  }
}

export default mockApi