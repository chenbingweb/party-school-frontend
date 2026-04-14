<template>
  <div class="quality-report">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>教育质量报告</span>
          <el-button type="primary">生成新报告</el-button>
        </div>
      </template>
      <el-row :gutter="20">
        <el-col :span="8" v-for="item in qualityReports" :key="item.id">
          <el-card shadow="hover" class="quality-card">
            <div class="card-header-item">
              <span class="category-tag">{{ item.category }}</span>
              <el-rate v-model="item.avgScore" disabled show-score text-color="#ff9900" />
            </div>
            <h4>{{ item.title }}</h4>
            <p class="meta">生成时间：{{ item.createTime }}</p>
            <div class="score-overview">
              <div class="score-circle">{{ item.avgScore.toFixed(1) }}</div>
              <div class="score-label">综合评分</div>
            </div>
            <div class="card-actions">
              <el-button type="primary" link size="small">查看详情</el-button>
              <el-button type="success" link size="small">导出</el-button>
            </div>
          </el-card>
        </el-col>
      </el-row>
      <el-card style="margin-top:24px">
        <template #header><span>评价维度详情</span></template>
        <el-tabs>
          <el-tab-pane label="课程评价">
            <el-table :data="courseEvalData" stripe>
              <el-table-column prop="dimension" label="评价维度" />
              <el-table-column prop="avgScore" label="平均分" width="120">
                <template #default="scope"><el-rate v-model="scope.row.avgScore" disabled show-score /></template>
              </el-table-column>
              <el-table-column prop="maxScore" label="最高分" width="100" />
              <el-table-column prop="minScore" label="最低分" width="100" />
            </el-table>
          </el-tab-pane>
          <el-tab-pane label="班次评价">
            <el-table :data="classEvalData" stripe>
              <el-table-column prop="dimension" label="评价维度" />
              <el-table-column prop="avgScore" label="平均分" width="120">
                <template #default="scope"><el-rate v-model="scope.row.avgScore" disabled show-score /></template>
              </el-table-column>
            </el-table>
          </el-tab-pane>
          <el-tab-pane label="后勤评价">
            <el-table :data="logisticsEvalData" stripe>
              <el-table-column prop="dimension" label="评价维度" />
              <el-table-column prop="avgScore" label="平均分" width="120">
                <template #default="scope"><el-rate v-model="scope.row.avgScore" disabled show-score /></template>
              </el-table-column>
            </el-table>
          </el-tab-pane>
        </el-tabs>
      </el-card>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { qualityReports } from '../../mock/admin'

const courseEvalData = ref([
  { dimension: '课程满意度', avgScore: 4.7, maxScore: 5.0, minScore: 3.5 },
  { dimension: '授课教师评分', avgScore: 4.8, maxScore: 5.0, minScore: 4.0 },
  { dimension: '教学内容评分', avgScore: 4.6, maxScore: 5.0, minScore: 3.8 },
  { dimension: '教学方法评分', avgScore: 4.5, maxScore: 5.0, minScore: 3.6 },
])

const classEvalData = ref([
  { dimension: '整体满意度', avgScore: 4.6 },
  { dimension: '班主任服务评价', avgScore: 4.8 },
  { dimension: '组织管理评价', avgScore: 4.5 },
  { dimension: '时间安排评价', avgScore: 4.3 },
])

const logisticsEvalData = ref([
  { dimension: '住宿满意度', avgScore: 4.4 },
  { dimension: '餐饮满意度', avgScore: 4.2 },
  { dimension: '设施满意度', avgScore: 4.5 },
  { dimension: '交通满意度', avgScore: 4.3 },
])
</script>

<style scoped>
.quality-report { max-width: 1200px; margin: 0 auto; }
.card-header { display: flex; justify-content: space-between; align-items: center; }
.quality-card { text-align: center; }
.card-header-item { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }
.category-tag { background: #f0f0f0; padding: 2px 8px; border-radius: 4px; font-size: 12px; }
.quality-card h4 { margin: 8px 0; font-size: 15px; color: #333; }
.quality-card .meta { margin: 0; font-size: 12px; color: #999; }
.score-overview { margin: 16px 0; }
.score-circle { width: 80px; height: 80px; border-radius: 50%; border: 4px solid #e6a23c; display: flex; align-items: center; justify-content: center; font-size: 28px; font-weight: bold; color: #e6a23c; margin: 0 auto; }
.score-label { font-size: 12px; color: #999; margin-top: 4px; }
.card-actions { display: flex; gap: 12px; justify-content: center; }
</style>
