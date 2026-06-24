// 知识点考频排行数据 - 基于历年真题统计
const RANKING_DATA = [
  {
    chapter: "第三章 人类社会及其发展规律",
    chapterId: "ch3",
    score: 42,
    percentage: 21.0,
    hotTopics: ["社会存在与社会意识", "生产力与生产关系", "经济基础与上层建筑", "人民群众的历史作用"],
    examCount: 6
  },
  {
    chapter: "第二章 实践与认识及其发展规律",
    chapterId: "ch2",
    score: 38,
    percentage: 19.0,
    hotTopics: ["实践对认识的决定作用", "真理的绝对性与相对性", "实践与认识的辩证运动"],
    examCount: 6
  },
  {
    chapter: "第一章 世界的物质性及发展规律",
    chapterId: "ch1",
    score: 35,
    percentage: 17.5,
    hotTopics: ["物质与意识的辩证关系", "对立统一规律", "唯物辩证法总特征"],
    examCount: 6
  },
  {
    chapter: "第四章 资本主义的本质及规律",
    chapterId: "ch4",
    score: 32,
    percentage: 16.0,
    hotTopics: ["商品二因素与劳动二重性", "价值规律", "剩余价值", "资本积累"],
    examCount: 5
  },
  {
    chapter: "第五章 资本主义的发展及其趋势",
    chapterId: "ch5",
    score: 22,
    percentage: 11.0,
    hotTopics: ["国家垄断资本主义", "经济全球化", "当代资本主义新变化"],
    examCount: 4
  },
  {
    chapter: "绪论",
    chapterId: "intro",
    score: 18,
    percentage: 9.0,
    hotTopics: ["马克思主义的基本特征", "马克思主义的当代价值", "理论来源"],
    examCount: 5
  },
  {
    chapter: "第七章 共产主义是人类最崇高的社会理想",
    chapterId: "ch7",
    score: 8,
    percentage: 4.0,
    hotTopics: ["共产主义的基本特征"],
    examCount: 2
  },
  {
    chapter: "第六章 社会主义的发展及其规律",
    chapterId: "ch6",
    score: 5,
    percentage: 2.5,
    hotTopics: ["社会主义从空想到科学"],
    examCount: 1
  }
];

if (typeof window !== 'undefined') {
  window.RANKING_DATA = RANKING_DATA;
}
