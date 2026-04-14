<template>
  <div class="expert-chat">
    <el-card class="chat-container">
      <template #header>
        <div class="chat-header">
          <el-page-header @back="$router.back()" :content="expert?.name + ' · ' + expert?.title" />
        </div>
      </template>
      <div class="chat-messages" ref="messagesRef">
        <div v-for="msg in messages" :key="msg.id" :class="['message-item', msg.role]">
          <div v-if="msg.role === 'expert'" class="avatar expert-avatar">{{ expert?.name.charAt(0) }}</div>
          <div class="message-content">
            <div class="message-text">{{ msg.content }}</div>
            <span class="message-time">{{ msg.time }}</span>
          </div>
        </div>
      </div>
      <div class="chat-input">
        <el-input v-model="inputText" type="textarea" :rows="2" placeholder="请输入您的问题..." @keydown.enter.ctrl="sendMessage" />
        <el-button type="primary" :disabled="!inputText.trim()" @click="sendMessage">发送 (Ctrl+Enter)</el-button>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, nextTick, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { experts, chatMessages } from '../../mock/student'

const route = useRoute()
const id = Number(route.params.id)
const expert = computed(() => experts.find(e => e.id === id))
const messages = ref(chatMessages[id] || [
  { id: 1, role: 'expert' as const, content: `${expert.value?.name}为您服务，请问有什么问题？`, time: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }) }
])
const inputText = ref('')
const messagesRef = ref<HTMLElement>()

function sendMessage() {
  if (!inputText.value.trim()) return
  messages.value.push({
    id: Date.now(),
    role: 'user',
    content: inputText.value,
    time: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })
  })
  const text = inputText.value
  inputText.value = ''
  setTimeout(() => {
    messages.value.push({
      id: Date.now() + 1,
      role: 'expert',
      content: `感谢您的问题："${text}"。这是一个很重要的议题，让我为您详细解答...（AI模拟回复）`,
      time: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })
    })
    nextTick(() => {
      if (messagesRef.value) messagesRef.value.scrollTop = messagesRef.value.scrollHeight
    })
  }, 1200)
}

onMounted(() => {
  nextTick(() => {
    if (messagesRef.value) messagesRef.value.scrollTop = messagesRef.value.scrollHeight
  })
})
</script>

<style scoped>
.expert-chat { max-width: 900px; margin: 0 auto; }
.chat-container { height: calc(100vh - 180px); display: flex; flex-direction: column; }
.chat-header { display: flex; align-items: center; }
.chat-messages { flex: 1; overflow-y: auto; padding: 16px; background: #f9f9f9; border-radius: 8px; margin-bottom: 16px; min-height: 400px; }
.message-item { display: flex; gap: 12px; margin-bottom: 20px; }
.message-item.user { flex-direction: row-reverse; }
.message-item .avatar { width: 40px; height: 40px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 18px; color: #fff; background: #c41230; flex-shrink: 0; }
.message-content { max-width: 70%; }
.message-text { background: #fff; padding: 12px 16px; border-radius: 12px; line-height: 1.6; box-shadow: 0 1px 4px rgba(0,0,0,0.08); white-space: pre-wrap; }
.message-item.user .message-text { background: #c41230; color: #fff; }
.message-time { font-size: 11px; color: #aaa; margin-top: 4px; display: block; }
.message-item.user .message-time { text-align: right; }
.chat-input { display: flex; gap: 12px; align-items: flex-end; }
.chat-input .el-textarea { flex: 1; }
</style>
