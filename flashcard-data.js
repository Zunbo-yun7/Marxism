// 记忆卡数据 - 从提纲中提取所有题目
const FLASHCARD_DATA = (function() {
  const cards = [];
  let order = 0;

  // 从OUTLINE_DATA生成记忆卡
  if (typeof OUTLINE_DATA !== 'undefined') {
    OUTLINE_DATA.forEach(chapter => {
      chapter.items.forEach(item => {
        cards.push({
          id: item.id,
          chapter: chapter.title,
          chapterId: chapter.id,
          question: item.question,
          answer: item.answer,
          order: order++,
          importance: getImportance(chapter.id, item.id)
        });
      });
    });
  }

  function getImportance(chapterId, itemId) {
    // 根据真题考频设定重要程度 1-5
    const importanceMap = {
      'intro-3': 5, 'intro-4': 4,
      'ch1-4': 5, 'ch1-6': 5, 'ch1-7': 5,
      'ch2-3': 5, 'ch2-5': 5, 'ch2-6': 5, 'ch2-7': 4,
      'ch3-3': 5, 'ch3-4': 5, 'ch3-5': 5, 'ch3-7': 5, 'ch3-10': 5,
      'ch4-1': 5, 'ch4-2': 5, 'ch4-5': 5, 'ch4-6': 4,
      'ch5-2': 4, 'ch5-3': 4, 'ch5-4': 4,
      'ch7-1': 3
    };
    return importanceMap[itemId] || 3;
  }

  return cards;
})();

if (typeof window !== 'undefined') {
  window.FLASHCARD_DATA = FLASHCARD_DATA;
}
