import type { Expert, ChatMessage, PolicyQuestion, Course, Recommendation } from '../types'

export const experts: Expert[] = [
  { id: 1, name: '张理论', field: 'xi', fieldLabel: '习思想', title: '政治理论专家', avatar: '', desc: '深耕习近平新时代中国特色社会主义思想研究20年，发表核心期刊论文50余篇。', answerCount: 1280 },
  { id: 2, name: '李法规', field: 'zhengce', fieldLabel: '政策法规', title: '法务专家', avatar: '', desc: '专注党内法规研究，参与多项中央政策文件起草，熟悉政策法规体系。', answerCount: 960 },
  { id: 3, name: '王党建', field: 'dangwu', fieldLabel: '党务党建', title: '党建专家', avatar: '', desc: '长期从事基层党建工作，实践经验丰富，培训学员超万人次。', answerCount: 1560 },
  { id: 4, name: '赵管理', field: 'lingdao', fieldLabel: '领导能力', title: '管理专家', avatar: '', desc: '公共管理学者，专注于领导力发展和组织管理研究。', answerCount: 840 },
  { id: 5, name: '刘国际', field: 'guoji', fieldLabel: '国际形势', title: '国际专家', avatar: '', desc: '国际关系研究员，对全球政治经济格局有深刻洞察。', answerCount: 620 },
]

export const chatMessages: Record<number, ChatMessage[]> = {
  1: [
    { id: 1, role: 'expert', content: '您好！我是张理论老师，专研习近平新时代中国特色社会主义思想。请问有什么问题可以帮您解答？', time: '10:00' },
    { id: 2, role: 'user', content: '请介绍一下"两个确立"的核心内涵。', time: '10:01' },
    { id: 3, role: 'expert', content: '"两个确立"即确立习近平同志党中央的核心、全党的核心地位，确立习近平新时代中国特色社会主义思想的指导地位。这是新时代最重大的政治成果，对推进中华民族伟大复兴历史进程具有决定性意义。', time: '10:02' },
  ],
  2: [
    { id: 1, role: 'expert', content: '您好！我是李法规老师，专注政策法规研究。有什么可以帮您？', time: '09:30' },
    { id: 2, role: 'user', content: '党员必须履行的义务有哪些？', time: '09:31' },
    { id: 3, role: 'expert', content: '根据党章规定，党员必须履行下列义务：\n1. 认真学习马克思列宁主义、毛泽东思想、邓小平理论、"三个代表"重要思想、科学发展观、习近平新时代中国特色社会主义思想；\n2. 贯彻执行党的基本路线和各项方针、政策；\n3. 坚持党和人民的利益高于一切；\n4. 自觉遵守党的纪律；\n5. 维护党的团结和统一；\n6. 切实开展批评和自我批评；\n7. 联系群众，维护群众的正当利益；\n8. 发扬社会主义新风尚。', time: '09:32' },
  ],
}

export const policyQuestions: PolicyQuestion[] = [
  { id: 1, type: 'xi', typeLabel: '习思想', question: '习近平新时代中国特色社会主义思想的核心要义是什么？' },
  { id: 2, type: 'xi', typeLabel: '习思想', question: '"两个确立"的具体内涵是什么？' },
  { id: 3, type: 'zhengce', typeLabel: '政策法规', question: '党员必须履行的义务有哪些？' },
  { id: 4, type: 'zhengce', typeLabel: '政策法规', question: '党内警告和严重警告的区别是什么？' },
  { id: 5, type: 'dangwu', typeLabel: '党务党建', question: '党支部组织生活的形式有哪些？' },
  { id: 6, type: 'dangwu', typeLabel: '党务党建', question: '"三会一课"制度的具体内容是什么？' },
  { id: 7, type: 'qinlz', typeLabel: '履职能力', question: '领导干部应具备哪些基本能力？' },
  { id: 8, type: 'qinlz', typeLabel: '履职能力', question: '如何提升群众工作能力？' },
]

export const policyAnswers: Record<number, { answer: string; source: string }> = {
  1: {
    answer: '习近平新时代中国特色社会主义思想的核心要义是"十个明确"、"十四个坚持"、"十三个方面成就"。\n\n主要内容：\n• 明确坚持和发展中国特色社会主义的总任务\n• 明确新时代我国社会主要矛盾\n• 明确中国特色社会主义事业总体布局和战略布局\n• 明确全面深化改革总目标\n• 明确全面推进依法治国总目标\n• 明确党在新时代的强军目标\n• 明确中国特色大国外交任务\n• 明确最本质的特征、最大优势',
    source: '《习近平新时代中国特色社会主义思想概论》'
  },
  3: {
    answer: '根据《中国共产党章程》规定，党员必须履行下列义务：\n\n1. 认真学习马克思列宁主义、毛泽东思想、邓小平理论、"三个代表"重要思想、科学发展观、习近平新时代中国特色社会主义思想；\n\n2. 贯彻执行党的基本路线和各项方针、政策，带头参加改革开放和社会主义现代化建设，带动群众为经济发展和社会进步艰苦奋斗；\n\n3. 坚持党和人民的利益高于一切，个人利益服从党和人民的利益，吃苦在前，享受在后，克己奉公，多做贡献；\n\n4. 自觉遵守党的纪律，首先是党的政治纪律和政治规矩，模范遵守国家的法律法规；\n\n5. 维护党的团结和统一，对党忠诚老实，言行一致，坚决反对一切派别组织和小集团活动；\n\n6. 切实开展批评和自我批评，勇于揭露和纠正违反党的原则的言行和工作中的缺点、错误；\n\n7. 联系群众，向群众宣传党的主张，遇事同群众商量，及时向党反映群众的意见和要求；\n\n8. 发扬社会主义新风尚，带头实践社会主义核心价值观，提倡共产主义道德。',
    source: '《中国共产党章程》第一章第三条'
  },
}

