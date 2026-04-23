// Storage KanBan - Service Worker

// Generate a simple icon as a data URL using OffscreenCanvas
async function buildIconDataUrl() {
  try {
    const size = 128;
    const canvas = new OffscreenCanvas(size, size);
    const ctx = canvas.getContext('2d');

    // Blue background
    ctx.fillStyle = '#3B82F6';
    ctx.fillRect(0, 0, size, size);

    // White kanban column bars
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(18, 24, 24, 80);   // left column
    ctx.fillRect(52, 24, 24, 50);   // middle column
    ctx.fillRect(86, 24, 24, 65);   // right column

    // Task lines on each bar
    ctx.fillStyle = 'rgba(255,255,255,0.4)';
    ctx.fillRect(22, 38, 16, 4);
    ctx.fillRect(22, 46, 16, 4);
    ctx.fillRect(56, 38, 16, 4);
    ctx.fillRect(90, 38, 16, 4);
    ctx.fillRect(90, 46, 16, 4);
    ctx.fillRect(90, 54, 16, 4);

    const blob = await canvas.convertToBlob({ type: 'image/png' });
    const ab = await blob.arrayBuffer();
    const bytes = new Uint8Array(ab);
    let binary = '';
    bytes.forEach(b => { binary += String.fromCharCode(b); });
    return 'data:image/png;base64,' + btoa(binary);
  } catch (e) {
    return null;
  }
}

let _iconDataUrl = null;
async function getIcon() {
  if (!_iconDataUrl) _iconDataUrl = await buildIconDataUrl();
  return _iconDataUrl;
}

chrome.runtime.onInstalled.addListener(async () => {
  console.log('Storage KanBan installed.');
  // Pre-generate icon
  await getIcon();
});

// Handle alarms for task due date notifications
chrome.alarms.onAlarm.addListener(async (alarm) => {
  if (!alarm.name.startsWith('kb-task-')) return;

  const taskId = alarm.name.replace('kb-task-', '');

  try {
    const result = await chrome.storage.local.get('kanbanData');
    const data = result.kanbanData;
    if (!data) return;

    let foundTask = null;
    for (const board of data.boards) {
      for (const col of board.columns) {
        const task = col.tasks.find(t => t.id === taskId);
        if (task) { foundTask = task; break; }
      }
      if (foundTask) break;
    }

    if (!foundTask) return;

    const iconUrl = await getIcon();
    const notifOpts = {
      type: 'basic',
      title: `Task Due: ${foundTask.title}`,
      message: foundTask.dueDate
        ? `Due: ${foundTask.dueDate}${foundTask.unitNumber ? ' | ' + foundTask.unitNumber : ''}`
        : 'This task is due now.',
      priority: 2
    };
    if (iconUrl) notifOpts.iconUrl = iconUrl;

    await chrome.notifications.create(`kb-notif-${taskId}`, notifOpts);
  } catch (e) {
    console.error('Alarm handler error:', e);
  }
});

// Schedule or clear an alarm for a task
chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg.type === 'SCHEDULE_ALARM') {
    const { taskId, dueDate, alarmOn } = msg;
    const alarmName = `kb-task-${taskId}`;

    if (alarmOn && dueDate) {
      const dueMs = new Date(dueDate + 'T09:00:00').getTime();
      const nowMs = Date.now();
      if (dueMs > nowMs) {
        chrome.alarms.create(alarmName, { when: dueMs });
      }
    } else {
      chrome.alarms.clear(alarmName);
    }
    sendResponse({ ok: true });
  }
  return true;
});
