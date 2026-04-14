import type { CourseItem } from '../types'

export interface MaterialItem {
  id: number
  title: string
  type: 'doc' | 'pdf' | 'ppt' | 'video'
  typeLabel: string
  source: 'personal' | 'shared' | 'web'
  sourceLabel: string
  uploadTime: string
  size: string
  tags: string[]
}

export interface KnowledgeItem {
  id: number
  title: string
  type: 'doc' | 'pdf'
  typeLabel: string
  category: 'personal' | 'school'
  categoryLabel: string
  uploadTime: string
  content: string
}

export const materialResults: MaterialItem[] = [
  { id: 1, title: '习近平新时代中国特色社会主义思想课件', type: 'ppt', typeLabel: 'PPT', source: 'shared', sourceLabel: '校内共享', uploadTime: '2026-03-15', size: '15.2MB', tags: ['习思想', '政治理论'] },
  { id: 2, title: '党的二十大报告全文', type: 'doc', typeLabel: 'Word', source: 'web', sourceLabel: '联网搜索', uploadTime: '2026-04-01', size: '256KB', tags: ['二十大', '重要文件'] },
  { id: 3, title: '党建工作实务手册', type: 'pdf', typeLabel: 'PDF', source: 'personal', sourceLabel: '个人知识库', uploadTime: '2026-02-20', size: '3.8MB', tags: ['党建工作', '实务'] },
  { id: 4, title: '党支部建设标准规范', type: 'pdf', typeLabel: 'PDF', source: 'shared', sourceLabel: '校内共享', uploadTime: '2026-03-01', size: '5.1MB', tags: ['党支部', '组织建设'] },
  { id: 5, title: '纪检监察工作培训视频', type: 'video', typeLabel: '视频', source: 'shared', sourceLabel: '校内共享', uploadTime: '2026-03-10', size: '1.2GB', tags: ['纪检监察', '培训'] },
  { id: 6, title: '领导干部能力提升专题', type: 'ppt', typeLabel: 'PPT', source: 'personal', sourceLabel: '个人知识库', uploadTime: '2026-04-05', size: '22.3MB', tags: ['领导能力', '干部培训'] },
]

export const knowledgeItems: KnowledgeItem[] = [
  { id: 1, title: '党的规章制度汇编', type: 'pdf', typeLabel: 'PDF', category: 'school', categoryLabel: '学校共享知识库', uploadTime: '2026-01-15', content: '学校共享知识库内容...' },
  { id: 2, title: '教学案例库', type: 'doc', typeLabel: 'Word', category: 'school', categoryLabel: '学校共享知识库', uploadTime: '2026-02-10', content: '教学案例库内容...' },
  { id: 3, title: '个人备课资料-党史', type: 'pdf', typeLabel: 'PDF', category: 'personal', categoryLabel: '个人知识库', uploadTime: '2026-03-01', content: '个人备课资料...' },
]

export const examSteps = [
  { step: 1, title: '上传材料', desc: '上传Word/PDF/TXT格式的教学材料' },
  { step: 2, title: '设置题型', desc: '选择题/填空题/判断题/简答题/论述题' },
  { step: 3, title: '设置难度', desc: '基础题/中等题/提高题，按比例分配' },
  { step: 4, title: 'AI生成', desc: 'AI自动分析材料并生成试卷' },
  { step: 5, title: '手动修改', desc: '教师手动修改题目、答案和分数' },
  { step: 6, title: '导出试卷', desc: '导出Word格式（含答案和评分标准）' },
]

export const coursePool: CourseItem[] = [
  { id: 1, name: '习近平新时代中国特色社会主义思想', teacher: '张理论', type: 'theory' },
  { id: 2, name: '中国共产党党史', teacher: '王党建', type: 'theory' },
  { id: 3, name: '党的二十大精神解读', teacher: '张理论', type: 'theory' },
  { id: 4, name: '党建工作实务', teacher: '王党建', type: 'practice' },
  { id: 5, name: '领导能力提升', teacher: '赵管理', type: 'theory' },
  { id: 6, name: '国际形势分析', teacher: '刘国际', type: 'theory' },
  { id: 7, name: '党纪党规专题', teacher: '李法规', type: 'theory' },
  { id: 8, name: '案例研讨课', teacher: '王党建', type: 'practice' },
]

export const teacherPool = [
  { id: 1, name: '张理论', subject: '政治理论' },
  { id: 2, name: '李法规', subject: '政策法规' },
  { id: 3, name: '王党建', subject: '党建工作' },
  { id: 4, name: '赵管理', subject: '领导能力' },
  { id: 5, name: '刘国际', subject: '国际形势' },
]

export const classList = [
  { id: 1, name: '2026年春季干部培训班', type: '主体班', startDate: '2026-03-01', endDate: '2026-05-31' },
  { id: 2, name: '党支部书记轮训班', type: '专题班', startDate: '2026-04-10', endDate: '2026-04-25' },
  { id: 3, name: '青年干部研修班', type: '委托班', startDate: '2026-05-01', endDate: '2026-06-30' },
]
