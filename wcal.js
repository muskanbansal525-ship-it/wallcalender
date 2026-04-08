// ─── DATA ───
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const TAGLINES = ['New beginnings & fresh starts','Warmth in the cold','Spring stirs awake','Bloom & renewal','Warmth returns','Midsummer glow','Languid summer days','Harvest begins','Crisp autumn air','Falling leaves','Gathering & gratitude','Festive & magical'];
const WEATHER = ['☀️ Cool & fresh','❄️ Cold & crisp','🌦 Warming up','🌸 Mild & breezy','🌤 Sunny & warm','☀️ Hot days ahead','🌞 Peak summer','🌤 Warm & sunny','🍂 Cool breeze','🍁 Crisp & golden','🌧 Rainy season','❄️ Cold & festive'];

const PALETTES = [
  {sky:['#f9d29d','#f4a261','#e76f51'],gnd:['#264653','#2a9d8f'],acc:'#e9c46a'},
  {sky:['#d6eaf8','#aed6f1','#85c1e9'],gnd:['#1a5276','#154360'],acc:'#ade8f4'},
  {sky:['#d5f5e3','#a9dfbf','#7dcea0'],gnd:['#1e8449','#145a32'],acc:'#52be80'},
  {sky:['#fde8d8','#fad7c1','#f5cba7'],gnd:['#784212','#512e13'],acc:'#f39c12'},
  {sky:['#eaf2ff','#d6eaf8','#aed6f1'],gnd:['#1a5276','#0b2b47'],acc:'#3498db'},
  {sky:['#fdedec','#fad7d5','#f1948a'],gnd:['#641e16','#4a0e0e'],acc:'#e74c3c'},
  {sky:['#e8f8f5','#a3e4d7','#76d7c4'],gnd:['#0e6655','#0a5344'],acc:'#1abc9c'},
  {sky:['#fef9e7','#fdebd0','#fad7a0'],gnd:['#784212','#5d3912'],acc:'#f39c12'},
  {sky:['#f5eef8','#e8daef','#d7bde2'],gnd:['#4a235a','#311b54'],acc:'#9b59b6'},
  {sky:['#eafaf1','#d5f5e3','#abebc6'],gnd:['#1d6a33','#145a32'],acc:'#27ae60'},
  {sky:['#fdfefe','#eaf2ff','#d6eaf8'],gnd:['#2e4057','#1a2b40'],acc:'#85c1e9'},
  {sky:['#fef9e7','#fef5e4','#fdebd0'],gnd:['#5d3912','#3d2409'],acc:'#d4ac0d'}
];

const RANGE_COLORS = [
  {id:1, hex:'#2563eb', bg:'rgba(37,99,235,0.13)', cls:'r1'},
  {id:2, hex:'#16a34a', bg:'rgba(22,163,74,0.13)',  cls:'r2'},
  {id:3, hex:'#d97706', bg:'rgba(217,119,6,0.13)',  cls:'r3'},
  {id:4, hex:'#dc2626', bg:'rgba(220,38,38,0.13)',  cls:'r4'},
  {id:5, hex:'#7c3aed', bg:'rgba(124,58,237,0.13)', cls:'r5'},
];

// ─── Indian Festivals (fixed dates, common approximations) ───
// Key: 'M-D' (month 1-based, day)
const FESTIVALS = {
  '1-1':   '🎆 New Year',
  '1-14':  '🪁 Makar Sankranti',
  '1-26':  '🇮🇳 Republic Day',
  '2-14':  '🌸 Basant Panchami',
  '2-26':  '🔱 Maha Shivratri',
  '3-8':   '👩 Womens Day',
  '3-25':  '🎨 Holi',
  '3-29':  '✝️ Good Friday',
  '4-1':   '🌺 Ugadi/Gudi Padwa',
  '4-6':   '🏹 Ram Navami',
  '4-13':  '🌾 Baisakhi',
  '4-14':  '📚 Ambedkar Jayanti',
  '5-23':  '☸️ Buddha Purnima',
  '8-9':   '🪢 Raksha Bandhan',
  '8-15':  '🇮🇳 Independence Day',
  '8-16':  '🦚 Janmashtami',
  '9-7':   '🐘 Ganesh Chaturthi',
  '10-2':  '🕊️ Gandhi Jayanti',
  '10-12': '🪔 Navratri Begins',
  '10-20': '🏹 Dussehra',
  '10-24': '🪔 Diwali',
  '10-26': '🐄 Govardhan Puja',
  '10-27': '🎁 Bhai Dooj',
  '11-5':  '🌅 Chhath Puja',
  '11-15': '☬ Guru Nanak Jayanti',
  '12-25': '🎄 Christmas',
  '12-31': '🎆 New Year Eve',
};

function getFestival(month, day) {
  // month is 0-based internally
  return FESTIVALS[`${month + 1}-${day}`] || null;
}

