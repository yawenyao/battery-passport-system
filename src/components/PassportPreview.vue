<template>
  <div class="passport-preview" v-if="passport">
    <!-- 护照头部 -->
    <div class="passport-header">
      <div class="header-content">
        <div class="passport-title">
          <h1>电池护照</h1>
          <p>Battery Passport</p>
        </div>
        <div class="passport-info">
          <div class="info-item">
            <span class="label">护照编号：</span>
            <span class="value">{{ passport.passportId }}</span>
          </div>
          <div class="info-item">
            <span class="label">电池标识符：</span>
            <span class="value">{{ passport.batteryId }}</span>
          </div>
          <div class="info-item">
            <span class="label">状态：</span>
            <el-tag :type="getStatusTagType(passport.status)">
              {{ getStatusName(passport.status) }}
            </el-tag>
          </div>
        </div>
      </div>
    </div>

    <!-- 护照内容 -->
    <div class="passport-content">
      <!-- 身份信息 -->
      <div class="section" v-if="passport.identity">
        <div class="section-header">
          <h2>身份信息</h2>
          <p>Identity Information</p>
        </div>
        <div class="section-content">
          <div class="info-grid">
            <div class="info-item">
              <span class="label">制造商：</span>
              <span class="value">{{ getManufacturerName(passport.manufacturerId) }}</span>
            </div>
            <div class="info-item">
              <span class="label">电池类别：</span>
              <span class="value">{{ getCategoryName(passport.batteryCategory) }}</span>
            </div>
            <div class="info-item">
              <span class="label">化学类型：</span>
              <span class="value">{{ getChemistryTypeName(passport.chemistryType) }}</span>
            </div>
            <div class="info-item">
              <span class="label">生产地点：</span>
              <span class="value">{{ passport.identity.manufacturingPlace }}</span>
            </div>
            <div class="info-item">
              <span class="label">生产日期：</span>
              <span class="value">{{ passport.identity.manufacturingDate }}</span>
            </div>
            <div class="info-item">
              <span class="label">投入使用日期：</span>
              <span class="value">{{ passport.identity.serviceDate || '未填写' }}</span>
            </div>
            <div class="info-item">
              <span class="label">保修期：</span>
              <span class="value">{{ passport.identity.warrantyPeriod }}</span>
            </div>
            <div class="info-item">
              <span class="label">电池质量：</span>
              <span class="value">{{ passport.identity.batteryMass }} kg</span>
            </div>
            <div class="info-item">
              <span class="label">电池状态：</span>
              <span class="value">{{ getBatteryStatusName(passport.identity.batteryStatus) }}</span>
            </div>
            <div class="info-item" v-if="passport.identity.batteryModel">
              <span class="label">电池型号：</span>
              <span class="value">{{ passport.identity.batteryModel }}</span>
            </div>
            <div class="info-item" v-if="passport.identity.remarks">
              <span class="label">备注：</span>
              <span class="value">{{ passport.identity.remarks }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- 技术规格 -->
      <div class="section" v-if="passport.specifications">
        <div class="section-header">
          <h2>技术规格</h2>
          <p>Technical Specifications</p>
        </div>
        <div class="section-content">
          <div class="specs-grid">
            <div class="spec-category">
              <h3>容量参数</h3>
              <div class="spec-items">
                <div class="spec-item">
                  <span class="label">额定容量：</span>
                  <span class="value">{{ passport.specifications.ratedCapacity }} Ah</span>
                </div>
                <div class="spec-item">
                  <span class="label">容量衰减：</span>
                  <span class="value">{{ passport.specifications.capacityFade }}%</span>
                </div>
              </div>
            </div>
            
            <div class="spec-category">
              <h3>电压参数</h3>
              <div class="spec-items">
                <div class="spec-item">
                  <span class="label">标称电压：</span>
                  <span class="value">{{ passport.specifications.nominalVoltage }} V</span>
                </div>
                <div class="spec-item">
                  <span class="label">最低电压：</span>
                  <span class="value">{{ passport.specifications.minVoltage }} V</span>
                </div>
                <div class="spec-item">
                  <span class="label">最高电压：</span>
                  <span class="value">{{ passport.specifications.maxVoltage }} V</span>
                </div>
              </div>
            </div>
            
            <div class="spec-category">
              <h3>功率参数</h3>
              <div class="spec-items">
                <div class="spec-item">
                  <span class="label">原始功率：</span>
                  <span class="value">{{ passport.specifications.originalPower }} W</span>
                </div>
                <div class="spec-item">
                  <span class="label">功率衰减：</span>
                  <span class="value">{{ passport.specifications.powerFade }}%</span>
                </div>
                <div class="spec-item">
                  <span class="label">最大允许功率：</span>
                  <span class="value">{{ passport.specifications.maxPermittedPower }} W</span>
                </div>
              </div>
            </div>
            
            <div class="spec-category">
              <h3>效率参数</h3>
              <div class="spec-items">
                <div class="spec-item">
                  <span class="label">初始循环效率：</span>
                  <span class="value">{{ passport.specifications.initialEfficiency }}%</span>
                </div>
                <div class="spec-item">
                  <span class="label">50%循环效率：</span>
                  <span class="value">{{ passport.specifications.efficiency50Cycle }}%</span>
                </div>
              </div>
            </div>
            
            <div class="spec-category">
              <h3>寿命参数</h3>
              <div class="spec-items">
                <div class="spec-item">
                  <span class="label">预期寿命年数：</span>
                  <span class="value">{{ passport.specifications.expectedLifetimeYears }} 年</span>
                </div>
                <div class="spec-item">
                  <span class="label">预期循环次数：</span>
                  <span class="value">{{ passport.specifications.expectedLifetimeCycles }} 次</span>
                </div>
              </div>
            </div>
            
            <div class="spec-category">
              <h3>内阻参数</h3>
              <div class="spec-items">
                <div class="spec-item">
                  <span class="label">初始内阻：</span>
                  <span class="value">{{ passport.specifications.initialResistance }} Ω</span>
                </div>
                <div class="spec-item">
                  <span class="label">内阻增加：</span>
                  <span class="value">{{ passport.specifications.resistanceIncrease }}%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 合规认证 -->
      <div class="section" v-if="passport.compliance">
        <div class="section-header">
          <h2>合规认证</h2>
          <p>Compliance & Certification</p>
        </div>
        <div class="section-content">
          <div class="compliance-grid">
            <div class="compliance-category">
              <h3>碳足迹信息</h3>
              <div class="compliance-items">
                <div class="compliance-item">
                  <span class="label">每功能单元碳足迹：</span>
                  <span class="value">{{ passport.compliance.carbonFootprintPerUnit }} kg CO2/kWh</span>
                </div>
                <div class="compliance-item">
                  <span class="label">原材料阶段贡献：</span>
                  <span class="value">{{ passport.compliance.rawMaterialContribution }}%</span>
                </div>
                <div class="compliance-item">
                  <span class="label">生产阶段贡献：</span>
                  <span class="value">{{ passport.compliance.productionContribution }}%</span>
                </div>
                <div class="compliance-item">
                  <span class="label">分销阶段贡献：</span>
                  <span class="value">{{ passport.compliance.distributionContribution }}%</span>
                </div>
                <div class="compliance-item">
                  <span class="label">回收阶段贡献：</span>
                  <span class="value">{{ passport.compliance.recyclingContribution }}%</span>
                </div>
                <div class="compliance-item">
                  <span class="label">碳足迹性能等级：</span>
                  <el-tag :type="getCarbonPerformanceTagType(passport.compliance.carbonPerformanceClass)">
                    {{ passport.compliance.carbonPerformanceClass }}
                  </el-tag>
                </div>
                <div class="compliance-item">
                  <span class="label">绝对电池碳足迹：</span>
                  <span class="value">{{ passport.compliance.absoluteCarbonFootprint }} kg CO2</span>
                </div>
              </div>
            </div>
            
            <div class="compliance-category">
              <h3>材料成分信息</h3>
              <div class="compliance-items">
                <div class="compliance-item">
                  <span class="label">关键原材料：</span>
                  <span class="value">{{ Array.isArray(passport.compliance.criticalMaterials) ? passport.compliance.criticalMaterials.join(', ') : passport.compliance.criticalMaterials }}</span>
                </div>
                <div class="compliance-item">
                  <span class="label">正负极电解液：</span>
                  <span class="value">{{ passport.compliance.cathodeAnodeElectrolyte }}</span>
                </div>
                <div class="compliance-item">
                  <span class="label">危险物质：</span>
                  <span class="value">{{ passport.compliance.hazardousSubstances }}</span>
                </div>
                <div class="compliance-item">
                  <span class="label">物质环境影响：</span>
                  <span class="value">{{ passport.compliance.materialImpact }}</span>
                </div>
              </div>
            </div>
            
            <div class="compliance-category">
              <h3>供应链信息</h3>
              <div class="compliance-items">
                <div class="compliance-item">
                  <span class="label">一般信息：</span>
                  <span class="value">{{ passport.compliance.generalInfo }}</span>
                </div>
                <div class="compliance-item" v-if="passport.compliance.carbonStudyUrl">
                  <span class="label">碳足迹研究链接：</span>
                  <el-link :href="passport.compliance.carbonStudyUrl" target="_blank" type="primary">
                    查看研究详情
                  </el-link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 循环经济 -->
      <div class="section" v-if="passport.circularity">
        <div class="section-header">
          <h2>循环经济</h2>
          <p>Circular Economy</p>
        </div>
        <div class="section-content">
          <div class="circularity-grid">
            <div class="circularity-category">
              <h3>预消费回收比例</h3>
              <div class="recycling-chart">
                <div class="recycling-item">
                  <span class="label">镍：</span>
                  <div class="progress-bar">
                    <div class="progress-fill" :style="{ width: passport.circularity.preConsumerNickel + '%' }"></div>
                    <span class="progress-text">{{ passport.circularity.preConsumerNickel }}%</span>
                  </div>
                </div>
                <div class="recycling-item">
                  <span class="label">钴：</span>
                  <div class="progress-bar">
                    <div class="progress-fill" :style="{ width: passport.circularity.preConsumerCobalt + '%' }"></div>
                    <span class="progress-text">{{ passport.circularity.preConsumerCobalt }}%</span>
                  </div>
                </div>
                <div class="recycling-item">
                  <span class="label">锂：</span>
                  <div class="progress-bar">
                    <div class="progress-fill" :style="{ width: passport.circularity.preConsumerLithium + '%' }"></div>
                    <span class="progress-text">{{ passport.circularity.preConsumerLithium }}%</span>
                  </div>
                </div>
                <div class="recycling-item">
                  <span class="label">铅：</span>
                  <div class="progress-bar">
                    <div class="progress-fill" :style="{ width: passport.circularity.preConsumerLead + '%' }"></div>
                    <span class="progress-text">{{ passport.circularity.preConsumerLead }}%</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div class="circularity-category">
              <h3>后消费回收比例</h3>
              <div class="recycling-chart">
                <div class="recycling-item">
                  <span class="label">镍：</span>
                  <div class="progress-bar">
                    <div class="progress-fill" :style="{ width: passport.circularity.postConsumerNickel + '%' }"></div>
                    <span class="progress-text">{{ passport.circularity.postConsumerNickel }}%</span>
                  </div>
                </div>
                <div class="recycling-item">
                  <span class="label">钴：</span>
                  <div class="progress-bar">
                    <div class="progress-fill" :style="{ width: passport.circularity.postConsumerCobalt + '%' }"></div>
                    <span class="progress-text">{{ passport.circularity.postConsumerCobalt }}%</span>
                  </div>
                </div>
                <div class="recycling-item">
                  <span class="label">锂：</span>
                  <div class="progress-bar">
                    <div class="progress-fill" :style="{ width: passport.circularity.postConsumerLithium + '%' }"></div>
                    <span class="progress-text">{{ passport.circularity.postConsumerLithium }}%</span>
                  </div>
                </div>
                <div class="recycling-item">
                  <span class="label">铅：</span>
                  <div class="progress-bar">
                    <div class="progress-fill" :style="{ width: passport.circularity.postConsumerLead + '%' }"></div>
                    <span class="progress-text">{{ passport.circularity.postConsumerLead }}%</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div class="circularity-category">
              <h3>可再生材料</h3>
              <div class="renewable-content">
                <div class="renewable-item">
                  <span class="label">可再生材料含量：</span>
                  <div class="progress-bar">
                    <div class="progress-fill renewable" :style="{ width: passport.circularity.renewableContent + '%' }"></div>
                    <span class="progress-text">{{ passport.circularity.renewableContent }}%</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div class="circularity-category">
              <h3>相关文件</h3>
              <div class="file-list">
                <div class="file-item" v-for="(file, index) in passport.circularity.wastePreventionInfo" :key="index">
                  <el-icon><Document /></el-icon>
                  <span>{{ file.name }}</span>
                </div>
                <div class="file-item" v-for="(file, index) in passport.circularity.separateCollectionInfo" :key="'separate-' + index">
                  <el-icon><Document /></el-icon>
                  <span>{{ file.name }}</span>
                </div>
                <div class="file-item" v-for="(file, index) in passport.circularity.batteryCollectionInfo" :key="'battery-' + index">
                  <el-icon><Document /></el-icon>
                  <span>{{ file.name }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 护照底部 -->
    <div class="passport-footer">
      <div class="footer-content">
        <div class="footer-info">
          <p>生成时间：{{ formatDate(passport.createdTime) }}</p>
          <p>最后更新：{{ formatDate(passport.updatedTime) }}</p>
        </div>
        <div class="footer-qr">
          <div class="qr-code">
            <div class="qr-placeholder">
              <el-icon><Grid /></el-icon>
              <span>二维码</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Document, Grid } from '@element-plus/icons-vue'
import type { BatteryPassport, PassportStatus } from '@/types'

interface Props {
  passport: BatteryPassport
}

const props = defineProps<Props>()

// 制造商数据
const manufacturers = [
  { id: 'CATL', name: '宁德时代新能源科技股份有限公司' },
  { id: 'BYD', name: '比亚迪股份有限公司' },
  { id: 'LG', name: 'LG Energy Solution' },
  { id: 'Panasonic', name: '松下电器' },
  { id: 'Tesla', name: '特斯拉' },
  { id: 'Samsung', name: '三星SDI' }
]

const getManufacturerName = (id: string) => {
  return manufacturers.find(m => m.id === id)?.name || '未知制造商'
}

const getCategoryName = (category: string) => {
  const categories: Record<string, string> = {
    'EV': '电动汽车电池',
    'STORAGE': '储能电池',
    'CONSUMER': '消费电子电池',
    'INDUSTRIAL': '工业电池'
  }
  return categories[category] || category
}

const getChemistryTypeName = (type: string) => {
  const types: Record<string, string> = {
    'LFP': '磷酸铁锂',
    'NCM': '镍钴锰',
    'NCA': '镍钴铝',
    'LCO': '钴酸锂',
    'LMO': '锰酸锂',
    'LTO': '钛酸锂'
  }
  return types[type] || type
}

const getBatteryStatusName = (status: string) => {
  const statusMap: Record<string, string> = {
    'NEW': '全新',
    'USED': '已使用',
    'REFURBISHED': '翻新',
    'RECYCLED': '已回收'
  }
  return statusMap[status] || status
}

const getStatusName = (status: PassportStatus) => {
  const statusMap: Record<PassportStatus, string> = {
    'DRAFT': '草稿',
    'PENDING': '待审核',
    'REVIEWING': '审核中',
    'APPROVED': '已通过',
    'REJECTED': '已驳回',
    'MODIFYING': '待修改',
    'GENERATED': '已生成'
  }
  return statusMap[status] || status
}

const getStatusTagType = (status: PassportStatus) => {
  const types: Record<PassportStatus, string> = {
    'DRAFT': 'info',
    'PENDING': 'warning',
    'REVIEWING': 'primary',
    'APPROVED': 'success',
    'REJECTED': 'danger',
    'MODIFYING': 'warning',
    'GENERATED': 'success'
  }
  return types[status] || 'info'
}

const getCarbonPerformanceTagType = (grade: string) => {
  const types: Record<string, string> = {
    'A': 'success',
    'B': 'warning',
    'C': 'danger'
  }
  return types[grade] || 'info'
}

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleString('zh-CN')
}
</script>

