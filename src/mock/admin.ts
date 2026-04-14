import type { ClassInfo, Report } from '../types'

export const classInfoList: ClassInfo[] = [
  { id: 1, name: '2026年春季干部培训班', type: '主体班', startDate: '2026-03-01', endDate: '2026-05-31', location: '党校主校区', maxStudents: 50, department: '干部培训部', contact: '李老师 010-12345678' },
  { id: 2, name: '党支部书记轮训班', type: '专题班', startDate: '2026-04-10', endDate: '2026-04-25', location: '党校东校区', maxStudents: 80, department: '组织部', contact: '王老师 010-23456789' },
  { id: 3, name: '青年干部研修班', type: '委托班', startDate: '2026-05-01', endDate: '2026-06-30', location: '党校主校区', maxStudents: 40, department: '人事部', contact: '赵老师 010-34567890' },
  { id: 4, name: '纪检监察干部培训班', type: '专题班', startDate: '2026-04-15', endDate: '2026-05-15', location: '党校南校区', maxStudents: 60, department: '纪检组', contact: '刘老师 010-45678901' },
]

export const reports: Report[] = [
  { id: 1, title: '2026年春季干部培训班两带来报告', type: 'liangdai', createTime: '2026-04-10' },
  { id: 2, title: '党支部书记轮训班量化考核报告', type: 'lianghua', createTime: '2026-04-20' },
  { id: 3, title: '青年干部研修班学员分析报告', type: 'xueyuan', createTime: '2026-04-15' },
]

export const qualityReports = [
  { id: 1, title: '2026年春季干部培训班课程评价', category: '课程评价', createTime: '2026-04-08', avgScore: 4.7 },
  { id: 2, title: '党支部书记轮训班班次评价', category: '班次评价', createTime: '2026-04-18', avgScore: 4.5 },
  { id: 3, title: '春季班后勤服务评价', category: '后勤评价', createTime: '2026-04-12', avgScore: 4.3 },
]

// 班次分析报告 mock 数据
export const classAnalysisReport = {
  liangdai: {
    problemStats: [
      { category: '党建工作', count: 35, percentage: 40 },
      { category: '理论学习', count: 22, percentage: 25 },
      { category: '履职能力', count: 18, percentage: 20 },
      { category: '作风建设', count: 13, percentage: 15 },
    ],
    suggestionStats: [
      { category: '增加实践课程', count: 28, percentage: 35 },
      { category: '加强互动交流', count: 25, percentage: 30 },
      { category: '丰富教学内容', count: 18, percentage: 22 },
      { category: '优化时间安排', count: 10, percentage: 13 },
    ],
    keyProblems: [
      '如何创新党建工作方式方法，提高党员参与积极性？',
      '理论学习如何与实际工作更好地结合？',
      '年轻干部如何在复杂环境中提升决策能力？',
    ],
  },
  lianghua: {
    attendance: [
      { name: '第一周', rate: 98 },
      { name: '第二周', rate: 96 },
      { name: '第三周', rate: 97 },
      { name: '第四周', rate: 95 },
      { name: '第五周', rate: 98 },
    ],
    completion: [
      { name: '作业完成率', value: 95 },
      { name: '课堂参与度', value: 88 },
      { name: '学习笔记', value: 92 },
    ],
    examScores: [
      { range: '90-100', count: 20 },
      { range: '80-89', count: 18 },
      { range: '70-79', count: 8 },
      { range: '60-69', count: 3 },
      { range: '60以下', count: 1 },
    ],
  },
  xueyuan: {
    unitDistribution: [
      { name: '区县部门', value: 35 },
      { name: '市直部门', value: 25 },
      { name: '乡镇街道', value: 20 },
      { name: '企业单位', value: 15 },
      { name: '其他', value: 5 },
    ],
    ageDistribution: [
      { range: '25-30岁', count: 10 },
      { range: '31-35岁', count: 18 },
      { range: '36-40岁', count: 15 },
      { range: '41-45岁', count: 12 },
      { range: '46-50岁', count: 5 },
    ],
    positionDistribution: [
      { name: '科级干部', count: 35 },
      { name: '副处级', count: 15 },
      { name: '正处级', count: 8 },
      { name: '其他', count: 2 },
    ],
  },
}
