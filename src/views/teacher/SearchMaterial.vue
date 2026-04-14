<template>
  <div class="search-material">
    <el-card>
      <template #header>
        <span>搜素材</span>
      </template>
      <el-radio-group v-model="searchSource" class="source-tabs">
        <el-radio-button value="personal">个人知识库</el-radio-button>
        <el-radio-button value="shared">校内共享</el-radio-button>
        <el-radio-button value="web">联网搜索</el-radio-button>
      </el-radio-group>
      <div class="search-bar">
        <el-input v-model="keyword" placeholder="输入关键词搜索教学素材..." size="large" @keyup.enter="doSearch">
          <template #append>
            <el-button :icon="Search" @click="doSearch">搜索</el-button>
          </template>
        </el-input>
      </div>
      <div class="filter-tags">
        <el-tag v-for="tag in commonTags" :key="tag" size="small" @click="keyword = tag">{{ tag }}</el-tag>
      </div>
      <el-table :data="searchResults" stripe style="width: 100%; margin-top: 20px;" v-loading="loading">
        <el-table-column type="index" width="60" label="#" />
        <el-table-column prop="title" label="素材名称" />
        <el-table-column prop="typeLabel" label="类型" width="100" />
        <el-table-column prop="sourceLabel" label="来源" width="120">
          <template #default="scope">
            <el-tag size="small" :type="scope.row.source === 'personal' ? 'info' : scope.row.source === 'shared' ? 'success' : 'warning'">{{ scope.row.sourceLabel }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="uploadTime" label="上传时间" width="120" />
        <el-table-column prop="size" label="大小" width="100" />
        <el-table-column label="操作" width="180" align="center">
          <template #default>
            <el-button type="primary" link size="small">预览</el-button>
            <el-button type="success" link size="small">下载</el-button>
            <el-button type="danger" link size="small">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Search } from '@element-plus/icons-vue'
import { materialResults } from '../../mock/teacher'

const searchSource = ref('shared')
const keyword = ref('')
const loading = ref(false)
const searchResults = ref(materialResults)

const commonTags = ['习思想', '党建工作', '二十大', '党章', '纪检监察', '干部培训']

function doSearch() {
  if (!keyword.value.trim()) {
    searchResults.value = materialResults
    return
  }
  loading.value = true
  setTimeout(() => {
    searchResults.value = materialResults.filter(m =>
      m.title.includes(keyword.value) || m.tags.some(t => t.includes(keyword.value))
    )
    loading.value = false
  }, 800)
}
</script>

<style scoped>
.search-material { max-width: 1100px; margin: 0 auto; }
.source-tabs { margin-bottom: 20px; }
.search-bar { margin: 16px 0; }
.filter-tags .el-tag { margin: 0 6px 8px 0; cursor: pointer; }
.filter-tags .el-tag:hover { border-color: #409eff; color: #409eff; }
</style>
