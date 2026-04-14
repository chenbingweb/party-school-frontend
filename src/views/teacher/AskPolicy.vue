<template>
  <div class="teacher-ask-policy">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>问政策</span>
          <el-tag type="info">教师快速查询党内法规</el-tag>
        </div>
      </template>
      <div class="question-area">
        <el-input v-model="question" type="textarea" :rows="3" placeholder="输入政策问题，如：党支部的组织生活形式有哪些？" />
        <div class="recommended-questions">
          <p>推荐问题：</p>
          <el-tag v-for="q in recommendedQuestions" :key="q.id" class="question-tag" @click="question = q.question">{{ q.question }}</el-tag>
        </div>
        <el-button type="primary" size="large" :disabled="!question.trim()" @click="submitQuestion">查询解答</el-button>
      </div>
      <el-divider v-if="answer" />
      <div v-if="answer" class="answer-section">
        <h3>📋 解答</h3>
        <div class="answer-text">{{ answer }}</div>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { policyQuestions, policyAnswers } from '../../mock/student'

const question = ref('')
const answer = ref('')
const recommendedQuestions = ref(policyQuestions.slice(0, 6))

function submitQuestion() {
  if (!question.value.trim()) return
  const matched = policyQuestions.find(q => q.question.includes(question.value.substring(0, 6)))
  if (matched && policyAnswers[matched.id]) {
    answer.value = policyAnswers[matched.id].answer
  } else {
    answer.value = '根据党内法规库检索，相关政策规定如下...\n\n（AI基于党内法规库生成的解答内容）'
  }
}
</script>

<style scoped>
.teacher-ask-policy { max-width: 900px; margin: 0 auto; }
.card-header { display: flex; justify-content: space-between; align-items: center; }
.question-area { }
.recommended-questions { margin: 16px 0; }
.recommended-questions p { margin: 0 0 8px; color: #666; font-size: 14px; }
.question-tag { margin: 0 6px 6px 0; cursor: pointer; }
.question-tag:hover { border-color: #409eff; color: #409eff; }
.answer-section { }
.answer-section h3 { margin: 0 0 12px; color: #333; }
.answer-text { background: #f9f9f9; padding: 20px; border-radius: 8px; line-height: 1.8; white-space: pre-wrap; }
</style>
