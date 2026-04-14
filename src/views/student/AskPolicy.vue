<template>
  <div class="ask-policy">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>问政策</span>
          <el-tag type="warning">基于党内法规库智能解答</el-tag>
        </div>
      </template>
      <div class="policy-types">
        <el-card v-for="type in policyTypes" :key="type.key" class="type-card" shadow="hover" @click="selectType(type)">
          <div class="type-icon">{{ type.icon }}</div>
          <h4>{{ type.label }}</h4>
          <p>{{ type.desc }}</p>
        </el-card>
      </div>
      <div class="question-area">
        <h3>输入您的问题</h3>
        <el-input v-model="question" type="textarea" :rows="3" placeholder="请输入您想了解的政策问题，如：党员必须履行的义务有哪些？" />
        <div class="recommended-questions">
          <p>推荐问题：</p>
          <el-tag v-for="q in recommendedQuestions" :key="q.id" class="question-tag" @click="selectQuestion(q)">{{ q.question }}</el-tag>
        </div>
        <el-button type="primary" size="large" :disabled="!question.trim()" @click="submitQuestion">提交问题</el-button>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { policyQuestions } from '../../mock/student'

const router = useRouter()
const question = ref('')

const policyTypes = [
  { key: 'xi', label: '习思想', icon: '📚', desc: '习近平新时代中国特色社会主义思想核心要义' },
  { key: 'zhengce', label: '政策法规', icon: '⚖️', desc: '党员义务、纪律处分、规章制度等' },
  { key: 'dangwu', label: '党务党建', icon: '🏛️', desc: '党支部建设、组织生活、三会一课等' },
  { key: 'qinlz', label: '履职能力', icon: '💼', desc: '领导能力、群众工作、决策能力等' },
]

const recommendedQuestions = ref(policyQuestions.slice(0, 6))

function selectType(type: typeof policyTypes[0]) {
  question.value = type.desc
}

function selectQuestion(q: typeof policyQuestions[0]) {
  question.value = q.question
}

function submitQuestion() {
  if (!question.value.trim()) return
  sessionStorage.setItem('policyQuestion', question.value)
  router.push('/student/ask-policy/result')
}
</script>

<style scoped>
.ask-policy { max-width: 1000px; margin: 0 auto; }
.card-header { display: flex; justify-content: space-between; align-items: center; }
.policy-types { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin-bottom: 32px; }
.type-card { cursor: pointer; text-align: center; transition: all 0.3s; border: 2px solid transparent; }
.type-card:hover { border-color: #c41230; transform: translateY(-2px); }
.type-icon { font-size: 36px; margin-bottom: 8px; }
.type-card h4 { margin: 0 0 4px; color: #333; }
.type-card p { margin: 0; font-size: 12px; color: #999; }
.question-area h3 { margin: 0 0 16px; color: #333; }
.recommended-questions { margin: 16px 0; }
.recommended-questions p { margin: 0 0 8px; color: #666; font-size: 14px; }
.question-tag { margin: 0 6px 6px 0; cursor: pointer; }
.question-tag:hover { border-color: #c41230; color: #c41230; }
</style>
