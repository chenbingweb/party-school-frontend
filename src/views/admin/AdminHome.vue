<template>
  <div class="admin-home">
    <el-row :gutter="20">
      <el-col :span="16">
        <el-card class="welcome-card">
          <div class="welcome-content">
            <h2>助管工作台</h2>
            <p class="subtitle">{{ userInfo.name }}，欢迎回来！</p>
            <el-tag type="warning">管理员</el-tag>
          </div>
        </el-card>
        <el-row :gutter="16" class="stat-row">
          <el-col :span="6" v-for="stat in stats" :key="stat.label">
            <el-card class="stat-card">
              <div class="stat-value">{{ stat.value }}</div>
              <div class="stat-label">{{ stat.label }}</div>
            </el-card>
          </el-col>
        </el-row>
        <el-row :gutter="16">
          <el-col :span="12">
            <el-card>
              <template #header><span>当前班次</span></template>
              <el-table :data="classList" stripe size="small">
                <el-table-column prop="name" label="班次名称" />
                <el-table-column prop="type" label="类型" width="80" />
                <el-table-column prop="startDate" label="开始日期" width="120" />
                <el-table-column prop="endDate" label="结束日期" width="120" />
              </el-table>
            </el-card>
          </el-col>
          <el-col :span="12">
            <el-card>
              <template #header><span>快捷管理</span></template>
              <el-row :gutter="12">
                <el-col :span="12" v-for="tool in tools" :key="tool.path">
                  <div class="tool-item" @click="$router.push(tool.path)">
                    <el-icon :size="28" :color="tool.color"><component :is="tool.icon" /></el-icon>
                    <span>{{ tool.label }}</span>
                  </div>
                </el-col>
              </el-row>
            </el-card>
          </el-col>
        </el-row>
      </el-col>
      <el-col :span="8">
        <el-card>
          <template #header><span>📊 培训数据概览</span></template>
          <div class="data-overview">
            <div class="data-item"><span>在读学员</span><span class="num">2,680</span></div>
            <div class="data-item"><span>在册教师</span><span class="num">198</span></div>
            <div class="data-item"><span>进行中班次</span><span class="num">12</span></div>
            <div class="data-item"><span>本月完训</span><span class="num">356</span></div>
          </div>
        </el-card>
        <el-card style="margin-top: 20px;">
          <template #header><span>📅 近期工作</span></template>
          <el-timeline>
            <el-timeline-item v-for="item in tasks" :key="item.id" :timestamp="item.time" placement="top" :type="item.type">
              {{ item.content }}
            </el-timeline-item>
          </el-timeline>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import { useAppStore } from '../../stores/app'
import { storeToRefs } from 'pinia'
import { OfficeBuilding, Calendar, Document, DataLine } from '@element-plus/icons-vue'
import { classInfoList } from '../../mock/admin'

const appStore = useAppStore()
const { userInfo } = storeToRefs(appStore)

const stats = [
  { value: '12', label: '进行中班次' },
  { value: '2,680', label: '在读学员' },
  { value: '198', label: '在册教师' },
  { value: '45', label: '本月开班' },
]

const tools = [
  { label: '智能建班', path: '/admin/smart-class', icon: OfficeBuilding, color: '#e6a23c' },
  { label: '智能排课', path: '/admin/smart-schedule', icon: Calendar, color: '#409eff' },
  { label: '班次分析报告', path: '/admin/class-report', icon: Document, color: '#67c23a' },
  { label: '教育质量报告', path: '/admin/quality-report', icon: DataLine, color: '#f56c6c' },
]

const classList = classInfoList.slice(0, 3)

const tasks = [
  { id: 1, content: '审核春季干部培训班学员名单', time: '今天 10:00', type: 'primary' },
  { id: 2, content: '生成党支部书记轮训班分析报告', time: '明天 14:00', type: 'warning' },
  { id: 3, content: '安排青年干部研修班课程表', time: '04-16 09:00', type: 'info' },
]
</script>

<style scoped>
.admin-home { max-width: 1200px; margin: 0 auto; }
.welcome-card { background: linear-gradient(135deg, #e6a23c, #c87d0e); color: #fff; margin-bottom: 20px; }
.welcome-content h2 { margin: 0 0 8px; font-size: 24px; }
.subtitle { margin: 0 0 12px; opacity: 0.85; }
.stat-row { margin-bottom: 20px; }
.stat-card { text-align: center; }
.stat-value { font-size: 32px; font-weight: bold; color: #e6a23c; }
.stat-label { font-size: 14px; color: #666; margin-top: 8px; }
.tool-item { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 16px; background: #f9f9f9; border-radius: 8px; cursor: pointer; transition: all 0.3s; }
.tool-item:hover { background: #fff; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
.tool-item span { font-size: 13px; color: #666; }
.data-overview { }
.data-item { display: flex; justify-content: space-between; padding: 14px 0; border-bottom: 1px solid #eee; }
.data-item:last-child { border-bottom: none; }
.data-item span:first-child { color: #666; }
.data-item .num { font-size: 20px; font-weight: bold; color: #e6a23c; }
</style>
