<template>
  <div class="role-switcher">
    <el-dropdown @command="switchRole" trigger="click">
      <el-button type="primary" size="large">
        切换角色：{{ currentRoleLabel }}<el-icon class="el-icon--right"><arrow-down /></el-icon>
      </el-button>
      <template #dropdown>
        <el-dropdown-menu>
          <el-dropdown-item command="student" :class="{ active: currentRole === 'student' }">🎓 助学（学员）</el-dropdown-item>
          <el-dropdown-item command="teacher" :class="{ active: currentRole === 'teacher' }">📚 助教（教师）</el-dropdown-item>
          <el-dropdown-item command="admin" :class="{ active: currentRole === 'admin' }">⚙️ 助管（管理员）</el-dropdown-item>
        </el-dropdown-menu>
      </template>
    </el-dropdown>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAppStore } from '../stores/app'
import { storeToRefs } from 'pinia'
import type { Role } from '../types'

const router = useRouter()
const appStore = useAppStore()
const { currentRole } = storeToRefs(appStore)

const currentRoleLabel = computed(() => {
  const map: Record<Role, string> = { student: '学员', teacher: '教师', admin: '管理员' }
  return map[currentRole.value]
})

function switchRole(role: Role) {
  appStore.setRole(role)
  router.push(`/${role}/home`)
}
</script>

<style scoped>
.role-switcher { position: fixed; top: 16px; right: 24px; z-index: 1000; }
</style>
