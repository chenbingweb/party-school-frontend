<template>
  <div class="ask-teacher">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>问老师</span>
          <el-tag type="info">选择领域，咨询对应专家</el-tag>
        </div>
      </template>
      <div class="field-grid">
        <el-card v-for="expert in experts" :key="expert.id" class="expert-card" shadow="hover" @click="goChat(expert.id)">
          <div class="expert-avatar">{{ expert.name.charAt(0) }}</div>
          <div class="expert-info">
            <h4>{{ expert.name }}</h4>
            <el-tag size="small" type="danger">{{ expert.fieldLabel }}</el-tag>
            <p class="title">{{ expert.title }}</p>
            <p class="desc">{{ expert.desc }}</p>
            <p class="stats">已解答 {{ expert.answerCount }} 个问题</p>
          </div>
        </el-card>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { experts } from '../../mock/student'

const router = useRouter()

function goChat(id: number) {
  router.push(`/student/ask-teacher/expert/${id}`)
}
</script>

<style scoped>
.ask-teacher { max-width: 1200px; margin: 0 auto; }
.card-header { display: flex; justify-content: space-between; align-items: center; }
.field-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 20px; }
.expert-card { cursor: pointer; transition: all 0.3s; border: 2px solid transparent; }
.expert-card:hover { border-color: #c41230; transform: translateY(-4px); }
.expert-avatar { width: 64px; height: 64px; border-radius: 50%; background: #c41230; color: #fff; display: flex; align-items: center; justify-content: center; font-size: 28px; font-weight: bold; margin-bottom: 12px; }
.expert-info h4 { margin: 0 0 8px; font-size: 18px; color: #333; }
.expert-info .title { margin: 6px 0; font-size: 14px; color: #666; }
.expert-info .desc { margin: 8px 0; font-size: 13px; color: #999; line-height: 1.5; }
.expert-info .stats { margin: 0; font-size: 12px; color: #c41230; font-weight: 500; }
</style>