export const courses: Course[] = [
  // 党纪学习
  { id: 1, title: '党员纪律处分的种类有哪些？', category: 'dangji', categoryLabel: '党纪学习' },
  { id: 2, title: '什么是"两个维护"？', category: 'dangji', categoryLabel: '党纪学习' },
  { id: 3, title: '党的政治纪律包括哪些内容？', category: 'dangji', categoryLabel: '党纪学习' },
  { id: 4, title: '如何理解"四个自信"？', category: 'dangji', categoryLabel: '党纪学习' },
  { id: 5, title: '"三重一大"决策制度是什么？', category: 'dangji', categoryLabel: '党纪学习' },
  { id: 6, title: '党内警告和严重警告的区别是什么？', category: 'dangji', categoryLabel: '党纪学习' },
  { id: 7, title: '党员不信访规定的处理方式？', category: 'dangji', categoryLabel: '党纪学习' },
  { id: 8, title: '领导干部报告个人事项的规定？', category: 'dangji', categoryLabel: '党纪学习' },
  // 八项规定学习
  { id: 9, title: '八项规定精神的核心要义', category: 'baxiang', categoryLabel: '八项规定学习' },
  { id: 10, title: '公务接待规范', category: 'baxiang', categoryLabel: '八项规定学习' },
  { id: 11, title: '公车使用规定', category: 'baxiang', categoryLabel: '八项规定学习' },
  { id: 12, title: '会议管理标准', category: 'baxiang', categoryLabel: '八项规定学习' },
  { id: 13, title: '差旅费报销规定', category: 'baxiang', categoryLabel: '八项规定学习' },
  { id: 14, title: '礼品礼金处置', category: 'baxiang', categoryLabel: '八项规定学习' },
  { id: 15, title: '工作时间外出规定', category: 'baxiang', categoryLabel: '八项规定学习' },
  { id: 16, title: '廉洁自律相关问题', category: 'baxiang', categoryLabel: '八项规定学习' },
]

export const courseDetail: Record<number, { content: string; keyPoints: string[] }> = {
  1: {
    content: '根据《中国共产党纪律处分条例》，党员纪律处分的种类共有五种：\n\n一、警告\n这是最轻的纪律处分。党员受到警告处分一年内，不得在党内提升职务和向党外组织推荐担任高于其原任职务的党外职务。\n\n二、严重警告\n较警告处分更重。受到严重警告处分一年半内，不得在党内提升职务和向党外组织推荐担任高于其原任职务的党外职务。\n\n三、撤销党内职务\n指撤销受处分党员的党内职务。应当建议党外组织撤销其党外职务。\n\n四、留党察看\n分为留党察看一年和留党察看二年。留党察看期间，党员没有表决权、选举权和被选举权。\n\n五、开除党籍\n这是最重的纪律处分。受到开除党籍处分的，五年内不得重新入党。',
    keyPoints: ['警告', '严重警告', '撤销党内职务', '留党察看', '开除党籍']
  },
  2: {
    content: '"两个维护"是新时代党的政治建设的首要任务，具体内容为：\n\n一、坚决维护习近平总书记党中央的核心、全党的核心地位\n坚决维护党中央权威和集中统一领导，首先是维护习近平总书记的核心地位。\n\n二、坚决维护党中央权威和集中统一领导\n增强"四个意识"，在思想上政治上行动上同以习近平同志为核心的党中央保持高度一致。\n\n"两个维护"的重大意义：\n• 是新时代最重大的政治成果\n• 是推进中华民族伟大复兴历史进程的根本保证\n• 是党的领导的最高原则\n• 是全党最高政治原则和根本政治规矩',
    keyPoints: ['维护习近平总书记核心地位', '维护党中央权威和集中统一领导', '增强四个意识', '同党中央保持高度一致']
  },
  9: {
    content: '八项规定精神是党中央于2012年12月4日制定的核心要求，全称为"关于改进工作作风、密切联系群众的八项规定"。\n\n核心要义：\n1. 改进调查研究，深入了解真实情况\n2. 精简会议活动，切实改进会风\n3. 精简文件简报，切实改进文风\n4. 规范出访活动\n5. 改进警卫工作\n6. 改进新闻报道\n7. 严格文稿发表\n8. 厉行勤俭节约\n\n精神实质：\n• 从严治党、作风建设永远在路上\n• 以上率下、层层带动\n• 踏石留印、抓铁有痕\n• 持之以恒、久久为功',
    keyPoints: ['改进调查研究', '精简会议活动', '精简文件简报', '规范出访活动', '改进警卫工作', '改进新闻报道', '严格文稿发表', '厉行勤俭节约']
  },
}

export const recommendations: Recommendation[] = [
  { id: 1, type: 'course', typeLabel: '课程', title: '习近平新时代中国特色社会主义思想概论', desc: '系统学习习近平新时代中国特色社会主义思想的权威课程' },
  { id: 2, type: 'course', typeLabel: '课程', title: '中国共产党党史专题讲座', desc: '深入了解党的百年奋斗历程和历史经验' },
  { id: 3, type: 'book', typeLabel: '书籍', title: '习近平谈治国理政（第四卷）', desc: '学习习近平总书记重要论述的重要文献' },
  { id: 4, type: 'book', typeLabel: '书籍', title: '中国共产党简史', desc: '党史学习教育的权威读本' },
  { id: 5, type: 'video', typeLabel: '视频', title: '党的二十大精神宣讲系列', desc: '深入解读党的二十大精神的权威视频课程' },
  { id: 6, type: 'video', typeLabel: '视频', title: '新时代十年的伟大变革', desc: '全面展示新时代十年历史性成就' },
]
