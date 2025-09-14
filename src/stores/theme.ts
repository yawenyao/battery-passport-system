import { defineStore } from 'pinia'
import { ref } from 'vue'
import { primaryColors, secondaryColors, functionalColors } from '@/utils/theme'

export const useThemeStore = defineStore('theme', () => {
  const isDark = ref(false)
  const primaryColor = ref(primaryColors[600]) // #0e2b68
  const secondaryColor = ref(secondaryColors[600]) // #bd4824
  const accentColor = ref(functionalColors.success.main)
  const warningColor = ref(functionalColors.warning.main)
  const dangerColor = ref(functionalColors.error.main)

  const initTheme = () => {
    // 从localStorage读取主题设置
    const savedTheme = localStorage.getItem('battery-passport-theme')
    if (savedTheme) {
      const theme = JSON.parse(savedTheme)
      isDark.value = theme.isDark || false
      primaryColor.value = theme.primaryColor || '#409EFF'
    }
    
    // 应用主题到CSS变量
    applyTheme()
  }

  const toggleDarkMode = () => {
    isDark.value = !isDark.value
    applyTheme()
    saveTheme()
  }

  const setPrimaryColor = (color: string) => {
    primaryColor.value = color
    applyTheme()
    saveTheme()
  }

  const applyTheme = () => {
    const root = document.documentElement
    root.style.setProperty('--el-color-primary', primaryColor.value)
    root.style.setProperty('--el-color-secondary', secondaryColor.value)
    root.style.setProperty('--el-color-success', accentColor.value)
    root.style.setProperty('--el-color-warning', warningColor.value)
    root.style.setProperty('--el-color-danger', dangerColor.value)
    
    // 应用自定义主题色彩
    root.style.setProperty('--primary-color', primaryColor.value)
    root.style.setProperty('--secondary-color', secondaryColor.value)
    
    if (isDark.value) {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
  }

  const saveTheme = () => {
    const theme = {
      isDark: isDark.value,
      primaryColor: primaryColor.value,
      secondaryColor: secondaryColor.value
    }
    localStorage.setItem('battery-passport-theme', JSON.stringify(theme))
  }

  const setSecondaryColor = (color: string) => {
    secondaryColor.value = color
    applyTheme()
    saveTheme()
  }

  return {
    isDark,
    primaryColor,
    secondaryColor,
    accentColor,
    warningColor,
    dangerColor,
    initTheme,
    toggleDarkMode,
    setPrimaryColor,
    setSecondaryColor
  }
})