// ─── Hindu Tithi ───
const TITHI_NAMES = [
  'Pratipada','Dwitiya','Tritiya','Chaturthi','Panchami',
  'Shashthi','Saptami','Ashtami','Navami','Dashami',
  'Ekadashi','Dwadashi','Trayodashi','Chaturdashi','Purnima',
  'Pratipada','Dwitiya','Tritiya','Chaturthi','Panchami',
  'Shashthi','Saptami','Ashtami','Navami','Dashami',
  'Ekadashi','Dwadashi','Trayodashi','Chaturdashi','Amavasya'
];
const PAKSHA = [
  'Shukla','Shukla','Shukla','Shukla','Shukla','Shukla','Shukla','Shukla','Shukla','Shukla','Shukla','Shukla','Shukla','Shukla','Shukla',
  'Krishna','Krishna','Krishna','Krishna','Krishna','Krishna','Krishna','Krishna','Krishna','Krishna','Krishna','Krishna','Krishna','Krishna','Krishna'
];

function gregorianToJD(y, m, d) {
  const a = Math.floor((14 - m) / 12);
  const yr = y + 4800 - a;
  const mn = m + 12*a - 3;
  return d + Math.floor((153*mn + 2) / 5) + 365*yr + Math.floor(yr/4) - Math.floor(yr/100) + Math.floor(yr/400) - 32045;
}

function hinduDate(gregYear, gregMonth, gregDay) {
  const jd = gregorianToJD(gregYear, gregMonth + 1, gregDay);
  const synodicMonth = 29.53058867;
  const knownNewMoon = 2451550.09766;
  const daysSince = jd - knownNewMoon;
  const cyclePos  = ((daysSince % synodicMonth) + synodicMonth) % synodicMonth;
  const tithiIdx  = Math.min(Math.floor(cyclePos / (synodicMonth / 30)), 29);
  return {
    tName:  TITHI_NAMES[tithiIdx],
    paksha: PAKSHA[tithiIdx],
    tithi:  (tithiIdx % 15) + 1,
    vsYear: gregYear + (gregMonth >= 3 ? 57 : 56)
  };
}

// ─── State ───
const TODAY = new Date();
let curYear  = TODAY.getFullYear();
let curMonth = TODAY.getMonth();
let dragStart = null, dragEnd = null, isDragging = false, hoverD = null;
let currentView = 'cal';
let selectedDay = null;

// ─── Storage ───
const RANGES_KEY     = 'wcal_ranges';
const REMINDERS_KEY  = 'wcal_reminders';
const DATE_NOTES_KEY = 'wcal_datenotes';
let ranges = [], reminders = [], dateNotes = {};

function saveRanges()    { try { localStorage.setItem(RANGES_KEY,    JSON.stringify(ranges));    } catch(e){} }
function loadRanges()    { try { const d = localStorage.getItem(RANGES_KEY);    if(d) ranges    = JSON.parse(d); } catch(e){} }
function saveReminders() { try { localStorage.setItem(REMINDERS_KEY, JSON.stringify(reminders)); } catch(e){} }
function loadReminders() { try { const d = localStorage.getItem(REMINDERS_KEY); if(d) reminders = JSON.parse(d); } catch(e){} }
function saveDateNotes() { try { localStorage.setItem(DATE_NOTES_KEY,JSON.stringify(dateNotes)); } catch(e){} }
function loadDateNotes() { try { const d = localStorage.getItem(DATE_NOTES_KEY);if(d) dateNotes = JSON.parse(d); } catch(e){} }

// ─── Utilities ───
function dkey(y, m, d) { return `${y}-${String(m+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`; }
function daysInMonth(y, m) { return new Date(y, m+1, 0).getDate(); }
function firstDay(y, m)    { return new Date(y, m, 1).getDay(); }
function isToday(d) { return curYear === TODAY.getFullYear() && curMonth === TODAY.getMonth() && d === TODAY.getDate(); }
function getColor(cid) { return RANGE_COLORS.find(c => c.id === cid) || RANGE_COLORS[0]; }

// Days left in year
function daysLeftInYear() {
  const endOfYear = new Date(TODAY.getFullYear(), 11, 31);
  const diff = endOfYear - TODAY;
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}
// Days left in month
function daysLeftInMonth() {
  const lastDay = new Date(curYear, curMonth + 1, 0).getDate();
  if (curYear === TODAY.getFullYear() && curMonth === TODAY.getMonth()) {
    return lastDay - TODAY.getDate();
  }
  return lastDay;
}

// ─── Toast ───
function toast(msg) {
  const w = document.getElementById('toastWrap');
  const t = document.createElement('div');
  t.className = 'toast'; t.textContent = msg;
  w.appendChild(t);
  requestAnimationFrame(() => t.classList.add('show'));
  setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 350); }, 2800);
}

