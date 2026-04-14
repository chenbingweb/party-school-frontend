<template>
  <div class="course-detail">
    <el-card>
      <template #header>
        <el-page-header @back="$router.back()" :content="course?.title || '课程详情'" />
      </template>
      <div v-if="course" class="detail-content">
        <el-tag type="danger" size="large">{{ course.categoryLabel }}</el-tag>
        <h2>{{ course.title }}</h2>
        <el-divider />
        <div class="content-body">
          <h3>课程内容</h3>
          <div class="content-text">{{ detail?.content || '课程内容加载中...' }}</div>
        </div>
        <div v-if="detail?.keyPoints?.length" class="key-points">
          <h3>核心要点</h3>
          <el-tag v-for="point in detail.keyPoints" :key="point" type="info" class="point-tag">{{ point }}</el-tag>
        </div>
        <div class="actions">
          <el-button @click="$router.back()">返回列表</el-button>
          <el-button type="primary">收藏课程</el-button>
          <el-button type="success">标记已学</el-button>
        </div>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { courses, courseDetail } from '../../mock/student'

const route = useRoute()
const id = Number(route.params.id)
const course = computed(() => courses.find(c => c.id === id))
const detail = computed(() => courseDetail[id])
</script>

<style scoped>
.course-detail { max-width: 900px; margin: 0 auto; }
.detail-content h2 { margin: 16px 0; color: #333; }
.content-body h3, .key-points h3 { margin: 20px 0 12px; color: #333; font-size: 16px; }
.content-text { background: #f9f9f9; padding: 20px; border-radius: 8px; line-height: 1.8; white-space: pre-wrap; }
.key-points .point-tag { margin: 6px 6px 6px 0; font-size: 14px; padding: 8px 12px; }
.actions { margin-top: 32px; display: flex; gap: 12px; }
</style>
