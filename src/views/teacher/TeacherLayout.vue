<template>
  <el-container class="teacher-layout">
    <el-header class="header">
      <div class="header-content">
        <h2 class="logo">党校培训学习平台</h2>
        <el-menu mode="horizontal" :default-active="activeMenu" class="menu" router>
          <el-menu-item index="/teacher/home">首页</el-menu-item>
          <el-menu-item index="/teacher/ask-policy">问政策</el-menu-item>
          <el-menu-item index="/teacher/search-material">搜素材</el-menu-item>
          <el-menu-item index="/teacher/generate-exam">生成试卷</el-menu-item>
          <el-menu-item index="/teacher/knowledge-base">知识库</el-menu-item>
        </el-menu>
        <div class="user-info">
          <span>{{ userInfo.name }}</span>
          <el-tag size="small" type="success">{{ userInfo.role }}</el-tag>
        </div>
      </div>
    </el-header>
    <el-main>
      <router-view />
    </el-main>
    <el-footer class="footer">
      <p>© 2026 党校培训学习平台 · 助教模块</p>
    </el-footer>
  </el-container>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useAppStore } from '../../stores/app'
import { storeToRefs } from 'pinia'

const route = useRoute()
const appStore = useAppStore()
const { userInfo } = storeToRefs(appStore)
const activeMenu = computed(() => route.path)
</script>

<style scoped>
.teacher-layout { height: 100vh; flex-direction: column; }
.header { background: #409eff; color: #fff; padding: 0; }
.header-content { display: flex; align-items: center; padding: 0 24px; height: 100%; max-width: 1400px; margin: 0 auto; width: 100%; }
.logo { font-size: 20px; font-weight: bold; margin: 0 32px 0 0; color: #fff; }
.menu { flex: 1; background: transparent; border: none; }
.menu .el-menu-item { color: rgba(255,255,255,0.85); border: none; }
.menu .el-menu-item:hover, .menu .el-menu-item.is-active { background: rgba(255,255,255,0.15); color: #fff; }
.user-info { display: flex; align-items: center; gap: 8px; color: #fff; margin-left: 24px; }
.el-main { flex: 1; background: #f5f5f5; padding: 24px; }
.footer { text-align: center; padding: 16px; color: #999; font-size: 13px; }
</style>