// ─── Modal ───
function openModal(title, html, onAfter) {
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('modalBody').innerHTML    = html;
  document.getElementById('overlay').classList.add('open');
  if (onAfter) onAfter();
}
function closeModal() { document.getElementById('overlay').classList.remove('open'); }
document.getElementById('modalClose').addEventListener('click', closeModal);
document.getElementById('overlay').addEventListener('click', e => {
  if (e.target === document.getElementById('overlay')) closeModal();
});

// ─── Hero Canvas ───
function drawHero(m) {
  const canvas = document.getElementById('heroCanvas');
  const ctx = canvas.getContext('2d');
  const W = canvas.offsetWidth || 700, H = canvas.offsetHeight || 200;
  canvas.width = W; canvas.height = H;
  const p = PALETTES[m];
  const sg = ctx.createLinearGradient(0, 0, 0, H * .65);
  sg.addColorStop(0, p.sky[0]); sg.addColorStop(.5, p.sky[1]); sg.addColorStop(1, p.sky[2]);
  ctx.fillStyle = sg; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = p.acc; ctx.beginPath(); ctx.arc(W * .82, H * .22, 28, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,.2)';
  [[W*.1,H*.18,55,22],[W*.33,H*.12,72,27],[W*.56,H*.22,48,18]].forEach(([cx,cy,rw,rh]) => {
    ctx.beginPath(); ctx.ellipse(cx, cy, rw, rh, 0, 0, Math.PI * 2); ctx.fill();
  });
  const gg = ctx.createLinearGradient(0, H * .54, 0, H);
  gg.addColorStop(0, p.gnd[0]); gg.addColorStop(1, p.gnd[1]);
  ctx.fillStyle = gg;
  ctx.beginPath(); ctx.moveTo(0, H * .63);
  for (let x = 0; x <= W; x += W/8) ctx.lineTo(x, H * .63 + Math.sin(x/W*Math.PI*2+m)*H*.05);
  ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.fill();
  ctx.beginPath(); ctx.moveTo(0, H * .77);
  for (let x = 0; x <= W; x += W/6) ctx.lineTo(x, H * .77 + Math.cos(x/W*Math.PI*1.5+m*.7)*H*.04);
  ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.fill();
  if (m >= 10 || m <= 1) {
    ctx.fillStyle = 'rgba(255,255,255,.75)';
    for (let i = 0; i < 28; i++) {
      const sx = (Math.sin(i*37.3)*.5+.5)*W, sy = (Math.sin(i*51.7)*.5+.5)*H*.52, sr = 1.2+(i%3);
      ctx.beginPath(); ctx.arc(sx, sy, sr, 0, Math.PI*2); ctx.fill();
    }
  }
  if (m >= 2 && m <= 7) {
    ctx.strokeStyle = 'rgba(80,60,40,.4)'; ctx.lineWidth = 1.2;
    [[W*.2,H*.14],[W*.42,H*.09],[W*.62,H*.17]].forEach(([bx,by]) => {
      ctx.beginPath(); ctx.moveTo(bx-8,by); ctx.quadraticCurveTo(bx,by-5,bx+8,by); ctx.stroke();
    });
  }
}

// ─── Month strip ───
function renderMonthStrip() {
  const strip = document.getElementById('monthStrip');
  strip.innerHTML = '';
  MONTHS.forEach((mo, i) => {
    const el = document.createElement('div');
    el.className = 'ms-pill' + (i === curMonth ? ' active' : '');
    el.textContent = mo.slice(0, 3);
    el.addEventListener('click', () => { curMonth = i; clearDrag(); renderAll(); });
    strip.appendChild(el);
  });
  setTimeout(() => {
    const a = strip.querySelector('.active');
    if (a) a.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
  }, 60);
}

