// ===== 全局状态 =====
let currentModule = 'home';
let pdfDoc = null;
let pdfPageNum = 1;
let pdfScale = 1.2;
let flashcardIndex = 0;
let filteredCards = [];
let rankingChart = null;

// ===== 初始化 =====
document.addEventListener('DOMContentLoaded', function() {
  initNavigation();
  initSidebar();
  initOutline();
  initExams();
  initRanking();
  initFlashcards();
  initPDFViewer();
});

// ===== 导航 =====
function initNavigation() {
  const navItems = document.querySelectorAll('.nav-item');
  navItems.forEach(item => {
    item.addEventListener('click', function() {
      const module = this.dataset.module;
      navigateTo(module);
    });
  });
}

function navigateTo(module) {
  currentModule = module;

  // 更新导航状态
  document.querySelectorAll('.nav-item').forEach(item => {
    item.classList.toggle('active', item.dataset.module === module);
  });

  // 切换模块显示
  document.querySelectorAll('.module').forEach(m => {
    m.classList.toggle('active', m.id === module);
  });

  // 滚动到顶部
  document.getElementById('mainContent').scrollTop = 0;

  // 模块特定初始化
  if (module === 'ranking' && rankingChart) {
    rankingChart.update();
  }
}

// ===== 侧边栏 =====
function initSidebar() {
  const toggle = document.getElementById('sidebarToggle');
  const sidebar = document.getElementById('sidebar');
  toggle.addEventListener('click', () => {
    sidebar.classList.toggle('collapsed');
  });
}

// ===== PDF阅读器 =====
function initPDFViewer() {
  pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
}

function loadPDF() {
  const url = 'assets/pdfs/马原教程.pdf';
  pdfjsLib.getDocument(url).promise.then(pdf => {
    pdfDoc = pdf;
    document.getElementById('pdfTotalPages').textContent = pdf.numPages;
    renderPage(pdfPageNum);
  }).catch(err => {
    console.error('PDF加载失败:', err);
    document.querySelector('.pdf-canvas-wrapper').innerHTML = `
      <div style="text-align:center;padding:40px;color:var(--text-muted)">
        <p>PDF加载失败，请直接下载查看</p>
        <a href="assets/pdfs/马原教程.pdf" target="_blank" class="pdf-btn" style="margin-top:16px;display:inline-block">📥 下载PDF</a>
      </div>
    `;
  });
}

function renderPage(num) {
  if (!pdfDoc) return;
  pdfDoc.getPage(num).then(page => {
    const canvas = document.getElementById('pdfCanvas');
    const ctx = canvas.getContext('2d');
    const viewport = page.getViewport({ scale: pdfScale });
    canvas.height = viewport.height;
    canvas.width = viewport.width;
    page.render({ canvasContext: ctx, viewport: viewport });
    document.getElementById('pdfCurrentPage').textContent = num;
  });
}

function pdfPrevPage() {
  if (pdfPageNum <= 1) return;
  pdfPageNum--;
  renderPage(pdfPageNum);
}

function pdfNextPage() {
  if (!pdfDoc || pdfPageNum >= pdfDoc.numPages) return;
  pdfPageNum++;
  renderPage(pdfPageNum);
}

function pdfZoomIn() {
  pdfScale += 0.2;
  document.getElementById('pdfZoomLevel').textContent = Math.round(pdfScale * 100) + '%';
  renderPage(pdfPageNum);
}

function pdfZoomOut() {
  if (pdfScale <= 0.4) return;
  pdfScale -= 0.2;
  document.getElementById('pdfZoomLevel').textContent = Math.round(pdfScale * 100) + '%';
  renderPage(pdfPageNum);
}

// ===== 提纲模块 =====
function initOutline() {
  if (typeof OUTLINE_DATA === 'undefined') return;

  const tocEl = document.getElementById('outlineToc');
  const contentEl = document.getElementById('outlineContent');

  // 生成目录
  let tocHTML = '';
  let contentHTML = '';

  OUTLINE_DATA.forEach((chapter, chIdx) => {
    tocHTML += `<div class="outline-toc-item chapter" data-chapter="${chapter.id}" onclick="scrollToChapter('${chapter.id}')">
      <span class="toc-num">${chIdx + 1}</span>${chapter.title}
    </div>`;

    chapter.items.forEach((item, idx) => {
      tocHTML += `<div class="outline-toc-item" data-id="${item.id}" onclick="scrollToItem('${item.id}')">
        <span class="toc-num">${idx + 1}</span>${item.question.substring(0, 20)}...
      </div>`;
    });

    // 生成内容
    contentHTML += `<div class="outline-chapter" id="chapter-${chapter.id}">`;
    chapter.items.forEach(item => {
      contentHTML += `
        <div class="outline-section" id="outline-${item.id}" data-search="${(item.question + ' ' + stripHtml(item.answer)).toLowerCase()}">
          <h3>${item.question}</h3>
          <span class="answer-label">【答案】</span>
          <div class="answer-content">${item.answer}</div>
        </div>
      `;
    });
    contentHTML += `</div>`;
  });

  tocEl.innerHTML = tocHTML;
  contentEl.innerHTML = contentHTML;

  // 章节选择器
  const chapterSelect = document.getElementById('flashcardChapter');
  if (chapterSelect) {
    OUTLINE_DATA.forEach(ch => {
      const opt = document.createElement('option');
      opt.value = ch.id;
      opt.textContent = ch.title;
      chapterSelect.appendChild(opt);
    });
  }
}

