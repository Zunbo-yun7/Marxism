// 真题数据
const EXAM_DATA = [
  {
    id: "exam-2019a",
    title: "2019-2020（1）《马克思主义基本原理》A卷",
    year: "2019-2020",
    semester: "第一学期",
    type: "期末考试",
    school: "华南师范大学",
    totalScore: 100,
    duration: "120分钟",
    structure: [
      { type: "单项选择题", count: 20, score: 20 },
      { type: "多项选择题", count: 10, score: 20 },
      { type: "简答题", count: 3, score: 24 },
      { type: "论述题", count: 1, score: 16 },
      { type: "材料分析题", count: 1, score: 20 }
    ],
    file: "assets/pdfs/2019-2020（1）《马克思主义基本原理》A卷.pdf",
    description: "华南师范大学2019-2020学年第一学期期末考试真题，包含单选、多选、简答、论述和材料分析题。"
  },
  {
    id: "exam-2021a",
    title: "2021-2022（1）《马克思主义基本原理》A卷",
    year: "2021-2022",
    semester: "第一学期",
    type: "期末考试",
    school: "华南师范大学",
    totalScore: 100,
    duration: "120分钟",
    structure: [
      { type: "单项选择题", count: 20, score: 20 },
      { type: "多项选择题", count: 5, score: 20 },
      { type: "简答题", count: 5, score: 25 },
      { type: "论述题", count: 1, score: 15 },
      { type: "材料题", count: 1, score: 20 }
    ],
    file: "assets/pdfs/2021-2022（1）《马克思主义基本原理》A卷.pdf",
    description: "华南师范大学2021-2022学年第一学期期末考试真题，涵盖马克思主义哲学、政治经济学和科学社会主义内容。"
  },
  {
    id: "exam-2021b",
    title: "2021-2022（1）《马克思主义基本原理》B卷",
    year: "2021-2022",
    semester: "第一学期",
    type: "期末考试",
    school: "华南师范大学",
    totalScore: 100,
    duration: "120分钟",
    structure: [
      { type: "单项选择题", count: 10, score: 20 },
      { type: "多项选择题", count: 5, score: 20 },
      { type: "简答题", count: 4, score: 32 },
      { type: "论述题", count: 2, score: 28 }
    ],
    file: "assets/pdfs/2021-2022（1）《马克思主义基本原理》B卷.docx",
    description: "华南师范大学2021-2022学年第一学期期末考试B卷，包含标准答案，适合对照复习。"
  },
  {
    id: "exam-2016a",
    title: "2016-2017（1）《马克思主义基本原理》期末考试试卷",
    year: "2016-2017",
    semester: "第一学期",
    type: "期末考试",
    school: "华南师范大学",
    totalScore: 100,
    duration: "120分钟",
    structure: [
      { type: "单项选择题", count: 15, score: 15 },
      { type: "多项选择题", count: 5, score: 10 },
      { type: "简答题", count: 4, score: 40 },
      { type: "论述题", count: 1, score: 15 },
      { type: "材料题", count: 1, score: 20 }
    ],
    file: "assets/pdfs/《马克思主义基本原理》期末考试试卷.pdf",
    description: "华南师范大学2016-2017学年第一学期期末考试A卷，题型全面，覆盖七章内容。"
  },
  {
    id: "exam-2023recall",
    title: "2023级马原题目回忆版",
    year: "2023-2024",
    semester: "第一学期",
    type: "考生回忆",
    school: "华南师范大学",
    totalScore: 100,
    duration: "120分钟",
    structure: [
      { type: "单项选择题", count: "约15", score: 15 },
      { type: "多项选择题", count: "约5", score: 10 },
      { type: "简答题", count: 4, score: 32 },
      { type: "论述题", count: 1, score: 20 },
      { type: "材料题", count: 1, score: 23 }
    ],
    file: "assets/pdfs/241231马原题目回忆(1)(1).docx",
    description: "2023级考生回忆版真题，包含对立统一观点分析、人民群众历史作用、商品平等派等热点题目。"
  },
  {
    id: "exam-practice",
    title: "马原试题2（配套复习题）",
    year: "配套练习",
    semester: "复习专用",
    type: "配套练习题",
    school: "配套教材",
    totalScore: "--",
    duration: "自主安排",
    structure: [
      { type: "单项选择题", count: "每章约20", score: "--" },
      { type: "多项选择题", count: "每章约10", score: "--" }
    ],
    file: "assets/pdfs/马原试题2.pdf",
    description: "马克思主义基本原理概论配套复习题，共7章，包含绪论及第一至第七章的单项选择题和多项选择题，附有答案。"
  }
];

if (typeof window !== 'undefined') {
  window.EXAM_DATA = EXAM_DATA;
}