// ─── Days grid ───
function renderDays() {
  const grid = document.getElementById('daysGrid');
  grid.innerHTML = '';
  const days = daysInMonth(curYear, curMonth);
  const fd   = firstDay(curYear, curMonth);

  // Range map
  const rangeMap = {};
  ranges.filter(r => r.year === curYear && r.month === curMonth).forEach(r => {
    const c = getColor(r.colorId);
    for (let d = r.start; d <= r.end; d++) {
      if (!rangeMap[d]) rangeMap[d] = [];
      rangeMap[d].push({ cls: c.cls, hex: c.hex, note: r.note, label: r.label, isStart: d === r.start, isEnd: d === r.end });
    }
  });

  let dragLo = null, dragHi = null;
  if (dragStart !== null && hoverD !== null) {
    dragLo = Math.min(dragStart, hoverD); dragHi = Math.max(dragStart, hoverD);
  }

  for (let i = 0; i < fd; i++) {
    const el = document.createElement('div'); el.className = 'dc empty'; grid.appendChild(el);
  }

  for (let d = 1; d <= days; d++) {
    const el  = document.createElement('div');
    const dow = (fd + d - 1) % 7;
    let cls   = 'dc';
    if (dow === 0) cls += ' sunday';
    if (isToday(d)) cls += ' today';
    if (d === selectedDay) cls += ' selected-day';

    const rArr = rangeMap[d] || [];
    if (rArr.length) {
      const r = rArr[0];
      if (r.isStart && r.isEnd) cls += ` ${r.cls}-s ${r.cls}-e`;
      else if (r.isStart)       cls += ` ${r.cls}-s`;
      else if (r.isEnd)         cls += ` ${r.cls}-e`;
      else                      cls += ` ${r.cls}-m`;
    }

    if (dragLo !== null && !rArr.length) {
      if (d === dragLo && d === dragHi)   cls += ' drag-s drag-e';
      else if (d === dragLo)              cls += ' drag-s';
      else if (d === dragHi)             cls += ' drag-e';
      else if (d > dragLo && d < dragHi) cls += ' drag-m';
    }

    el.className = cls; el.dataset.d = d;

    // Day number
    const num = document.createElement('span');
    num.textContent = d;
    el.appendChild(num);

    // Festival label (shows instead of tithi)
    const fest = getFestival(curMonth, d);
    if (fest) {
      const fl = document.createElement('div');
      fl.className = 'festival-label';
      // show short name: strip emoji, take first word(s)
      const shortName = fest.replace(/^\S+\s/, '').split(' ').slice(0, 2).join(' ');
      fl.textContent = shortName;
      el.appendChild(fl);
    }

    // Dots (range)
    if (rArr.length) {
      const dr = document.createElement('div'); dr.className = 'dot-row';
      rArr.slice(0, 3).forEach(r => {
        const dot = document.createElement('div'); dot.className = 'dot'; dot.style.background = r.hex; dr.appendChild(dot);
      });
      el.appendChild(dr);
    }

    // Range note tooltip
    if (rArr.length && rArr[0].note) {
      const tt = document.createElement('div'); tt.className = 'range-note-tooltip'; tt.textContent = rArr[0].note; el.appendChild(tt);
    }

    // Note dot
    const dnKey = dkey(curYear, curMonth, d);
    if (dateNotes[dnKey]) {
      const ndot = document.createElement('div');
      ndot.className = 'note-dot' + (dateNotes[dnKey + '_done'] ? ' note-dot-done' : '');
      el.appendChild(ndot);
    }

    // Events
    el.addEventListener('pointerdown', e => {
      e.preventDefault();
      dragStart = d; isDragging = true; hoverD = d;
      el.setPointerCapture(e.pointerId);
      renderDays();
    });
    el.addEventListener('pointermove', e => {
      if (!isDragging) return;
      const target = document.elementFromPoint(e.clientX, e.clientY);
      const cell   = target?.closest?.('[data-d]');
      if (cell && cell.dataset.d) {
        const nd = parseInt(cell.dataset.d);
        if (nd !== hoverD) { hoverD = nd; renderDays(); }
      }
    });
    el.addEventListener('pointerup', () => {
      if (isDragging) {
        dragEnd = hoverD; isDragging = false;
        if (dragStart === dragEnd) { selectDay(d); clearDrag(); renderDays(); }
        else { finishDrag(); }
      }
    });

    grid.appendChild(el);
  }
  updateRangeBar();
}

document.addEventListener('mouseup', () => {
  if (isDragging) {
    dragEnd = hoverD; isDragging = false;
    if (dragStart === dragEnd || dragEnd === null) { clearDrag(); renderDays(); }
    else { finishDrag(); }
  }
});

function clearDrag() { dragStart = null; dragEnd = null; isDragging = false; hoverD = null; }

// ─── Select day / note panel ───
function selectDay(d) {
  selectedDay = d;
  const key   = dkey(curYear, curMonth, d);
  const panel = document.getElementById('dateNotePanel');
  const title = document.getElementById('dateNotePanelTitle');
  const text  = document.getElementById('dateNotePanelText');
  const inp   = document.getElementById('dateNoteInput');
  const festEl= document.getElementById('dateNoteFestival');

  title.textContent = `${MONTHS[curMonth]} ${d}, ${curYear}`;

  // Festival info
  const fest = getFestival(curMonth, d);
  if (fest) { festEl.style.display = 'block'; festEl.textContent = fest; }
  else { festEl.style.display = 'none'; }

  // Existing note
  const existing = dateNotes[key] || '';
  text.textContent = existing ? '✏️ ' + existing : '';
  inp.value = existing;
  panel.style.display = 'block';

  // Save / close buttons (clone to clear listeners)
  const saveBtn  = document.getElementById('dateNoteSaveBtn');
  const closeBtn = document.getElementById('dateNoteCloseBtn');
  const newSave  = saveBtn.cloneNode(true);
  const newClose = closeBtn.cloneNode(true);
  saveBtn.replaceWith(newSave);
  closeBtn.replaceWith(newClose);

  newSave.addEventListener('click', () => {
    const val = inp.value.trim();
    if (val) { dateNotes[key] = val; } else { delete dateNotes[key]; delete dateNotes[key+'_done']; }
    saveDateNotes(); text.textContent = val ? '✏️ ' + val : ''; toast('Note saved ✓'); renderDays();
  });
  newClose.addEventListener('click', () => {
    panel.style.display = 'none'; selectedDay = null; renderDays();
  });

  renderDays();
}