<style scoped>
.passport-preview {
  max-width: 100%;
  background: linear-gradient(135deg, #ffffff 0%, #f8fafc 100%);
  border-radius: var(--radius-lg);
  box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
  border: 1px solid var(--gray-200);
  overflow: hidden;
  backdrop-filter: blur(10px);
}

.passport-header {
  background: var(--bg-primary);
  border-bottom: 2px solid var(--gray-200);
  padding: var(--space-6);
  text-align: center;
  position: relative;
}

.passport-header::after {
  content: '';
  position: absolute;
  bottom: -2px;
  left: 0;
  right: 0;
  height: 2px;
  background: var(--primary-600);
  opacity: 0.3;
}

.passport-title h1 {
  margin: 0 0 var(--space-2) 0;
  font-size: var(--text-3xl);
  font-weight: var(--font-bold);
  color: var(--gray-900);
  line-height: var(--leading-tight);
}

.passport-title p {
  margin: 0 0 var(--space-4) 0;
  font-size: var(--text-base);
  color: var(--gray-600);
  font-weight: var(--font-medium);
}

.passport-info {
  display: flex;
  justify-content: center;
  gap: var(--space-6);
  flex-wrap: wrap;
}

.info-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-1);
  padding: var(--space-3);
  background: var(--gray-50);
  border-radius: var(--radius-md);
  border: 1px solid var(--gray-200);
  min-width: 120px;
}

