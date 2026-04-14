<template>
  <div class="knowledge-base">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>知识库</span>
          <el-button type="primary" :icon="Plus">上传文档</el-button>
        </div>
      </template>
      <el-tabs v-model="activeTab">
        <el-tab-pane label="个人知识库" name="personal" />
        <el-tab-pane label="学校共享知识库" name="school" />
      </el-tabs>
      <el-table :data="filteredItems" stripe style="width: 100%; margin-top: 16px;">
        <el-table-column type="index" width="60" label="#" />
        <el-table-column prop="title" label="文档名称" />
        <el-table-column prop="typeLabel" label="类型" width="100" />
        <el-table-column prop="uploadTime" label="上传时间" width="140" />
        <el-table-column label="操作" width="200" align="center">
          <template #default="scope">
            <el-button type="primary" link size="small" @click="preview(scope.row)">预览</el-button>
            <el-button type="success" link size="small">问答</el-button>
            <el-button type="danger" link size="small">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <el-dialog v-model="showPreview" title="文档预览" width="700px">
      <div class="preview-body">
        <h3>{{ previewItem?.title }}</h3>
        <p>文档内容加载中...</p>
      </div>
    </el-dialog>

    <el-dialog v-model="showQA" title="AI问答" width="700px">
      <div class="qa-content">
        <div class="qa-history">
          <div v-for="msg in qaMessages" :key="msg.id" :class="['qa-msg', msg.role]">{{ msg.content }}</div>
        </div>
        <div class="qa-input">
          <el-input v-model="qaQuestion" placeholder="基于知识库内容提问..." />
          <el-button type="primary" @click="askQA">发送</el-button>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { Plus } from '@element-plus/icons-vue'
import { knowledgeItems } from '../../mock/teacher'
import type { KnowledgeItem } from '../../mock/teacher'

const activeTab = ref('personal')
const filteredItems = computed(() => knowledgeItems.filter(i => i.category === activeTab.value))
const showPreview = ref(false)
const previewItem = ref<KnowledgeItem | null>(null)
const showQA = ref(false)
const qaQuestion = ref('')
const qaMessages = ref([
  { id: 1, role: 'ai', content: '您好！我是知识库AI助手，可以基于文档内容回答您的问题。' }
])

function preview(item: KnowledgeItem) {
  previewItem.value = item
  showPreview.value = true
}

function askQA() {
  if (!qaQuestion.value.trim()) return
  qaMessages.value.push({ id: Date.now(), role: 'user', content: qaQuestion.value })
  qaQuestion.value = ''
  setTimeout(() => {
    qaMessages.value.push({ id: Date.now() + 1, role: 'ai', content: '根据文档内容，这个问题涉及...（AI基于知识库生成的解答）' })
  }, 1200)
}
</script>

<style scoped>
.knowledge-base { max-width: 1100px; margin: 0 auto; }
.card-header { display: flex; justify-content: space-between; align-items: center; }
.preview-body h3 { margin: 0 0 16px; }
.qa-content { display: flex; flex-direction: column; height: 400px; }
.qa-history { flex: 1; overflow-y: auto; padding: 12px; background: #f9f9f9; border-radius: 8px; }
.qa-msg { padding: 10px 14px; border-radius: 12px; margin-bottom: 12px; max-width: 80%; }
.qa-msg.user { background: #409eff; color: #fff; margin-left: auto; }
.qa-msg.ai { background: #fff; border: 1px solid #eee; }
.qa-input { display: flex; gap: 8px; margin-top: 12px; }
</style>