// ─── Range ───
function finishDrag() {
  if (dragStart === null) return;
  const lo = Math.min(dragStart, dragEnd ?? dragStart);
  const hi = Math.max(dragStart, dragEnd ?? dragStart);
  openAddRangeModal(lo, hi);
}

function updateRangeBar() {
  const bar = document.getElementById('rangeBar');
  if (dragStart === null && dragEnd === null) {
    bar.innerHTML = '<span>Click &amp; drag to select a day range</span>'; return;
  }
  const lo = Math.min(dragStart, dragEnd ?? dragStart);
  const hi = Math.max(dragStart, dragEnd ?? dragStart);
  const cnt = hi - lo + 1;
  bar.innerHTML = `<span>Selected: <strong>${MONTHS[curMonth].slice(0,3)} ${lo} – ${hi}</strong> (${cnt} day${cnt > 1 ? 's' : ''})</span>
    <div class="rb-actions">
      <button class="rb-btn" id="rbClear">Clear</button>
      <button class="rb-btn primary" id="rbAdd">Add Event</button>
    </div>`;
  document.getElementById('rbClear')?.addEventListener('click', () => { clearDrag(); renderDays(); });
  document.getElementById('rbAdd')?.addEventListener('click', () => {
    openAddRangeModal(Math.min(dragStart, dragEnd ?? dragStart), Math.max(dragStart, dragEnd ?? dragStart));
  });
}

function openAddRangeModal(lo, hi) {
  const fromStr  = `${MONTHS[curMonth].slice(0,3)} ${lo}`;
  const toStr    = hi !== lo ? ` – ${MONTHS[curMonth].slice(0,3)} ${hi}` : '';
  const swatches = RANGE_COLORS.map((c, i) =>
    `<div class="color-swatch${i===0?' selected':''}" data-cid="${c.id}" style="background:${c.hex};" onclick="selectSwatch(this)"></div>`
  ).join('');
  const html = `
    <div class="form-row">
      <div class="form-label">Date range</div>
      <div style="font-size:14px;color:var(--muted);">${fromStr}${toStr}, ${curYear}</div>
    </div>
    <div class="form-row">
      <div class="form-label">Event / Label</div>
      <input class="form-input" id="rangeLabel" placeholder="e.g. Vacation, Exam week..." maxlength="40"/>
    </div>
    <div class="form-row">
      <div class="form-label">Note</div>
      <textarea class="form-input" id="rangeNote" rows="3" placeholder="Tooltip on each day in this range..." maxlength="200" style="resize:vertical;"></textarea>
    </div>
    <div class="form-row">
      <div class="form-label">Colour</div>
      <div class="color-picker-row" id="swatchRow">${swatches}</div>
    </div>
    <button class="modal-save-btn" id="saveRangeBtn">Save Event</button>`;
  openModal(`${fromStr}${toStr}`, html, () => {
    document.getElementById('saveRangeBtn').addEventListener('click', () => {
      const label   = document.getElementById('rangeLabel').value.trim();
      const note    = document.getElementById('rangeNote').value.trim();
      const sel     = document.querySelector('.color-swatch.selected');
      const colorId = sel ? parseInt(sel.dataset.cid) : 1;
      if (!label) { toast('Please add a label'); return; }
      ranges.push({ id: Date.now(), colorId, year: curYear, month: curMonth, start: lo, end: hi, note, label });
      saveRanges(); clearDrag(); closeModal(); toast('Event saved ✓'); renderAll();
    });
  });
}

window.selectSwatch = function(el) {
  document.querySelectorAll('.color-swatch').forEach(s => s.classList.remove('selected'));
  el.classList.add('selected');
};

// ─── Range Legend ───
function renderRangeLegend() {
  const leg = document.getElementById('rangeLegend');
  leg.innerHTML = '';
  const cur = ranges.filter(r => r.year === curYear && r.month === curMonth);
  if (!cur.length) { leg.innerHTML = '<div style="font-size:12px;color:var(--muted);">No events this month</div>'; return; }
  cur.forEach(r => {
    const c = getColor(r.colorId);
    const item = document.createElement('div'); item.className = 'rl-item';
    item.innerHTML = `<div class="rl-dot" style="background:${c.hex};"></div><span class="rl-text">${r.label}</span><button class="rl-del" title="Delete">&#x2715;</button>`;
    item.querySelector('.rl-del').addEventListener('click', e => {
      e.stopPropagation(); ranges = ranges.filter(x => x.id !== r.id); saveRanges(); renderAll();
    });
    leg.appendChild(item);
  });
}