.info-item .label {
  font-size: var(--text-xs);
  color: var(--gray-500);
  font-weight: var(--font-medium);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.info-item .value {
  font-size: var(--text-sm);
  font-weight: var(--font-bold);
  color: var(--gray-900);
}

.passport-content {
  padding: var(--space-6);
  background: transparent;
}

.section {
  margin-bottom: var(--space-8);
  background: var(--bg-primary);
  border-radius: var(--radius-lg);
  padding: var(--space-6);
  border: 1px solid var(--gray-200);
  box-shadow: 0 2px 4px -1px rgba(0, 0, 0, 0.06);
}

.section:last-child {
  margin-bottom: 0;
}

.section-header {
  border-bottom: 2px solid var(--gray-200);
  padding-bottom: var(--space-4);
  margin-bottom: var(--space-6);
  position: relative;
}

.section-header::after {
  content: '';
  position: absolute;
  bottom: -2px;
  left: 0;
  right: 0;
  height: 2px;
  background: var(--primary-600);
  opacity: 0.3;
}

.section-header h2 {
  margin: 0 0 var(--space-1) 0;
  color: var(--gray-900);
  font-size: var(--text-xl);
  font-weight: var(--font-bold);
  line-height: var(--leading-tight);
}

.section-header p {
  margin: 0;
  color: var(--gray-500);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: var(--space-4);
}

.info-item {
  display: flex;
  align-items: center;
  padding: var(--space-4);
  background: var(--gray-50);
  border-radius: var(--radius-md);
  border: 1px solid var(--gray-200);
  transition: all 0.3s ease;
}

.info-item:hover {
  background: var(--primary-50);
  border-color: var(--primary-300);
  transform: translateY(-1px);
  box-shadow: 0 2px 4px -1px rgba(0, 0, 0, 0.1);
}

.info-item .label {
  font-weight: var(--font-semibold);
  color: var(--gray-600);
  margin-right: var(--space-3);
  min-width: 120px;
  font-size: var(--text-sm);
}

.info-item .value {
  color: var(--gray-900);
  font-weight: var(--font-medium);
  font-size: var(--text-sm);
  flex: 1;
}

.specs-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: var(--space-6);
}

