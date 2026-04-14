<template>
  <div class="smart-schedule">
    <el-card>
      <template #header><span>智能排课</span></template>
      <el-steps :active="step - 1" finish-status="success" align-center>
        <el-step title="选择班次" />
        <el-step title="配置课程池" />
        <el-step title="配置教师池" />
        <el-step title="设置约束" />
        <el-step title="一键排课" />
        <el-step title="确认发布" />
      </el-steps>
      <div class="step-content">
        <!-- Step 1 -->
        <div v-if="step === 1" class="step1">
          <h3>选择班次</h3>
          <el-table :data="classList" stripe @selection-change="selectedClass = $event">
            <el-table-column type="selection" width="55" />
            <el-table-column prop="name" label="班次名称" />
            <el-table-column prop="type" label="类型" width="100" />
            <el-table-column prop="startDate" label="开始日期" width="120" />
            <el-table-column prop="endDate" label="结束日期" width="120" />
          </el-table>
          <div class="step-buttons">
            <el-button type="primary" :disabled="selectedClass.length === 0" @click="step = 2">下一步</el-button>
          </div>
        </div>
        <!-- Step 2 -->
        <div v-if="step === 2" class="step2">
          <h3>配置课程池</h3>
          <el-table :data="coursePool" stripe @selection-change="selectedCourses = $event">
            <el-table-column type="selection" width="55" />
            <el-table-column prop="name" label="课程名称" />
            <el-table-column prop="teacher" label="授课教师" width="120" />
            <el-table-column label="类型" width="100">
              <template #default="scope">
                <el-tag size="small" :type="scope.row.type === 'theory' ? 'primary' : 'success'">{{ scope.row.type === 'theory' ? '理论课' : '实践课' }}</el-tag>
              </template>
            </el-table-column>
          </el-table>
          <div class="step-buttons">
            <el-button @click="step = 1">上一步</el-button>
            <el-button type="primary" :disabled="selectedCourses.length === 0" @click="step = 3">下一步</el-button>
          </div>
        </div>
        <!-- Step 3 -->
        <div v-if="step === 3" class="step3">
          <h3>配置教师池</h3>
          <el-table :data="teacherPool" stripe @selection-change="selectedTeachers = $event">
            <el-table-column type="selection" width="55" />
            <el-table-column prop="name" label="姓名" />
            <el-table-column prop="subject" label="学科" />
          </el-table>
          <div class="step-buttons">
            <el-button @click="step = 2">上一步</el-button>
            <el-button type="primary" :disabled="selectedTeachers.length === 0" @click="step = 4">下一步</el-button>
          </div>
        </div>
        <!-- Step 4 -->
        <div v-if="step === 4" class="step4">
          <h3>设置约束</h3>
          <el-form label-width="140px">
            <el-form-item label="每天上课节次">
              <el-select v-model="constraint.periodsPerDay">
                <el-option label="2节/天" :value="2" />
                <el-option label="3节/天" :value="3" />
                <el-option label="4节/天" :value="4" />
              </el-select>
            </el-form-item>
            <el-form-item label="上课时间">
              <el-time-picker v-model="constraint.startTime" placeholder="开始时间" style="margin-right:8px" />
              <el-time-picker v-model="constraint.endTime" placeholder="结束时间" />
            </el-form-item>
            <el-form-item label="教室偏好">
              <el-checkbox-group v-model="constraint.classrooms">
                <el-checkbox label="主教学楼" />
                <el-checkbox label="东校区" />
                <el-checkbox label="南校区" />
              </el-checkbox-group>
            </el-form-item>
            <el-form-item label="排课规则">
              <el-checkbox v-model="constraint.ruleNoConflict">同一教师同一时段不重复排课</el-checkbox>
              <el-checkbox v-model="constraint.ruleBalanced">学员每天负担均衡</el-checkbox>
              <el-checkbox v-model="constraint.ruleAlternate">理论课与实践课交替</el-checkbox>
            </el-form-item>
          </el-form>
          <div class="step-buttons">
            <el-button @click="step = 3">上一步</el-button>
            <el-button type="primary" @click="doSchedule">一键排课</el-button>
          </div>
        </div>
        <!-- Step 5 -->
        <div v-if="step === 5" class="step5">
          <h3>课程表预览</h3>
          <div v-if="scheduling" class="scheduling">
            <el-icon class="is-loading" :size="48"><Loading /></el-icon>
            <p>AI正在排课中...</p>
            <el-progress :percentage="scheduleProgress" status="success" />
          </div>
          <div v-else>
            <el-table :data="scheduleTable" border size="small">
              <el-table-column prop="day" label="日期" width="120" />
              <el-table-column prop="am" label="上午" />
              <el-table-column prop="pm" label="下午" />
            </el-table>
            <p class="tip">💡 拖拽课程可手动调整</p>
          </div>
          <div class="step-buttons">
            <el-button @click="step = 4">上一步</el-button>
            <el-button type="primary" :disabled="scheduling" @click="step = 6">确认发布</el-button>
          </div>
        </div>
        <!-- Step 6 -->
        <div v-if="step === 6" class="step6">
          <el-result icon="success" title="课程表已发布" sub-title="学员可在个人中心查看课表">
            <template #extra>
              <el-button type="primary">查看课程表</el-button>
              <el-button @click="step = 1">继续排课</el-button>
            </template>
          </el-result>
        </div>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { Loading } from '@element-plus/icons-vue'
import { classList, coursePool, teacherPool } from '../../mock/teacher'

const step = ref(1)
const selectedClass = ref<typeof classList>([])
const selectedCourses = ref<typeof coursePool>([])
const selectedTeachers = ref<typeof teacherPool>([])
const scheduling = ref(false)
const scheduleProgress = ref(0)

const constraint = reactive({
  periodsPerDay: 4,
  startTime: '',
  endTime: '',
  classrooms: [] as string[],
  ruleNoConflict: true,
  ruleBalanced: true,
  ruleAlternate: true,
})

const scheduleTable = ref([
  { day: '周一', am: '习近平新时代中国特色社会主义思想 - 张理论', pm: '党建工作实务 - 王党建' },
  { day: '周二', am: '党的二十大精神解读 - 张理论', pm: '案例研讨课 - 王党建' },
  { day: '周三', am: '领导能力提升 - 赵管理', pm: '党纪党规专题 - 李法规' },
  { day: '周四', am: '国际形势分析 - 刘国际', pm: '党建工作实务 - 王党建' },
  { day: '周五', am: '党的二十大精神解读 - 张理论', pm: '案例研讨课 - 王党建' },
])

function doSchedule() {
  scheduling.value = true
  scheduleProgress.value = 0
  step.value = 5
  const timer = setInterval(() => {
    scheduleProgress.value += 20
    if (scheduleProgress.value >= 100) {
      scheduleProgress.value = 100
      scheduling.value = false
      clearInterval(timer)
    }
  }, 400)
}
</script>

<style scoped>
.smart-schedule { max-width: 1000px; margin: 0 auto; }
.step-content { padding: 32px 0; }
.step-content h3 { margin: 0 0 20px; color: #333; }
.step-buttons { margin-top: 32px; display: flex; gap: 12px; }
.scheduling { text-align: center; padding: 40px; }
.scheduling .el-icon { color: #409eff; margin-bottom: 16px; }
.tip { margin-top: 12px; color: #999; font-size: 13px; }
</style>