// ─── Jump nav ───
let _jumpMonth = 0;
function initJumpSliders() {
  _jumpMonth = curMonth;
  function fresh(id) { const old = document.getElementById(id); const n = old.cloneNode(true); old.replaceWith(n); return n; }
  const yr = fresh('jumpYear'), mo = fresh('jumpMonth'), dy = fresh('jumpDay'), btn = fresh('jumpGoBtn');
  const ydUp = fresh('jumpYearUp'), ydDn = fresh('jumpYearDown');
  const mdUp = fresh('jumpMonthUp'), mdDn = fresh('jumpMonthDown');
  const ddUp = fresh('jumpDayUp'),   ddDn = fresh('jumpDayDown');

  yr.value = curYear; mo.value = MONTHS[_jumpMonth].slice(0,3); dy.value = selectedDay || TODAY.getDate();

  function clampDay() {
    const max = daysInMonth(parseInt(yr.value) || curYear, _jumpMonth);
    dy.max = max; if (parseInt(dy.value) > max) dy.value = max;
  }
  ydDn.addEventListener('click', () => { yr.value = Math.max(1900,(parseInt(yr.value)||curYear)-1); clampDay(); });
  ydUp.addEventListener('click', () => { yr.value = Math.min(2100,(parseInt(yr.value)||curYear)+1); clampDay(); });
  yr.addEventListener('change', clampDay);
  mdDn.addEventListener('click', () => { _jumpMonth = (_jumpMonth-1+12)%12; mo.value = MONTHS[_jumpMonth].slice(0,3); clampDay(); });
  mdUp.addEventListener('click', () => { _jumpMonth = (_jumpMonth+1)%12;    mo.value = MONTHS[_jumpMonth].slice(0,3); clampDay(); });
  ddDn.addEventListener('click', () => { const max=daysInMonth(parseInt(yr.value)||curYear,_jumpMonth); const v=parseInt(dy.value)||1; dy.value=v>1?v-1:max; });
  ddUp.addEventListener('click', () => { const max=daysInMonth(parseInt(yr.value)||curYear,_jumpMonth); const v=parseInt(dy.value)||1; dy.value=v<max?v+1:1; });
  dy.addEventListener('change', clampDay);
  btn.addEventListener('click', () => {
    const yv = parseInt(yr.value), dv = parseInt(dy.value);
    if (!yv || yv < 1900 || yv > 2100) { toast('Enter a valid year'); return; }
    curYear = yv; curMonth = _jumpMonth; clearDrag(); renderAll();
    if (dv >= 1) selectDay(Math.min(dv, daysInMonth(curYear, curMonth)));
    toast(`Jumped to ${MONTHS[curMonth]} ${dy.value}, ${curYear}`);
  });
}

// ─── Sidebar today & days left ───
function renderSidebarToday() {
  document.getElementById('sbTodayDate').textContent = TODAY.getDate();
  document.getElementById('sbTodaySub').textContent  = TODAY.toLocaleDateString('en-IN', { weekday:'long', month:'long', year:'numeric' });

  const dLeft  = daysLeftInYear();
  const mLeft  = daysLeftInMonth();
  document.getElementById('daysLeftCard').innerHTML = `
    <strong>${dLeft}</strong>
    <em>days left in ${curYear}</em>
    <div style="margin-top:6px;font-size:11px;color:var(--muted);">${mLeft} days left in ${MONTHS[curMonth]}</div>`;
}

function renderDaysLeftBanner() {
  const mLeft = daysLeftInMonth();
  const label = (curYear === TODAY.getFullYear() && curMonth === TODAY.getMonth())
    ? `${mLeft} days left in ${MONTHS[curMonth]}`
    : `${daysInMonth(curYear, curMonth)} days · ${MONTHS[curMonth]} ${curYear}`;
  document.getElementById('daysLeftBanner').innerHTML = `<strong>${mLeft}</strong>${label}`;
}

// ─── Reminders ───
function renderSidebarReminders() {
  const list = document.getElementById('sidebarRemindersList');
  list.innerHTML = '';
  if (!reminders.length) {
    list.innerHTML = '<div style="font-size:12px;color:var(--muted);padding:2px 4px;">No reminders yet</div>'; return;
  }
  const sorted = [...reminders].sort((a,b) => (a.date+a.time) > (b.date+b.time) ? 1 : -1);
  sorted.slice(0, 5).forEach(r => {
    const item = document.createElement('div'); item.className = 'sb-ri-item';
    const dateObj = new Date(r.date + 'T00:00:00');
    const label   = dateObj.toLocaleDateString('en-IN', { day:'numeric', month:'short' });
    item.innerHTML = `
      <div class="sb-ri-dot"></div>
      <div class="sb-ri-text">
        <div class="sb-ri-title">${r.title}</div>
        <div class="sb-ri-when">${label}${r.time?' · '+r.time:''}</div>
      </div>
      <button class="sb-ri-del" data-id="${r.id}">&#x2715;</button>`;
    item.querySelector('.sb-ri-del').addEventListener('click', e => {
      e.stopPropagation();
      reminders = reminders.filter(x => x.id !== r.id);
      saveReminders(); renderSidebarReminders(); renderReminderBadge(); renderRemindersPanel();
    });
    list.appendChild(item);
  });
}

