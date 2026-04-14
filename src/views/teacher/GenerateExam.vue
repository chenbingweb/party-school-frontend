<template>
  <div class="generate-exam">
    <el-card>
      <template #header><span>生成试卷</span></template>
      <el-steps :active="currentStep - 1" finish-status="success" align-center class="exam-steps">
        <el-step v-for="step in examSteps" :key="step.step" :title="step.title" :description="step.desc" />
      </el-steps>
      <div class="step-content">
        <!-- Step 1: 上传材料 -->
        <div v-if="currentStep === 1" class="step1">
          <el-alert title="支持 Word(.docx/.doc)、PDF、TXT 格式，可上传多份材料" type="info" show-icon />
          <el-upload class="upload-area" drag action="#" :auto-upload="false" :limit="5" multiple>
            <el-icon class="el-icon--upload"><upload /></el-icon>
            <div class="el-upload__text">将文件拖到此处，或 <em>点击上传</em></div>
          </el-upload>
          <div class="upload-list">
            <div v-for="(file, idx) in uploadedFiles" :key="idx" class="upload-item">
              <span>{{ file }}</span>
              <el-icon @click="uploadedFiles.splice(idx, 1)"><Close /></el-icon>
            </div>
          </div>
          <el-button type="primary" :disabled="uploadedFiles.length === 0" @click="currentStep = 2">下一步</el-button>
        </div>
        <!-- Step 2: 设置题型 -->
        <div v-if="currentStep === 2" class="step2">
          <p>选择要生成的题型（可多选）：</p>
          <el-checkbox-group v-model="selectedTypes">
            <el-checkbox label="选择题" value="choice" />
            <el-checkbox label="填空题" value="fill" />
            <el-checkbox label="判断题" value="judge" />
            <el-checkbox label="简答题" value="short" />
            <el-checkbox label="论述题" value="essay" />
          </el-checkbox-group>
          <div v-if="selectedTypes.includes('choice')" class="type-config">
            <h4>选择题设置</h4>
            <el-row :gutter="16">
              <el-col :span="8">
                <el-form-item label="题量"> <el-input-number v-model="choiceCount" :min="5" :max="50" /> </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="每题分值"> <el-input-number v-model="choiceScore" :min="2" :max="10" /> </el-form-item>
              </el-col>
            </el-row>
          </div>
          <div class="step-buttons">
            <el-button @click="currentStep = 1">上一步</el-button>
            <el-button type="primary" :disabled="selectedTypes.length === 0" @click="currentStep = 3">下一步</el-button>
          </div>
        </div>
        <!-- Step 3: 设置难度 -->
        <div v-if="currentStep === 3" class="step3">
          <p>设置难度比例：</p>
          <el-slider v-model="difficultyRatio" :marks="difficultyMarks" show-input />
          <div class="step-buttons">
            <el-button @click="currentStep = 2">上一步</el-button>
            <el-button type="primary" @click="currentStep = 4">下一步</el-button>
          </div>
        </div>
        <!-- Step 4: AI生成 -->
        <div v-if="currentStep === 4" class="step4">
          <div class="generating" v-if="generating">
            <el-icon class="is-loading" :size="48"><Loading /></el-icon>
            <p>AI正在分析材料并生成试卷，请稍候...</p>
            <el-progress :percentage="genProgress" status="success" />
          </div>
          <div v-else>
            <el-result icon="success" title="试卷生成完成" sub-title="共生成 45 道题目，总分 100 分">
              <template #extra>
                <el-button type="primary" @click="currentStep = 5">查看试卷</el-button>
              </template>
            </el-result>
          </div>
        </div>
        <!-- Step 5: 手动修改 -->
        <div v-if="currentStep === 5" class="step5">
          <el-alert title="可对题目进行编辑、删除或新增题目" type="info" show-icon />
          <div v-for="(q, idx) in generatedQuestions" :key="idx" class="question-item">
            <h4>{{ idx + 1 }}. {{ q.type }} ({{ q.score }}分)</h4>
            <p>{{ q.content }}</p>
            <el-button size="small" @click="editQuestion(idx)">编辑</el-button>
          </div>
          <div class="step-buttons">
            <el-button @click="currentStep = 4">上一步</el-button>
            <el-button type="primary" @click="currentStep = 6">下一步</el-button>
          </div>
        </div>
        <!-- Step 6: 导出 -->
        <div v-if="currentStep === 6" class="step6">
          <el-result icon="success" title="试卷已就绪" sub-title="点击下方按钮导出Word格式">
            <template #extra>
              <el-button type="primary" size="large">导出Word试卷</el-button>
              <el-button size="large">导出含答案版</el-button>
              <el-button @click="currentStep = 1">重新生成</el-button>
            </template>
          </el-result>
        </div>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Upload, Close, Loading } from '@element-plus/icons-vue'
import { examSteps } from '../../mock/teacher'

const currentStep = ref(1)
const uploadedFiles = ref<string[]>(['习近平新时代中国特色社会主义思想课件.pptx', '党的二十大报告全文.docx'])
const selectedTypes = ref<string[]>(['choice', 'judge', 'short'])
const choiceCount = ref(20)
const choiceScore = ref(5)
const difficultyRatio = ref([60, 30, 10])
const difficultyMarks = { 0: '基础', 30: '中等', 60: '提高' }
const generating = ref(true)
const genProgress = ref(0)

const generatedQuestions = ref([
  { type: '选择题', score: 5, content: '习近平新时代中国特色社会主义思想的核心要义是什么？' },
  { type: '选择题', score: 5, content: '中国共产党人的初心和使命是什么？' },
  { type: '判断题', score: 3, content: '党的最高领导机关是全国人民代表大会。' },
  { type: '简答题', score: 10, content: '请简述"两个确立"的重大意义。' },
])

function editQuestion(_idx: number) {
  // mock edit
}

setTimeout(() => {
  if (generating.value) {
    const timer = setInterval(() => {
      genProgress.value += 10
      if (genProgress.value >= 100) {
        genProgress.value = 100
        generating.value = false
        clearInterval(timer)
      }
    }, 400)
  }
}, 500)
</script>

<style scoped>
.generate-exam { max-width: 900px; margin: 0 auto; }
.exam-steps { margin-bottom: 32px; }
.step-content { padding: 24px 0; }
.step1 .upload-area { margin: 20px 0; border: 2px dashed #dcdfe6; border-radius: 8px; padding: 40px; text-align: center; }
.upload-list { margin: 16px 0; }
.upload-item { display: flex; justify-content: space-between; align-items: center; padding: 8px 12px; background: #f5f5f5; border-radius: 4px; margin-bottom: 8px; }
.step2 .el-checkbox { margin: 12px 16px 12px 0; }
.type-config { margin-top: 20px; padding: 16px; background: #f9f9f9; border-radius: 8px; }
.type-config h4 { margin: 0 0 12px; }
.step-buttons { margin-top: 32px; display: flex; gap: 12px; }
.generating { text-align: center; padding: 40px; }
.generating .el-icon { color: #409eff; margin-bottom: 16px; }
.question-item { padding: 16px; border: 1px solid #eee; border-radius: 8px; margin-bottom: 12px; }
.question-item h4 { margin: 0 0 8px; font-size: 15px; }
.question-item p { margin: 0 0 8px; color: #666; }
</style>