.spec-category {
  background: linear-gradient(135deg, #ffffff 0%, #f8fafc 100%);
  border-radius: var(--radius-md);
  padding: var(--space-6);
  border: 1px solid var(--gray-200);
  box-shadow: 0 2px 4px -1px rgba(0, 0, 0, 0.06);
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.spec-category::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, var(--primary-500), var(--success-color));
}


.spec-category:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
}

.spec-category h3 {
  margin: 0 0 var(--space-4) 0;
  color: var(--gray-900);
  font-size: var(--text-lg);
  font-weight: var(--font-bold);
  line-height: var(--leading-tight);
}

.spec-items {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.spec-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--space-3);
  background: var(--bg-primary);
  border-radius: var(--radius-md);
  border: 1px solid var(--gray-200);
  transition: all 0.2s ease;
}

.spec-item:hover {
  background: var(--gray-50);
  border-color: var(--primary-300);
  transform: translateX(2px);
}

.spec-item:last-child {
  border-bottom: none;
}

.spec-item .label {
  font-weight: var(--font-medium);
  color: var(--gray-600);
  font-size: var(--text-sm);
}

.spec-item .value {
  font-weight: var(--font-semibold);
  color: var(--gray-900);
  font-size: var(--text-sm);
}

.compliance-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: var(--space-6);
}