function renderRemindersPanel() {
  const list = document.getElementById('rpRemindersList');
  if (!list) return;
  list.innerHTML = '';
  if (!reminders.length) {
    list.innerHTML = '<div style="font-size:13px;color:var(--muted);padding:8px 0;">No reminders yet. Add one!</div>'; return;
  }
  const sorted = [...reminders].sort((a,b) => (a.date+a.time) > (b.date+b.time) ? 1 : -1);
  sorted.forEach(r => {
    const item = document.createElement('div'); item.className = 'rp-ri-item';
    const dateObj = new Date(r.date + 'T00:00:00');
    const label   = dateObj.toLocaleDateString('en-IN', { day:'numeric', month:'long', year:'numeric' });
    item.innerHTML = `
      <div class="rp-ri-dot"></div>
      <div class="rp-ri-text">
        <div class="rp-ri-title">${r.title}</div>
        <div class="rp-ri-when">📅 ${label}${r.time?' · ⏰ '+r.time:''}</div>
        ${r.note ? `<div class="rp-ri-note">${r.note}</div>` : ''}
      </div>
      <button class="rp-ri-del" data-id="${r.id}">&#x2715;</button>`;
    item.querySelector('.rp-ri-del').addEventListener('click', () => {
      reminders = reminders.filter(x => x.id !== r.id);
      saveReminders(); renderSidebarReminders(); renderReminderBadge(); renderRemindersPanel();
    });
    list.appendChild(item);
  });
}

function renderReminderBadge() {
  const badge = document.getElementById('reminderBadge');
  const count = reminders.length;
  if (count > 0) { badge.textContent = count; badge.classList.add('visible'); }
  else { badge.classList.remove('visible'); }
}

function openReminderModal() {
  const todayStr = TODAY.toISOString().slice(0, 10);
  const html = `
    <div class="form-row">
      <div class="form-label">Title</div>
      <input class="form-input" id="riTitle" placeholder="Reminder title..." maxlength="60"/>
    </div>
    <div class="form-row form-row-inline">
      <div style="flex:1.4">
        <div class="form-label">Date</div>
        <input class="form-input" type="date" id="riDate" value="${todayStr}"/>
      </div>
      <div style="flex:1">
        <div class="form-label">Time</div>
        <input class="form-input" type="time" id="riTime" value="09:00"/>
      </div>
    </div>
    <div class="form-row">
      <div class="form-label">Note (optional)</div>
      <input class="form-input" id="riNote" placeholder="Extra details..." maxlength="100"/>
    </div>
    <button class="modal-save-btn" id="saveRiBtn">Set Reminder</button>`;
  openModal('Add Reminder', html, () => {
    document.getElementById('saveRiBtn').addEventListener('click', () => {
      const title = document.getElementById('riTitle').value.trim();
      const date  = document.getElementById('riDate').value;
      const time  = document.getElementById('riTime').value;
      const note  = document.getElementById('riNote').value.trim();
      if (!title || !date) { toast('Please fill in title and date'); return; }
      reminders.push({ id: Date.now(), title, date, time, note, shown: false });
      saveReminders(); closeModal(); toast('Reminder set 🔔');
      renderSidebarReminders(); renderReminderBadge(); renderRemindersPanel();
    });
  });
}

document.getElementById('sidebarAddRiBtn').addEventListener('click', openReminderModal);
document.getElementById('rpAddRiBtn').addEventListener('click', openReminderModal);

// ─── Header ───
function updateHeader() {
  document.getElementById('monthTitle').textContent  = `${MONTHS[curMonth]} ${curYear}`;
  document.getElementById('heroMonth').textContent   = MONTHS[curMonth];
  document.getElementById('heroTagline').textContent = TAGLINES[curMonth];
  document.getElementById('heroWeather').textContent = WEATHER[curMonth];
}

// ─── Cal bottom ───
function renderCalBottom() {
  const b = document.getElementById('calBottom');
  b.innerHTML = ''; // removed stats per request
}

// ─── View switching ───
function setView(v) {
  currentView = v;
  const app    = document.getElementById('app');
  const rPanel = document.getElementById('remindersPanel');
  const navCal = document.getElementById('navCal');
  const navRi  = document.getElementById('navReminders');

  if (v === 'reminders') {
    app.classList.add('reminders-mode');
    rPanel.style.display = 'flex';
    navRi.classList.add('active'); navCal.classList.remove('active');
    renderRemindersPanel();
  } else {
    app.classList.remove('reminders-mode');
    rPanel.style.display = 'none';
    navCal.classList.add('active'); navRi.classList.remove('active');
  }
}
window.setView = setView;

