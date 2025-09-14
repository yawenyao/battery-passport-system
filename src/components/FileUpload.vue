<template>
  <div class="file-upload">
    <el-upload
      ref="uploadRef"
      :file-list="fileList"
      :before-upload="handleBeforeUpload"
      :on-change="handleFileChange"
      :on-remove="handleFileRemove"
      :on-exceed="handleExceed"
      :limit="maxCount"
      :accept="accept"
      :auto-upload="false"
      :show-file-list="true"
      :drag="true"
      class="upload-dragger"
    >
      <div class="upload-content">
        <el-icon class="upload-icon"><UploadFilled /></el-icon>
        <div class="upload-text">
          <p class="upload-title">点击或拖拽文件到此区域上传</p>
          <p class="upload-hint">{{ acceptHint }}</p>
        </div>
      </div>
    </el-upload>
    
    <div v-if="fileList.length > 0" class="file-list">
      <div 
        v-for="(file, index) in fileList" 
        :key="index"
        class="file-item"
      >
        <div class="file-info">
          <el-icon class="file-icon"><Document /></el-icon>
          <div class="file-details">
            <div class="file-name">{{ file.name }}</div>
            <div class="file-size">{{ formatFileSize(file.size) }}</div>
          </div>
        </div>
        <el-button
          type="danger"
          size="small"
          circle
          @click="removeFile(index)"
        >
          <el-icon><Delete /></el-icon>
        </el-button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { ElMessage } from 'element-plus'
import { UploadFilled, Document, Delete } from '@element-plus/icons-vue'
import type { UploadFile, UploadFiles, UploadProps } from 'element-plus'

interface Props {
  modelValue: any[]
  accept?: string
  maxSize?: number // MB
  maxCount?: number
  fileType?: string
}

const props = withDefaults(defineProps<Props>(), {
  accept: '*',
  maxSize: 10,
  maxCount: 1,
  fileType: 'file'
})

const emit = defineEmits<{
  'update:modelValue': [value: any[]]
  change: [files: any[]]
}>()

const uploadRef = ref()

// 文件列表
const fileList = computed({
  get: () => props.modelValue || [],
  set: (value) => {
    emit('update:modelValue', value)
    emit('change', value)
  }
})

// 接受的文件类型提示
const acceptHint = computed(() => {
  if (props.accept === '*') {
    return `支持所有文件类型，单个文件不超过 ${props.maxSize}MB`
  }
  const extensions = props.accept.split(',').map(ext => ext.trim()).join('、')
  return `支持 ${extensions} 格式，单个文件不超过 ${props.maxSize}MB`
})

// 上传前检查
const handleBeforeUpload = (file: File): boolean => {
  // 检查文件大小
  const isLtMaxSize = file.size / 1024 / 1024 < props.maxSize
  if (!isLtMaxSize) {
    ElMessage.error(`文件大小不能超过 ${props.maxSize}MB!`)
    return false
  }

  // 检查文件类型
  if (props.accept !== '*') {
    const acceptTypes = props.accept.split(',').map(type => type.trim())
    const fileExtension = '.' + file.name.split('.').pop()?.toLowerCase()
    const isValidType = acceptTypes.some(type => 
      type.startsWith('.') ? type === fileExtension : file.type.includes(type)
    )
    
    if (!isValidType) {
      ElMessage.error(`只支持 ${props.accept} 格式的文件!`)
      return false
    }
  }

  return true
}

// 文件变化处理
const handleFileChange = (file: UploadFile, files: UploadFiles) => {
  if (file.status === 'ready') {
    // 创建文件对象
    const fileObj = {
      name: file.name,
      size: file.size,
      type: file.raw?.type || 'application/octet-stream',
      url: URL.createObjectURL(file.raw!),
      raw: file.raw
    }
    
    // 更新文件列表
    const newFileList = [...fileList.value, fileObj]
    fileList.value = newFileList
  }
}

// 文件移除处理
const handleFileRemove = (file: UploadFile, files: UploadFiles) => {
  const newFileList = fileList.value.filter(f => f.name !== file.name)
  fileList.value = newFileList
}

// 超出限制处理
const handleExceed = (files: File[], uploadFiles: UploadFiles) => {
  ElMessage.warning(`最多只能上传 ${props.maxCount} 个文件!`)
}

// 手动移除文件
const removeFile = (index: number) => {
  const newFileList = [...fileList.value]
  newFileList.splice(index, 1)
  fileList.value = newFileList
}

// 格式化文件大小
const formatFileSize = (size: number): string => {
  if (size < 1024) {
    return size + ' B'
  } else if (size < 1024 * 1024) {
    return (size / 1024).toFixed(1) + ' KB'
  } else {
    return (size / 1024 / 1024).toFixed(1) + ' MB'
  }
}

// 监听外部文件列表变化
watch(() => props.modelValue, (newValue) => {
  if (newValue && newValue.length === 0) {
    // 清空上传组件的文件列表
    uploadRef.value?.clearFiles()
  }
}, { deep: true })
</script>

<style scoped>
.file-upload {
  width: 100%;
}

.upload-dragger {
  width: 100%;
  border: 2px dashed var(--gray-300);
  border-radius: var(--radius-lg);
  background: var(--bg-primary);
  transition: all 0.3s ease;
}

.upload-dragger:hover {
  border-color: var(--primary-500);
  background: var(--primary-50);
}

.upload-content {
  padding: var(--space-8);
  text-align: center;
}

.upload-icon {
  font-size: 48px;
  color: var(--gray-400);
  margin-bottom: var(--space-4);
}

.upload-dragger:hover .upload-icon {
  color: var(--primary-500);
}

.upload-title {
  margin: 0 0 var(--space-2) 0;
  font-size: var(--text-lg);
  font-weight: var(--font-semibold);
  color: var(--gray-700);
}

.upload-hint {
  margin: 0;
  font-size: var(--text-sm);
  color: var(--gray-500);
}

.file-list {
  margin-top: var(--space-4);
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.file-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-3);
  background: var(--gray-50);
  border: 1px solid var(--gray-200);
  border-radius: var(--radius-lg);
  transition: all 0.2s ease;
}

.file-item:hover {
  background: var(--primary-50);
  border-color: var(--primary-300);
}

.file-info {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  flex: 1;
  min-width: 0;
}

.file-icon {
  font-size: 20px;
  color: var(--primary-500);
  flex-shrink: 0;
}

.file-details {
  flex: 1;
  min-width: 0;
}

.file-name {
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: var(--gray-800);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  margin-bottom: var(--space-1);
}

.file-size {
  font-size: var(--text-xs);
  color: var(--gray-500);
}

/* 响应式设计 */
@media (max-width: 768px) {
  .upload-content {
    padding: var(--space-6);
  }
  
  .upload-icon {
    font-size: 36px;
  }
  
  .upload-title {
    font-size: var(--text-base);
  }
  
  .file-item {
    padding: var(--space-2);
  }
  
  .file-info {
    gap: var(--space-2);
  }
}
</style>

