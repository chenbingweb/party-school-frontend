// 角色类型
export type Role = 'student' | 'teacher' | 'admin'

// 专家类型
export interface Expert {
  id: number
  name: string
  field: string
  fieldLabel: string
  title: string
  avatar: string
  desc: string
  answerCount: number
}

// 聊天消息
export interface ChatMessage {
  id: number
  role: 'user' | 'expert'
  content: string
  time: string
}

// 政策问题
export interface PolicyQuestion {
  id: number
  type: 'xi' | 'zhengce' | 'dangwu' | 'qinlz'
  typeLabel: string
  question: string
}

// 课程
export interface Course {
  id: number
  title: string
  category: 'dangji' | 'baxiang'
  categoryLabel: string
}

// 推荐项
export interface Recommendation {
  id: number
  type: 'course' | 'book' | 'video'
  typeLabel: string
  title: string
  desc: string
  source?: string
  cover?: string
}

// 试卷步骤
export interface ExamStep {
  step: number
  title: string
  desc: string
}

// 班次
export interface ClassInfo {
  id: number
  name: string
  type: string
  startDate: string
  endDate: string
  location: string
  maxStudents: number
  department: string
  contact: string
}

// 课程项（排课用）
export interface CourseItem {
  id: number
  name: string
  teacher: string
  type: 'theory' | 'practice'
}

// 报告
export interface Report {
  id: number
  title: string
  type: 'liangdai' | 'lianghua' | 'xueyuan'
  createTime: string
}
