<template>
  <div class="teacher-home">
    <el-row :gutter="20">
      <el-col :span="16">
        <el-card class="welcome-card">
          <div class="welcome-content">
            <h2>助教工作台</h2>
            <p class="subtitle">{{ userInfo.name }}，欢迎回来！</p>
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
        <el-card class="tools-card">
          <template #header><span>教学工具</span></template>
          <el-row :gutter="16">
            <el-col :span="6" v-for="tool in tools" :key="tool.path">
              <div class="tool-item" @click="$router.push(tool.path)">
                <el-icon :size="32" :color="tool.color"><component :is="tool.icon" /></el-icon>
                <span>{{ tool.label }}</span>
              </div>
            </el-col>
          </el-row>
        </el-card>
      </el-col>
      <el-col :span="8">
        <el-card>
          <template #header><span>📋 待办事项</span></template>
          <el-timeline>
            <el-timeline-item v-for="item in todos" :key="item.id" :timestamp="item.time" placement="top" :type="item.type">
              {{ item.content }}
            </el-timeline-item>
          </el-timeline>
        </el-card>
        <el-card style="margin-top: 20px;">
          <template #header><span>📊 最近生成试卷</span></template>
          <div v-for="exam in recentExams" :key="exam.id" class="exam-item">
            <span>{{ exam.title }}</span>
            <el-tag size="small" :type="exam.status === 'done' ? 'success' : 'warning'">{{ exam.status === 'done' ? '已完成' : '进行中' }}</el-tag>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import { useAppStore } from '../../stores/app'
import { storeToRefs } from 'pinia'
import { ChatLineRound, Search, Document, Collection } from '@element-plus/icons-vue'

const appStore = useAppStore()
const { userInfo } = storeToRefs(appStore)

const stats = [
  { value: '12', label: '我的学员' },
  { value: '28', label: '已出试卷' },
  { value: '156', label: '知识库文档' },
  { value: '89%', label: '学员满意度' },
]

const tools = [
  { label: '问政策', path: '/teacher/ask-policy', icon: ChatLineRound, color: '#409eff' },
  { label: '搜素材', path: '/teacher/search-material', icon: Search, color: '#67c23a' },
  { label: '生成试卷', path: '/teacher/generate-exam', icon: Document, color: '#e6a23c' },
  { label: '知识库', path: '/teacher/knowledge-base', icon: Collection, color: '#f56c6c' },
]

const todos = [
  { id: 1, content: '审核青年干部班学员作业', time: '今天 14:00', type: 'primary' },
  { id: 2, content: '更新党建工作课件', time: '明天 10:00', type: 'warning' },
  { id: 3, content: '准备党支部轮训班试卷', time: '04-16 09:00', type: 'info' },
]

const recentExams = [
  { id: 1, title: '习近平思想测试卷A', status: 'done' },
  { id: 2, title: '党章知识测试卷B', status: 'done' },
  { id: 3, title: '二十大精神考核卷', status: 'ongoing' },
]
</script>

<style scoped>
.teacher-home { max-width: 1200px; margin: 0 auto; }
.welcome-card { background: linear-gradient(135deg, #409eff, #1d7de0); color: #fff; margin-bottom: 20px; }
.welcome-content h2 { margin: 0 0 8px; font-size: 24px; }
.subtitle { margin: 0; opacity: 0.85; }
.stat-row { margin-bottom: 20px; }
.stat-card { text-align: center; }
.stat-value { font-size: 32px; font-weight: bold; color: #409eff; }
.stat-label { font-size: 14px; color: #666; margin-top: 8px; }
.tool-item { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 20px 12px; background: #f9f9f9; border-radius: 8px; cursor: pointer; transition: all 0.3s; }
.tool-item:hover { background: #fff; box-shadow: 0 2px 12px rgba(0,0,0,0.1); transform: translateY(-2px); }
.tool-item span { font-size: 14px; color: #666; }
.exam-item { display: flex; justify-content: space-between; align-items: center; padding: 10px 0; border-bottom: 1px solid #eee; }
.exam-item:last-child { border-bottom: none; }
</style>
