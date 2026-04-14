import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { Role } from '../types'

export const useAppStore = defineStore('app', () => {
  const currentRole = ref<Role>('student')
  const isLoggedIn = ref(true)
  const userInfo = ref({
    name: '张三',
    role: '学员',
    avatar: '',
  })

  function setRole(role: Role) {
    currentRole.value = role
    if (role === 'teacher') {
      userInfo.value = { name: '李老师', role: '教师', avatar: '' }
    } else if (role === 'admin') {
      userInfo.value = { name: '王管理员', role: '管理员', avatar: '' }
    } else {
      userInfo.value = { name: '张三', role: '学员', avatar: '' }
    }
  }

  return { currentRole, isLoggedIn, userInfo, setRole }
})
