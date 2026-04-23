/* ============================================================
   STORAGE KANBAN — Main Application
   ============================================================ */

// ---- CONSTANTS ----
const PAYHIP_SECRET = 'prod_sk_3Zc2N_eabb79ea778b005327169c17b60c646a1635251d';
const PRO_ICON_LIMIT = 5;
const REPORTS_PIN = '2200';

function isPro() {
  return S?.settings?.license?.status === 'active';
}

const PRIORITY_CONFIG = {
  urgent:   { label: 'Urgent',   color: '#EF4444' },
  high:     { label: 'High',     color: '#F97316' },
  med:      { label: 'Med',      color: '#EAB308' },
  low:      { label: 'Low',      color: '#22C55E' },
  whenever: { label: 'Whenever', color: '#94A3B8' },
};

const DEFAULT_TASK_ICONS = [
  'wrench','hammer','home','package','zap','key','clipboard','alert-triangle',
  'check-circle','bell','file-text','search','lightbulb','tool','bar-chart',
  'calendar','droplets','snowflake','thermometer','flame','door-open','lock',
  'hard-hat','camera','shopping-cart','map-pin','target','rocket','truck','clock'
];

const DEFAULT_COL_ICONS = [
  'arrow-down','zap','refresh-cw','check-circle','calendar',
  'pause','target','map-pin','x-circle','compass'
];

// ---- UI THEMES (visual style + bundled icon pack) ----
const UI_THEMES = [
  {
    id: 'default',
    name: 'Default',
    desc: 'Clean modern',
    swatches: ['#3B82F6','#FFFFFF','#E8EAED','#111827'],
    taskIcons: ['wrench','hammer','home','package','zap','key','clipboard','alert-triangle','check-circle','bell','file-text','search','lightbulb','tool','bar-chart','calendar','droplets','snowflake','thermometer','flame','door-open','lock','hard-hat','camera','shopping-cart','map-pin','target','rocket','truck','clock'],
    colIcons:  ['arrow-down','zap','refresh-cw','check-circle','calendar','pause','target','map-pin','x-circle','compass'],
  },
  {
    id: 'material',
    name: 'Material',
    desc: 'Google elevation',
    swatches: ['#1976D2','#FFFFFF','#F5F5F5','#212121'],
    taskIcons: ['file-text','briefcase','calendar','bar-chart','lightbulb','monitor','folder','map-pin','archive','mail','phone','laptop','clipboard','search','clock','target','upload','download','bookmark','bell','edit','eye','tag','users','flag','star','globe','link','message-circle','activity'],
    colIcons:  ['download','refresh-cw','timer','check-circle','clipboard','x-circle','target','bar-chart','message-circle','search'],
  },
  {
    id: 'flat',
    name: 'Flat',
    desc: 'Minimal, no shadows',
    swatches: ['#0EA5E9','#FFFFFF','#FAFAFA','#1E293B'],
    taskIcons: ['target','check-circle','clipboard','bell','clock','lightbulb','refresh-cw','map-pin','bar-chart','calendar','rocket','zap','message-square','search','file-text','upload','download','alert-circle','lock','unlock','tag','dollar-sign','gift','megaphone','globe','link','puzzle','star','trophy','award'],
    colIcons:  ['download','zap','refresh-cw','check-circle','clock','x-circle','target','map-pin','flag','compass'],
  },
  {
    id: 'fluent',
    name: 'Fluent',
    desc: 'Acrylic depth',
    swatches: ['#0078D4','#EFF6FF','#F3F2F1','#201F1E'],
    taskIcons: ['bar-chart-2','trending-up','activity','building-2','users','briefcase','shield','mail','smartphone','laptop','monitor','folder','archive','key','globe','link','file-text','lightbulb','clock','target','rocket','shield-check','clipboard','calendar','send','eye','bell','map-pin','credit-card','dollar-sign'],
    colIcons:  ['download','refresh-cw','timer','check-circle','clipboard','pause','target','bar-chart-2','bell','x-circle'],
  },
  {
    id: 'neumorphic',
    name: 'Soft UI',
    desc: 'Extruded shadows',
    swatches: ['#4A90D9','#E0E5EC','#D6DBE2','#555B6E'],
    taskIcons: ['leaf','sun','moon','star','gem','palette','music','heart','waves','coffee','sparkles','compass','cloud','map','navigation','layers','bookmark','gift','award','trophy','bell','calendar','clock','home','search','eye','camera','key','globe','link'],
    colIcons:  ['leaf','refresh-cw','cloud','check-circle','calendar','pause','star','map-pin','x-circle','sparkles'],
  },
  {
    id: 'brutalist',
    name: 'Vaporwave',
    desc: 'Retro neon',
    swatches: ['#01CDFE','#1A1A2E','#0F0F1A','#FF71CE'],
    taskIcons: ['cpu','zap','rocket','shield','database','server','wifi','code','terminal','wand-2','layers','puzzle','target','award','star','sparkles','flame','compass','navigation','activity','trending-up','globe','link','eye','search','lock','key','lightbulb','refresh-cw','alert-triangle'],
    colIcons:  ['zap','cpu','refresh-cw','check-circle','calendar','pause','target','sparkles','x-circle','star'],
  },
];

const TIMEZONES = [
  'America/New_York','America/Chicago','America/Denver',
  'America/Los_Angeles','America/Anchorage','Pacific/Honolulu',
  'America/Toronto','America/Vancouver','America/Mexico_City',
  'Europe/London','Europe/Paris','Europe/Berlin','Europe/Madrid',
  'Europe/Rome','Asia/Tokyo','Asia/Shanghai','Asia/Kolkata',
  'Australia/Sydney','Pacific/Auckland'
];

// ---- DEFAULT DATA ----
function makeDefaultData() {
  return {
    settings: {
      companyName: 'Storage KanBan',
      logo: null,
      background: null,
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || 'America/New_York',
      theme: 'light',
      taskIcons: [...DEFAULT_TASK_ICONS],
      colIcons:  [...DEFAULT_COL_ICONS],
      tags: [
        { id: uid(), name: 'General',     color: '#3B82F6' },
        { id: uid(), name: 'Maintenance', color: '#22C55E' },
        { id: uid(), name: 'Inspection',  color: '#8B5CF6' },
        { id: uid(), name: 'Urgent',      color: '#EF4444' },
      ],
      users: [
        { id: uid(), name: 'Not Assigned', color: '#94A3B8' },
      ],
      license: { key: null, status: 'none', email: null, activatedAt: null },
      gbpBusinessId: '',
      reportsEnabled: false,
      uiTheme: 'default',
    },
    boards: [
      {
        id: uid(),
        name: 'Main Board',
        columns: [
          { id: uid(), name: 'To Do',       icon: '👇', tasks: [] },
          { id: uid(), name: 'In Progress',  icon: '⚡', tasks: [] },
          { id: uid(), name: 'Due Today',    icon: '📅', tasks: [] },
          { id: uid(), name: 'Done',         icon: '✅', tasks: [] },
        ],
      },
    ],
    currentBoardId: null,
    nextTaskNum: 1,
    log: [],
  };
}

// ---- STATE ----
let S = null; // main data
let currentUserId = localStorage.getItem('kb_currentUserId') || null;
let notesViewedAt = JSON.parse(localStorage.getItem('kb_notesViewed') || '{}');
let expandedTasks = new Set();

// ---- UTILITIES ----
function uid() {
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
}

function padNum(n) { return String(n).padStart(4, '0'); }

function fmtDate(isoDate) {
  if (!isoDate) return '';
  const d = new Date(isoDate + 'T00:00:00');
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function fmtDateTime(isoStr) {
  if (!isoStr) return '';
  const d = new Date(isoStr);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    + ' ' + d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
}

function isOverdue(isoDate) {
  if (!isoDate) return false;
  return new Date(isoDate + 'T23:59:59') < new Date();
}

function isDueToday(isoDate) {
  if (!isoDate) return false;
  const today = new Date();
  const due = new Date(isoDate);
  return due.getFullYear() === today.getFullYear()
    && due.getMonth() === today.getMonth()
    && due.getDate() === today.getDate();
}

function stripHtml(html) {
  const d = document.createElement('div');
  d.innerHTML = html || '';
  return d.textContent.trim();
}

function getDescPreview(task) {
  const html = task.description?.html || '';
  const checklist = task.description?.checklist || [];
  const text = stripHtml(html);
  if (text) return text.split('\n')[0].slice(0, 90);
  if (checklist.length) {
    const sym = checklist[0].checked ? '☑' : '☐';
    return sym + ' ' + checklist[0].text;
  }
  return '';
}

function getUser(id) {
  return S.settings.users.find(u => u.id === id) || { name: 'Unknown', color: '#94A3B8' };
}

function getTag(id) {
  return S.settings.tags.find(t => t.id === id) || null;
}

function currentBoard() {
  return S.boards.find(b => b.id === S.currentBoardId) || S.boards[0];
}

function findTaskInBoard(taskId) {
  const board = currentBoard();
  for (const col of board.columns) {
    const idx = col.tasks.findIndex(t => t.id === taskId);
    if (idx !== -1) return { col, task: col.tasks[idx], idx };
  }
  return null;
}

function countUnreadNotes(task) {
  const viewed = notesViewedAt[task.id] || 0;
  return (task.notes || []).filter(n => new Date(n.timestamp).getTime() > viewed).length;
}

function saveNotesViewed(taskId) {
  notesViewedAt[taskId] = Date.now();
  localStorage.setItem('kb_notesViewed', JSON.stringify(notesViewedAt));
}

// ---- STORAGE ----
async function loadData() {
  return new Promise(resolve => {
    chrome.storage.local.get('kanbanData', res => {
      resolve(res.kanbanData || null);
    });
  });
}

async function saveData() {
  return new Promise((resolve, reject) => {
    chrome.storage.local.set({ kanbanData: S }, () => {
      if (chrome.runtime.lastError) {
        reject(chrome.runtime.lastError);
      } else {
        resolve();
      }
    });
  });
}

// ---- THEME ----
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  S.settings.theme = theme;
}

function applyUiTheme(themeId) {
  document.documentElement.setAttribute('data-ui-theme', themeId || 'default');
}