.compliance-category {
  background: linear-gradient(135deg, #ffffff 0%, #f8fafc 100%);
  border-radius: var(--radius-md);
  padding: var(--space-6);
  border: 1px solid var(--gray-200);
  box-shadow: 0 2px 4px -1px rgba(0, 0, 0, 0.06);
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.compliance-category::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, var(--warning-color), var(--primary-500));
}

.compliance-category:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
}

.compliance-category h3 {
  margin: 0 0 var(--space-4) 0;
  color: var(--gray-900);
  font-size: var(--text-lg);
  font-weight: var(--font-bold);
  line-height: var(--leading-tight);
}

.compliance-items {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.compliance-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--space-3);
  background: var(--bg-primary);
  border-radius: var(--radius-md);
  border: 1px solid var(--gray-200);
  transition: all 0.2s ease;
}

.compliance-item:hover {
  background: var(--gray-50);
  border-color: var(--primary-300);
  transform: translateX(2px);
}

.compliance-item:last-child {
  border-bottom: none;
}

.compliance-item .label {
  font-weight: var(--font-medium);
  color: var(--gray-600);
  min-width: 140px;
  font-size: var(--text-sm);
}

.compliance-item .value {
  font-weight: var(--font-semibold);
  color: var(--gray-900);
  text-align: right;
  font-size: var(--text-sm);
}

