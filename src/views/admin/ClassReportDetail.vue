<template>
  <div class="report-detail">
    <el-card>
      <template #header>
        <el-page-header @back="$router.back()" content="班次分析报告详情" />
      </template>
      <div v-if="reportType === 'liangdai'" class="liangdai-report">
        <h2>两带来报告分析</h2>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-card><template #header><span>问题分类统计</span></template>
              <el-table :data="data.liangdai.problemStats" stripe size="small">
                <el-table-column prop="category" label="类别" />
                <el-table-column prop="count" label="数量" />
                <el-table-column prop="percentage" label="占比">
                  <template #default="scope"><el-progress :percentage="scope.row.percentage" /></template>
                </el-table-column>
              </el-table>
            </el-card>
          </el-col>
          <el-col :span="12">
            <el-card><template #header><span>建议分类统计</span></template>
              <el-table :data="data.liangdai.suggestionStats" stripe size="small">
                <el-table-column prop="category" label="类别" />
                <el-table-column prop="count" label="数量" />
                <el-table-column prop="percentage" label="占比">
                  <template #default="scope"><el-progress :percentage="scope.row.percentage" /></template>
                </el-table-column>
              </el-table>
            </el-card>
          </el-col>
        </el-row>
        <el-card style="margin-top:20px"><template #header><span>重点问题摘编</span></template>
          <el-tag v-for="p in data.liangdai.keyProblems" :key="p" type="warning" style="margin:6px 6px 6px 0">{{ p }}</el-tag>
        </el-card>
      </div>
      <div v-else-if="reportType === 'lianghua'" class="lianghua-report">
        <h2>量化考核报告</h2>
        <el-row :gutter="20">
          <el-col :span="16">
            <el-card><template #header><span>出勤率统计</span></template>
              <div v-for="item in data.lianghua.attendance" :key="item.name" class="stat-bar">
                <span>{{ item.name }}</span>
                <el-progress :percentage="item.rate" :stroke-width="20" />
              </div>
            </el-card>
          </el-col>
          <el-col :span="8">
            <el-card><template #header><span>综合完成率</span></template>
              <div v-for="item in data.lianghua.completion" :key="item.name" class="completion-item">
                <span>{{ item.name }}</span>
                <span class="val">{{ item.value }}%</span>
              </div>
            </el-card>
          </el-col>
        </el-row>
        <el-card style="margin-top:20px"><template #header><span>考试成绩分布</span></template>
          <el-table :data="data.lianghua.examScores" stripe size="small">
            <el-table-column prop="range" label="分数段" />
            <el-table-column prop="count" label="人数" />
            <el-table-column label="分布"><template #default="scope"><el-progress :percentage="Math.round(scope.row.count/50*100)" :stroke-width="16" /></template></el-table-column>
          </el-table>
        </el-card>
      </div>
      <div v-else class="xueyuan-report">
        <h2>学员分析报告</h2>
        <el-row :gutter="20">
          <el-col :span="8">
            <el-card><template #header><span>单位分布</span></template>
              <div v-for="item in data.xueyuan.unitDistribution" :key="item.name" class="pie-item">
                <span>{{ item.name }}</span><el-progress :percentage="item.value" :stroke-width="12" />
              </div>
            </el-card>
          </el-col>
          <el-col :span="8">
            <el-card><template #header><span>年龄分布</span></template>
              <el-table :data="data.xueyuan.ageDistribution" stripe size="small">
                <el-table-column prop="range" label="年龄段" />
                <el-table-column prop="count" label="人数" />
              </el-table>
            </el-card>
          </el-col>
          <el-col :span="8">
            <el-card><template #header><span>职务分布</span></template>
              <div v-for="item in data.xueyuan.positionDistribution" :key="item.name" class="stat-bar">
                <span>{{ item.name }}</span>
                <el-progress :percentage="Math.round(item.count/60*100)" :stroke-width="20" />
              </div>
            </el-card>
          </el-col>
        </el-row>
      </div>
      <div class="export-actions">
        <el-button>导出Word</el-button>
        <el-button type="primary">导出PDF</el-button>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRoute } from 'vue-router'
import { classAnalysisReport } from '../../mock/admin'

const route = useRoute()
const id = Number(route.params.id)
const data = classAnalysisReport
const reportType = ref(id === 1 ? 'liangdai' : id === 2 ? 'lianghua' : 'xueyuan')
</script>

<style scoped>
.report-detail { max-width: 1100px; margin: 0 auto; }
.report-detail h2 { margin: 0 0 20px; color: #333; font-size: 20px; }
.stat-bar, .completion-item, .pie-item { display: flex; justify-content: space-between; align-items: center; padding: 8px 0; gap: 12px; }
.completion-item .val { font-size: 24px; font-weight: bold; color: #67c23a; }
.export-actions { margin-top: 24px; display: flex; gap: 12px; }
</style>