function scrollToChapter(chapterId) {
  const el = document.getElementById('chapter-' + chapterId);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  updateTocActive('chapter-' + chapterId);
}

function scrollToItem(itemId) {
  const el = document.getElementById('outline-' + itemId);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  updateTocActive(itemId);
}

function updateTocActive(id) {
  document.querySelectorAll('.outline-toc-item').forEach(item => {
    item.classList.remove('active');
    if (item.dataset.id === id || item.dataset.chapter === id.replace('chapter-', '')) {
      item.classList.add('active');
    }
  });
}

function searchOutline() {
  const query = document.getElementById('outlineSearch').value.toLowerCase().trim();
  const sections = document.querySelectorAll('.outline-section');

  sections.forEach(section => {
    const searchText = section.dataset.search || '';
    if (!query || searchText.includes(query)) {
      section.style.display = 'block';
      if (query) {
        highlightText(section, query);
      } else {
        removeHighlight(section);
      }
    } else {
      section.style.display = 'none';
    }
  });
}

function highlightText(element, query) {
  removeHighlight(element);
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);

  nodes.forEach(node => {
    const text = node.textContent;
    const idx = text.toLowerCase().indexOf(query);
    if (idx >= 0) {
      const span = document.createElement('span');
      span.className = 'highlight';
      const before = text.substring(0, idx);
      const match = text.substring(idx, idx + query.length);
      const after = text.substring(idx + query.length);
      node.parentNode.insertBefore(document.createTextNode(before), node);
      span.textContent = match;
      node.parentNode.insertBefore(span, node);
      node.parentNode.insertBefore(document.createTextNode(after), node);
      node.parentNode.removeChild(node);
    }
  });
}

function removeHighlight(element) {
  element.querySelectorAll('.highlight').forEach(hl => {
    const parent = hl.parentNode;
    parent.insertBefore(document.createTextNode(hl.textContent), hl);
    parent.removeChild(hl);
    parent.normalize();
  });
}

function stripHtml(html) {
  const tmp = document.createElement('div');
  tmp.innerHTML = html;
  return tmp.textContent || tmp.innerText || '';
}

// ===== 记忆卡 =====
function initFlashcards() {
  if (typeof FLASHCARD_DATA === 'undefined') return;
  filteredCards = [...FLASHCARD_DATA];
  updateFlashcard();
  renderFlashcardList();
}

function updateFlashcard() {
  if (filteredCards.length === 0) return;
  const card = filteredCards[flashcardIndex];
  document.getElementById('flashcardTag').textContent = card.chapter;
  document.getElementById('flashcardTagBack').textContent = card.chapter;
  document.getElementById('flashcardQuestion').textContent = card.question;
  document.getElementById('flashcardAnswer').innerHTML = card.answer;
  document.getElementById('flashcardProgress').textContent = `${flashcardIndex + 1} / ${filteredCards.length}`;
  document.getElementById('flashcard').classList.remove('flipped');
}

function flipCard() {
  document.getElementById('flashcard').classList.toggle('flipped');
}

function prevCard() {
  if (flashcardIndex > 0) {
    flashcardIndex--;
    updateFlashcard();
  }
}

function nextCard() {
  if (flashcardIndex < filteredCards.length - 1) {
    flashcardIndex++;
    updateFlashcard();
  }
}

function shuffleCards() {
  for (let i = filteredCards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [filteredCards[i], filteredCards[j]] = [filteredCards[j], filteredCards[i]];
  }
  flashcardIndex = 0;
  updateFlashcard();
}

function sortFlashcards() {
  const sort = document.getElementById('flashcardSort').value;
  if (sort === 'order') {
    filteredCards.sort((a, b) => a.order - b.order);
  } else if (sort === 'pinyin') {
    filteredCards.sort((a, b) => a.question.localeCompare(b.question, 'zh-CN'));
  } else if (sort === 'importance') {
    filteredCards.sort((a, b) => b.importance - a.importance);
  }
  flashcardIndex = 0;
  updateFlashcard();
  renderFlashcardList();
}

