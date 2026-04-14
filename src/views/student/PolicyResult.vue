<template>
  <div class="policy-result">
    <el-card>
      <template #header>
        <el-page-header @back="$router.back()" content="政策解答" />
      </template>
      <div v-if="loading" class="loading">
        <el-icon class="is-loading"><Loading /></el-icon>
        <p>正在分析问题并检索相关法规...</p>
      </div>
      <div v-else class="result-content">
        <el-alert :title="question" type="info" :closable="false" show-icon />
        <div class="answer-section">
          <h3>📋 解答</h3>
          <div class="answer-text">{{ answer }}</div>
        </div>
        <el-divider />
        <div class="source-section">
          <h3>📖 资料来源</h3>
          <el-tag type="success">{{ source }}</el-tag>
          <el-button type="primary" text @click="showPreview = true">查看原文预览</el-button>
        </div>
        <div class="actions">
          <el-button @click="$router.back()">继续提问</el-button>
          <el-button type="primary">收藏此答案</el-button>
        </div>
      </div>
    </el-card>

    <el-dialog v-model="showPreview" title="原文预览" width="700px">
      <div class="preview-content">
        <p>【原文预览】以下是相关法规文档的摘录内容...</p>
        <div class="preview-text">此处显示政策原文内容（Mock数据演示）</div>
      </div>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { Loading } from '@element-plus/icons-vue'
import { policyAnswers, policyQuestions } from '../../mock/student'

const loading = ref(true)
const question = ref('')
const answer = ref('')
const source = ref('')
const showPreview = ref(false)

onMounted(() => {
  question.value = sessionStorage.getItem('policyQuestion') || '党员必须履行的义务有哪些？'
  setTimeout(() => {
    const matched = policyQuestions.find(q => q.question.includes(question.value.substring(0, 8)))
    const mockData = matched ? policyAnswers[matched.id] : null
    if (mockData) {
      answer.value = mockData.answer
      source.value = mockData.source
    } else {
      answer.value = '根据党章和相关法规规定，党员必须履行以下义务...\n\n（AI根据党内法规库检索生成的详细解答内容）'
      source.value = '《中国共产党章程》及相关政策法规'
    }
    loading.value = false
  }, 1500)
})
</script>

<style scoped>
.policy-result { max-width: 800px; margin: 0 auto; }
.loading { text-align: center; padding: 60px 0; color: #666; }
.loading .el-icon { font-size: 48px; margin-bottom: 16px; }
.result-content .el-alert { margin-bottom: 20px; }
.answer-section h3, .source-section h3 { margin: 20px 0 12px; color: #333; }
.answer-text { background: #f9f9f9; padding: 20px; border-radius: 8px; line-height: 1.8; white-space: pre-wrap; font-size: 15px; }
.source-section { display: flex; align-items: center; gap: 16px; }
.actions { margin-top: 24px; display: flex; gap: 12px; }
.preview-content { font-size: 14px; line-height: 1.8; }
.preview-text { background: #f5f5f5; padding: 16px; border-radius: 4px; margin-top: 12px; color: #666; }
</style>
