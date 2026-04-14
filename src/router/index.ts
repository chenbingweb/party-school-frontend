import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    redirect: '/student',
  },
  // 助学模块（学员）
  {
    path: '/student',
    component: () => import('../views/student/StudentLayout.vue'),
    children: [
      { path: '', redirect: '/student/home' },
      { path: 'home', name: 'StudentHome', component: () => import('../views/student/StudentHome.vue') },
      { path: 'ask-teacher', name: 'AskTeacher', component: () => import('../views/student/AskTeacher.vue') },
      { path: 'ask-teacher/expert/:id', name: 'ExpertChat', component: () => import('../views/student/ExpertChat.vue') },
      { path: 'ask-policy', name: 'AskPolicy', component: () => import('../views/student/AskPolicy.vue') },
      { path: 'ask-policy/result', name: 'PolicyResult', component: () => import('../views/student/PolicyResult.vue') },
      { path: 'course-study', name: 'CourseStudy', component: () => import('../views/student/CourseStudy.vue') },
      { path: 'course-study/:id', name: 'CourseDetail', component: () => import('../views/student/CourseDetail.vue') },
      { path: 'recommend', name: 'Recommend', component: () => import('../views/student/Recommend.vue') },
    ],
  },
  // 助教模块（教师）
  {
    path: '/teacher',
    component: () => import('../views/teacher/TeacherLayout.vue'),
    children: [
      { path: '', redirect: '/teacher/home' },
      { path: 'home', name: 'TeacherHome', component: () => import('../views/teacher/TeacherHome.vue') },
      { path: 'ask-policy', name: 'TeacherAskPolicy', component: () => import('../views/teacher/AskPolicy.vue') },
      { path: 'search-material', name: 'SearchMaterial', component: () => import('../views/teacher/SearchMaterial.vue') },
      { path: 'generate-exam', name: 'GenerateExam', component: () => import('../views/teacher/GenerateExam.vue') },
      { path: 'knowledge-base', name: 'KnowledgeBase', component: () => import('../views/teacher/KnowledgeBase.vue') },
    ],
  },
  // 助管模块（管理员）
  {
    path: '/admin',
    component: () => import('../views/admin/AdminLayout.vue'),
    children: [
      { path: '', redirect: '/admin/home' },
      { path: 'home', name: 'AdminHome', component: () => import('../views/admin/AdminHome.vue') },
      { path: 'smart-class', name: 'SmartClass', component: () => import('../views/admin/SmartClass.vue') },
      { path: 'smart-schedule', name: 'SmartSchedule', component: () => import('../views/admin/SmartSchedule.vue') },
      { path: 'class-report', name: 'ClassReport', component: () => import('../views/admin/ClassReport.vue') },
      { path: 'class-report/:id', name: 'ClassReportDetail', component: () => import('../views/admin/ClassReportDetail.vue') },
      { path: 'quality-report', name: 'QualityReport', component: () => import('../views/admin/QualityReport.vue') },
    ],
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