function filterFlashcards() {
  const chapter = document.getElementById('flashcardChapter').value;
  if (chapter === 'all') {
    filteredCards = [...FLASHCARD_DATA];
  } else {
    filteredCards = FLASHCARD_DATA.filter(c => c.chapterId === chapter);
  }
  flashcardIndex = 0;
  updateFlashcard();
  renderFlashcardList();
}

function renderFlashcardList() {
  const listEl = document.getElementById('flashcardList');
  if (!listEl) return;
  listEl.innerHTML = filteredCards.map((card, idx) => `
    <div class="flashcard-list-item" onclick="jumpToCard(${idx})">
      <div class="list-tag">${card.chapter}</div>
      <div class="list-question">${card.question}</div>
    </div>
  `).join('');
}

function jumpToCard(idx) {
  flashcardIndex = idx;
  updateFlashcard();
  document.getElementById('flashcard').scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// ===== 真题模块 =====
function initExams() {
  if (typeof EXAM_DATA === 'undefined') return;
  const grid = document.getElementById('examGrid');
  if (!grid) return;

  grid.innerHTML = EXAM_DATA.map(exam => `
    <div class="exam-card">
      <div class="exam-card-header">
        <h3>${exam.title}</h3>
        <div class="exam-meta">${exam.school} · ${exam.year} · ${exam.semester} · 满分${exam.totalScore}分</div>
      </div>
      <div class="exam-card-body">
        <div class="exam-structure">
          <h4>试卷结构</h4>
          <ul>
            ${exam.structure.map(s => `<li><span>${s.type}</span><span>${s.count}题 / ${s.score}分</span></li>`).join('')}
          </ul>
        </div>
        <p style="font-size:13px;color:var(--text-secondary);margin-bottom:12px">${exam.description}</p>
        <div class="exam-card-actions">
          <a href="${exam.file}" target="_blank" class="exam-btn primary">📄 查看试卷</a>
          <a href="${exam.file}" download class="exam-btn">📥 下载</a>
        </div>
      </div>
    </div>
  `).join('');
}

// ===== 排行模块 =====
function initRanking() {
  if (typeof RANKING_DATA === 'undefined') return;

  const ctx = document.getElementById('rankingChart');
  if (!ctx) return;

  rankingChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: RANKING_DATA.map(d => d.chapter.replace('章 ', '\n').replace(' 人类社会及其发展规律', '').replace(' 世界的物质性及发展规律', '').replace(' 实践与认识及其发展规律', '').replace(' 资本主义的本质及规律', '').replace(' 资本主义的发展及其趋势', '').replace(' 共产主义是人类最崇高的社会理想', '').replace(' 社会主义的发展及其规律', '')),
      datasets: [{
        label: '考频分值',
        data: RANKING_DATA.map(d => d.score),
        backgroundColor: [
          'rgba(197, 48, 48, 0.8)',
          'rgba(197, 48, 48, 0.7)',
          'rgba(43, 108, 176, 0.8)',
          'rgba(43, 108, 176, 0.7)',
          'rgba(56, 161, 105, 0.7)',
          'rgba(128, 90, 213, 0.7)',
          'rgba(214, 158, 46, 0.6)',
          'rgba(113, 128, 150, 0.5)'
        ],
        borderColor: [
          '#c53030', '#c53030', '#2b6cb0', '#2b6cb0',
          '#38a169', '#805ad5', '#d69e2e', '#718096'
        ],
        borderWidth: 2,
        borderRadius: 8
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            afterLabel: function(context) {
              const d = RANKING_DATA[context.dataIndex];
              return `占比: ${d.percentage}% | 出现次数: ${d.examCount}套真题`;
            }
          }
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          title: { display: true, text: '分值' }
        },
        x: {
          ticks: { maxRotation: 45, minRotation: 0, font: { size: 11 } }
        }
      }
    }
  });

  // 详情列表
  const detailsEl = document.getElementById('rankingDetails');
  if (detailsEl) {
    detailsEl.innerHTML = `
      <h3 style="margin-bottom:16px;color:var(--primary)">📊 章节考频详情</h3>
      ${RANKING_DATA.map((d, i) => `
        <div class="ranking-item">
          <div class="ranking-rank ${i < 3 ? 'top3' : 'normal'}">${i + 1}</div>
          <div class="ranking-info">
            <div class="ranking-name">${d.chapter}</div>
            <div class="ranking-desc">热点: ${d.hotTopics.join('、')}</div>
          </div>
          <div class="ranking-score">${d.score}分</div>
        </div>
      `).join('')}
    `;
  }
}

// ===== AI答疑 =====
function handleChatKeydown(e) {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    sendMessage();
  }
}

