<template>
  <div class="recommend">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>智能推荐</span>
          <el-tag type="danger">基于您的学习记录精准推荐</el-tag>
        </div>
      </template>
      <el-row :gutter="20">
        <el-col :span="24">
          <el-tabs v-model="activeTab">
            <el-tab-pane label="全部推荐" name="all" />
            <el-tab-pane label="课程" name="course" />
            <el-tab-pane label="书籍" name="book" />
            <el-tab-pane label="视频" name="video" />
          </el-tabs>
        </el-col>
      </el-row>
      <div class="recommend-list">
        <el-row :gutter="20">
          <el-col :span="8" v-for="item in filteredList" :key="item.id">
            <el-card class="recommend-card" shadow="hover">
              <div class="card-cover">{{ item.typeLabel }}</div>
              <div class="card-body">
                <h4>{{ item.title }}</h4>
                <p>{{ item.desc }}</p>
                <el-tag size="small" :type="item.type === 'course' ? 'primary' : item.type === 'book' ? 'success' : 'warning'">{{ item.typeLabel }}</el-tag>
              </div>
            </el-card>
          </el-col>
        </el-row>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { recommendations } from '../../mock/student'

const activeTab = ref('all')
const filteredList = computed(() => {
  if (activeTab.value === 'all') return recommendations
  return recommendations.filter(r => r.type === activeTab.value)
})
</script>

<style scoped>
.recommend { max-width: 1200px; margin: 0 auto; }
.card-header { display: flex; justify-content: space-between; align-items: center; }
.recommend-list { margin-top: 20px; }
.recommend-card { margin-bottom: 20px; cursor: pointer; transition: all 0.3s; }
.recommend-card:hover { transform: translateY(-4px); }
.card-cover { height: 80px; background: linear-gradient(135deg, #c41230, #8b0000); color: #fff; display: flex; align-items: center; justify-content: center; font-size: 20px; border-radius: 4px 4px 0 0; }
.card-body h4 { margin: 12px 0 8px; font-size: 15px; color: #333; }
.card-body p { margin: 0 0 12px; font-size: 13px; color: #999; line-height: 1.5; }
</style>
