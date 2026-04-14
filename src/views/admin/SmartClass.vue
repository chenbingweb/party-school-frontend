<template>
  <div class="smart-class">
    <el-card>
      <template #header><span>智能建班</span></template>
      <el-steps :active="step - 1" finish-status="success" align-center>
        <el-step title="选择建班方式" />
        <el-step title="输入班次信息" />
        <el-step title="上传学员名单" />
        <el-step title="AI解析确认" />
        <el-step title="创建班次" />
      </el-steps>
      <div class="step-content">
        <!-- Step 1 -->
        <div v-if="step === 1" class="step1">
          <h3>选择建班方式</h3>
          <el-row :gutter="24">
            <el-col :span="12">
              <el-card class="method-card" shadow="hover" @click="createMethod = 'text'">
                <div class="method-icon">📝</div>
                <h4>文本输入建班</h4>
                <p>直接输入班次基本信息和学员名单</p>
                <el-tag v-if="createMethod === 'text'" type="primary">已选择</el-tag>
              </el-card>
            </el-col>
            <el-col :span="12">
              <el-card class="method-card" shadow="hover" @click="createMethod = 'image'">
                <div class="method-icon">📷</div>
                <h4>图片上传建班</h4>
                <p>上传Excel或纸质名单图片，AI自动识别</p>
                <el-tag v-if="createMethod === 'image'" type="primary">已选择</el-tag>
              </el-card>
            </el-col>
          </el-row>
          <el-button type="primary" :disabled="!createMethod" @click="step = 2">下一步</el-button>
        </div>
        <!-- Step 2 -->
        <div v-if="step === 2" class="step2">
          <h3>输入班次信息</h3>
          <el-form :model="classForm" label-width="140px">
            <el-form-item label="班次名称"><el-input v-model="classForm.name" placeholder="如：2026年春季干部培训班" /></el-form-item>
            <el-form-item label="培训班类型">
              <el-select v-model="classForm.type" placeholder="选择类型">
                <el-option label="主体班" value="主体班" />
                <el-option label="专题班" value="专题班" />
                <el-option label="委托班" value="委托班" />
              </el-select>
            </el-form-item>
            <el-row :gutter="16">
              <el-col :span="12"><el-form-item label="开始日期"><el-date-picker v-model="classForm.startDate" type="date" style="width:100%" /></el-form-item></el-col>
              <el-col :span="12"><el-form-item label="结束日期"><el-date-picker v-model="classForm.endDate" type="date" style="width:100%" /></el-form-item></el-col>
            </el-row>
            <el-form-item label="培训地点"><el-input v-model="classForm.location" /></el-form-item>
            <el-form-item label="学员人数上限"><el-input-number v-model="classForm.maxStudents" :min="1" :max="200" /></el-form-item>
            <el-form-item label="主办部门"><el-input v-model="classForm.department" /></el-form-item>
            <el-form-item label="联系人"><el-input v-model="classForm.contact" /></el-form-item>
          </el-form>
          <div class="step-buttons">
            <el-button @click="step = 1">上一步</el-button>
            <el-button type="primary" @click="step = 3">下一步</el-button>
          </div>
        </div>
        <!-- Step 3 -->
        <div v-if="step === 3" class="step3">
          <h3>上传学员名单</h3>
          <el-alert v-if="createMethod === 'image'" title="支持Excel表格或纸质名单拍照（OCR识别）" type="info" show-icon />
          <el-upload v-if="createMethod === 'image'" class="upload-area" drag action="#" :auto-upload="false" :limit="3">
            <el-icon class="el-icon--upload"><upload /></el-icon>
            <div>拖拽文件或点击上传</div>
          </el-upload>
          <div v-if="createMethod === 'text'">
            <p>请填写学员信息：</p>
            <el-table :data="studentList" stripe size="small">
              <el-table-column type="index" width="50" label="#" />
              <el-table-column label="姓名" width="120"><template #default="{ row }"><el-input v-model="row.name" size="small" /></template></el-table-column>
              <el-table-column label="性别" width="80"><template #default="{ row }"><el-input v-model="row.gender" size="small" /></template></el-table-column>
              <el-table-column label="单位"><template #default="{ row }"><el-input v-model="row.unit" size="small" /></template></el-table-column>
              <el-table-column label="职务" width="120"><template #default="{ row }"><el-input v-model="row.position" size="small" /></template></el-table-column>
              <el-table-column label="电话" width="140"><template #default="{ row }"><el-input v-model="row.phone" size="small" /></template></el-table-column>
            </el-table>
            <el-button size="small" :icon="Plus" @click="studentList.push({name:'',gender:'',unit:'',position:'',phone:''})">添加学员</el-button>
          </div>
          <div class="step-buttons">
            <el-button @click="step = 2">上一步</el-button>
            <el-button type="primary" @click="step = 4">AI解析确认</el-button>
          </div>
        </div>
        <!-- Step 4 -->
        <div v-if="step === 4" class="step4">
          <h3>AI解析确认</h3>
          <el-card v-if="parsing" class="parsing-card">
            <el-icon class="is-loading" :size="48"><Loading /></el-icon>
            <p>AI正在解析班次信息...</p>
            <el-progress :percentage="parseProgress" status="success" />
          </el-card>
          <div v-else class="parsed-result">
            <el-descriptions title="班次信息确认" :column="2" border>
              <el-descriptions-item label="班次名称">{{ classForm.name }}</el-descriptions-item>
              <el-descriptions-item label="类型">{{ classForm.type }}</el-descriptions-item>
              <el-descriptions-item label="开始日期">{{ classForm.startDate }}</el-descriptions-item>
              <el-descriptions-item label="结束日期">{{ classForm.endDate }}</el-descriptions-item>
              <el-descriptions-item label="培训地点">{{ classForm.location }}</el-descriptions-item>
              <el-descriptions-item label="人数上限">{{ classForm.maxStudents }}</el-descriptions-item>
              <el-descriptions-item label="主办部门">{{ classForm.department }}</el-descriptions-item>
              <el-descriptions-item label="联系人">{{ classForm.contact }}</el-descriptions-item>
            </el-descriptions>
            <p>学员共 <strong>{{ studentList.length }}</strong> 人</p>
          </div>
          <div class="step-buttons">
            <el-button @click="step = 3">上一步</el-button>
            <el-button type="primary" @click="confirmCreate">确认创建</el-button>
          </div>
        </div>
        <!-- Step 5 -->
        <div v-if="step === 5" class="step5">
          <el-result icon="success" title="班次创建成功" sub-title="学员账号已自动生成">
            <template #extra>
              <el-button type="primary">查看班次</el-button>
              <el-button @click="resetForm">继续创建</el-button>
            </template>
          </el-result>
        </div>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { Upload, Plus, Loading } from '@element-plus/icons-vue'

