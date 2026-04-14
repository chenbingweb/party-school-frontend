<template>
  <el-container class="admin-layout">
    <el-header class="header">
      <div class="header-content">
        <h2 class="logo">党校培训学习平台</h2>
        <el-menu mode="horizontal" :default-active="activeMenu" class="menu" router>
          <el-menu-item index="/admin/home">首页</el-menu-item>
          <el-menu-item index="/admin/smart-class">智能建班</el-menu-item>
          <el-menu-item index="/admin/smart-schedule">智能排课</el-menu-item>
          <el-menu-item index="/admin/class-report">班次分析报告</el-menu-item>
          <el-menu-item index="/admin/quality-report">教育质量报告</el-menu-item>
        </el-menu>
        <div class="user-info">
          <span>{{ userInfo.name }}</span>
          <el-tag size="small" type="warning">{{ userInfo.role }}</el-tag>
        </div>
      </div>
    </el-header>
    <el-main>
      <router-view />
    </el-main>
    <el-footer class="footer">
      <p>© 2026 党校培训学习平台 · 助管模块</p>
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
.admin-layout { height: 100vh; flex-direction: column; }
.header { background: #e6a23c; color: #fff; padding: 0; }
.header-content { display: flex; align-items: center; padding: 0 24px; height: 100%; max-width: 1400px; margin: 0 auto; width: 100%; }
.logo { font-size: 20px; font-weight: bold; margin: 0 32px 0 0; color: #fff; }
.menu { flex: 1; background: transparent; border: none; }
.menu .el-menu-item { color: rgba(255,255,255,0.85); border: none; }
.menu .el-menu-item:hover, .menu .el-menu-item.is-active { background: rgba(255,255,255,0.15); color: #fff; }
.user-info { display: flex; align-items: center; gap: 8px; color: #fff; margin-left: 24px; }
.el-main { flex: 1; background: #f5f5f5; padding: 24px; }
.footer { text-align: center; padding: 16px; color: #999; font-size: 13px; }
</style>
