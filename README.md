# 电池护照系统 (Battery Passport System)

一个基于Vue3 + TypeScript + Element Plus的现代化电池护照信息采集和管理系统。

## 🚀 项目特性

### 核心功能
- **分步表单采集**：将93个电池属性分为4个业务域，提供流畅的分步采集体验
- **实时数据验证**：智能表单验证，确保数据准确性和完整性
- **文件上传管理**：支持PDF、图片等多种格式文件上传
- **审核工作流**：完整的审核流程，支持批量操作
- **响应式设计**：完美适配桌面端、平板端和移动端

### 技术特性
- **Vue 3**：使用最新的Vue 3 Composition API
- **TypeScript**：完整的类型定义，提供更好的开发体验
- **Element Plus**：现代化的UI组件库
- **Pinia**：轻量级状态管理
- **Vite**：快速的构建工具
- **Mock API**：内置Mock数据，无需后端即可体验完整功能

## 📋 系统架构

### 业务域划分
1. **身份信息域**：电池基本身份标识和制造商信息
2. **技术规格域**：电池性能参数和技术规格
3. **合规认证域**：法规合规和认证信息
4. **循环经济域**：循环利用和可持续发展信息

### 技术架构
```
src/
├── api/                 # API接口层
│   ├── index.ts        # 真实API接口
│   └── mock.ts         # Mock API实现
├── components/         # 公共组件
│   ├── forms/          # 表单组件
│   ├── ProgressIndicator.vue
│   ├── FormStep.vue
│   └── FileUpload.vue
├── stores/             # 状态管理
│   ├── passport.ts     # 护照状态
│   └── theme.ts        # 主题状态
├── types/              # 类型定义
│   └── index.ts
├── views/              # 页面组件
│   ├── PassportCreate.vue
│   ├── PassportList.vue
│   └── audit/
└── styles/             # 样式文件
    └── global.css
```

## 🛠️ 开发指南

### 环境要求
- Node.js >= 16.0.0
- npm >= 8.0.0

### 安装依赖
```bash
npm install
```

### 启动开发服务器
```bash
npm run dev
```

### 构建生产版本
```bash
npm run build
```

### 代码检查
```bash
npm run lint
```

### 代码格式化
```bash
npm run format
```

## 📱 功能演示

### 1. 电池护照创建流程
1. 访问 `/passport/create` 开始创建护照
2. 按照4个步骤填写信息：
   - 身份信息：电池标识、制造商、类别等
   - 技术规格：容量、电压、功率等参数
   - 合规认证：碳足迹、材料成分、文件上传
   - 循环经济：回收比例、可持续发展信息
3. 实时预览已填写信息
4. 保存草稿或提交审核

### 2. 审核工作台
1. 访问 `/audit/dashboard` 进入审核工作台
2. 查看待审核列表和统计数据
3. 支持筛选、搜索、批量操作
4. 点击审核进入详细审核页面

### 3. 护照管理
1. 访问 `/passport/list` 查看所有护照
2. 支持按状态、类别筛选
3. 支持编辑、删除、查看操作
4. 实时统计和分页显示

## 🎨 设计特色

### UI/UX设计
- **现代化界面**：采用卡片式布局，渐变色彩搭配
- **优雅动画**：平滑的过渡动画和悬停效果
- **直观交互**：清晰的进度指示和操作反馈
- **响应式布局**：完美适配各种屏幕尺寸

### 用户体验
- **分步引导**：将复杂表单分解为简单步骤
- **实时验证**：即时反馈，减少错误输入
- **自动保存**：防止数据丢失
- **智能提示**：提供填写指导和帮助信息

## 🔧 配置说明

### 环境变量
```env
VITE_APP_TITLE=电池护照系统
VITE_APP_VERSION=1.0.0
VITE_API_BASE_URL=http://localhost:3000/api
VITE_MOCK_API=true
VITE_UPLOAD_URL=http://localhost:3000/api/file/upload
VITE_MAX_FILE_SIZE=10485760
```

### Mock数据
系统内置了完整的Mock数据，包括：
- 制造商信息
- 电池类别和化学类型
- 审核记录
- 统计数据

## 📊 数据模型

### 核心实体
- **BatteryPassport**：电池护照主实体
- **BatteryIdentity**：身份信息
- **BatterySpecifications**：技术规格
- **BatteryCompliance**：合规认证
- **BatteryCircularity**：循环经济

### 状态管理
- **PassportStatus**：护照状态枚举
- **BusinessDomain**：业务域枚举
- **AttributeType**：属性类型枚举

## 🚀 部署指南

### 开发环境
```bash
npm run dev
```

### 生产环境
```bash
npm run build
npm run preview
```

### Docker部署
```dockerfile
FROM node:16-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "run", "preview"]
```

## 🤝 贡献指南

1. Fork 项目
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 打开 Pull Request

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情

## 📞 联系方式

- 项目链接：[https://github.com/your-username/battery-passport-system](https://github.com/your-username/battery-passport-system)
- 问题反馈：[Issues](https://github.com/your-username/battery-passport-system/issues)

## 🙏 致谢

感谢以下开源项目：
- [Vue.js](https://vuejs.org/)
- [Element Plus](https://element-plus.org/)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/)
- [Pinia](https://pinia.vuejs.org/)

---

**注意**：本项目为演示项目，Mock数据仅用于功能展示，实际使用时请连接真实后端API。