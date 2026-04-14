<template>
  <div class="course-study">
    <el-card>
      <template #header>
        <span>课程学习</span>
      </template>
      <el-tabs v-model="activeTab" class="course-tabs">
        <el-tab-pane label="党纪学习" name="dangji">
          <el-table :data="dangjiCourses" stripe style="width: 100%">
            <el-table-column type="index" width="60" label="序号" />
            <el-table-column prop="title" label="课程名称" />
            <el-table-column label="操作" width="120" align="center">
              <template #default="scope">
                <el-button type="primary" link @click="goDetail(scope.row)">进入详情</el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>
        <el-tab-pane label="八项规定学习" name="baxiang">
          <el-table :data="baxiangCourses" stripe style="width: 100%">
            <el-table-column type="index" width="60" label="序号" />
            <el-table-column prop="title" label="课程名称" />
            <el-table-column label="操作" width="120" align="center">
              <template #default="scope">
                <el-button type="primary" link @click="goDetail(scope.row)">进入详情</el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>
      </el-tabs>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { courses } from '../../mock/student'

const router = useRouter()
const activeTab = ref('dangji')

const dangjiCourses = computed(() => courses.filter(c => c.category === 'dangji'))
const baxiangCourses = computed(() => courses.filter(c => c.category === 'baxiang'))

function goDetail(row: typeof courses[0]) {
  router.push(`/student/course-study/${row.id}`)
}
</script>

<style scoped>
.course-study { max-width: 1000px; margin: 0 auto; }
.course-tabs .el-tab-pane { padding-top: 16px; }
</style>