// ─── Reminder popup ───
let popupQueue = [], popupShowing = false;
function checkReminderPopups() {
  const nowDate = TODAY.toISOString().slice(0, 10);
  const nowTime = `${String(TODAY.getHours()).padStart(2,'0')}:${String(TODAY.getMinutes()).padStart(2,'0')}`;
  reminders.forEach(r => {
    if (!r.shown && r.date === nowDate) {
      if (!r.time || r.time <= nowTime) { r.shown = true; saveReminders(); popupQueue.push(r); }
    }
  });
  ranges.forEach(r => {
    if (!r.note) return;
    if (r.year===TODAY.getFullYear()&&r.month===TODAY.getMonth()&&TODAY.getDate()>=r.start&&TODAY.getDate()<=r.end) {
      const pkey='range_popup_'+r.id+'_'+dkey(TODAY.getFullYear(),TODAY.getMonth(),TODAY.getDate());
      if (!sessionStorage.getItem(pkey)) { sessionStorage.setItem(pkey,'1'); popupQueue.push({title:`📅 ${r.label}`,note:r.note,isRange:true}); }
    }
  });
  if (popupQueue.length && !popupShowing) showNextPopup();
}
function showNextPopup() {
  if (!popupQueue.length) { popupShowing = false; return; }
  popupShowing = true;
  const ri = popupQueue.shift();
  const popup = document.getElementById('reminderPopup');
  document.getElementById('rpTitle').textContent = ri.title;
  document.getElementById('rpBody').textContent  = ri.note || (ri.date ? (ri.time ? `Today at ${ri.time}` : 'Today') : '');
  popup.classList.add('show');
  function dismiss() { popup.classList.remove('show'); setTimeout(()=>{ popupShowing=false; if(popupQueue.length)showNextPopup(); },400); }
  document.getElementById('rpClose').onclick = dismiss;
  document.getElementById('rpDismiss').onclick = dismiss;
}

// ─── Mobile drawer ───
function openDrawer(id) {
  document.getElementById(id).classList.add('open');
  const bd = document.getElementById('drawerBackdrop');
  bd.style.display = 'block';
  requestAnimationFrame(() => bd.classList.add('visible'));
}
function closeDrawer(id) {
  document.getElementById(id).classList.remove('open');
  const bd = document.getElementById('drawerBackdrop');
  bd.classList.remove('visible');
  setTimeout(() => { bd.style.display = 'none'; }, 260);
}
document.getElementById('mobileSidebarBtn').addEventListener('click', () => openDrawer('sidebar'));
document.getElementById('mobileTodayBtn').addEventListener('click', () => {
  curYear = TODAY.getFullYear(); curMonth = TODAY.getMonth(); clearDrag(); renderAll();
  if (window.innerWidth <= 900) closeDrawer('sidebar');
});
document.getElementById('drawerBackdrop').addEventListener('click', () => {
  closeDrawer('sidebar'); closeDrawer('remindersPanel');
});
document.querySelectorAll('.nav-item').forEach(btn => {
  btn.addEventListener('click', () => { if (window.innerWidth <= 900) closeDrawer('sidebar'); });
});

// ─── Nav buttons ───
document.getElementById('prevBtn').addEventListener('click', () => { curMonth--; if(curMonth<0){curMonth=11;curYear--;} clearDrag(); renderAll(); });
document.getElementById('nextBtn').addEventListener('click', () => { curMonth++; if(curMonth>11){curMonth=0;curYear++;} clearDrag(); renderAll(); });
document.getElementById('todayBtn').addEventListener('click', () => { curYear=TODAY.getFullYear(); curMonth=TODAY.getMonth(); clearDrag(); renderAll(); });
window.addEventListener('resize', () => drawHero(curMonth));

// ─── Render all ───
function renderAll() {
  updateHeader();
  drawHero(curMonth);
  renderMonthStrip();
  renderDays();
  renderRangeLegend();
  initJumpSliders();
  renderCalBottom();
  renderSidebarToday();
  renderDaysLeftBanner();
  renderSidebarReminders();
  renderReminderBadge();
  if (currentView === 'reminders') renderRemindersPanel();
}

// ─── Init ───
loadRanges(); loadReminders(); loadDateNotes();

if (!reminders.length) {
  const d1 = new Date(TODAY); d1.setDate(TODAY.getDate() + 1);
  reminders.push({ id: 1, title: 'Team meeting', date: d1.toISOString().slice(0,10), time: '10:00', note: 'Weekly sync call', shown: false });
  saveReminders();
}
if (!ranges.length) {
  const m=TODAY.getMonth(), y=TODAY.getFullYear(), td=TODAY.getDate();
  const s=Math.min(td+2,daysInMonth(y,m)), e=Math.min(td+6,daysInMonth(y,m));
  ranges.push({ id:1, colorId:2, year:y, month:m, start:s, end:e, note:'Focus sprint — no meetings!', label:'Focus Week' });
  saveRanges();
}

renderAll();
checkReminderPopups();
setInterval(checkReminderPopups, 60000);