const step = ref(1)
const createMethod = ref('')
const parsing = ref(false)
const parseProgress = ref(0)

const classForm = reactive({
  name: '',
  type: '',
  startDate: '',
  endDate: '',
  location: '',
  maxStudents: 50,
  department: '',
  contact: '',
})

const studentList = ref([
  { name: '张三', gender: '男', unit: '某县组织部', position: '科员', phone: '13800138001' },
  { name: '李四', gender: '女', unit: '某市团委', position: '副主任', phone: '13800138002' },
  { name: '王五', gender: '男', unit: '某乡镇政府', position: '镇长', phone: '13800138003' },
])

function confirmCreate() {
  parsing.value = true
  parseProgress.value = 0
  const timer = setInterval(() => {
    parseProgress.value += 20
    if (parseProgress.value >= 100) {
      parseProgress.value = 100
      clearInterval(timer)
      parsing.value = false
      step.value = 5
    }
  }, 300)
}

function resetForm() {
  step.value = 1
  createMethod.value = ''
  Object.assign(classForm, { name: '', type: '', startDate: '', endDate: '', location: '', maxStudents: 50, department: '', contact: '' })
  studentList.value = []
}
</script>

<style scoped>
.smart-class { max-width: 900px; margin: 0 auto; }
.step-content { padding: 32px 0; }
.step-content h3 { margin: 0 0 20px; color: #333; }
.method-card { cursor: pointer; text-align: center; border: 2px solid transparent; transition: all 0.3s; }
.method-card:hover, .method-card.is-selected { border-color: #e6a23c; }
.method-icon { font-size: 48px; margin-bottom: 12px; }
.method-card h4 { margin: 0 0 8px; }
.method-card p { margin: 0 0 12px; color: #999; font-size: 13px; }
.upload-area { border: 2px dashed #dcdfe6; border-radius: 8px; padding: 40px; text-align: center; margin: 16px 0; }
.step-buttons { margin-top: 32px; display: flex; gap: 12px; }
.parsing-card { text-align: center; padding: 40px; }
.parsing-card .el-icon { color: #e6a23c; margin-bottom: 16px; }
.parsed-result { padding: 20px; background: #f9f9f9; border-radius: 8px; }
</style>