async function sendMessage() {
  const input = document.getElementById('chatInput');
  const message = input.value.trim();
  if (!message) return;

  // 添加用户消息
  addChatMessage(message, 'user');
  input.value = '';

  // 显示打字中
  const typingId = showTyping();

  // 先尝试本地回复匹配
  const localReply = getLocalReply(message);
  if (localReply && !localReply.includes('暂时不可用')) {
    setTimeout(() => {
      hideTyping(typingId);
      addChatMessage(localReply, 'bot');
    }, 600);
    return;
  }

  // 尝试调用DeepSeek API（前端直连，仅用于本地运行；GitHub Pages上会被CORS拦截，自动回退到本地回复）
  try {
    const response = await fetch('https://api.deepseek.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer sk-c2b06d7a95ec467181356d7470c03c5d'
      },
      body: JSON.stringify({
        model: 'deepseek-chat',
        messages: [
          {
            role: 'system',
            content: '你是一位马克思主义基本原理的资深教授，擅长用清晰、准确、易懂的方式解答学生关于马克思主义哲学、政治经济学和科学社会主义的问题。请用中文回答，回答要条理清晰、重点突出，适合大学生期末复习使用。'
          },
          { role: 'user', content: message }
        ],
        temperature: 0.7,
        max_tokens: 2000
      })
    });

    hideTyping(typingId);

    if (!response.ok) {
      throw new Error('API请求失败');
    }

    const data = await response.json();
    const reply = data.choices?.[0]?.message?.content || '抱歉，我没有理解您的问题，请重新描述。';
    addChatMessage(reply, 'bot');
  } catch (error) {
    hideTyping(typingId);
    // API调用失败时使用本地回复
    addChatMessage(localReply, 'bot');
  }
}

function addChatMessage(text, sender) {
  const container = document.getElementById('chatMessages');
  const div = document.createElement('div');
  div.className = `chat-message ${sender}`;
  div.innerHTML = `
    <div class="chat-avatar">${sender === 'user' ? '👤' : '🤖'}</div>
    <div class="chat-bubble"><p>${formatChatText(text)}</p></div>
  `;
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
}

function formatChatText(text) {
  return text.replace(/\n/g, '<br>').replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
}

function showTyping() {
  const container = document.getElementById('chatMessages');
  const div = document.createElement('div');
  const id = 'typing-' + Date.now();
  div.id = id;
  div.className = 'chat-message bot';
  div.innerHTML = `
    <div class="chat-avatar">🤖</div>
    <div class="chat-bubble">
      <div class="typing-indicator"><span></span><span></span><span></span></div>
    </div>
  `;
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
  return id;
}

function hideTyping(id) {
  const el = document.getElementById(id);
  if (el) el.remove();
}

// 本地备用回复
function getLocalReply(message) {
  const lower = message.toLowerCase();
  const replies = {
    '马克思主义': '马克思主义是由马克思和恩格斯创立并为后继者所不断发展的科学理论体系，包括马克思主义哲学、马克思主义政治经济学和科学社会主义三个基本组成部分。',
    '物质': '物质的唯一特性是客观实在性。列宁定义：物质是标志客观实在的哲学范畴，这种客观实在是人通过感觉感知的，它不依赖于我们的感觉而存在。',
    '意识': '意识是人脑的机能和属性，是客观世界的主观映象。意识在内容上是客观的，在形式上是主观的。物质决定意识，意识对物质具有反作用。',
    '实践': '实践是人类能动地改造世界的社会性的物质活动，具有客观实在性、自觉能动性和社会历史性。实践是认识的基础，对认识起决定作用。',
    '真理': '真理是标志主观和客观相符合的哲学范畴。真理具有绝对性和相对性，是绝对性和相对性的辩证统一。实践是检验真理的唯一标准。',
    '矛盾': '矛盾是反映事物内部和事物之间对立统一关系的哲学范畴。矛盾的两种基本属性是同一性和斗争性。对立统一规律是唯物辩证法的实质和核心。',
    '生产力': '生产力是人类在生产实践中形成的改造和影响自然以使其适合社会需要的物质力量。基本要素包括劳动资料、劳动对象和劳动者。',
    '剩余价值': '剩余价值是雇佣工人所创造的并被资本家无偿占有的超过劳动力价值的那部分价值。剩余价值率是m/v，反映资本家对工人的剥削程度。',
    '商品': '商品是用来交换的劳动产品，具有使用价值和价值两个因素。具体劳动创造使用价值，抽象劳动形成价值。',
    '价值规律': '价值规律是商品生产和交换的基本规律，商品价值由社会必要劳动时间决定，交换以价值为基础实行等价交换。'
  };

  for (const [key, reply] of Object.entries(replies)) {
    if (lower.includes(key)) return reply;
  }

  return '抱歉，当前AI服务暂时不可用。您可以尝试在"知识点提纲"模块中搜索相关内容，或者稍后再试。';
}
