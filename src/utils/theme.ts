/**
 * 电池护照系统主题色彩工具
 * 基于主色调 (14, 43, 104) 和 (189, 72, 36) 的色彩系统
 */

// 主色调1 - 深蓝色系 (14, 43, 104)
export const primaryColors = {
  50: '#f0f4ff',
  100: '#e0e9ff',
  200: '#c7d6ff',
  300: '#a5b8ff',
  400: '#7c94ff',
  500: '#5b73ff',
  600: '#0e2b68', // 主色
  700: '#0a1f4a',
  800: '#081a3d',
  900: '#061530'
}

// 主色调2 - 深橙色系 (189, 72, 36)
export const secondaryColors = {
  50: '#fef7f0',
  100: '#fdeee0',
  200: '#fbd9c1',
  300: '#f8c19e',
  400: '#f5a575',
  500: '#f1894c',
  600: '#bd4824', // 主色
  700: '#9a3a1e',
  800: '#7d2f18',
  900: '#602412'
}

// 功能色系
export const functionalColors = {
  success: {
    light: '#10b981',
    main: '#059669',
    dark: '#047857'
  },
  warning: {
    light: '#f59e0b',
    main: '#d97706',
    dark: '#b45309'
  },
  error: {
    light: '#ef4444',
    main: '#dc2626',
    dark: '#b91c1c'
  },
  info: {
    light: '#1e4a8c',
    main: '#0e2b68',
    dark: '#0a1f4a'
  }
}

// 中性色系
export const neutralColors = {
  50: '#f9fafb',
  100: '#f3f4f6',
  200: '#e5e7eb',
  300: '#d1d5db',
  400: '#9ca3af',
  500: '#6b7280',
  600: '#4b5563',
  700: '#374151',
  800: '#1f2937',
  900: '#111827'
}

// 渐变色彩
export const gradients = {
  primary: 'linear-gradient(135deg, #0e2b68 0%, #0a1f4a 100%)',
  secondary: 'linear-gradient(135deg, #bd4824 0%, #9a3a1e 100%)',
  background: 'linear-gradient(135deg, #f0f4ff 0%, #e0e9ff 100%)',
  card: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
  success: 'linear-gradient(135deg, #059669 0%, #047857 100%)',
  warning: 'linear-gradient(135deg, #d97706 0%, #b45309 100%)',
  error: 'linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)'
}

// 阴影色彩
export const shadows = {
  primary: '0 4px 12px rgba(14, 43, 104, 0.3)',
  secondary: '0 4px 12px rgba(189, 72, 36, 0.3)',
  success: '0 4px 12px rgba(5, 150, 105, 0.3)',
  warning: '0 4px 12px rgba(217, 119, 6, 0.3)',
  error: '0 4px 12px rgba(220, 38, 38, 0.3)',
  neutral: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)'
}

// 主题配置
export const themeConfig = {
  colors: {
    primary: primaryColors,
    secondary: secondaryColors,
    functional: functionalColors,
    neutral: neutralColors
  },
  gradients,
  shadows,
  
  // 组件特定配置
  components: {
    button: {
      primary: {
        background: gradients.primary,
        hover: 'linear-gradient(135deg, #0a1f4a 0%, #081a3d 100%)',
        shadow: shadows.primary
      },
      secondary: {
        background: gradients.secondary,
        hover: 'linear-gradient(135deg, #9a3a1e 0%, #7d2f18 100%)',
        shadow: shadows.secondary
      }
    },
    card: {
      background: gradients.card,
      border: neutralColors[200],
      shadow: shadows.neutral
    },
    sidebar: {
      background: gradients.primary,
      shadow: shadows.primary,
      active: {
        background: 'rgba(189, 72, 36, 0.2)',
        border: secondaryColors[600]
      }
    }
  }
}

// 颜色工具函数
export const colorUtils = {
  // 获取主色调
  getPrimary: (shade: keyof typeof primaryColors = 600) => primaryColors[shade],
  
  // 获取辅助色
  getSecondary: (shade: keyof typeof secondaryColors = 600) => secondaryColors[shade],
  
  // 获取功能色
  getFunctional: (type: keyof typeof functionalColors, variant: 'light' | 'main' | 'dark' = 'main') => 
    functionalColors[type][variant],
  
  // 获取中性色
  getNeutral: (shade: keyof typeof neutralColors = 500) => neutralColors[shade],
  
  // 获取渐变
  getGradient: (type: keyof typeof gradients) => gradients[type],
  
  // 获取阴影
  getShadow: (type: keyof typeof shadows) => shadows[type],
  
  // 生成透明度颜色
  withOpacity: (color: string, opacity: number) => {
    const hex = color.replace('#', '')
    const r = parseInt(hex.substr(0, 2), 16)
    const g = parseInt(hex.substr(2, 2), 16)
    const b = parseInt(hex.substr(4, 2), 16)
    return `rgba(${r}, ${g}, ${b}, ${opacity})`
  },
  
  // 生成悬停颜色
  getHoverColor: (color: string, darken: number = 0.1) => {
    // 简单的颜色变暗算法
    const hex = color.replace('#', '')
    const r = Math.max(0, parseInt(hex.substr(0, 2), 16) - darken * 255)
    const g = Math.max(0, parseInt(hex.substr(2, 2), 16) - darken * 255)
    const b = Math.max(0, parseInt(hex.substr(4, 2), 16) - darken * 255)
    return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`
  }
}

// 主题验证
export const validateTheme = () => {
  const requiredColors = [
    primaryColors[600], // #0e2b68
    secondaryColors[600] // #bd4824
  ]
  
  return {
    isValid: requiredColors.every(color => color && color.startsWith('#')),
    primaryColor: primaryColors[600],
    secondaryColor: secondaryColors[600],
    message: '主题色彩配置正确'
  }
}

// 导出默认主题
export default themeConfig