// ---- ICON RENDERING ----
function renderIcon(name, size = 18) {
  const content = (typeof ICONS !== 'undefined') && ICONS[name];
  if (!content) {
    // Fallback: treat as literal text (e.g. legacy emoji still in data)
    return `<span style="font-size:${Math.round(size * 0.9)}px;line-height:1;display:inline-flex;align-items:center">${name || '?'}</span>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;display:inline-block;vertical-align:middle">${content}</svg>`;
}

// ---- ICON MIGRATION (emoji → icon-name) ----
function migrateIconValue(val) {
  if (!val) return 'circle';
  if (/^[a-z][a-z0-9-]*$/.test(val)) return val; // already an icon name
  return EMOJI_TO_ICON[val] || 'circle';
}

function migrateIconsInData(data) {
  if (data.settings.taskIcons) data.settings.taskIcons = data.settings.taskIcons.map(migrateIconValue);
  if (data.settings.colIcons)  data.settings.colIcons  = data.settings.colIcons.map(migrateIconValue);
  if (data.boards) {
    data.boards.forEach(board => {
      (board.columns || []).forEach(col => {
        col.icon = migrateIconValue(col.icon);
        (col.tasks || []).forEach(task => { task.icon = migrateIconValue(task.icon); });
      });
    });
  }
  if (data.log) {
    data.log.forEach(entry => { if (entry.task) entry.task.icon = migrateIconValue(entry.task.icon); });
  }
}

function applyBackground(dataUrl) {
  const el = document.getElementById('board-area');
  if (!el) return;
  if (dataUrl) {
    el.style.backgroundImage = `url(${dataUrl})`;
    el.style.backgroundSize = 'cover';
    el.style.backgroundPosition = 'center';
    el.style.backgroundAttachment = 'fixed';
  } else {
    el.style.backgroundImage = '';
    el.style.backgroundSize = '';
    el.style.backgroundPosition = '';
    el.style.backgroundAttachment = '';
  }
}

function compressImage(file, maxPx, quality, callback) {
  const reader = new FileReader();
  reader.onload = e => {
    const img = new Image();
    img.onload = () => {
      let w = img.width, h = img.height;
      if (w > maxPx || h > maxPx) {
        if (w >= h) { h = Math.round(h * maxPx / w); w = maxPx; }
        else        { w = Math.round(w * maxPx / h); h = maxPx; }
      }
      const canvas = document.createElement('canvas');
      canvas.width = w; canvas.height = h;
      canvas.getContext('2d').drawImage(img, 0, 0, w, h);
      callback(canvas.toDataURL('image/jpeg', quality));
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

// ---- ALARM HELPERS ----
function scheduleAlarm(task) {
  chrome.runtime.sendMessage({
    type: 'SCHEDULE_ALARM',
    taskId: task.id,
    dueDate: task.dueDate,
    alarmOn: task.alarm,
  });
}

// ---- LICENSE ACTIVATION ----
async function activateLicense(key) {
  try {
    const resp = await fetch(
      `https://payhip.com/api/v2/license/verify?license_key=${encodeURIComponent(key)}`,
      { headers: { 'product-secret-key': PAYHIP_SECRET } }
    );
    const json = await resp.json();
    if (json.data?.enabled) {
      S.settings.license = {
        key, status: 'active',
        email: json.data.buyer_email,
        activatedAt: new Date().toISOString()
      };
      await saveData();
      renderSettingsBody();
      alert(`✅ Pro activated! Welcome, ${json.data.buyer_email}`);
    } else {
      S.settings.license.status = 'invalid';
      alert('❌ Invalid or disabled license key.');
    }
  } catch (e) {
    alert('Could not reach the license server. Check your connection.');
  }
}

/* ============================================================
   HEADER
   ============================================================ */
function renderHeader() {
  // Company name
  const nameDisplay = document.getElementById('company-name-display');
  const nameInput = document.getElementById('company-name-input');
  nameDisplay.textContent = S.settings.companyName;
  nameInput.value = S.settings.companyName;

  // Logo
  if (S.settings.logo) {
    document.getElementById('company-logo').src = S.settings.logo;
    document.getElementById('company-logo').style.display = 'block';
    document.getElementById('logo-placeholder').style.display = 'none';
  } else {
    document.getElementById('company-logo').style.display = 'none';
    document.getElementById('logo-placeholder').style.display = '';
  }

  // Board tabs
  renderBoardTabs();

  // Current user
  renderCurrentUser();
}

function renderBoardTabs() {
  const container = document.getElementById('board-tabs');
  container.innerHTML = '';
  for (const board of S.boards) {
    const tab = document.createElement('button');
    tab.className = 'board-tab' + (board.id === S.currentBoardId ? ' active' : '');
    tab.textContent = board.name;
    tab.dataset.boardId = board.id;
    tab.addEventListener('click', () => {
      S.currentBoardId = board.id;
      saveData();
      renderHeader();
      renderBoard();
    });
    container.appendChild(tab);
  }
}

function renderCurrentUser() {
  const wrap = document.getElementById('current-user-wrap');
  const dot = document.getElementById('current-user-dot');
  const nameEl = document.getElementById('current-user-name');
  const dropdown = document.getElementById('user-dropdown');

  const user = S.settings.users.find(u => u.id === currentUserId);
  if (user) {
    dot.style.background = user.color;
    nameEl.textContent = user.name;
  } else {
    dot.style.background = '#94A3B8';
    nameEl.textContent = 'Select User';
  }

  // Build dropdown
  dropdown.innerHTML = '';
  for (const u of S.settings.users) {
    const item = document.createElement('div');
    item.className = 'dropdown-item' + (u.id === currentUserId ? ' active' : '');
    item.innerHTML = `<span class="user-dot" style="background:${u.color}"></span>${esc(u.name)}`;
    item.addEventListener('click', e => {
      e.stopPropagation();
      currentUserId = u.id;
      localStorage.setItem('kb_currentUserId', u.id);
      dropdown.classList.add('hidden');
      renderCurrentUser();
    });
    dropdown.appendChild(item);
  }
}

/* ============================================================
   BOARD & COLUMNS
   ============================================================ */
function renderBoard() {
  const container = document.getElementById('board-columns');
  container.innerHTML = '';
  const board = currentBoard();
  if (!board) return;

  for (let i = 0; i < board.columns.length; i++) {
    container.appendChild(renderColumn(board.columns[i], i === board.columns.length - 1));
  }
}

function renderColumn(col, isLast = false) {
  const el = document.createElement('div');
  el.className = 'column';
  el.dataset.colId = col.id;

  el.innerHTML = `
    <div class="col-header">
      <span class="col-icon">${renderIcon(col.icon || 'clipboard', 18)}</span>
      <span class="col-title">${esc(col.name)}</span>
      <span class="col-count">${col.tasks.length}</span>
      ${isLast && col.tasks.length > 0 ? `<button class="col-complete-all-btn" data-complete-all="${col.id}" title="Complete all tasks">✅</button>` : ''}
      <button class="col-quick-add-btn" data-add-task="${col.id}" title="Add task">+</button>
      <button class="col-menu-btn" data-col-menu="${col.id}" title="Column options">⋯</button>
    </div>
    <div class="col-tasks" id="tasks-${col.id}"></div>
    <button class="col-add-btn" data-add-task="${col.id}">
      <span>＋</span> Add Task
    </button>
  `;

  const tasksEl = el.querySelector(`#tasks-${col.id}`);

  if (col.tasks.length === 0) {
    tasksEl.innerHTML = '<div class="col-empty"><span class="empty-icon">📭</span>No tasks yet</div>';
  } else {
    for (const task of col.tasks) {
      tasksEl.appendChild(renderTaskCard(task, col.id));
    }
  }

  let dropTargetIndex = -1;

  function getDropIndex(clientY) {
    const cards = [...tasksEl.querySelectorAll('.task-card:not(.dragging)')];
    for (let i = 0; i < cards.length; i++) {
      const rect = cards[i].getBoundingClientRect();
      if (clientY < rect.top + rect.height / 2) return i;
    }
    return cards.length;
  }

  function showDropIndicator(index) {
    tasksEl.querySelectorAll('.drop-indicator').forEach(d => d.remove());
    const indicator = document.createElement('div');
    indicator.className = 'drop-indicator';
    const cards = [...tasksEl.querySelectorAll('.task-card:not(.dragging)')];
    if (index >= cards.length) {
      tasksEl.appendChild(indicator);
    } else {
      tasksEl.insertBefore(indicator, cards[index]);
    }
  }

  el.addEventListener('dragover', e => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    el.classList.add('drag-over');
    dropTargetIndex = getDropIndex(e.clientY);
    showDropIndicator(dropTargetIndex);
  });
  el.addEventListener('dragleave', e => {
    if (!el.contains(e.relatedTarget)) {
      el.classList.remove('drag-over');
      tasksEl.querySelectorAll('.drop-indicator').forEach(d => d.remove());
      dropTargetIndex = -1;
    }
  });
  el.addEventListener('drop', e => {
    e.preventDefault();
    el.classList.remove('drag-over');
    tasksEl.querySelectorAll('.drop-indicator').forEach(d => d.remove());
    try {
      const { taskId, fromColId } = JSON.parse(e.dataTransfer.getData('text/plain'));
      if (fromColId === col.id) {
        reorderTask(taskId, col.id, dropTargetIndex);
      } else {
        moveTask(taskId, col.id, dropTargetIndex);
      }
    } catch {}
    dropTargetIndex = -1;
  });

  return el;
}

/* ============================================================
   TASK CARD
   ============================================================ */
function renderTaskCard(task, colId) {
  const card = document.createElement('div');
  card.className = `task-card pri-${task.priority || 'whenever'} fade-in`;
  card.dataset.taskId = task.id;
  card.dataset.colId = colId;

  const tag = getTag(task.tagId);
  const user = getUser(task.userId);
  const unread = countUnreadNotes(task);
  const totalNotes = (task.notes || []).length;
  const preview = getDescPreview(task);
  const isExpanded = expandedTasks.has(task.id);

  // Due date classes
  let dueClass = '';
  let dueIcon = '📅';
  if (task.dueDate) {
    if (isOverdue(task.dueDate)) { dueClass = 'overdue'; dueIcon = '⚠️'; }
    else if (isDueToday(task.dueDate)) { dueClass = 'due-today'; dueIcon = '🔴'; }
  }

  const notesBadge = totalNotes > 0
    ? `<span class="notes-badge ${unread > 0 ? 'has-unread' : ''}">
        📝 ${totalNotes}
      </span>`
    : '';

  const tagHtml = tag
    ? `<span class="task-tag" style="background:${esc(tag.color)}">${esc(tag.name)}</span>`
    : '';

  const dueHtml = task.dueDate
    ? `<span class="task-due ${dueClass}">${dueIcon} ${fmtDate(task.dueDate)}</span>`
    : '';

  const alarmHtml = task.alarm && task.dueDate
    ? `<span class="task-alarm" title="Alarm set">🔔</span>`
    : '';

  const unitHtml = task.unitNumber
    ? `<span class="task-unit">${esc(task.unitNumber)}</span>`
    : '';

  card.innerHTML = `
    <div class="task-main">
      <div class="task-line1">
        <span class="task-icon">${renderIcon(task.icon || 'clipboard', 16)}</span>
        <span class="task-title" title="${esc(task.title)}">${esc(task.title)}</span>
        ${unitHtml}
        ${notesBadge}
      </div>
      <div class="task-line2">
        ${tagHtml}
        ${dueHtml}
        ${alarmHtml}
        <span class="task-user">
          <span class="task-user-dot" style="background:${esc(user.color)}"></span>
          ${esc(user.name)}
        </span>
      </div>
      <div class="task-line3">
        <span class="task-preview">${esc(preview)}</span>
        <button class="task-expand-btn ${isExpanded ? 'open' : ''}" data-expand="${task.id}" title="${isExpanded ? 'Collapse' : 'Expand'}">▼</button>
      </div>
    </div>
    <div class="task-expanded ${isExpanded ? 'visible' : ''}" id="expanded-${task.id}">
      ${buildExpandedContent(task, colId)}
    </div>
  `;

  const mainEl = card.querySelector('.task-main');
  mainEl.setAttribute('draggable', 'true');
  mainEl.addEventListener('dragstart', e => {
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', JSON.stringify({ taskId: task.id, fromColId: colId }));
    card.classList.add('dragging');
  });
  mainEl.addEventListener('dragend', () => {
    card.classList.remove('dragging');
    document.querySelectorAll('.column.drag-over').forEach(c => c.classList.remove('drag-over'));
    document.querySelectorAll('.drop-indicator').forEach(d => d.remove());
  });

  return card;
}

function buildExpandedContent(task, colId) {
  const html = task.description?.html || '';
  const checklist = task.description?.checklist || [];
  const board = currentBoard();
  const otherCols = board.columns.filter(c => c.id !== colId);

  let descSection = '';
  if (html.trim()) {
    descSection += `<div class="task-desc-view">${sanitizeHtml(html)}</div>`;
  }
  if (checklist.length > 0) {
    const items = checklist.map(ci => `
      <div class="chk-view-item" data-chk-toggle="${ci.id}" data-task-id="${task.id}">
        <button class="chk-box-btn">${ci.checked ? '☑' : '☐'}</button>
        <span class="chk-item-text ${ci.checked ? 'done' : ''}">${esc(ci.text)}</span>
      </div>
    `).join('');
    descSection += `<div class="checklist-view">${items}</div>`;
  }

  const moveOptions = otherCols.map(c =>
    `<option value="${esc(c.id)}">${esc(c.icon || '')} ${esc(c.name)}</option>`
  ).join('');
  const moveRow = otherCols.length > 0 ? `
    <div class="move-col-row">
      <span>Move to:</span>
      <select id="move-col-${task.id}">
        <option value="">— select column —</option>
        ${moveOptions}
      </select>
      <button class="btn btn-ghost" style="padding:4px 10px;font-size:12px" data-move-task="${task.id}">Move</button>
    </div>
  ` : '';

  const notes = (task.notes || []);
  const notesHtml = notes.map(n => {
    const u = getUser(n.userId);
    return `
      <div class="note-item">
        <div class="note-meta">
          <span class="note-user-dot" style="background:${esc(u.color)}"></span>
          <span class="note-author">${esc(u.name)}</span>
          <span class="note-time">${fmtDateTime(n.timestamp)}</span>
        </div>
        <div class="note-text">${esc(n.text)}</div>
      </div>
    `;
  }).join('');

  return `
    ${descSection || '<p style="font-size:12px;color:var(--subtext);padding:4px 0">No description.</p>'}
    ${moveRow}
    <div class="task-actions">
      <button class="btn-task-action complete" data-complete-task="${task.id}">✅ Complete</button>
      <button class="btn-task-action" data-edit-task="${task.id}">✏️ Edit</button>
      <button class="btn-task-action danger" data-delete-task="${task.id}">🗑 Delete</button>
    </div>
    <div class="notes-section">
      <div class="notes-header">
        <h4>Notes (${notes.length})</h4>
        <button class="btn-add-note" data-add-note="${task.id}" title="Add note">＋</button>
      </div>
      <div class="notes-list" id="notes-list-${task.id}">${notesHtml}</div>
      <div id="note-form-${task.id}" style="display:none">
        <div class="note-add-form">
          <textarea placeholder="Add a note..." rows="2" id="note-text-${task.id}"></textarea>
          <button class="btn-submit-note" data-submit-note="${task.id}">Post</button>
        </div>
      </div>
    </div>
  `;
}

function sanitizeHtml(html) {
  // Allow basic formatting tags only
  const allowed = ['b','strong','em','i','u','p','br','ul','ol','li','span'];
  const div = document.createElement('div');
  div.innerHTML = html;
  function clean(node) {
    const children = Array.from(node.childNodes);
    for (const child of children) {
      if (child.nodeType === 8) { child.remove(); continue; }
      if (child.nodeType === 1) {
        const tag = child.tagName.toLowerCase();
        if (!allowed.includes(tag)) {
          const frag = document.createDocumentFragment();
          Array.from(child.childNodes).forEach(c => frag.appendChild(c.cloneNode(true)));
          child.replaceWith(frag);
        } else {
          // Remove all attributes except style (limited)
          Array.from(child.attributes).forEach(a => {
            if (a.name !== 'style') child.removeAttribute(a.name);
          });
          clean(child);
        }
      }
    }
  }
  clean(div);
  return div.innerHTML;
}

function esc(str) {
  if (str == null) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/* ============================================================
   EXPAND / COLLAPSE TASKS
   ============================================================ */
function toggleExpand(taskId) {
  const expandedEl = document.getElementById(`expanded-${taskId}`);
  const btn = document.querySelector(`[data-expand="${taskId}"]`);
  if (!expandedEl) return;

  if (expandedTasks.has(taskId)) {
    expandedTasks.delete(taskId);
    expandedEl.classList.remove('visible');
    if (btn) btn.classList.remove('open');
  } else {
    expandedTasks.add(taskId);
    expandedEl.classList.add('visible');
    if (btn) btn.classList.add('open');
    saveNotesViewed(taskId);
    // Refresh badge
    refreshNotesBadge(taskId);
  }
}

function refreshNotesBadge(taskId) {
  const found = findTaskInBoard(taskId);
  if (!found) return;
  const badge = document.querySelector(`[data-task-id="${taskId}"] .notes-badge`);
  // Re-render just the badge
  const card = document.querySelector(`.task-card[data-task-id="${taskId}"]`);
  if (!card) return;
  const unread = countUnreadNotes(found.task);
  const total = (found.task.notes || []).length;
  const oldBadge = card.querySelector('.notes-badge');
  if (total === 0) { if (oldBadge) oldBadge.remove(); return; }
  if (oldBadge) {
    oldBadge.className = 'notes-badge' + (unread > 0 ? ' has-unread' : '');
    oldBadge.innerHTML = `📝 ${total}`;
  }
}

/* ============================================================
   CREATE / EDIT TASK MODAL
   ============================================================ */
let modalState = {
  mode: 'create', // 'create' | 'edit'
  colId: null,
  taskId: null,
  icon: DEFAULT_TASK_ICONS[0],
  priority: 'med',
  checklist: [],
};

function openCreateModal(colId) {
  modalState = {
    mode: 'create',
    colId,
    taskId: null,
    icon: DEFAULT_TASK_ICONS[0],
    priority: 'med',
    checklist: [],
  };
  showTaskModal({ title: '', unitNumber: '', tagId: '', dueDate: '', alarm: false, description: { html: '', checklist: [] }, userId: currentUserId || '' });
}

function openEditModal(taskId) {
  const found = findTaskInBoard(taskId);
  if (!found) return;
  modalState = {
    mode: 'edit',
    colId: found.col.id,
    taskId,
    icon: found.task.icon || DEFAULT_TASK_ICONS[0],
    priority: found.task.priority || 'med',
    checklist: JSON.parse(JSON.stringify(found.task.description?.checklist || [])),
  };
  showTaskModal(found.task);
}

function showTaskModal(task) {
  document.getElementById('task-modal-overlay').classList.remove('hidden');
  document.getElementById('task-modal').classList.remove('hidden');
  document.getElementById('modal-title').textContent = modalState.mode === 'create' ? 'Create Task' : 'Edit Task';

  const body = document.getElementById('modal-body');
  body.innerHTML = buildModalBody(task);

  // Attach editor events
  initEditor();

  // Priority selection
  body.querySelectorAll('.priority-opt').forEach(opt => {
    opt.addEventListener('click', () => {
      body.querySelectorAll('.priority-opt').forEach(o => o.classList.remove('selected'));
      opt.classList.add('selected');
      modalState.priority = opt.dataset.priority;
    });
  });

  // Icon selection
  body.querySelectorAll('.icon-opt').forEach(opt => {
    opt.addEventListener('click', () => {
      body.querySelectorAll('.icon-opt').forEach(o => o.classList.remove('selected'));
      opt.classList.add('selected');
      modalState.icon = opt.dataset.icon;
    });
  });

  // Add checklist item
  body.querySelector('#btn-add-chk')?.addEventListener('click', addChecklistRow);

  // Remove checklist item (delegated inside modal body)
  body.addEventListener('click', e => {
    const removeChk = e.target.closest('[data-remove-chk]');
    if (removeChk) {
      const id = removeChk.dataset.removeChk;
      const row = removeChk.closest('.checklist-item-row');
      if (row) row.remove();
      const idx = modalState.checklist.findIndex(c => c.id === id);
      if (idx !== -1) modalState.checklist.splice(idx, 1);
    }
  });

  // Alarm toggle — show pro gate if locked
  if (!isPro()) {
    body.querySelector('.toggle-row')?.addEventListener('click', () => {
      showProGate('Due date alarms are a Pro feature.');
    });
  }

  // Save / Cancel
  document.getElementById('modal-save-btn').addEventListener('click', saveTask);
  document.getElementById('modal-cancel-btn').addEventListener('click', closeModal);
}

function buildModalBody(task) {
  const tags = S.settings.tags;
  const users = S.settings.users;
  const icons = S.settings.taskIcons;

  const priorityHtml = Object.entries(PRIORITY_CONFIG).map(([key, cfg]) => `
    <div class="priority-opt pri-${key} ${modalState.priority === key ? 'selected' : ''}" data-priority="${key}" style="--pri:${cfg.color}">
      <span class="priority-dot"></span>${cfg.label}
    </div>
  `).join('');

  const iconHtml = icons.map((ic, idx) => {
    const locked = !isPro() && idx >= PRO_ICON_LIMIT;
    return `<div class="icon-opt ${modalState.icon === ic ? 'selected' : ''} ${locked ? 'locked' : ''}" data-icon="${esc(ic)}" title="${esc(ic)}">${renderIcon(ic, 20)}</div>`;
  }).join('');

  const tagOptions = tags.map(t =>
    `<option value="${t.id}" ${task.tagId === t.id ? 'selected' : ''}>${esc(t.name)}</option>`
  ).join('');

  const userOptions = users.map(u =>
    `<option value="${u.id}" ${task.userId === u.id ? 'selected' : ''}>${esc(u.name)}</option>`
  ).join('');

  const chkHtml = modalState.checklist.map((ci, i) => buildChkRow(ci, i)).join('');

  return `
    <!-- Icon -->
    <div class="form-row">
      <label class="form-label">Icon</label>
      <div class="icon-picker">${iconHtml}</div>
      ${!isPro() ? `<p style="font-size:11px;color:var(--subtext);margin-top:4px">Free plan: 5 icons. Upgrade to Pro for all.</p>` : ''}
    </div>
    <!-- Title & Unit# -->
    <div class="form-row-split">
      <div>
        <label class="form-label">Title *</label>
        <input type="text" id="f-title" value="${esc(task.title)}" placeholder="Task title..." maxlength="80">
      </div>
      <div>
        <label class="form-label">Unit # <span style="font-weight:400;text-transform:none;letter-spacing:0">(e.g. #0506)</span></label>
        <input type="text" id="f-unit" value="${esc(task.unitNumber || '')}" placeholder="#0000">
      </div>
    </div>
    <!-- Priority -->
    <div class="form-row">
      <label class="form-label">Priority</label>
      <div class="priority-picker">${priorityHtml}</div>
    </div>
    <!-- Tag & User -->
    <div class="form-row-split">
      <div>
        <label class="form-label">Tag</label>
        <select id="f-tag">
          <option value="">— None —</option>
          ${tagOptions}
        </select>
      </div>
      <div>
        <label class="form-label">Assigned To</label>
        <select id="f-user">
          <option value="">— Unassigned —</option>
          ${userOptions}
        </select>
      </div>
    </div>
    <!-- Due Date & Alarm -->
    <div class="form-row-split">
      <div>
        <label class="form-label">Due Date</label>
        <input type="date" id="f-due" value="${esc(task.dueDate || '')}">
      </div>
      <div>
        <label class="form-label">&nbsp;</label>
        <div class="toggle-row" style="border:1px solid var(--border);border-radius:6px;padding:8px 12px;margin-top:0${!isPro() ? ';opacity:0.6' : ''}">
          <span class="toggle-label">🔔 Alarm${!isPro() ? ' <span class="pro-lock">PRO</span>' : ''}</span>
          <label class="toggle" ${!isPro() ? 'title="Alarms are a Pro feature"' : ''}>
            <input type="checkbox" id="f-alarm" ${task.alarm && isPro() ? 'checked' : ''} ${!isPro() ? 'disabled' : ''}>
            <span class="toggle-slider"></span>
          </label>
        </div>
      </div>
    </div>
    <!-- Description -->
    <div class="form-row">
      <label class="form-label">Description</label>
      <div class="editor-wrap">
        <div class="editor-toolbar">
          <button class="editor-btn" data-cmd="bold"><b>B</b></button>
          <button class="editor-btn" data-cmd="italic"><i>I</i></button>
          <button class="editor-btn" data-cmd="underline"><u>U</u></button>
          <button class="editor-btn" data-cmd="insertUnorderedList">• List</button>
          <button class="editor-btn" data-cmd="insertOrderedList">1. List</button>
        </div>
        <div class="editor-content" id="f-desc" contenteditable="true"
          data-placeholder="Add a description...">${sanitizeHtml(task.description?.html || '')}</div>
      </div>
    </div>
    <!-- Checklist -->
    <div class="form-row">
      <label class="form-label">Checklist</label>
      <div class="checklist-builder" id="chk-builder">${chkHtml}</div>
      <button class="btn-add-chk" id="btn-add-chk">＋ Add Checklist Item</button>
    </div>
    <!-- Footer -->
    <div class="modal-footer" style="margin: 0 -20px -20px; border-top: 1px solid var(--border); padding: 14px 20px;">
      <button class="btn btn-ghost" id="modal-cancel-btn">Cancel</button>
      <button class="btn btn-primary" id="modal-save-btn">
        ${modalState.mode === 'create' ? 'Create Task' : 'Save Changes'}
      </button>
    </div>
  `;
}

function buildChkRow(ci, i) {
  return `
    <div class="checklist-item-row" data-chk-id="${esc(ci.id)}">
      <input type="text" class="chk-text-input" value="${esc(ci.text)}" placeholder="Checklist item...">
      <button class="btn-remove-chk" data-remove-chk="${esc(ci.id)}">✕</button>
    </div>
  `;
}

function addChecklistRow() {
  const ci = { id: uid(), text: '', checked: false };
  modalState.checklist.push(ci);
  const builder = document.getElementById('chk-builder');
  const row = document.createElement('div');
  row.innerHTML = buildChkRow(ci, modalState.checklist.length - 1);
  builder.appendChild(row.firstElementChild);
  row.querySelector('.chk-text-input')?.focus();
}

function initEditor() {
  const toolbar = document.querySelector('.editor-toolbar');
  const editor = document.getElementById('f-desc');
  if (!toolbar || !editor) return;

  toolbar.querySelectorAll('[data-cmd]').forEach(btn => {
    btn.addEventListener('mousedown', e => {
      e.preventDefault();
      document.execCommand(btn.dataset.cmd, false, null);
      editor.focus();
    });
  });
}

function readChecklistFromDom() {
  const builder = document.getElementById('chk-builder');
  if (!builder) return [];
  const rows = builder.querySelectorAll('.checklist-item-row');
  const result = [];
  rows.forEach(row => {
    const id = row.dataset.chkId;
    const existing = modalState.checklist.find(c => c.id === id);
    const textInput = row.querySelector('.chk-text-input');
    const text = textInput ? textInput.value.trim() : '';
    if (text) {
      result.push({ id, text, checked: existing?.checked || false });
    }
  });
  return result;
}

function saveTask() {
  const title = document.getElementById('f-title')?.value.trim();
  if (!title) {
    document.getElementById('f-title')?.focus();
    document.getElementById('f-title')?.style.setProperty('border-color', '#EF4444');
    return;
  }

  const descHtml = document.getElementById('f-desc')?.innerHTML || '';
  const checklist = readChecklistFromDom();
  const board = currentBoard();

  if (modalState.mode === 'create') {
    const num = padNum(S.nextTaskNum++);
    const unitVal = document.getElementById('f-unit')?.value.trim() || `#${num}`;
    const task = {
      id: uid(),
      icon: modalState.icon,
      title,
      priority: modalState.priority,
      unitNumber: unitVal,
      tagId: document.getElementById('f-tag')?.value || '',
      dueDate: document.getElementById('f-due')?.value || '',
      alarm: document.getElementById('f-alarm')?.checked || false,
      description: { html: descHtml, checklist },
      userId: document.getElementById('f-user')?.value || '',
      notes: [],
      createdAt: new Date().toISOString(),
    };

    const col = board.columns.find(c => c.id === modalState.colId);
    if (col) col.tasks.push(task);
    scheduleAlarm(task);

  } else {
    // Edit
    const found = findTaskInBoard(modalState.taskId);
    if (found) {
      Object.assign(found.task, {
        icon: modalState.icon,
        title,
        priority: modalState.priority,
        unitNumber: document.getElementById('f-unit')?.value.trim() || found.task.unitNumber,
        tagId: document.getElementById('f-tag')?.value || '',
        dueDate: document.getElementById('f-due')?.value || '',
        alarm: document.getElementById('f-alarm')?.checked || false,
        description: { html: descHtml, checklist },
        userId: document.getElementById('f-user')?.value || '',
      });
      scheduleAlarm(found.task);
    }
  }

  saveData().then(() => {
    closeModal();
    renderBoard();
  });
}

function closeModal() {
  document.getElementById('task-modal-overlay').classList.add('hidden');
  document.getElementById('task-modal').classList.add('hidden');
}

/* ============================================================
   TASK LOG
   ============================================================ */
function logTask(task, colId, action) {
  const board = currentBoard();
  const col = board.columns.find(c => c.id === colId);
  const now = new Date().toISOString();
  S.log.unshift({
    id: uid(),
    action,
    task: JSON.parse(JSON.stringify(task)), // deep snapshot
    boardName: board.name,
    colName: col ? col.name : '',
    completedAt: action === 'completed' ? now : null,
    deletedAt:   action === 'deleted'   ? now : null,
  });
}

function completeTask(taskId) {
  showConfirm('Mark this task as complete? It will be moved to the log.', () => {
    const board = currentBoard();
    for (const col of board.columns) {
      const idx = col.tasks.findIndex(t => t.id === taskId);
      if (idx !== -1) {
        logTask(col.tasks[idx], col.id, 'completed');
        col.tasks.splice(idx, 1);
        expandedTasks.delete(taskId);
        break;
      }
    }
    saveData().then(() => renderBoard());
  }, 'Complete');
}

function completeAllTasks(colId) {
  const board = currentBoard();
  const col = board.columns.find(c => c.id === colId);
  if (!col || col.tasks.length === 0) return;
  const count = col.tasks.length;
  showConfirm(
    `Complete all ${count} task${count !== 1 ? 's' : ''} in "${col.name}"? They will be moved to the log.`,
    () => {
      for (const task of [...col.tasks]) {
        logTask(task, colId, 'completed');
        expandedTasks.delete(task.id);
      }
      col.tasks = [];
      saveData().then(() => renderBoard());
    },
    'Complete All'
  );
}

/* ============================================================
   DELETE TASK
   ============================================================ */
function confirmDeleteTask(taskId) {
  showConfirm('Delete this task? This cannot be undone.', () => {
    const board = currentBoard();
    for (const col of board.columns) {
      const idx = col.tasks.findIndex(t => t.id === taskId);
      if (idx !== -1) {
        logTask(col.tasks[idx], col.id, 'deleted');
        col.tasks.splice(idx, 1);
        expandedTasks.delete(taskId);
        break;
      }
    }
    saveData().then(() => renderBoard());
  });
}

function showConfirm(message, onYes, yesLabel) {
  document.getElementById('confirm-overlay').classList.remove('hidden');
  document.getElementById('confirm-dialog').classList.remove('hidden');
  document.getElementById('confirm-message').textContent = message;

  const yesBtn = document.getElementById('confirm-yes');
  yesBtn.textContent = yesLabel || 'Delete';
  const noBtn = document.getElementById('confirm-no');

  const cleanup = () => {
    document.getElementById('confirm-overlay').classList.add('hidden');
    document.getElementById('confirm-dialog').classList.add('hidden');
    yesBtn.replaceWith(yesBtn.cloneNode(true));
    noBtn.replaceWith(noBtn.cloneNode(true));
  };

  document.getElementById('confirm-yes').addEventListener('click', () => { cleanup(); onYes(); });
  document.getElementById('confirm-no').addEventListener('click', cleanup);
  document.getElementById('confirm-overlay').addEventListener('click', cleanup, { once: true });
}

function showProGate(message) {
  const overlay = document.getElementById('pro-gate-overlay');
  const dialog = document.getElementById('pro-gate-dialog');
  const msgEl = document.getElementById('pro-gate-message');
  const upgradeBtn = document.getElementById('pro-gate-upgrade');
  const laterBtn = document.getElementById('pro-gate-later');

  msgEl.textContent = message;
  upgradeBtn.href = 'https://payhip.com/b/3Zc2N'; // replace before shipping
  overlay.classList.remove('hidden');
  dialog.classList.remove('hidden');

  const close = () => {
    overlay.classList.add('hidden');
    dialog.classList.add('hidden');
    laterBtn.replaceWith(laterBtn.cloneNode(true));
    overlay.replaceWith(overlay.cloneNode(true));
  };

  document.getElementById('pro-gate-later').addEventListener('click', close, { once: true });
  document.getElementById('pro-gate-overlay').addEventListener('click', close, { once: true });
}

/* ============================================================
   MOVE TASK BETWEEN COLUMNS
   ============================================================ */
function reorderTask(taskId, colId, toIndex) {
  const board = currentBoard();
  const col = board.columns.find(c => c.id === colId);
  if (!col) return;
  const fromIndex = col.tasks.findIndex(t => t.id === taskId);
  if (fromIndex === -1) return;
  const [task] = col.tasks.splice(fromIndex, 1);
  const insertAt = toIndex > fromIndex ? toIndex - 1 : toIndex;
  col.tasks.splice(Math.max(0, insertAt), 0, task);
  saveData().then(() => renderBoard());
}

function moveTask(taskId, toColId, toIndex) {
  const board = currentBoard();
  let task = null;

  for (const col of board.columns) {
    const idx = col.tasks.findIndex(t => t.id === taskId);
    if (idx !== -1) {
      task = col.tasks.splice(idx, 1)[0];
      break;
    }
  }

  if (task) {
    const toCol = board.columns.find(c => c.id === toColId);
    if (toCol) {
      if (toIndex !== undefined && toIndex >= 0 && toIndex <= toCol.tasks.length) {
        toCol.tasks.splice(toIndex, 0, task);
      } else {
        toCol.tasks.push(task);
      }
    }
    expandedTasks.delete(taskId);
    saveData().then(() => renderBoard());
  }
}

/* ============================================================
   NOTES
   ============================================================ */
function toggleNoteForm(taskId) {
  const form = document.getElementById(`note-form-${taskId}`);
  if (!form) return;
  const visible = form.style.display !== 'none';
  form.style.display = visible ? 'none' : 'block';
  if (!visible) document.getElementById(`note-text-${taskId}`)?.focus();
}

function submitNote(taskId) {
  const textarea = document.getElementById(`note-text-${taskId}`);
  if (!textarea) return;
  const text = textarea.value.trim();
  if (!text) return;

  const found = findTaskInBoard(taskId);
  if (!found) return;

  const note = {
    id: uid(),
    text,
    timestamp: new Date().toISOString(),
    userId: currentUserId || (S.settings.users[0]?.id || ''),
  };

  found.task.notes = found.task.notes || [];
  found.task.notes.push(note);
  saveNotesViewed(taskId);

  saveData().then(() => {
    // Re-render expanded content in place
    const expanded = document.getElementById(`expanded-${taskId}`);
    if (expanded) {
      expanded.innerHTML = buildExpandedContent(found.task, found.col.id);
      expanded.classList.add('visible');
      expandedTasks.add(taskId);
      // Re-show note form
      const newForm = document.getElementById(`note-form-${taskId}`);
      if (newForm) newForm.style.display = 'none';
    }
    refreshNotesBadge(taskId);
  });
}

/* ============================================================
   CHECKLIST TOGGLE (in task view)
   ============================================================ */
function toggleChecklistItem(taskId, checklistItemId) {
  const found = findTaskInBoard(taskId);
  if (!found) return;

  const ci = (found.task.description?.checklist || []).find(c => c.id === checklistItemId);
  if (!ci) return;
  ci.checked = !ci.checked;

  saveData().then(() => {
    const item = document.querySelector(`[data-chk-toggle="${checklistItemId}"]`);
    if (item) {
      const btn = item.querySelector('.chk-box-btn');
      const txt = item.querySelector('.chk-item-text');
      if (btn) btn.textContent = ci.checked ? '☑' : '☐';
      if (txt) {
        txt.textContent = ci.text;
        txt.className = 'chk-item-text' + (ci.checked ? ' done' : '');
      }
    }
    // Update preview line
    const card = document.querySelector(`.task-card[data-task-id="${taskId}"]`);
    if (card) {
      const preview = card.querySelector('.task-preview');
      if (preview) preview.textContent = getDescPreview(found.task);
    }
  });
}

/* ============================================================
   COLUMN MENU
   ============================================================ */
function openColMenu(colId, btnEl) {
  closeAllDropdowns();
  const col = currentBoard().columns.find(c => c.id === colId);
  if (!col) return;

  const menu = document.createElement('div');
  menu.className = 'dropdown';
  menu.id = 'col-menu-dropdown';
  menu.style.cssText = 'position:fixed;z-index:500;min-width:160px;right:auto';

  menu.innerHTML = `
    <div class="dropdown-item" id="cmi-rename">✏️ Rename</div>
    <div class="dropdown-item" id="cmi-change-icon">📋 Change Icon</div>
    <div class="dropdown-item" style="color:#EF4444" id="cmi-delete">🗑 Delete Column</div>
  `;

  const rect = btnEl.getBoundingClientRect();
  menu.style.top = (rect.bottom + 4) + 'px';
  menu.style.left = Math.min(rect.left, window.innerWidth - 170) + 'px';
  document.body.appendChild(menu);

  menu.querySelector('#cmi-rename').addEventListener('click', () => {
    closeAllDropdowns();
    const newName = prompt('Column name:', col.name);
    if (newName && newName.trim()) {
      col.name = newName.trim();
      saveData().then(() => renderBoard());
    }
  });

  menu.querySelector('#cmi-change-icon').addEventListener('click', () => {
    closeAllDropdowns();
    openIconPicker(col.icon, chosen => {
      col.icon = chosen;
      saveData().then(() => renderBoard());
    });
  });

  menu.querySelector('#cmi-delete').addEventListener('click', () => {
    closeAllDropdowns();
    if (col.tasks.length > 0) {
      showConfirm(`Delete "${col.name}" and its ${col.tasks.length} task(s)?`, () => deleteColumn(colId));
    } else {
      deleteColumn(colId);
    }
  });

  setTimeout(() => document.addEventListener('click', closeAllDropdowns, { once: true }), 10);
}

function deleteColumn(colId) {
  const board = currentBoard();
  const idx = board.columns.findIndex(c => c.id === colId);
  if (idx !== -1) {
    board.columns.splice(idx, 1);
    saveData().then(() => renderBoard());
  }
}

function closeAllDropdowns() {
  document.getElementById('col-menu-dropdown')?.remove();
  const userDrop = document.getElementById('user-dropdown');
  if (userDrop) userDrop.classList.add('hidden');
}

/* ============================================================
   ADD BOARD
   ============================================================ */
function addBoard() {
  if (!isPro() && S.boards.length >= 1) {
    showProGate('Multiple boards are a Pro feature.');
    return;
  }
  const name = prompt('Board name:');
  if (!name?.trim()) return;
  const board = {
    id: uid(),
    name: name.trim(),
    columns: [
      { id: uid(), name: 'To Do', icon: '👇', tasks: [] },
      { id: uid(), name: 'In Progress', icon: '⚡', tasks: [] },
      { id: uid(), name: 'Done', icon: '✅', tasks: [] },
    ],
  };
  S.boards.push(board);
  S.currentBoardId = board.id;
  saveData().then(() => { renderHeader(); renderBoard(); });
}

/* ============================================================
   ICON PICKER (shared modal for column icon selection)
   ============================================================ */
function openIconPicker(currentIcon, onSelect) {
  // Reuse find-biz overlay slot — build a small inline modal
  const overlay = document.getElementById('find-biz-overlay');
  const modal   = document.getElementById('find-biz-modal');
  if (!overlay || !modal) return;

  modal.style.width = '480px';
  overlay.classList.remove('hidden');
  modal.classList.remove('hidden');

  const body = document.getElementById('find-biz-body');
  body.innerHTML = '';

  // Header title swap
  const h2 = modal.querySelector('.modal-header h2');
  if (h2) h2.textContent = '🎨 Choose Icon';

  const searchWrap = document.createElement('div');
  searchWrap.style.cssText = 'margin-bottom:10px';
  const searchInput = document.createElement('input');
  searchInput.type = 'text';
  searchInput.placeholder = 'Search icons…';
  searchInput.style.cssText = 'width:100%;padding:8px 10px;font-size:13px';
  searchWrap.appendChild(searchInput);
  body.appendChild(searchWrap);

  const catContainer = document.createElement('div');
  catContainer.style.cssText = 'max-height:400px;overflow-y:auto';
  body.appendChild(catContainer);

  function renderCats(filter) {
    catContainer.innerHTML = '';
    ICON_CATEGORIES.forEach(cat => {
      const filtered = filter
        ? cat.icons.filter(ic => ic.includes(filter))
        : cat.icons;
      if (!filtered.length) return;

      const catLabel = document.createElement('div');
      catLabel.style.cssText = 'font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:0.5px;color:var(--subtext);margin:8px 0 5px';
      catLabel.textContent = cat.label;
      catContainer.appendChild(catLabel);

      const grid = document.createElement('div');
      grid.style.cssText = 'display:flex;flex-wrap:wrap;gap:5px;margin-bottom:4px';
      filtered.forEach(ic => {
        const btn = document.createElement('div');
        btn.style.cssText = `width:36px;height:36px;border:2px solid ${ic === currentIcon ? 'var(--accent)' : 'var(--border)'};border-radius:var(--radius-sm);display:flex;align-items:center;justify-content:center;cursor:pointer;color:${ic === currentIcon ? 'var(--accent)' : 'var(--text)'};transition:all 0.12s`;
        btn.title = ic;
        btn.innerHTML = renderIcon(ic, 18);
        btn.addEventListener('mouseenter', () => { if (ic !== currentIcon) { btn.style.borderColor = 'var(--accent)'; btn.style.color = 'var(--accent)'; } });
        btn.addEventListener('mouseleave', () => { if (ic !== currentIcon) { btn.style.borderColor = 'var(--border)'; btn.style.color = 'var(--text)'; } });
        btn.addEventListener('click', () => {
          closeFindBusinessModal();
          const h2el = modal.querySelector('.modal-header h2');
          if (h2el) h2el.textContent = '🔍 Find Your Business';
          onSelect(ic);
        });
        grid.appendChild(btn);
      });
      catContainer.appendChild(grid);
    });
  }

  renderCats('');
  searchInput.addEventListener('input', () => renderCats(searchInput.value.trim().toLowerCase()));
  searchInput.focus();

  // Restore header on close
  const origClose = document.getElementById('find-biz-close');
  const closeHandler = () => {
    const h2el = modal.querySelector('.modal-header h2');
    if (h2el) h2el.textContent = '🔍 Find Your Business';
    modal.style.width = '600px';
  };
  origClose.addEventListener('click', closeHandler, { once: true });
  overlay.addEventListener('click', closeHandler, { once: true });
}

/* ============================================================
   SETTINGS PANEL
   ============================================================ */
function openSettings() {
  document.getElementById('settings-overlay').classList.remove('hidden');
  document.getElementById('settings-panel').classList.remove('hidden');
  renderSettingsBody();
}

function closeSettings() {
  document.getElementById('settings-overlay').classList.add('hidden');
  document.getElementById('settings-panel').classList.add('hidden');
}

function renderSettingsBody() {
  const body = document.getElementById('settings-body');
  body.innerHTML = '';

  // -- License --
  const licSection = section('🔑 License');
  const lic = S.settings.license;
  if (lic.status === 'active') {
    const licStatus = document.createElement('p');
    licStatus.style.cssText = 'font-size:13px;margin-bottom:12px';
    licStatus.innerHTML = `Status: <strong>Pro ✅</strong> <span style="color:var(--subtext);font-size:12px">${esc(lic.email || '')}</span>`;
    licSection.appendChild(licStatus);

    const deactivateBtn = document.createElement('button');
    deactivateBtn.className = 'btn btn-ghost';
    deactivateBtn.style.cssText = 'font-size:12px;padding:6px 14px;color:#EF4444;border-color:#EF4444';
    deactivateBtn.textContent = 'Deactivate';
    deactivateBtn.addEventListener('click', () => {
      S.settings.license = { key: null, status: 'none', email: null, activatedAt: null };
      saveData();
      renderSettingsBody();
    });
    licSection.appendChild(deactivateBtn);
  } else {
    const proBox = document.createElement('div');
    proBox.style.cssText = 'border:1px solid var(--border);border-radius:8px;padding:14px 16px;margin-bottom:12px;background:var(--surface-2)';
    proBox.innerHTML = `
      <div style="display:flex;align-items:baseline;gap:8px;margin-bottom:8px">
        <span style="font-size:15px;font-weight:600;color:var(--headline)">$5 Lifetime Pro</span>
        <span style="font-size:11px;color:var(--subtext)">one-time purchase</span>
      </div>
      <ul style="font-size:12px;color:var(--text);line-height:1.8;padding-left:16px;margin-bottom:12px">
        <li>Unlimited boards</li>
        <li>Unlimited users</li>
        <li>All task icons</li>
        <li>Due date alarms &amp; notifications</li>
        <li>Company logo upload</li>
        <li>Board background image</li>
      </ul>
    `;
    const proActions = document.createElement('div');
    proActions.style.cssText = 'display:flex;gap:8px;align-items:center;flex-wrap:wrap';
    const getProBtn = document.createElement('a');
    getProBtn.href = 'https://payhip.com/b/3Zc2N'; // replace before shipping
    getProBtn.target = '_blank';
    getProBtn.className = 'btn btn-primary';
    getProBtn.style.cssText = 'font-size:13px;padding:8px 20px;text-decoration:none';
    getProBtn.textContent = '⚡ Get Pro';
    proActions.appendChild(getProBtn);
    proBox.appendChild(proActions);
    licSection.appendChild(proBox);

    const licLabel = document.createElement('p');
    licLabel.style.cssText = 'font-size:11px;color:var(--subtext);margin-bottom:6px';
    licLabel.textContent = 'Already purchased? Enter your license key:';
    licSection.appendChild(licLabel);

    const licRow = document.createElement('div');
    licRow.style.cssText = 'display:flex;gap:8px';
    const licInput = document.createElement('input');
    licInput.type = 'text';
    licInput.placeholder = 'License key...';
    licInput.style.cssText = 'flex:1';
    const licBtn = document.createElement('button');
    licBtn.className = 'btn btn-primary';
    licBtn.style.cssText = 'padding:7px 16px;font-size:13px;white-space:nowrap';
    licBtn.textContent = 'Activate';
    licBtn.addEventListener('click', () => {
      const key = licInput.value.trim();
      if (!key) return;
      activateLicense(key);
    });
    licRow.appendChild(licInput);
    licRow.appendChild(licBtn);
    licSection.appendChild(licRow);
  }
  body.appendChild(licSection);

  // -- Company --
  const compSection = section('Company');
  compSection.appendChild(fieldRow('Company Name', `<input type="text" id="s-company" value="${esc(S.settings.companyName)}" placeholder="Your Company">`));
  compSection.appendChild(saveBtnRow('s-company', v => {
    S.settings.companyName = v;
    document.getElementById('company-name-display').textContent = v;
    saveData();
  }));
  body.appendChild(compSection);

  // -- Google Business Profile --
  const gbpSection = section('🏢 Google Business Profile');

  if (!S.settings.gbpBusinessId) {
    // No ID set — show Find Business button (Pro only)
    const gbpNoIdWrap = document.createElement('div');
    gbpNoIdWrap.style.cssText = 'text-align:center;padding:10px 0 4px';
    const gbpNoIdText = document.createElement('p');
    gbpNoIdText.style.cssText = 'font-size:12px;color:var(--subtext);margin-bottom:14px;line-height:1.5';
    gbpNoIdText.textContent = 'Connect your Google Business Profile to display live ratings, hours, and review data on the board.';
    gbpNoIdWrap.appendChild(gbpNoIdText);

    const findBizBtn = document.createElement('button');
    findBizBtn.className = 'btn btn-primary';
    findBizBtn.style.cssText = 'padding:10px 24px;font-size:14px';
    findBizBtn.textContent = isPro() ? '🔍 Find Business' : '🔒 Find Business (Pro)';
    findBizBtn.addEventListener('click', () => {
      if (!isPro()) { showProGate('Google Business Profile is a Pro feature.'); return; }
      openFindBusinessModal();
    });
    gbpNoIdWrap.appendChild(findBizBtn);
    gbpSection.appendChild(gbpNoIdWrap);
  } else {
    // ID is set — show the current ID with option to change or clear
    const gbpStatus = document.createElement('p');
    gbpStatus.style.cssText = 'font-size:11px;color:var(--subtext);margin-bottom:10px';
    gbpStatus.textContent = '✅ Business Profile widget is active. Data refreshes every 12 hours.';
    gbpSection.appendChild(gbpStatus);

    const gbpIdRow = document.createElement('div');
    gbpIdRow.style.cssText = 'display:flex;gap:8px;align-items:center';
    const gbpIdInput = document.createElement('input');
    gbpIdInput.type = 'text';
    gbpIdInput.id = 's-gbp-id';
    gbpIdInput.value = S.settings.gbpBusinessId || '';
    gbpIdInput.placeholder = '0x…:0x…';
    gbpIdInput.style.cssText = 'flex:1;font-family:monospace;font-size:12px';
    const gbpSaveBtn = document.createElement('button');
    gbpSaveBtn.className = 'btn btn-primary';
    gbpSaveBtn.style.cssText = 'padding:7px 16px;font-size:13px;white-space:nowrap';
    gbpSaveBtn.textContent = 'Save';
    gbpSaveBtn.addEventListener('click', async () => {
      const newId = gbpIdInput.value.trim();
      const oldId = S.settings.gbpBusinessId || '';
      if (newId === oldId) return;
      S.settings.gbpBusinessId = newId;
      await saveData();
      await new Promise(res => chrome.storage.local.remove('gbpCache', res));
      gbpHasNewReviews = false;
      updateGbpBadge();
      initGbp();
      renderSettingsBody();
    });
    const gbpClearBtn = document.createElement('button');
    gbpClearBtn.className = 'btn btn-ghost';
    gbpClearBtn.style.cssText = 'padding:7px 12px;font-size:13px;white-space:nowrap;color:#EF4444;border-color:#EF4444';
    gbpClearBtn.textContent = 'Clear';
    gbpClearBtn.addEventListener('click', async () => {
      S.settings.gbpBusinessId = '';
      await saveData();
      await new Promise(res => chrome.storage.local.remove('gbpCache', res));
      gbpHasNewReviews = false;
      updateGbpBadge();
      initGbp();
      renderSettingsBody();
    });
    gbpIdRow.appendChild(gbpIdInput);
    gbpIdRow.appendChild(gbpSaveBtn);
    gbpIdRow.appendChild(gbpClearBtn);
    gbpSection.appendChild(gbpIdRow);
  }

  body.appendChild(gbpSection);

  // -- Display --
  const dispSection = section('Display');
  // Theme toggle
  const themeRow = document.createElement('div');
  themeRow.className = 'toggle-row';
  themeRow.style.marginBottom = '10px';
  const isDark = S.settings.theme === 'dark';
  themeRow.innerHTML = `
    <span class="toggle-label">${isDark ? '🌙' : '☀️'} ${isDark ? 'Dark Mode' : 'Light Mode'}</span>
    <label class="toggle">
      <input type="checkbox" id="s-theme" ${isDark ? 'checked' : ''}>
      <span class="toggle-slider"></span>
    </label>
  `;
  themeRow.querySelector('#s-theme').addEventListener('change', e => {
    const theme = e.target.checked ? 'dark' : 'light';
    applyTheme(theme);
    saveData();
    const lbl = themeRow.querySelector('.toggle-label');
    if (lbl) lbl.textContent = (theme === 'dark' ? '🌙 Dark Mode' : '☀️ Light Mode');
  });
  dispSection.appendChild(themeRow);

  // UI Theme picker
  const uiThemeLabel = document.createElement('div');
  uiThemeLabel.style.cssText = 'display:flex;align-items:center;gap:6px;font-size:12px;font-weight:600;color:var(--headline);margin:14px 0 8px';
  uiThemeLabel.innerHTML = 'UI Theme' + (!isPro() ? ' <span class="pro-lock">PRO</span>' : '');
  dispSection.appendChild(uiThemeLabel);

  const uiThemeGrid = document.createElement('div');
  uiThemeGrid.className = 'ui-theme-grid';
  const currentThemeId = S.settings.uiTheme || 'default';

  UI_THEMES.forEach(theme => {
    const card = document.createElement('div');
    card.className = 'ui-theme-card' + (theme.id === currentThemeId ? ' active' : '') + (theme.id !== 'default' && !isPro() ? ' locked-card' : '');

    const swatchRow = document.createElement('div');
    swatchRow.className = 'ui-theme-swatches';
    theme.swatches.forEach(color => {
      const dot = document.createElement('div');
      dot.className = 'ui-theme-swatch';
      dot.style.background = color;
      swatchRow.appendChild(dot);
    });
    card.appendChild(swatchRow);

    const nameEl = document.createElement('div');
    nameEl.className = 'ui-theme-name';
    nameEl.textContent = theme.name;
    card.appendChild(nameEl);

    const descEl = document.createElement('div');
    descEl.className = 'ui-theme-desc';
    descEl.textContent = theme.desc;
    card.appendChild(descEl);

    card.addEventListener('click', async () => {
      if (theme.id !== 'default' && !isPro()) {
        showProGate('UI themes are a Pro feature.');
        return;
      }
      S.settings.uiTheme    = theme.id;
      S.settings.taskIcons  = [...theme.taskIcons];
      S.settings.colIcons   = [...theme.colIcons];
      await saveData();
      applyUiTheme(theme.id);
      renderSettingsBody();
    });

    uiThemeGrid.appendChild(card);
  });
  dispSection.appendChild(uiThemeGrid);

  // Timezone
  const tzWrap = document.createElement('div');
  tzWrap.className = 'form-row';
  const tzLabel = document.createElement('label');
  tzLabel.className = 'form-label';
  tzLabel.textContent = 'Timezone';
  const tzSelect = document.createElement('select');
  tzSelect.className = 'timezone-select';
  for (const tz of TIMEZONES) {
    const opt = document.createElement('option');
    opt.value = tz;
    opt.textContent = tz;
    if (tz === S.settings.timezone) opt.selected = true;
    tzSelect.appendChild(opt);
  }
  tzSelect.addEventListener('change', () => {
    S.settings.timezone = tzSelect.value;
    saveData();
  });
  tzWrap.appendChild(tzLabel);
  tzWrap.appendChild(tzSelect);
  dispSection.appendChild(tzWrap);

  // Background image
  const bgRow = document.createElement('div');
  bgRow.className = 'form-row';
  bgRow.style.marginTop = '10px';
  const bgLabel = document.createElement('label');
  bgLabel.className = 'form-label';
  bgLabel.textContent = 'Board Background';
  bgRow.appendChild(bgLabel);

  const bgControls = document.createElement('div');
  bgControls.style.cssText = 'display:flex;align-items:center;gap:8px;flex-wrap:wrap';

  if (!isPro()) {
    const bgLockedBtn = document.createElement('span');
    bgLockedBtn.className = 'btn btn-ghost';
    bgLockedBtn.style.cssText = 'font-size:12px;padding:6px 12px;display:inline-block;opacity:0.5;cursor:default';
    bgLockedBtn.innerHTML = '🖼 Upload Image <span class="pro-lock">PRO</span>';
    bgControls.appendChild(bgLockedBtn);
  } else {
    const bgUploadLabel = document.createElement('label');
    bgUploadLabel.style.cssText = 'display:inline-block;cursor:pointer';
    const bgUploadBtn = document.createElement('span');
    bgUploadBtn.className = 'btn btn-ghost';
    bgUploadBtn.style.cssText = 'font-size:12px;padding:6px 12px;display:inline-block';
    bgUploadBtn.textContent = S.settings.background ? '🖼 Change Image' : '🖼 Upload Image';
    const bgFileInput = document.createElement('input');
    bgFileInput.type = 'file';
    bgFileInput.accept = 'image/*';
    bgFileInput.style.display = 'none';
    bgFileInput.addEventListener('change', () => {
      const file = bgFileInput.files[0];
      if (!file) return;
      compressImage(file, 1920, 0.82, dataUrl => {
        S.settings.background = dataUrl;
        saveData();
        applyBackground(dataUrl);
        renderSettingsBody();
      });
      bgFileInput.value = '';
    });
    bgUploadLabel.appendChild(bgUploadBtn);
    bgUploadLabel.appendChild(bgFileInput);
    bgControls.appendChild(bgUploadLabel);

    if (S.settings.background) {
      const bgPreview = document.createElement('img');
      bgPreview.src = S.settings.background;
      bgPreview.style.cssText = 'height:36px;border-radius:4px;border:1px solid var(--border);object-fit:cover;width:64px';
      bgControls.appendChild(bgPreview);

      const bgRemoveBtn = document.createElement('button');
      bgRemoveBtn.className = 'btn btn-ghost';
      bgRemoveBtn.style.cssText = 'font-size:12px;padding:6px 12px;color:#EF4444;border-color:#EF4444';
      bgRemoveBtn.textContent = '✕ Remove';
      bgRemoveBtn.addEventListener('click', () => {
        S.settings.background = null;
        saveData();
        applyBackground(null);
        renderSettingsBody();
      });
      bgControls.appendChild(bgRemoveBtn);
    }
  }

  bgRow.appendChild(bgControls);
  dispSection.appendChild(bgRow);
  body.appendChild(dispSection);

  // -- Reports --
  const reportsSection = section('Reports');
  const repRow = document.createElement('div');
  repRow.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:12px';

  const repLabelWrap = document.createElement('div');
  repLabelWrap.innerHTML = '<div class="form-label" style="margin-bottom:2px">Report Drop Zones</div><div style="font-size:11px;color:var(--subtext)">Availability &amp; Audit report processing</div>';

  const repToggle = document.createElement('button');
  repToggle.className = S.settings.reportsEnabled ? 'btn btn-primary' : 'btn btn-ghost';
  repToggle.style.cssText = 'font-size:12px;padding:6px 14px;white-space:nowrap;flex-shrink:0';
  repToggle.textContent = S.settings.reportsEnabled ? '✅ Enabled' : 'Disabled';

  repToggle.addEventListener('click', () => {
    if (S.settings.reportsEnabled) {
      S.settings.reportsEnabled = false;
      saveData();
      applyReportsVisibility();
      renderSettingsBody();
    } else {
      const pin = prompt('Enter PIN to enable reports:');
      if (pin === null) return;
      if (pin === REPORTS_PIN) {
        S.settings.reportsEnabled = true;
        saveData();
        applyReportsVisibility();
        renderSettingsBody();
      } else {
        alert('Incorrect PIN.');
      }
    }
  });

  repRow.appendChild(repLabelWrap);
  repRow.appendChild(repToggle);
  reportsSection.appendChild(repRow);
  body.appendChild(reportsSection);

  // -- Tags --
  const tagsSection = section('Tags');
  renderTagsList(tagsSection);
  body.appendChild(tagsSection);

  // -- Users --
  const usersSection = section('Users');
  renderUsersList(usersSection);
  body.appendChild(usersSection);

  // -- Boards --
  const boardsSection = section('Boards & Columns');
  renderBoardsSettings(boardsSection);
  body.appendChild(boardsSection);

  // -- Icons --
  const iconsSection = section('Task Icons');
  const iconsNote = document.createElement('p');
  iconsNote.style.cssText = 'font-size:12px;color:var(--subtext);margin-bottom:10px';
  iconsNote.textContent = 'Active icons available when creating tasks. Click an icon to remove it, or add from the library below.';
  iconsSection.appendChild(iconsNote);

  // Active icons grid (click to remove)
  const activeIconsGrid = document.createElement('div');
  activeIconsGrid.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px';
  S.settings.taskIcons.forEach(ic => {
    const chip = document.createElement('div');
    chip.style.cssText = 'width:34px;height:34px;border:1px solid var(--border);border-radius:var(--radius-sm);display:flex;align-items:center;justify-content:center;cursor:pointer;color:var(--text);transition:all 0.15s;position:relative';
    chip.title = ic + ' — click to remove';
    chip.innerHTML = renderIcon(ic, 18);
    chip.addEventListener('click', () => {
      S.settings.taskIcons = S.settings.taskIcons.filter(x => x !== ic);
      saveData();
      renderSettingsBody();
    });
    chip.addEventListener('mouseenter', () => { chip.style.borderColor = '#EF4444'; chip.style.color = '#EF4444'; });
    chip.addEventListener('mouseleave', () => { chip.style.borderColor = ''; chip.style.color = ''; });
    activeIconsGrid.appendChild(chip);
  });
  iconsSection.appendChild(activeIconsGrid);

  // Icon library (collapsed by default)
  const libToggle = document.createElement('button');
  libToggle.className = 'btn btn-ghost';
  libToggle.style.cssText = 'font-size:12px;padding:5px 12px;width:100%;text-align:left';
  libToggle.textContent = '+ Browse icon library';
  iconsSection.appendChild(libToggle);

  const libContainer = document.createElement('div');
  libContainer.style.cssText = 'display:none;margin-top:10px;max-height:260px;overflow-y:auto;border:1px solid var(--border);border-radius:var(--radius-sm);padding:10px';
  ICON_CATEGORIES.forEach(cat => {
    const catLabel = document.createElement('div');
    catLabel.style.cssText = 'font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:0.5px;color:var(--subtext);margin-bottom:5px;margin-top:8px';
    catLabel.textContent = cat.label;
    libContainer.appendChild(catLabel);
    const row = document.createElement('div');
    row.style.cssText = 'display:flex;flex-wrap:wrap;gap:5px;margin-bottom:4px';
    cat.icons.forEach(ic => {
      const already = S.settings.taskIcons.includes(ic);
      const btn = document.createElement('div');
      btn.style.cssText = `width:30px;height:30px;border:1px solid ${already ? 'var(--accent)' : 'var(--border)'};border-radius:var(--radius-sm);display:flex;align-items:center;justify-content:center;cursor:pointer;color:${already ? 'var(--accent)' : 'var(--text)'};transition:all 0.15s;opacity:${already ? '0.5' : '1'}`;
      btn.title = ic;
      btn.innerHTML = renderIcon(ic, 16);
      btn.addEventListener('click', () => {
        if (!S.settings.taskIcons.includes(ic)) {
          S.settings.taskIcons.push(ic);
          saveData();
          renderSettingsBody();
        }
      });
      row.appendChild(btn);
    });
    libContainer.appendChild(row);
  });
  iconsSection.appendChild(libContainer);

  libToggle.addEventListener('click', () => {
    const open = libContainer.style.display !== 'none';
    libContainer.style.display = open ? 'none' : 'block';
    libToggle.textContent = open ? '+ Browse icon library' : '− Close library';
  });

  body.appendChild(iconsSection);

  // -- Import / Export --
  const dataSection = section('Import / Export');
  const dataNote = document.createElement('p');
  dataNote.style.cssText = 'font-size:12px;color:var(--subtext);margin-bottom:14px';
  dataNote.textContent = 'Back up or restore all boards, tasks, settings, and users as a JSON file.';
  dataSection.appendChild(dataNote);

  const dataButtons = document.createElement('div');
  dataButtons.style.cssText = 'display:flex;gap:10px;flex-wrap:wrap';

  const exportBtn = document.createElement('button');
  exportBtn.className = 'btn btn-primary';
  exportBtn.style.cssText = 'font-size:13px;padding:8px 18px';
  exportBtn.textContent = '⬇ Export Backup';
  exportBtn.addEventListener('click', exportData);

  const importLabel = document.createElement('label');
  importLabel.style.cssText = 'display:inline-block;cursor:pointer';
  const importBtn = document.createElement('span');
  importBtn.className = 'btn btn-ghost';
  importBtn.style.cssText = 'font-size:13px;padding:8px 18px;display:inline-block';
  importBtn.textContent = '⬆ Import Backup';
  const fileInput = document.createElement('input');
  fileInput.type = 'file';
  fileInput.accept = '.json,application/json';
  fileInput.style.display = 'none';
  fileInput.addEventListener('change', () => {
    if (fileInput.files[0]) importData(fileInput.files[0]);
    fileInput.value = '';
  });
  importLabel.appendChild(importBtn);
  importLabel.appendChild(fileInput);

  dataButtons.appendChild(exportBtn);
  dataButtons.appendChild(importLabel);
  dataSection.appendChild(dataButtons);
  body.appendChild(dataSection);
}

/* ============================================================
   LOG PANEL
   ============================================================ */
let logFilter = 'all'; // 'all' | 'completed' | 'deleted'

function undoCompleted(entryId) {
  const entryIdx = S.log.findIndex(e => e.id === entryId);
  if (entryIdx === -1) return;
  const entry = S.log[entryIdx];
  // Find board by name, fall back to current board
  let board = S.boards.find(b => b.name === entry.boardName) || currentBoard();
  if (!board) return;
  // Find column by name, fall back to last column in board
  let col = board.columns.find(c => c.name === entry.colName);
  if (!col) col = board.columns[board.columns.length - 1];
  if (!col) return;
  col.tasks.push(entry.task);
  S.log.splice(entryIdx, 1);
  saveData().then(() => { renderBoard(); renderLog(); });
}

function openLog() {
  document.getElementById('log-overlay').classList.remove('hidden');
  document.getElementById('log-panel').classList.remove('hidden');
  renderLog();
}

function closeLog() {
  document.getElementById('log-overlay').classList.add('hidden');
  document.getElementById('log-panel').classList.add('hidden');
}

function renderLog() {
  const toolbar = document.getElementById('log-toolbar');
  const body = document.getElementById('log-body');

  // Toolbar: filter buttons + clear all
  toolbar.innerHTML = '';
  const filters = document.createElement('div');
  filters.className = 'log-filters';
  for (const [val, label] of [['all','All'], ['completed','Completed'], ['deleted','Deleted']]) {
    const btn = document.createElement('button');
    btn.className = 'log-filter-btn' + (logFilter === val ? ' active' : '');
    btn.textContent = label;
    btn.addEventListener('click', () => { logFilter = val; renderLog(); });
    filters.appendChild(btn);
  }
  toolbar.appendChild(filters);

  if (S.log.length > 0) {
    const clearBtn = document.createElement('button');
    clearBtn.className = 'btn btn-ghost';
    clearBtn.style.cssText = 'font-size:11px;padding:4px 10px';
    clearBtn.textContent = 'Clear All';
    clearBtn.addEventListener('click', () => {
      if (confirm('Clear entire task log?')) {
        S.log = [];
        saveData();
        renderLog();
      }
    });
    toolbar.appendChild(clearBtn);
  }

  body.innerHTML = '';

  const entries = logFilter === 'all' ? S.log : S.log.filter(e => e.action === logFilter);

  if (entries.length === 0) {
    body.innerHTML = '<div class="log-empty"><span>📭</span><p>No entries yet.</p></div>';
    return;
  }

  for (const entry of entries) {
    const task = entry.task;
    const tag = S.settings.tags.find(t => t.id === task.tagId);
    const user = S.settings.users.find(u => u.id === task.userId) || { name: 'Unknown', color: '#94A3B8' };
    const isComplete = entry.action === 'completed';
    const actionDate = isComplete ? entry.completedAt : entry.deletedAt;

    const card = document.createElement('div');
    card.className = `log-entry log-${entry.action}`;

    const priorityCfg = { urgent:'#EF4444', high:'#F97316', med:'#EAB308', low:'#22C55E', whenever:'#94A3B8' };
    const priColor = priorityCfg[task.priority] || '#94A3B8';

    card.innerHTML = `
      <div class="log-entry-stripe" style="background:${priColor}"></div>
      <div class="log-entry-body">
        <div class="log-entry-top">
          <span class="log-task-icon">${renderIcon(task.icon || 'clipboard', 15)}</span>
          <span class="log-task-title">${esc(task.title)}</span>
          ${task.unitNumber ? `<span class="log-task-unit">${esc(task.unitNumber)}</span>` : ''}
          <span class="log-action-badge ${isComplete ? 'badge-complete' : 'badge-delete'}">${isComplete ? '✅ Completed' : '🗑 Deleted'}</span>
          ${isComplete ? `<button class="log-undo-btn" title="Restore task to board">↩ Undo</button>` : ''}
          <button class="log-remove-btn" data-log-id="${entry.id}" title="Remove from log">✕</button>
        </div>
        <div class="log-entry-meta">
          <span>📍 ${esc(entry.boardName)} › ${esc(entry.colName)}</span>
          ${tag ? `<span class="log-tag" style="background:${esc(tag.color)}">${esc(tag.name)}</span>` : ''}
          <span><span class="log-user-dot" style="background:${esc(user.color)}"></span>${esc(user.name)}</span>
        </div>
        <div class="log-entry-dates">
          <span>🕐 Created: ${fmtDateTime(task.createdAt)}</span>
          <span>${isComplete ? '✅' : '🗑'} ${isComplete ? 'Completed' : 'Deleted'}: ${fmtDateTime(actionDate)}</span>
        </div>
        ${task.description?.html?.trim() ? `<div class="log-desc">${sanitizeHtml(task.description.html)}</div>` : ''}
        ${(task.notes||[]).length > 0 ? `<div class="log-notes-count">📝 ${task.notes.length} note${task.notes.length > 1 ? 's' : ''}</div>` : ''}
      </div>
    `;

    if (isComplete) {
      card.querySelector('.log-undo-btn').addEventListener('click', () => undoCompleted(entry.id));
    }
    card.querySelector('.log-remove-btn').addEventListener('click', () => {
      S.log = S.log.filter(e => e.id !== entry.id);
      saveData();
      renderLog();
    });

    body.appendChild(card);
  }
}

/* ============================================================
   EXPORT / IMPORT
   ============================================================ */
function exportData() {
  const json = JSON.stringify(S, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const date = new Date().toISOString().slice(0, 10);
  const a = document.createElement('a');
  a.href = url;
  a.download = `storage-kanban-${date}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

function importData(file) {
  const reader = new FileReader();
  reader.onload = e => {
    try {
      const parsed = JSON.parse(e.target.result);
      if (!parsed.settings || !parsed.boards) {
        alert('Invalid backup file — missing required data.');
        return;
      }
      if (!confirm('This will replace ALL current data with the imported backup. Continue?')) return;
      Object.assign(S, parsed);
      // Ensure migration fields exist on imported data
      if (!S.settings.license) S.settings.license = { key: null, status: 'none', email: null, activatedAt: null };
      if (!('reportsEnabled' in S.settings)) S.settings.reportsEnabled = false;
      if (!('gbpBusinessId' in S.settings)) S.settings.gbpBusinessId = '';
      if (!('uiTheme' in S.settings)) S.settings.uiTheme = 'default';
      if (!S.nextTaskNum) S.nextTaskNum = 1;
      if (!S.log) S.log = [];
      saveData().then(() => {
        applyTheme(S.settings.theme || 'light');
        applyBackground(S.settings.background || null);
        renderHeader();
        renderBoard();
        renderSettingsBody();
        applyReportsVisibility();
        alert('Import successful!');
      }).catch(err => {
        alert('Import failed — could not save data: ' + (err.message || err));
      });
    } catch {
      alert('Failed to read file — make sure it is a valid Storage KanBan JSON backup.');
    }
  };
  reader.readAsText(file);
}

function section(title) {
  const s = document.createElement('div');
  s.className = 'settings-section';
  const h = document.createElement('h3');
  h.textContent = title;
  s.appendChild(h);
  return s;
}

function fieldRow(label, inputHtml) {
  const row = document.createElement('div');
  row.className = 'form-row';
  row.innerHTML = `<label class="form-label">${esc(label)}</label>${inputHtml}`;
  return row;
}

function saveBtnRow(inputId, onSave) {
  const row = document.createElement('div');
  row.style.cssText = 'display:flex;justify-content:flex-end;margin-top:6px;margin-bottom:4px';
  const btn = document.createElement('button');
  btn.className = 'btn btn-primary';
  btn.style.cssText = 'padding:6px 14px;font-size:12px';
  btn.textContent = 'Save';
  btn.addEventListener('click', () => {
    const input = document.getElementById(inputId);
    if (input) onSave(input.value.trim());
  });
  row.appendChild(btn);
  return row;
}

function renderTagsList(container) {
  const list = document.createElement('div');
  list.id = 's-tags-list';
  function rebuildTags() {
    list.innerHTML = '';
    S.settings.tags.forEach((tag, i) => {
      const row = document.createElement('div');
      row.className = 'color-row';
      row.innerHTML = `
        <div class="color-swatch"><input type="color" value="${tag.color}" data-tag-color="${tag.id}"></div>
        <input type="text" value="${esc(tag.name)}" placeholder="Tag name" data-tag-name="${tag.id}" style="flex:1">
        <button class="btn-remove-item" data-remove-tag="${tag.id}">✕</button>
      `;
      row.querySelector(`[data-tag-color]`).addEventListener('input', e => {
        tag.color = e.target.value;
        saveData();
      });
      row.querySelector(`[data-tag-name]`).addEventListener('change', e => {
        tag.name = e.target.value.trim();
        saveData();
      });
      row.querySelector(`[data-remove-tag]`).addEventListener('click', () => {
        S.settings.tags.splice(i, 1);
        saveData();
        rebuildTags();
      });
      list.appendChild(row);
    });
  }
  rebuildTags();
  container.appendChild(list);

  const addBtn = document.createElement('button');
  addBtn.className = 'btn-add-item';
  addBtn.innerHTML = '＋ Add Tag';
  addBtn.addEventListener('click', () => {
    S.settings.tags.push({ id: uid(), name: 'New Tag', color: '#3B82F6' });
    saveData();
    rebuildTags();
  });
  container.appendChild(addBtn);
}

function renderUsersList(container) {
  const list = document.createElement('div');
  list.id = 's-users-list';
  function rebuildUsers() {
    list.innerHTML = '';
    S.settings.users.forEach((user, i) => {
      const row = document.createElement('div');
      row.className = 'color-row';
      row.innerHTML = `
        <div class="color-swatch"><input type="color" value="${user.color}" data-user-color="${user.id}"></div>
        <input type="text" value="${esc(user.name)}" placeholder="User name" data-user-name="${user.id}" style="flex:1">
        <button class="btn-remove-item" data-remove-user="${user.id}">✕</button>
      `;
      row.querySelector(`[data-user-color]`).addEventListener('input', e => {
        user.color = e.target.value;
        saveData();
        renderCurrentUser();
      });
      row.querySelector(`[data-user-name]`).addEventListener('change', e => {
        user.name = e.target.value.trim();
        saveData();
        renderCurrentUser();
      });
      row.querySelector(`[data-remove-user]`).addEventListener('click', () => {
        if (S.settings.users.length === 1) return;
        if (currentUserId === user.id) {
          currentUserId = null;
          localStorage.removeItem('kb_currentUserId');
        }
        S.settings.users.splice(i, 1);
        saveData();
        rebuildUsers();
        renderCurrentUser();
      });
      list.appendChild(row);
    });
  }
  rebuildUsers();
  container.appendChild(list);

  const addBtn = document.createElement('button');
  const userLimitReached = !isPro() && S.settings.users.length >= 2;
  addBtn.className = 'btn-add-item';
  if (userLimitReached) {
    addBtn.innerHTML = '＋ Add User <span class="pro-lock">PRO</span>';
    addBtn.disabled = true;
    addBtn.style.opacity = '0.5';
    addBtn.style.cursor = 'default';
  } else {
    addBtn.innerHTML = '＋ Add User';
    addBtn.addEventListener('click', () => {
      if (!isPro() && S.settings.users.length >= 2) {
        addBtn.innerHTML = '＋ Add User <span class="pro-lock">PRO</span>';
        addBtn.disabled = true;
        addBtn.style.opacity = '0.5';
        addBtn.style.cursor = 'default';
        return;
      }
      S.settings.users.push({ id: uid(), name: 'New User', color: '#3B82F6' });
      saveData();
      rebuildUsers();
      renderCurrentUser();
      if (!isPro() && S.settings.users.length >= 2) {
        addBtn.innerHTML = '＋ Add User <span class="pro-lock">PRO</span>';
        addBtn.disabled = true;
        addBtn.style.opacity = '0.5';
        addBtn.style.cursor = 'default';
      }
    });
  }
  container.appendChild(addBtn);
}

function renderBoardsSettings(container) {
  const boardNote = document.createElement('p');
  boardNote.style.cssText = 'font-size:12px;color:var(--subtext);margin-bottom:10px';
  boardNote.textContent = 'Manage boards and their columns.';
  container.appendChild(boardNote);

  for (const board of S.boards) {
    const bSection = document.createElement('div');
    bSection.style.cssText = 'border:1px solid var(--border);border-radius:8px;padding:12px;margin-bottom:10px';

    // Board name row
    const bRow = document.createElement('div');
    bRow.style.cssText = 'display:flex;align-items:center;gap:8px;margin-bottom:10px';
    bRow.innerHTML = `
      <input type="text" value="${esc(board.name)}" style="flex:1;font-weight:600" placeholder="Board name">
      <button class="btn btn-danger" style="padding:5px 10px;font-size:12px" data-del-board="${board.id}">Delete Board</button>
    `;
    bRow.querySelector('input').addEventListener('change', e => {
      board.name = e.target.value.trim();
      saveData();
      renderBoardTabs();
    });
    bRow.querySelector(`[data-del-board]`).addEventListener('click', () => {
      if (S.boards.length <= 1) return;
      showConfirm(`Delete board "${board.name}"?`, () => {
        const idx = S.boards.findIndex(b => b.id === board.id);
        S.boards.splice(idx, 1);
        if (S.currentBoardId === board.id) S.currentBoardId = S.boards[0].id;
        saveData().then(() => { renderHeader(); renderBoard(); renderSettingsBody(); });
      });
    });
    bSection.appendChild(bRow);

    // Columns
    const colsLabel = document.createElement('label');
    colsLabel.className = 'form-label';
    colsLabel.textContent = 'Columns';
    bSection.appendChild(colsLabel);

    const colsList = document.createElement('div');
    colsList.style.cssText = 'display:flex;flex-direction:column;gap:6px;margin-bottom:8px';

    let colDragSrcIndex = null;

    board.columns.forEach((col, ci) => {
      const cRow = document.createElement('div');
      cRow.className = 'settings-col-row';
      cRow.dataset.colIndex = ci;
      cRow.innerHTML = `
        <span class="col-drag-handle" title="Drag to reorder">⠿</span>
        <button class="col-icon-btn btn btn-ghost" style="width:36px;height:36px;padding:0;display:flex;align-items:center;justify-content:center;flex-shrink:0" title="Change icon">${renderIcon(col.icon || 'clipboard', 18)}</button>
        <input type="text" value="${esc(col.name)}" style="flex:1" placeholder="Column name">
        <button class="btn-remove-item" data-del-col="${col.id}">✕</button>
      `;
      cRow.querySelector('.col-icon-btn').addEventListener('click', () => {
        openIconPicker(col.icon, chosen => {
          col.icon = chosen;
          saveData().then(() => { renderBoard(); renderSettingsBody(); });
        });
      });
      cRow.querySelectorAll('input')[0].addEventListener('change', e => {
        col.name = e.target.value.trim();
        saveData();
        renderBoard();
      });
      cRow.querySelector(`[data-del-col]`).addEventListener('click', () => {
        if (board.columns.length <= 1) return;
        if (col.tasks.length > 0) {
          showConfirm(`Delete "${col.name}" and its ${col.tasks.length} task(s)?`, () => {
            board.columns.splice(ci, 1);
            saveData().then(() => { renderBoard(); renderSettingsBody(); });
          });
        } else {
          board.columns.splice(ci, 1);
          saveData().then(() => { renderBoard(); renderSettingsBody(); });
        }
      });

      // Drag-and-drop reordering
      cRow.setAttribute('draggable', 'true');
      cRow.addEventListener('dragstart', e => {
        colDragSrcIndex = ci;
        cRow.classList.add('col-row-dragging');
        e.dataTransfer.effectAllowed = 'move';
      });
      cRow.addEventListener('dragend', () => {
        cRow.classList.remove('col-row-dragging');
        colsList.querySelectorAll('.drop-indicator').forEach(d => d.remove());
        colsList.querySelectorAll('.settings-col-row').forEach(r => r.classList.remove('col-row-drag-over'));
      });
      cRow.addEventListener('dragover', e => {
        e.preventDefault();
        colsList.querySelectorAll('.drop-indicator').forEach(d => d.remove());
        const rect = cRow.getBoundingClientRect();
        const after = e.clientY > rect.top + rect.height / 2;
        const indicator = document.createElement('div');
        indicator.className = 'drop-indicator';
        if (after) {
          cRow.after(indicator);
        } else {
          cRow.before(indicator);
        }
      });
      cRow.addEventListener('drop', e => {
        e.preventDefault();
        colsList.querySelectorAll('.drop-indicator').forEach(d => d.remove());
        if (colDragSrcIndex === null || colDragSrcIndex === ci) return;
        const rect = cRow.getBoundingClientRect();
        const after = e.clientY > rect.top + rect.height / 2;
        let toIndex = after ? ci + 1 : ci;
        if (toIndex > colDragSrcIndex) toIndex--;
        const [moved] = board.columns.splice(colDragSrcIndex, 1);
        board.columns.splice(toIndex, 0, moved);
        colDragSrcIndex = null;
        saveData().then(() => { renderBoard(); renderSettingsBody(); });
      });

      colsList.appendChild(cRow);
    });
    bSection.appendChild(colsList);

    if (board.columns.length < 5) {
      const addColBtn = document.createElement('button');
      addColBtn.className = 'btn-add-item';
      addColBtn.innerHTML = '＋ Add Column';
      addColBtn.style.marginTop = '0';
      addColBtn.addEventListener('click', () => {
        board.columns.push({ id: uid(), name: 'New Column', icon: '📋', tasks: [] });
        saveData().then(() => { renderBoard(); renderSettingsBody(); });
      });
      bSection.appendChild(addColBtn);
    }

    container.appendChild(bSection);
  }

  const addBoardBtn = document.createElement('button');
  addBoardBtn.className = 'btn btn-primary';
  addBoardBtn.style.cssText = 'width:100%;padding:9px;font-size:13px;margin-top:4px';
  const boardLimitReached = !isPro() && S.boards.length >= 1;
  if (boardLimitReached) {
    addBoardBtn.innerHTML = '＋ Add New Board <span class="pro-lock">PRO</span>';
    addBoardBtn.disabled = true;
    addBoardBtn.style.opacity = '0.5';
    addBoardBtn.style.cursor = 'default';
  } else {
    addBoardBtn.innerHTML = '＋ Add New Board';
    addBoardBtn.addEventListener('click', () => {
      const name = prompt('Board name:');
      if (!name?.trim()) return;
      const board = {
        id: uid(),
        name: name.trim(),
        columns: [
          { id: uid(), name: 'To Do', icon: '👇', tasks: [] },
          { id: uid(), name: 'In Progress', icon: '⚡', tasks: [] },
          { id: uid(), name: 'Done', icon: '✅', tasks: [] },
        ],
      };
      S.boards.push(board);
      S.currentBoardId = board.id;
      saveData().then(() => { renderHeader(); renderBoard(); renderSettingsBody(); });
    });
  }
  container.appendChild(addBoardBtn);
}

/* ============================================================
   LOGO UPLOAD
   ============================================================ */
function initLogoUpload() {
  const input = document.getElementById('logo-input');
  const nameDisplay = document.getElementById('company-name-display');
  const nameInput = document.getElementById('company-name-input');

  // Block the file picker from opening at all for free users
  document.getElementById('logo-upload-label')?.addEventListener('click', e => {
    if (!isPro()) {
      e.preventDefault();
      showProGate('Company logo upload is a Pro feature.');
    }
  });

  // Logo file
  input?.addEventListener('change', e => {
    const file = e.target.files[0];
    if (!file) return;
    if (!isPro()) {
      e.target.value = '';
      return;
    }
    const reader = new FileReader();
    reader.onload = ev => {
      S.settings.logo = ev.target.result;
      saveData();
      const img = document.getElementById('company-logo');
      img.src = ev.target.result;
      img.style.display = 'block';
      document.getElementById('logo-placeholder').style.display = 'none';
    };
    reader.readAsDataURL(file);
  });

  // Company name click to edit
  nameDisplay?.addEventListener('click', () => {
    nameDisplay.style.display = 'none';
    nameInput.style.display = '';
    nameInput.focus();
    nameInput.select();
  });

  nameInput?.addEventListener('blur', () => {
    const val = nameInput.value.trim() || 'Storage KanBan';
    S.settings.companyName = val;
    nameDisplay.textContent = val;
    nameDisplay.style.display = '';
    nameInput.style.display = 'none';
    saveData();
  });

  nameInput?.addEventListener('keydown', e => {
    if (e.key === 'Enter') nameInput.blur();
    if (e.key === 'Escape') {
      nameInput.value = S.settings.companyName;
      nameInput.blur();
    }
  });
}

/* ============================================================
   EVENT DELEGATION (board area)
   ============================================================ */
function attachBoardEvents() {
  const boardArea = document.getElementById('board-area');

  boardArea.addEventListener('click', e => {
    const t = e.target;

    // Expand/collapse
    const expandBtn = t.closest('[data-expand]');
    if (expandBtn) { toggleExpand(expandBtn.dataset.expand); return; }

    // Add task
    const addTask = t.closest('[data-add-task]');
    if (addTask) { openCreateModal(addTask.dataset.addTask); return; }

    // Complete task
    const completeBtn = t.closest('[data-complete-task]');
    if (completeBtn) { completeTask(completeBtn.dataset.completeTask); return; }

    // Complete all tasks in last column
    const completeAllBtn = t.closest('[data-complete-all]');
    if (completeAllBtn) { completeAllTasks(completeAllBtn.dataset.completeAll); return; }

    // Edit task
    const editTask = t.closest('[data-edit-task]');
    if (editTask) { openEditModal(editTask.dataset.editTask); return; }

    // Delete task
    const delTask = t.closest('[data-delete-task]');
    if (delTask) { confirmDeleteTask(delTask.dataset.deleteTask); return; }

    // Move task
    const moveBtn = t.closest('[data-move-task]');
    if (moveBtn) {
      const taskId = moveBtn.dataset.moveTask;
      const sel = document.getElementById(`move-col-${taskId}`);
      if (sel && sel.value) moveTask(taskId, sel.value);
      return;
    }

    // Column menu
    const colMenu = t.closest('[data-col-menu]');
    if (colMenu) { e.stopPropagation(); openColMenu(colMenu.dataset.colMenu, colMenu); return; }

    // Checklist toggle
    const chkToggle = t.closest('[data-chk-toggle]');
    if (chkToggle) {
      const taskId = chkToggle.dataset.taskId;
      const chkId = chkToggle.dataset.chkToggle;
      toggleChecklistItem(taskId, chkId);
      return;
    }

    // Add note button
    const addNote = t.closest('[data-add-note]');
    if (addNote) { toggleNoteForm(addNote.dataset.addNote); return; }

    // Submit note
    const submitNote = t.closest('[data-submit-note]');
    if (submitNote) { submitNoteHandler(submitNote.dataset.submitNote); return; }

    // Remove checklist item (in modal)
    const removeChk = t.closest('[data-remove-chk]');
    if (removeChk) {
      const id = removeChk.dataset.removeChk;
      const row = removeChk.closest('.checklist-item-row');
      if (row) { row.remove(); }
      const idx = modalState.checklist.findIndex(c => c.id === id);
      if (idx !== -1) modalState.checklist.splice(idx, 1);
      return;
    }
  });
}

function submitNoteHandler(taskId) {
  submitNote(taskId);
}

/* ============================================================
   REPORT DROP ZONE
   ============================================================ */
function detectReportType(filename) {
  if (/Daily Available Report/i.test(filename)) return 'available';
  if (/Daily Audit Report/i.test(filename)) return 'audit';
  return null;
}

function processAvailableReport(workbook, filename) {
  const sheet = workbook.Sheets['Spaces'];
  if (!sheet) throw new Error('Sheet "Spaces" not found in workbook.');

  const rows = XLSX.utils.sheet_to_json(sheet, { header: 1, defval: '' });
  if (rows.length < 2) throw new Error('No data rows found.');

  // Extract date from filename — try YYYY-MM-DD then MM-DD-YYYY, fall back to today
  let dateStr;
  const isoMatch = filename.match(/(\d{4})-(\d{2})-(\d{2})/);
  const mdyMatch = filename.match(/(\d{2})-(\d{2})-(\d{4})/);
  if (isoMatch) {
    dateStr = `${isoMatch[2]}/${isoMatch[3]}/${isoMatch[1]}`;
  } else if (mdyMatch) {
    dateStr = `${mdyMatch[1]}/${mdyMatch[2]}/${mdyMatch[3]}`;
  } else {
    const t = new Date();
    dateStr = `${String(t.getMonth()+1).padStart(2,'0')}/${String(t.getDate()).padStart(2,'0')}/${t.getFullYear()}`;
  }

  // Include only rows where Space Status Live contains "available" (case-insensitive).
  // This naturally excludes the header row, empty rows, and summary/totals rows.
  const dataRows = [];
  for (let i = 1; i < rows.length; i++) {
    const r = rows[i];
    const status = String(r[3] ?? '').trim();
    if (!status.toLowerCase().includes('available')) continue;

    const spaceNum = String(r[0] ?? '').trim();
    const rate = r[2];
    const price = (rate !== '' && rate !== null && rate !== undefined)
      ? '$' + parseFloat(rate).toFixed(2)
      : '';

    dataRows.push({
      unit: spaceNum,
      size: String(r[1] ?? '').trim(),
      price,
      status,
      type: String(r[4] ?? '').trim(),
    });
  }

  return {
    rows: dataRows,
    date: dateStr,
    totalCount: dataRows.length,
    logo: S.settings.logo || null,
    companyName: S.settings.companyName || '',
  };
}

function generateAvailableReportHtml(data) {
  const { rows, date, totalCount, logo, companyName } = data;

  function esc(s) {
    return String(s ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  }

  // Size summary: count by size, sort smallest to largest by square footage
  const sizeCounts = {};
  for (const r of rows) {
    const s = r.size;
    sizeCounts[s] = (sizeCounts[s] || 0) + 1;
  }
  const parseSqft = s => {
    const m = String(s).match(/(\d+(?:\.\d+)?)['\s]*[xX×]\s*(\d+(?:\.\d+)?)/);
    return m ? parseFloat(m[1]) * parseFloat(m[2]) : Infinity;
  };
  const sizeOrder = Object.keys(sizeCounts).sort((a, b) => parseSqft(a) - parseSqft(b));
  const summaryChips = sizeOrder.map(s =>
    `<div class="size-chip"><span class="chip-count">${sizeCounts[s]}</span><span class="chip-size">${esc(s)}</span></div>`
  ).join('\n');

  const tableRows = rows.map(r =>
    `<tr><td class="unit">${esc(r.unit)}</td><td>${esc(r.size)}</td><td class="price">${esc(r.price)}</td><td>${esc(r.status)}</td><td>${esc(r.type)}</td></tr>`
  ).join('\n');

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Available Units ${esc(date)}</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: Arial, Helvetica, sans-serif; font-size: 12px; color: #111; background: #fff; padding: 20px; }
  .report-header { display: flex; align-items: center; gap: 14px; margin-bottom: 18px; }
  .report-logo { height: 60px; width: auto; object-fit: contain; flex-shrink: 0; }
  .report-title-block { display: flex; flex-direction: column; gap: 2px; }
  .report-company-name { font-size: 12px; color: #555; font-weight: 500; }
  h1 { font-size: 17px; font-weight: 700; letter-spacing: 0.04em; }
  .size-grid { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 18px; }
  .size-chip { display: flex; flex-direction: column; align-items: center; background: #f4f4f4; border: 1px solid #ddd; border-radius: 6px; padding: 8px 14px; min-width: 72px; }
  .chip-count { font-size: 22px; font-weight: 700; line-height: 1; color: #111; }
  .chip-size { font-size: 11px; color: #555; margin-top: 4px; white-space: nowrap; }
  .summary-divider { border: none; border-top: 1px solid #ccc; margin: 14px 0; }
  table { width: 100%; border-collapse: collapse; }
  th { background: #111; color: #fff; text-align: left; padding: 6px 8px; font-size: 11px; letter-spacing: 0.05em; text-transform: uppercase; }
  td { padding: 5px 8px; border-bottom: 1px solid #ddd; vertical-align: middle; }
  tr:nth-child(even) td { background: #f7f7f7; }
  td.unit { font-family: 'Courier New', Courier, monospace; font-weight: 600; }
  td.price { font-family: 'Courier New', Courier, monospace; }
  .footer { margin-top: 12px; font-size: 12px; color: #444; }
  @media print {
    body { padding: 10px; }
    @page { margin: 0.5in; }
  }
</style>
</head>
<body>
<div class="report-header">
${logo ? `<img class="report-logo" src="${logo}" alt="Logo">` : ''}
  <div class="report-title-block">
    ${companyName ? `<div class="report-company-name">${esc(companyName)}</div>` : ''}
    <h1>Available Units &mdash; ${esc(date)}</h1>
  </div>
</div>
<div class="size-grid">
${summaryChips}
</div>
<hr class="summary-divider">
<table>
  <thead><tr><th>Unit</th><th>Size</th><th>Price</th><th>Status</th><th>Type</th></tr></thead>
  <tbody>
${tableRows}
  </tbody>
</table>
<div class="footer">Total Available: ${totalCount}</div>
<script>window.print();<\/script>
</body>
</html>`;
}

function processAuditReport(workbook, filename) {
  const sheet = workbook.Sheets['Spaces'];
  if (!sheet) throw new Error('Sheet "Spaces" not found in workbook.');

  const rows = XLSX.utils.sheet_to_json(sheet, { header: 1, defval: '' });
  if (rows.length < 2) throw new Error('No data rows found.');

  // Extract date from filename — try YYYY-MM-DD then MM-DD-YYYY, fall back to today
  let dateStr;
  const isoMatch = filename.match(/(\d{4})-(\d{2})-(\d{2})/);
  const mdyMatch = filename.match(/(\d{2})-(\d{2})-(\d{4})/);
  if (isoMatch) {
    dateStr = `${isoMatch[2]}/${isoMatch[3]}/${isoMatch[1]}`;
  } else if (mdyMatch) {
    dateStr = `${mdyMatch[1]}/${mdyMatch[2]}/${mdyMatch[3]}`;
  } else {
    const t = new Date();
    dateStr = `${String(t.getMonth()+1).padStart(2,'0')}/${String(t.getDate()).padStart(2,'0')}/${t.getFullYear()}`;
  }

  // Extract location: everything between "Daily Audit Report [optional (...)]" and the date
  const locMatch = filename.match(/Daily Audit Report(?:\s*\([^)]*\))?\s*-\s*(.+)\s*-\s*\d{4}-\d{2}-\d{2}/i);
  const location = locMatch ? locMatch[1].trim() : '';

  // Include all rows with a valid space number and a size that looks like a dimension (contains 'x')
  const dataRows = [];
  for (let i = 1; i < rows.length; i++) {
    const r = rows[i];
    const spaceNum = String(r[0] ?? '').trim();
    const size = String(r[1] ?? '').trim();
    if (!spaceNum || !size || !/x/i.test(size)) continue;
    dataRows.push({
      unit: spaceNum,
      size,
      status: String(r[2] ?? '').trim(),
    });
  }

  // Status counts
  const statusCounts = {};
  for (const r of dataRows) {
    statusCounts[r.status] = (statusCounts[r.status] || 0) + 1;
  }

  return {
    rows: dataRows,
    date: dateStr,
    location,
    statusCounts,
    logo: S.settings.logo || null,
    companyName: S.settings.companyName || '',
  };
}

function generateAuditReportHtml(data) {
  const { rows, date, location, statusCounts, logo, companyName } = data;

  function esc(s) {
    return String(s ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  }

  const STATUS_COLORS = {
    'available':    '#16a34a',
    'overlocked':   '#dc2626',
    'deactivated':  '#6b7280',
    'inactive':     '#9ca3af',
    'to overlock':  '#ea580c',
    'to clean':     '#d97706',
    'reserved':     '#2563eb',
    'pending':      '#7c3aed',
  };

  function statusStyle(s) {
    const col = STATUS_COLORS[s.toLowerCase()] || '#111';
    return `color:${col};font-weight:600`;
  }

  // Divide units evenly into 3 columns
  const n = rows.length;
  const colSize = Math.ceil(n / 3);
  const cols = [rows.slice(0, colSize), rows.slice(colSize, colSize * 2), rows.slice(colSize * 2)];

  function buildColRows(colRows) {
    return colRows.map(r =>
      `<tr><td class="unit">${esc(r.unit)}</td><td>${esc(r.size)}</td><td style="${statusStyle(r.status)}">${esc(r.status)}</td></tr>`
    ).join('\n');
  }

  // Summary bar — predefined order + any unknown statuses appended
  const SUMMARY_ORDER = ['Available','Overlocked','Deactivated','To Clean','Reserved','To Overlock','Inactive'];
  const summaryItems = SUMMARY_ORDER
    .filter(s => statusCounts[s] != null)
    .concat(Object.keys(statusCounts).filter(s => !SUMMARY_ORDER.includes(s)));
  const summaryHtml = summaryItems
    .map(s => `<div class="status-chip"><span class="chip-count">${statusCounts[s]}</span><span class="chip-label">${esc(s)}</span></div>`)
    .join('');

  const colHtml = cols.map(c => `
  <table class="col-table">
    <thead><tr><th>Unit</th><th>Size</th><th>Status</th></tr></thead>
    <tbody>${buildColRows(c)}</tbody>
  </table>`).join('');

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Daily Audit ${esc(date)}</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: Arial, Helvetica, sans-serif; font-size: 10px; color: #111; background: #fff; padding: 10px; }
  .header { display: flex; align-items: center; gap: 10px; margin-bottom: 14px; }
  .report-logo { height: 50px; width: auto; object-fit: contain; flex-shrink: 0; }
  .title-block { display: flex; flex-direction: column; gap: 1px; }
  .report-company-name { font-size: 10px; color: #555; font-weight: 500; }
  h1 { font-size: 13px; font-weight: 700; letter-spacing: 0.04em; }
  .grid { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 0; }
  .col-table { width: 100%; border-collapse: collapse; }
  .col-table + .col-table { border-left: 3px solid #111; }
  .col-table thead th { background: #111; color: #fff; text-align: left; padding: 3px 5px; font-size: 9px; letter-spacing: 0.05em; text-transform: uppercase; }
  .col-table td { padding: 2px 5px; border-bottom: 1px solid #eee; vertical-align: middle; line-height: 1.3; }
  .col-table tr:nth-child(even) td { background: #f7f7f7; }
  td.unit { font-family: 'Courier New', Courier, monospace; font-weight: 600; white-space: nowrap; }
  .status-grid { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 12px; }
  .status-chip { display: flex; flex-direction: column; align-items: center; background: #f4f4f4; border: 1px solid #ddd; border-radius: 6px; padding: 6px 12px; min-width: 64px; }
  .chip-count { font-size: 18px; font-weight: 700; line-height: 1; color: #111; }
  .chip-label { font-size: 9px; color: #555; margin-top: 3px; white-space: nowrap; text-transform: uppercase; letter-spacing: 0.03em; }
  @media print {
    body { padding: 6px; }
    @page { margin: 0.3in; size: portrait; }
  }
</style>
</head>
<body>
<div class="header">
  ${logo ? `<img class="report-logo" src="${logo}" alt="Logo">` : ''}
  <div class="title-block">
    ${companyName ? `<div class="report-company-name">${esc(companyName)}</div>` : ''}
    <h1>Daily Audit Report &mdash; ${esc(date)}</h1>
  </div>
</div>
<div class="status-grid">${summaryHtml}</div>
<div class="grid">${colHtml}</div>
<script>window.print();<\/script>
</body>
</html>`;
}

function openPrintView(html) {
  const blob = new Blob([html], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const tab = window.open(url, '_blank');
  if (!tab) { alert('Pop-up blocked. Please allow pop-ups for this page.'); return; }
  // Revoke the blob URL after the tab has had time to load
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}

function applyReportsVisibility() {
  const show = !!S.settings.reportsEnabled;
  ['report-drop-zone', 'audit-drop-zone'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.style.display = show ? '' : 'none';
  });
}

function initReportDropZone() {
  const zones = [
    document.getElementById('report-drop-zone'),
    document.getElementById('audit-drop-zone'),
  ].filter(Boolean);
  if (!zones.length) return;

  // Page-level drag cues — pulse all zones when any file hovers the window
  let pageDragCount = 0;
  window.addEventListener('dragenter', e => {
    const items = e.dataTransfer?.items;
    if (!items) return;
    if (!Array.from(items).some(i => i.kind === 'file')) return;
    pageDragCount++;
    zones.forEach(z => z.classList.add('page-drag-active'));
  });
  window.addEventListener('dragleave', () => {
    pageDragCount = Math.max(0, pageDragCount - 1);
    if (pageDragCount === 0) zones.forEach(z => z.classList.remove('page-drag-active'));
  });
  window.addEventListener('drop', () => {
    pageDragCount = 0;
    zones.forEach(z => z.classList.remove('page-drag-active'));
  });

  function wireZone(zone) {
    zone.addEventListener('dragover', e => {
      e.preventDefault();
      e.stopPropagation();
      zone.classList.add('drag-over');
      zone.classList.remove('page-drag-active');
    });

    zone.addEventListener('dragleave', e => {
      e.stopPropagation();
      zone.classList.remove('drag-over');
    });

    zone.addEventListener('drop', e => {
      e.preventDefault();
      e.stopPropagation();
      zone.classList.remove('drag-over');
      zone.classList.remove('page-drag-active');
      pageDragCount = 0;
      zones.forEach(z => z.classList.remove('page-drag-active'));

      const file = e.dataTransfer?.files?.[0];
      if (!file) return;

      if (!file.name.toLowerCase().endsWith('.xlsx')) {
        alert('Please drop an Excel (.xlsx) file.');
        return;
      }

      const reportType = detectReportType(file.name);
      if (!reportType) {
        alert('Unrecognized report file. Expected a "Daily Available Report" or "Daily Audit Report" file.');
        return;
      }

      // Show processing state
      const icon = zone.querySelector('.report-drop-icon');
      const label = zone.querySelector('.report-drop-label');
      const origIcon = icon.textContent;
      const origLabel = label.textContent;
      zone.classList.add('processing');
      icon.textContent = '⏳';
      label.textContent = 'Processing…';

      const reader = new FileReader();
      reader.onload = ev => {
        try {
          const buffer = ev.target.result;
          const workbook = XLSX.read(new Uint8Array(buffer), { type: 'array' });
          let html;
          if (reportType === 'available') {
            html = generateAvailableReportHtml(processAvailableReport(workbook, file.name));
          } else if (reportType === 'audit') {
            html = generateAuditReportHtml(processAuditReport(workbook, file.name));
          }
          openPrintView(html);
        } catch (err) {
          alert('Error processing report: ' + err.message);
        } finally {
          zone.classList.remove('processing');
          icon.textContent = origIcon;
          label.textContent = origLabel;
        }
      };
      reader.onerror = () => {
        alert('Failed to read file.');
        zone.classList.remove('processing');
        icon.textContent = origIcon;
        label.textContent = origLabel;
      };
      reader.readAsArrayBuffer(file);
    });
  }

  zones.forEach(wireZone);
}

/* ============================================================
   FIND BUSINESS MODAL
   ============================================================ */
function openFindBusinessModal() {
  document.getElementById('find-biz-overlay').classList.remove('hidden');
  document.getElementById('find-biz-modal').classList.remove('hidden');
  renderFindBizBody();
}

function closeFindBusinessModal() {
  document.getElementById('find-biz-overlay').classList.add('hidden');
  document.getElementById('find-biz-modal').classList.add('hidden');
}

function renderFindBizBody() {
  const body = document.getElementById('find-biz-body');
  body.innerHTML = '';

  // Search form
  const form = document.createElement('div');
  form.className = 'find-biz-form';

  const nameRow = document.createElement('div');
  nameRow.className = 'form-row';
  const nameLabel = document.createElement('label');
  nameLabel.className = 'form-label';
  nameLabel.textContent = 'Business Name';
  const nameInput = document.createElement('input');
  nameInput.type = 'text';
  nameInput.id = 'find-biz-name';
  nameInput.placeholder = 'e.g. Storage Star';
  nameInput.value = S.settings.companyName || '';
  nameRow.appendChild(nameLabel);
  nameRow.appendChild(nameInput);
  form.appendChild(nameRow);

  const splitRow = document.createElement('div');
  splitRow.className = 'form-row-split';

  const cityCol = document.createElement('div');
  const cityLabel = document.createElement('label');
  cityLabel.className = 'form-label';
  cityLabel.textContent = 'City';
  const cityInput = document.createElement('input');
  cityInput.type = 'text';
  cityInput.id = 'find-biz-city';
  cityInput.placeholder = 'e.g. Hayden';
  cityCol.appendChild(cityLabel);
  cityCol.appendChild(cityInput);

  const stateCol = document.createElement('div');
  const stateLabel = document.createElement('label');
  stateLabel.className = 'form-label';
  stateLabel.textContent = 'State';
  const stateInput = document.createElement('input');
  stateInput.type = 'text';
  stateInput.id = 'find-biz-state';
  stateInput.placeholder = 'e.g. ID';
  stateInput.style.cssText = 'text-transform:uppercase';
  stateCol.appendChild(stateLabel);
  stateCol.appendChild(stateInput);

  splitRow.appendChild(cityCol);
  splitRow.appendChild(stateCol);
  form.appendChild(splitRow);

  const searchBtn = document.createElement('button');
  searchBtn.className = 'btn btn-primary';
  searchBtn.style.cssText = 'width:100%;padding:10px;font-size:14px';
  searchBtn.textContent = '🔍 Search';
  searchBtn.addEventListener('click', () => runFindBusinessSearch());
  form.appendChild(searchBtn);
  body.appendChild(form);

  // Results area
  const resultsArea = document.createElement('div');
  resultsArea.id = 'find-biz-results-area';
  body.appendChild(resultsArea);

  // Allow Enter key to trigger search
  [nameInput, cityInput, stateInput].forEach(inp => {
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') runFindBusinessSearch(); });
  });
}

async function runFindBusinessSearch() {
  const name  = (document.getElementById('find-biz-name')?.value || '').trim();
  const city  = (document.getElementById('find-biz-city')?.value || '').trim();
  const state = (document.getElementById('find-biz-state')?.value || '').trim();

  if (!name) { alert('Please enter a business name.'); return; }

  const query = [name, city, state].filter(Boolean).join(' ');
  const resultsArea = document.getElementById('find-biz-results-area');
  if (!resultsArea) return;

  resultsArea.innerHTML = `
    <div class="find-biz-status">
      <div class="find-biz-spinner"></div>
      <div>Searching…</div>
    </div>`;

  try {
    const url = 'https://local-business-data.p.rapidapi.com/search?query='
      + encodeURIComponent(query)
      + '&limit=5&language=en&region=us&extract_emails_and_contacts=false';

    const resp = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'x-rapidapi-host': 'local-business-data.p.rapidapi.com',
        'x-rapidapi-key': GBP_API_KEY,
      }
    });

    if (!resp.ok) throw new Error('API request failed: ' + resp.status);
    const json = await resp.json();
    renderFindBizResults(resultsArea, json.data || []);
  } catch (err) {
    resultsArea.innerHTML = `<div class="find-biz-status" style="color:#EF4444">
      ⚠️ Search failed. Please check your connection and try again.
    </div>`;
  }
}

function renderFindBizResults(container, businesses) {
  if (!businesses.length) {
    container.innerHTML = '<div class="find-biz-status">No businesses found. Try a different search.</div>';
    return;
  }

  const list = document.createElement('div');
  list.className = 'find-biz-results';

  businesses.forEach(biz => {
    const card = document.createElement('div');
    card.className = 'find-biz-card';

    // Photo or placeholder
    if (biz.photos_sample && biz.photos_sample[0]?.photo_url) {
      const img = document.createElement('img');
      img.className = 'find-biz-card-photo';
      img.src = biz.photos_sample[0].photo_url;
      img.alt = '';
      img.onerror = function() {
        this.replaceWith(makeFindBizPlaceholder());
      };
      card.appendChild(img);
    } else {
      card.appendChild(makeFindBizPlaceholder());
    }

    // Info
    const info = document.createElement('div');
    info.className = 'find-biz-card-info';

    const nameEl = document.createElement('div');
    nameEl.className = 'find-biz-card-name';
    nameEl.textContent = biz.name || '(unnamed)';
    info.appendChild(nameEl);

    if (biz.type) {
      const typeEl = document.createElement('div');
      typeEl.className = 'find-biz-card-type';
      typeEl.textContent = biz.type;
      info.appendChild(typeEl);
    }

    const addressParts = [biz.street_address, biz.city, biz.state, biz.zipcode].filter(Boolean);
    if (addressParts.length) {
      const addrEl = document.createElement('div');
      addrEl.className = 'find-biz-card-address';
      addrEl.textContent = addressParts.join(', ');
      info.appendChild(addrEl);
    } else if (biz.full_address) {
      const addrEl = document.createElement('div');
      addrEl.className = 'find-biz-card-address';
      addrEl.textContent = biz.full_address;
      info.appendChild(addrEl);
    }

    const metaEl = document.createElement('div');
    metaEl.className = 'find-biz-card-meta';
    if (biz.rating != null) metaEl.innerHTML += `<span>⭐ ${biz.rating} (${biz.review_count || 0})</span>`;
    if (biz.opening_status) metaEl.innerHTML += `<span>${esc(biz.opening_status)}</span>`;
    if (biz.phone_number) metaEl.innerHTML += `<span>${esc(biz.phone_number)}</span>`;
    info.appendChild(metaEl);

    card.appendChild(info);

    // Select button
    const selectBtn = document.createElement('button');
    selectBtn.className = 'btn btn-primary find-biz-card-select';
    selectBtn.textContent = 'Select';
    selectBtn.addEventListener('click', async () => {
      S.settings.gbpBusinessId = biz.business_id;
      await saveData();
      await new Promise(res => chrome.storage.local.remove('gbpCache', res));
      gbpHasNewReviews = false;
      updateGbpBadge();
      initGbp();
      closeFindBusinessModal();
      renderSettingsBody();
    });
    card.appendChild(selectBtn);

    list.appendChild(card);
  });

  container.innerHTML = '';
  container.appendChild(list);
}

function makeFindBizPlaceholder() {
  const el = document.createElement('div');
  el.className = 'find-biz-card-photo-placeholder';
  el.textContent = '🏢';
  return el;
}

/* ============================================================
   GOOGLE BUSINESS PROFILE
   ============================================================ */
function getGbpApiUrl() {
  const id = S?.settings?.gbpBusinessId?.trim() || '';
  if (!id) return null;
  return 'https://local-business-data.p.rapidapi.com/business-details' +
    '?business_id=' + encodeURIComponent(id) +
    '&extract_emails_and_contacts=false&extract_share_link=false&region=us&language=en';
}
const GBP_API_KEY  = '9f3695d2f7msh29eab11306a3d10p177032jsn33599539479b';
const GBP_CACHE_TTL = 12 * 60 * 60 * 1000; // 12 hours
const GBP_CACHE_VER = 2; // bump to invalidate stale cached data

let gbpHasNewReviews = false;

function loadGbpCache() {
  return new Promise(resolve => {
    chrome.storage.local.get('gbpCache', r => {
      const c = r.gbpCache || null;
      // Invalidate cache if it's from an older schema version
      if (c && c.v !== GBP_CACHE_VER) { resolve(null); return; }
      resolve(c);
    });
  });
}

function saveGbpCache(data, knownReviewCount) {
  return new Promise(resolve => {
    chrome.storage.local.set({
      gbpCache: { v: GBP_CACHE_VER, data, fetchedAt: Date.now(), knownReviewCount }
    }, resolve);
  });
}

async function fetchGbpData() {
  const url = getGbpApiUrl();
  if (!url) throw new Error('No business ID configured');
  const resp = await fetch(url, {
    headers: {
      'x-rapidapi-host': 'local-business-data.p.rapidapi.com',
      'x-rapidapi-key': GBP_API_KEY,
      'Content-Type': 'application/json'
    }
  });
  if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
  const json = await resp.json();
  console.log('[GBP] Raw API response:', JSON.stringify(json, null, 2));
  if (!json.data || !json.data.length) throw new Error('No data in response');
  return json.data[0];
}

async function initGbp() {
  // Show/hide the GBP header button based on whether a business ID is set
  const gbpBtn = document.getElementById('gbp-btn');
  if (gbpBtn) gbpBtn.style.display = S?.settings?.gbpBusinessId?.trim() ? '' : 'none';

  if (!S?.settings?.gbpBusinessId?.trim()) return; // no ID — nothing to fetch

  try {
    const cache = await loadGbpCache();
    const now = Date.now();

    if (cache && (now - cache.fetchedAt) < GBP_CACHE_TTL) {
      // Cache is still fresh — just check if review count has grown
      if (cache.data.review_count > cache.knownReviewCount) {
        gbpHasNewReviews = true;
      }
    } else {
      // Stale or missing — fetch fresh data
      try {
        const data = await fetchGbpData();
        const oldKnown = cache ? cache.knownReviewCount : data.review_count;
        if (cache && data.review_count > oldKnown) {
          gbpHasNewReviews = true;
        }
        // Preserve the old knownReviewCount — only bump it when user opens the panel
        await saveGbpCache(data, oldKnown);
      } catch (_) {
        // Fetch failed silently — use stale cache if available
      }
    }

    updateGbpBadge();
  } catch (_) {
    // Non-critical widget — never throw
  }
}

function updateGbpBadge() {
  const badge = document.getElementById('gbp-badge');
  if (badge) badge.classList.toggle('hidden', !gbpHasNewReviews);
}

function openGbp() {
  document.getElementById('gbp-overlay').classList.remove('hidden');
  document.getElementById('gbp-panel').classList.remove('hidden');
  renderGbpPanel();
}

function closeGbp() {
  document.getElementById('gbp-overlay').classList.add('hidden');
  document.getElementById('gbp-panel').classList.add('hidden');
}

async function refreshGbpData() {
  const body = document.getElementById('gbp-body');
  if (!S?.settings?.gbpBusinessId?.trim()) { renderGbpPanel(); return; }
  if (body) body.innerHTML = '<div class="gbp-loading">Refreshing…</div>';
  try {
    const data = await fetchGbpData();
    const cache = await loadGbpCache();
    const oldKnown = cache ? cache.knownReviewCount : data.review_count;
    if (cache && data.review_count > oldKnown) {
      gbpHasNewReviews = true;
    }
    // After a manual refresh opened in the panel, bump knownReviewCount
    await saveGbpCache(data, data.review_count);
    gbpHasNewReviews = false;
    updateGbpBadge();
    renderGbpPanel();
  } catch (e) {
    const body = document.getElementById('gbp-body');
    if (body) body.innerHTML = '<div class="gbp-error">Failed to refresh. Check your connection and try again.</div>';
  }
}

async function renderGbpPanel() {
  const body = document.getElementById('gbp-body');
  if (!body) return;

  if (!S?.settings?.gbpBusinessId?.trim()) {
    body.innerHTML = '<div class="gbp-error" style="text-align:center;padding:24px 16px">'
      + '<div style="font-size:28px;margin-bottom:10px">🏢</div>'
      + '<div style="font-size:14px;font-weight:600;color:var(--headline);margin-bottom:6px">No Business ID configured</div>'
      + '<div style="font-size:12px;color:var(--subtext);line-height:1.5">Go to <strong>Settings → Google Business Profile</strong> and paste your Google Business ID to enable this widget.</div>'
      + '</div>';
    return;
  }

  const cache = await loadGbpCache();
  if (!cache || !cache.data) {
    body.innerHTML = '<div class="gbp-error">No data available. Click ↻ to load.</div>';
    return;
  }

  const d = cache.data;

  // Dismiss new-review state when user views panel
  if (gbpHasNewReviews) {
    gbpHasNewReviews = false;
    await saveGbpCache(d, d.review_count);
    updateGbpBadge();
  }

  // Helpers
  const rating       = typeof d.rating === 'number' ? d.rating : 0;
  const totalReviews = d.review_count || 0;
  const rpr          = d.reviews_per_rating || {};

  // Cache age
  const ageMs    = Date.now() - cache.fetchedAt;
  const ageHours = Math.floor(ageMs / 3600000);
  const ageMins  = Math.floor((ageMs % 3600000) / 60000);
  const ageStr   = ageHours > 0 ? `${ageHours}h ${ageMins}m ago` : `${ageMins}m ago`;

  // Today's day name
  const DAY_NAMES = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  const todayName = DAY_NAMES[new Date().getDay()];

  // Star HTML
  function starsHtml(r) {
    let out = '';
    for (let i = 1; i <= 5; i++) {
      if (r >= i)           out += '<span class="gbp-star gbp-star-full">★</span>';
      else if (r >= i - 0.5) out += '<span class="gbp-star gbp-star-half">★</span>';
      else                   out += '<span class="gbp-star gbp-star-empty">★</span>';
    }
    return out;
  }

  // Star breakdown bars
  const starBarsHtml = [5,4,3,2,1].map(s => {
    const count = rpr[String(s)] || 0;
    const pct   = totalReviews > 0 ? Math.round((count / totalReviews) * 100) : 0;
    return `
      <div class="gbp-bar-row">
        <span class="gbp-bar-label">${s}★</span>
        <div class="gbp-bar-track"><div class="gbp-bar-fill gbp-bar-${s}" style="width:${pct}%"></div></div>
        <span class="gbp-bar-count">${count.toLocaleString()}</span>
      </div>`;
  }).join('');

  // Hours rows
  const hoursObj  = d.working_hours || {};
  const hoursHtml = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'].map(day => {
    const hrs    = hoursObj[day];
    const hrsStr = Array.isArray(hrs) ? hrs.join(', ') : (typeof hrs === 'string' ? hrs : 'Closed');
    const isToday = day === todayName;
    return `
      <div class="gbp-hours-row${isToday ? ' gbp-hours-today' : ''}">
        <span class="gbp-hours-day">${day}</span>
        <span class="gbp-hours-time">${esc(hrsStr)}</span>
        ${isToday ? '<span class="gbp-today-badge">Today</span>' : ''}
      </div>`;
  }).join('');

  // Contact rows
  const addr   = d.full_address || d.address || '';
  const phone  = d.phone_number || d.phone || '';
  const website = d.website || '';
  const contactHtml = [
    addr    ? `<div class="gbp-contact-row"><span class="gbp-contact-icon">📍</span><span>${esc(addr)}</span></div>` : '',
    phone   ? `<div class="gbp-contact-row"><span class="gbp-contact-icon">📞</span><a class="gbp-phone" href="tel:${esc(phone)}">${esc(phone)}</a></div>` : '',
    website ? `<div class="gbp-contact-row"><span class="gbp-contact-icon">🌐</span><a class="gbp-website" href="${esc(website)}" target="_blank">${esc(website.replace(/^https?:\/\//, '').replace(/\/$/, ''))}</a></div>` : '',
  ].join('');

  body.innerHTML = `
    <div class="gbp-business-name">${esc(d.name || 'Business')}</div>
    ${d.main_category ? `<div class="gbp-category">${esc(d.main_category)}</div>` : '<div class="gbp-category">&nbsp;</div>'}

    <div class="gbp-rating-card">
      <div class="gbp-rating-left">
        <div class="gbp-big-rating">${rating.toFixed(1)}</div>
        <div class="gbp-stars-row">${starsHtml(rating)}</div>
        <div class="gbp-review-count">${totalReviews.toLocaleString()} reviews</div>
      </div>
      <div class="gbp-rating-right">${starBarsHtml}</div>
    </div>

    <div class="gbp-contact-section">${contactHtml}</div>

    <div class="gbp-section-label">Hours</div>
    <div class="gbp-hours">${hoursHtml}</div>

    <div class="gbp-footer">Last updated ${ageStr}</div>
  `;
}

/* ============================================================
   HEADER EVENTS
   ============================================================ */
function attachHeaderEvents() {
  document.getElementById('gbp-btn')?.addEventListener('click', openGbp);
  document.getElementById('gbp-close')?.addEventListener('click', closeGbp);
  document.getElementById('gbp-overlay')?.addEventListener('click', closeGbp);
  document.getElementById('gbp-refresh-btn')?.addEventListener('click', refreshGbpData);

  document.getElementById('log-btn')?.addEventListener('click', openLog);
  document.getElementById('log-close')?.addEventListener('click', closeLog);
  document.getElementById('log-overlay')?.addEventListener('click', closeLog);

  document.getElementById('settings-btn')?.addEventListener('click', openSettings);
  document.getElementById('settings-close')?.addEventListener('click', closeSettings);
  document.getElementById('settings-overlay')?.addEventListener('click', closeSettings);

  document.getElementById('task-modal-overlay')?.addEventListener('click', closeModal);
  document.getElementById('modal-close')?.addEventListener('click', closeModal);

  document.getElementById('find-biz-overlay')?.addEventListener('click', closeFindBusinessModal);
  document.getElementById('find-biz-close')?.addEventListener('click', closeFindBusinessModal);

  document.getElementById('add-board-btn')?.addEventListener('click', addBoard);

  document.getElementById('google-search-form')?.addEventListener('submit', e => {
    e.preventDefault();
    const q = document.getElementById('google-search-input').value.trim();
    if (q) window.open('https://www.google.com/search?q=' + encodeURIComponent(q), '_blank');
  });

  // User dropdown toggle
  document.getElementById('current-user-wrap')?.addEventListener('click', e => {
    const dropdown = document.getElementById('user-dropdown');
    if (!dropdown) return;
    e.stopPropagation();
    dropdown.classList.toggle('hidden');
  });

  document.addEventListener('click', () => {
    document.getElementById('user-dropdown')?.classList.add('hidden');
  });

  // Keyboard: Escape closes modals
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeModal();
      closeSettings();
      closeLog();
      closeGbp();
      closeAllDropdowns();
    }
  });
}

/* ============================================================
   INITIALIZATION
   ============================================================ */
async function init() {
  let data = await loadData();
  let isNew = false;

  if (!data) {
    data = makeDefaultData();
    data.currentBoardId = data.boards[0].id;
    isNew = true;
  }

  // Ensure currentBoardId is valid
  if (!data.boards.find(b => b.id === data.currentBoardId)) {
    data.currentBoardId = data.boards[0]?.id || null;
  }

  // Migrate: ensure nextTaskNum exists
  if (!data.nextTaskNum) data.nextTaskNum = 1;
  // Migrate: ensure log exists
  if (!data.log) data.log = [];
  // Migrate: ensure license exists
  if (!data.settings.license) data.settings.license = { key: null, status: 'none', email: null, activatedAt: null };
  // Migrate: ensure gbpBusinessId exists
  if (!('gbpBusinessId' in data.settings)) data.settings.gbpBusinessId = '';
  // Migrate: ensure reportsEnabled exists
  if (!('reportsEnabled' in data.settings)) data.settings.reportsEnabled = false;
  // Migrate: ensure uiTheme exists
  if (!('uiTheme' in data.settings)) data.settings.uiTheme = 'default';
  // Migrate: convert any emoji icons to named icons
  migrateIconsInData(data);

  S = data;

  // Apply theme + UI theme + background
  applyTheme(S.settings.theme);
  applyUiTheme(S.settings.uiTheme);
  applyBackground(S.settings.background || null);

  // Validate currentUserId
  if (currentUserId && !S.settings.users.find(u => u.id === currentUserId)) {
    currentUserId = null;
    localStorage.removeItem('kb_currentUserId');
  }

  // Render
  renderHeader();
  renderBoard();

  // Attach events
  initLogoUpload();
  attachBoardEvents();
  attachHeaderEvents();
  initReportDropZone();
  applyReportsVisibility();

  // Background GBP data fetch (non-blocking)
  initGbp();

  // Persist initial default state so it survives tab close
  if (isNew) saveData();
}

init();
