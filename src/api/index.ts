import axios from 'axios'
import type { 
  ApiResponse, 
  PaginatedResponse, 
  BatteryPassport, 
  AttributeConfig,
  AuditRecord 
} from '@/types'

// 创建axios实例
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
})

// 请求拦截器
api.interceptors.request.use(
  (config) => {
    // 添加认证token等
    const token = localStorage.getItem('auth-token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// 响应拦截器
api.interceptors.response.use(
  (response) => {
    return response.data
  },
  (error) => {
    console.error('API请求错误:', error)
    return Promise.reject(error)
  }
)

// 电池护照相关API
export const passportApi = {
  // 创建护照
  createPassport: (data: Partial<BatteryPassport>): Promise<ApiResponse<BatteryPassport>> => {
    return api.post('/passport', data)
  },

  // 更新护照
  updatePassport: (id: string, data: Partial<BatteryPassport>): Promise<ApiResponse<BatteryPassport>> => {
    return api.put(`/passport/${id}`, data)
  },

  // 获取护照详情
  getPassport: (id: string): Promise<ApiResponse<BatteryPassport>> => {
    return api.get(`/passport/${id}`)
  },

  // 获取护照列表
  getPassportList: (params: {
    page?: number
    pageSize?: number
    status?: string
    category?: string
    keyword?: string
  }): Promise<PaginatedResponse<BatteryPassport>> => {
    return api.get('/passport', { params })
  },

  // 保存草稿
  saveDraft: (id: string, data: Partial<BatteryPassport>): Promise<ApiResponse<boolean>> => {
    return api.post(`/passport/${id}/draft`, data)
  },

  // 提交审核
  submitForReview: (id: string): Promise<ApiResponse<boolean>> => {
    return api.post(`/passport/${id}/submit`)
  },

  // 删除护照
  deletePassport: (id: string): Promise<ApiResponse<boolean>> => {
    return api.delete(`/passport/${id}`)
  }
}

// 属性配置相关API
export const attributeApi = {
  // 获取属性配置列表
  getAttributeConfigs: (domain?: string): Promise<ApiResponse<AttributeConfig[]>> => {
    return api.get('/attributes', { params: { domain } })
  },

  // 获取单个属性配置
  getAttributeConfig: (id: string): Promise<ApiResponse<AttributeConfig>> => {
    return api.get(`/attributes/${id}`)
  }
}

// 审核相关API
export const auditApi = {
  // 获取待审核列表
  getPendingAudits: (params: {
    page?: number
    pageSize?: number
    category?: string
    priority?: string
  }): Promise<PaginatedResponse<BatteryPassport>> => {
    return api.get('/audit/pending', { params })
  },

  // 审核护照
  auditPassport: (id: string, data: {
    result: 'APPROVED' | 'REJECTED' | 'MODIFY'
    comment: string
  }): Promise<ApiResponse<boolean>> => {
    return api.post(`/audit/${id}`, data)
  },

  // 获取审核记录
  getAuditRecords: (passportId: string): Promise<ApiResponse<AuditRecord[]>> => {
    return api.get(`/audit/records/${passportId}`)
  }
}

// 文件上传相关API
export const fileApi = {
  // 上传文件
  uploadFile: (file: File, type: string): Promise<ApiResponse<{
    id: string
    fileName: string
    filePath: string
    fileSize: number
    mimeType: string
  }>> => {
    const formData = new FormData()
    formData.append('file', file)
    formData.append('type', type)
    
    return api.post('/file/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    })
  },

  // 删除文件
  deleteFile: (id: string): Promise<ApiResponse<boolean>> => {
    return api.delete(`/file/${id}`)
  },

  // 下载文件
  downloadFile: (id: string): Promise<Blob> => {
    return api.get(`/file/${id}/download`, {
      responseType: 'blob'
    })
  }
}

// 统计数据相关API
export const statisticsApi = {
  // 获取仪表板统计数据
  getDashboardStats: (): Promise<ApiResponse<{
    totalPassports: number
    pendingAudits: number
    approvedToday: number
    rejectedToday: number
  }>> => {
    return api.get('/statistics/dashboard')
  },

  // 获取分类统计
  getCategoryStats: (): Promise<ApiResponse<{
    category: string
    count: number
    percentage: number
  }[]>> => {
    return api.get('/statistics/category')
  },

  // 获取状态统计
  getStatusStats: (): Promise<ApiResponse<{
    status: string
    count: number
    percentage: number
  }[]>> => {
    return api.get('/statistics/status')
  }
}

export default api
