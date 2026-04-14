<template>
  <div class="class-report">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>班次分析报告</span>
          <el-button type="primary" :icon="Plus">生成新报告</el-button>
        </div>
      </template>
      <el-row :gutter="16">
        <el-col :span="8">
          <el-card shadow="hover" class="report-type-card" @click="reportType = 'liangdai'">
            <div class="type-icon">📝</div>
            <h4>两带来报告</h4>
            <p>学员入学前提交的问题和建议汇总分析</p>
          </el-card>
        </el-col>
        <el-col :span="8">
          <el-card shadow="hover" class="report-type-card" @click="reportType = 'lianghua'">
            <div class="type-icon">📊</div>
            <h4>量化考核报告</h4>
            <p>出勤率、作业完成率、考试成绩等量化指标</p>
          </el-card>
        </el-col>
        <el-col :span="8">
          <el-card shadow="hover" class="report-type-card" @click="reportType = 'xueyuan'">
            <div class="type-icon">👥</div>
            <h4>学员分析报告</h4>
            <p>学员构成分析、学习情况分析</p>
          </el-card>
        </el-col>
      </el-row>

      <el-tabs v-model="activeTab" class="report-list-tabs">
        <el-tab-pane label="两带来报告" name="liangdai" />
        <el-tab-pane label="量化考核报告" name="lianghua" />
        <el-tab-pane label="学员分析报告" name="xueyuan" />
      </el-tabs>

      <el-table :data="filteredReports" stripe style="width: 100%; margin-top: 16px;">
        <el-table-column type="index" width="60" label="#" />
        <el-table-column prop="title" label="报告名称" />
        <el-table-column prop="typeLabel" label="类型" width="120">
          <template #default="scope">
            <el-tag size="small">{{ scope.row.typeLabel }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="生成时间" width="140" />
        <el-table-column label="操作" width="240" align="center">
          <template #default="scope">
            <el-button type="primary" link size="small" @click="$router.push(`/admin/class-report/${scope.row.id}`)">查看</el-button>
            <el-button type="success" link size="small">导出Word</el-button>
            <el-button type="success" link size="small">导出PDF</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { Plus } from '@element-plus/icons-vue'

const activeTab = ref('liangdai')
const reportType = ref('')

const allReports = computed(() => [
  { id: 1, title: '2026年春季干部培训班两带来报告', type: 'liangdai', typeLabel: '两带来报告', createTime: '2026-04-10' },
  { id: 2, title: '党支部书记轮训班两带来报告', type: 'liangdai', typeLabel: '两带来报告', createTime: '2026-04-15' },
  { id: 3, title: '2026年春季干部培训班量化考核报告', type: 'lianghua', typeLabel: '量化考核', createTime: '2026-04-12' },
  { id: 4, title: '青年干部研修班量化考核报告', type: 'lianghua', typeLabel: '量化考核', createTime: '2026-04-18' },
  { id: 5, title: '2026年春季干部培训班学员分析报告', type: 'xueyuan', typeLabel: '学员分析', createTime: '2026-04-14' },
  { id: 6, title: '纪检监察干部培训班学员分析报告', type: 'xueyuan', typeLabel: '学员分析', createTime: '2026-04-16' },
])

const filteredReports = computed(() => {
  if (reportType.value) return allReports.value.filter(r => r.type === reportType.value)
  return allReports.value.filter(r => r.type === activeTab.value)
})
</script>

<style scoped>
.class-report { max-width: 1100px; margin: 0 auto; }
.card-header { display: flex; justify-content: space-between; align-items: center; }
.report-type-card { cursor: pointer; text-align: center; border: 2px solid transparent; transition: all 0.3s; }
.report-type-card:hover { border-color: #67c23a; }
.report-type-card.is-selected { border-color: #67c23a; }
.type-icon { font-size: 40px; margin-bottom: 8px; }
.report-type-card h4 { margin: 0 0 8px; }
.report-type-card p { margin: 0; font-size: 12px; color: #999; }
.report-list-tabs { margin-top: 24px; }
</style>
