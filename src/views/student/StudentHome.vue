<template>
  <div class="student-home">
    <el-row :gutter="20">
      <el-col :span="16">
        <el-card class="welcome-card">
          <div class="welcome-content">
            <h2>欢迎回来，{{ userInfo.name }}</h2>
            <p class="subtitle">今天是学习的一天，让我们继续前进</p>
            <el-tag type="danger" size="large">当前班次：2026年春季干部培训班</el-tag>
          </div>
        </el-card>
        <el-card class="quick-nav">
          <h3>快捷入口</h3>
          <el-row :gutter="16">
            <el-col :span="6" v-for="item in quickNav" :key="item.path">
              <div class="nav-item" @click="$router.push(item.path)">
                <el-icon :size="32" :color="item.color"><component :is="item.icon" /></el-icon>
                <span>{{ item.label }}</span>
              </div>
            </el-col>
          </el-row>
        </el-card>
        <el-card class="study-progress">
          <h3>学习进度</h3>
          <el-progress :percentage="68" :stroke-width="12" color="#c41230" />
          <p class="progress-text">已学习 34/50 课时，继续加油！</p>
        </el-card>
      </el-col>
      <el-col :span="8">
        <el-card class="announcement">
          <template #header><span>📢 最新通知</span></template>
          <div v-for="item in announcements" :key="item.id" class="announcement-item">
            <p class="title">{{ item.title }}</p>
            <span class="date">{{ item.date }}</span>
          </div>
        </el-card>
        <el-card class="recent-activity">
          <template #header><span>📅 最近活动</span></template>
          <el-timeline>
            <el-timeline-item v-for="item in activities" :key="item.id" :timestamp="item.time" placement="top">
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
import { ChatLineRound, Document, Collection, Star } from '@element-plus/icons-vue'

const appStore = useAppStore()
const { userInfo } = storeToRefs(appStore)

const quickNav = [
  { label: '问老师', path: '/student/ask-teacher', icon: ChatLineRound, color: '#c41230' },
  { label: '问政策', path: '/student/ask-policy', icon: Document, color: '#409eff' },
  { label: '课程学习', path: '/student/course-study', icon: Collection, color: '#67c23a' },
  { label: '智能推荐', path: '/student/recommend', icon: Star, color: '#e6a23c' },
]

const announcements = [
  { id: 1, title: '关于开展党纪学习教育专题培训的通知', date: '2026-04-10' },
  { id: 2, title: '2026年春季班次课表已更新', date: '2026-04-08' },
  { id: 3, title: '习近平思想专题讲座本周五开课', date: '2026-04-05' },
]

const activities = [
  { id: 1, content: '完成"两个维护"课程学习', time: '今天 10:30' },
  { id: 2, content: '参加党支部组织生活课', time: '昨天 14:00' },
  { id: 3, content: '完成党纪知识测试，得分92分', time: '04-11 16:20' },
]
</script>

<style scoped>
.student-home { max-width: 1200px; margin: 0 auto; }
.welcome-card { margin-bottom: 20px; background: linear-gradient(135deg, #c41230, #8b0000); color: #fff; }
.welcome-content h2 { margin: 0 0 8px; font-size: 24px; }
.subtitle { margin: 0 0 16px; opacity: 0.85; }
.quick-nav h3, .study-progress h3, .announcement h3 { margin: 0 0 16px; font-size: 16px; color: #333; }
.nav-item { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 20px 12px; background: #f9f9f9; border-radius: 8px; cursor: pointer; transition: all 0.3s; }
.nav-item:hover { background: #fff; box-shadow: 0 2px 12px rgba(0,0,0,0.1); transform: translateY(-2px); }
.nav-item span { font-size: 14px; color: #666; }
.study-progress { margin-top: 20px; }
.progress-text { margin: 12px 0 0; color: #666; font-size: 14px; }
.announcement-item { padding: 12px 0; border-bottom: 1px solid #eee; }
.announcement-item:last-child { border-bottom: none; }
.announcement-item .title { margin: 0 0 4px; font-size: 14px; color: #333; }
.announcement-item .date { font-size: 12px; color: #999; }
.recent-activity { margin-top: 20px; }
</style>