.circularity-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: var(--space-6);
}

.circularity-category {
  background: linear-gradient(135deg, #ffffff 0%, #f8fafc 100%);
  border-radius: var(--radius-md);
  padding: var(--space-6);
  border: 1px solid var(--gray-200);
  box-shadow: 0 2px 4px -1px rgba(0, 0, 0, 0.06);
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.circularity-category::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, var(--primary-500), var(--warning-color));
}

.circularity-category:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
}

.circularity-category h3 {
  margin: 0 0 var(--space-4) 0;
  color: var(--gray-900);
  font-size: var(--text-lg);
  font-weight: var(--font-bold);
  line-height: var(--leading-tight);
}

.recycling-chart {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.recycling-item {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-3);
  background: var(--bg-primary);
  border-radius: var(--radius-md);
  border: 1px solid var(--gray-200);
  transition: all 0.2s ease;
}

.recycling-item:hover {
  background: var(--gray-50);
  border-color: var(--primary-300);
  transform: translateX(2px);
}

.recycling-item .label {
  font-weight: var(--font-medium);
  color: var(--gray-600);
  min-width: 40px;
  font-size: var(--text-sm);
}

.progress-bar {
  flex: 1;
  height: 24px;
  background: #e4e7ed;
  border-radius: 12px;
  position: relative;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #409EFF, #67C23A);
  border-radius: 12px;
  transition: width 0.3s ease;
}

.progress-fill.renewable {
  background: linear-gradient(90deg, #67C23A, #85CE61);
}

.progress-text {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-size: 12px;
  font-weight: 600;
  color: white;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
}

.renewable-content {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.file-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.file-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  background: white;
  border-radius: 6px;
  border: 1px solid #e4e7ed;
}

.file-item .el-icon {
  color: #409EFF;
}

.passport-footer {
  background: #f8f9fa;
  padding: 24px 40px;
  border-top: 1px solid #e4e7ed;
}

.footer-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.footer-info p {
  margin: 0 0 4px 0;
  font-size: 14px;
  color: #606266;
}

.footer-qr {
  display: flex;
  align-items: center;
}

.qr-code {
  width: 80px;
  height: 80px;
  background: white;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid #e4e7ed;
}

.qr-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  color: #909399;
  font-size: 12px;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .passport-header {
    padding: 24px;
  }
  
  .passport-title h1 {
    font-size: 28px;
  }
  
  .passport-info {
    flex-direction: column;
    gap: 16px;
  }
  
  .passport-content {
    padding: 24px;
  }
  
  .info-grid {
    grid-template-columns: 1fr;
  }
  
  .specs-grid,
  .compliance-grid,
  .circularity-grid {
    grid-template-columns: 1fr;
  }
  
  .footer-content {
    flex-direction: column;
    gap: 16px;
    text-align: center;
  }
}
</style>
