import * as C from './core.js';
import * as A from './avatar.js';
import * as V from './chara2d.js';
import * as W from './workout.js';

const KEY = 'levelup-days-state-v1';
const APP_VERSION = '2026.12.07-20'; // 배포할 때 sw.js 의 CACHE 와 같이 올린다
const $app = document.getElementById('app');
const $fx = document.getElementById('fx');
const $modal = document.getElementById('modal-root');

let today = C.toDateStr(new Date());
let state = load();
const ui = {
  onboard: { step: 0, name: '', gender: 'male', areas: [], mode: 'normal', picks: null, customMeta: {}, cStat: 'dis', cDiff: 'normal' },
  tplArea: 'all',
  closetSlot: 'gender',
  achCat: 'all',
  todayStat: 'all',
  viewDate: null, // 오늘 화면에서 고른 지난 날(빼먹은 체크용). null 이면 오늘
  showQuickAdd: false,
  wkPart: 'all', // 운동 사전 부위
  wkGoal: 'all', // 운동 사전 목적
  wkSeed: 0, // '다른 루틴' 누를 때마다 +1
  planOpen: null, // 할 일 추가 칸이 열린 날짜
};

// ---------- 저장 ----------
function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const s = JSON.parse(raw);
    if (!C.validateState(s)) return null;
    s.look = A.normalizeLook(s.look); // 꾸미기가 생기기 전 기록도 그대로 쓴다
    Object.assign(s, A.migrateLooks(s.look, s.looks)); // 캐릭터마다 꾸민 모습을 따로 기억
    const m = C.migrateState(s);
    if (m.achXp) s.messages.unshift({ id: C.newId(), type: 'good', text: `업적 보상이 생겼어요! 지금까지 달성한 업적 보상 +${m.achXp} XP` });
    return s;
  } catch {
    return null;
  }
}
function save() {
  if (!state) return;
  syncLevelUp();
  localStorage.setItem(KEY, JSON.stringify(state));
}

/** 레벨이 오르면(어떤 방법으로 XP를 얻었든) 레벨업 창을 한 번 띄운다 */
function syncLevelUp() {
  if (!state) return;
  const lv = C.levelInfo(state.xp).level;
  if (state.seenLevel == null) state.seenLevel = 1;
  if (lv > state.seenLevel) {
    const from = state.seenLevel;
    state.seenLevel = lv;
    setTimeout(() => levelUpModal(lv, from), 350);
  } else if (lv < state.seenLevel) state.seenLevel = lv; // XP 를 잃었으면 다시 오를 때 또 알려 준다
}

// ---------- 유틸 ----------
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const statOf = (id) => C.STATS.find((s) => s.id === id) || C.STATS[0];
const WD = ['일', '월', '화', '수', '목', '금', '토'];
function fmtDate(s, withWeekday = true) {
  const d = C.parseDate(s);
  return `${d.getMonth() + 1}월 ${d.getDate()}일${withWeekday ? ` (${WD[d.getDay()]})` : ''}`;
}
function route() {
  const r = location.hash.replace(/^#\/?/, '');
  return ['today', 'plan', 'workout', 'quests', 'closet', 'status', 'records', 'settings'].includes(r) ? r : 'today';
}

// ---------- 소리 ----------
let actx = null;
function beep(kind) {
  if (!state?.settings?.sound) return;
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    const notes = { done: [660, 990], undo: [440, 330], level: [523, 659, 784, 1047], perfect: [784, 988, 1175], badge: [880, 1320] }[kind] || [660];
    notes.forEach((f, i) => {
      const o = actx.createOscillator();
      const g = actx.createGain();
      o.type = 'triangle';
      o.frequency.value = f;
      const t = actx.currentTime + i * 0.09;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.12, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
      o.connect(g).connect(actx.destination);
      o.start(t);
      o.stop(t + 0.25);
    });
  } catch {
    /* 소리 없이 진행 */
  }
}

// ---------- 정산(날짜가 바뀌면) ----------
function runEvaluation() {
  if (!state) return;
  const results = C.evaluateUntil(state, today);
  for (const r of results) {
    let text;
    let type;
    if (r.result === 'clear') {
      type = 'good';
      text = `${fmtDate(r.date)} 퀘스트 클리어 (${r.done}/${r.total}) · 연속 ${r.streak}일 🔥`;
      if (r.streakBonus) text += ` · 연속 보너스 +${r.streakBonus} XP`;
    } else {
      type = 'bad';
      text = `${fmtDate(r.date)} 퀘스트 실패 (${r.done}/${r.total})`;
      if (r.lostStreak) text += ` · 연속 ${r.lostStreak}일 기록이 끊겼습니다`;
      if (r.penaltyXp) text += ` · 패널티 −${r.penaltyXp} XP`;
      if (r.penaltyQuest) text += ` · 오늘 패널티 퀘스트: ${r.penaltyQuest.replace('[패널티] ', '')}`;
    }
    state.messages.unshift({ id: C.newId(), type, text });
  }
  for (const a of results.unlocked || []) state.messages.unshift({ id: C.newId(), type: 'good', text: `업적 달성: ${a.icon} ${a.name} — ${a.desc} (+${a.xp} XP)` });
  state.messages = state.messages.slice(0, 8);
  save();
}

function checkDateChange() {
  const now = C.toDateStr(new Date());
  if (now !== today) {
    today = now;
    runEvaluation();
    render();
  }
}
setInterval(checkDateChange, 30000);
document.addEventListener('visibilitychange', () => document.visibilityState === 'visible' && checkDateChange());

// ---------- 캐릭터(꾸미기 규칙은 avatar.js, 2D 만화 그림은 chara2d.js) ----------
function avatar(level, size = 96, look = state?.look) {
  return V.avatarImg(look || A.DEFAULT_LOOK, { size, rankColor: C.rankFor(level).color });
}
/** 큰 캐릭터 자리(render 뒤에 mountViewer 가 채운다). 누르면 웃으며 폴짝, 좌우로 밀면 그쪽을 본다 */
function stage(cls = '') {
  let seen = false;
  try {
    seen = localStorage.getItem('levelup-days-rotated') === '1';
  } catch {
    /* 무시 */
  }
  return `<div class="chara-stage ${cls}">
    ${seen ? '' : '<div class="chara-hint">👆 캐릭터를 눌러 보세요</div>'}</div>`;
}

function rankBadge(level) {
  const r = C.rankFor(level);
  return `<span class="rank" style="--rc:${r.color}">${r.id}</span>`;
}

function xpBar() {
  const li = C.levelInfo(state.xp);
  const pct = Math.min(100, (li.current / li.next) * 100);
  return `<div class="xpbar" role="progressbar" aria-valuemin="0" aria-valuemax="${li.next}" aria-valuenow="${li.current}">
    <div class="xpfill" style="width:${pct}%"></div></div>
    <div class="xptext"><span>XP ${li.current} / ${li.next}</span><span>누적 ${state.xp.toLocaleString()} XP</span></div>`;
}

function ring(done, total) {
  const r = 34;
  const circ = 2 * Math.PI * r;
  const p = total ? done / total : 0;
  return `<svg width="84" height="84" viewBox="0 0 84 84" class="ring">
    <circle cx="42" cy="42" r="${r}" class="ring-bg"/>
    <circle cx="42" cy="42" r="${r}" class="ring-fg" stroke-dasharray="${circ}" stroke-dashoffset="${circ * (1 - p)}" transform="rotate(-90 42 42)"/>
    <text x="42" y="40" text-anchor="middle" class="ring-num">${done}/${total}</text>
    <text x="42" y="56" text-anchor="middle" class="ring-sub">${Math.round(p * 100)}%</text></svg>`;
}

// ---------- 화면: 시작(온보딩) ----------
function renderOnboarding() {
  const o = ui.onboard;
  const dots = `<div class="dots">${[0, 1, 2, 3, 4].map((i) => `<i class="${i === o.step ? 'on' : ''}"></i>`).join('')}</div>`;
  let body = '';
  if (o.step === 0) {
    body = `<div class="sys-window intro">
      <div class="sys-title">[ 알림 ]</div>
      <p class="big">당신은 <b>플레이어</b>로 선택되었습니다.</p>
      <p>앞으로 <b>60일</b> 동안 매일 주어지는 <b>일일 퀘스트</b>를 완료하세요.<br/>퀘스트를 완료할 때마다 <b>경험치(XP)</b>와 <b>능력치</b>가 오르고, 레벨이 오르면 랭크가 E → S로 올라갑니다.</p>
      <ul class="intro-list">
        <li>✅ 하루 계획 = 퀘스트, 완료하면 XP 획득</li>
        <li>🔥 매일 클리어하면 연속 기록과 보너스</li>
        <li>📈 체력·지혜·집중·절제·자신감 5가지 능력치</li>
        <li>📅 일주일 계획 · 🏋️ 매일 운동 추천 · 🏆 업적 보너스 XP</li>
        <li>💀 하드 모드: 실패하면 XP 차감과 패널티 퀘스트</li>
      </ul>
      <p class="muted small">두 달(60일)이면 새 습관이 몸에 붙기 시작해요. 하루하루 쌓아 봐요.</p>
    </div>
    <button class="btn primary wide" data-action="ob-next">수락한다</button>`;
  } else if (o.step === 1) {
    body = `<div class="sys-window"><div class="sys-title">[ 플레이어 등록 ]</div>
      <label class="field"><span>이름(닉네임)</span>
      <input id="ob-name" maxlength="16" placeholder="예: 심쓰" value="${esc(o.name)}" autocomplete="off"/></label>
      <div class="field"><span>성별</span><div class="gender-pick">${[
        ['male', '남자'],
        ['female', '여자'],
      ]
        .map(([g, l]) => `<button class="pick ${o.gender === g ? 'on' : ''}" data-action="ob-gender" data-id="${g}">${avatar(1, 76, A.defaultLook(g))}${l}</button>`)
        .join('')}</div><span class="small">꾸미기 탭에서 언제든 바꿀 수 있어요.</span></div></div>
      <button class="btn primary wide" data-action="ob-next">다음</button>`;
  } else if (o.step === 2) {
    body = `<div class="sys-window"><div class="sys-title">[ 리셋할 영역 ]</div>
      <p class="muted">60일 동안 바꾸고 싶은 영역을 고르세요(여러 개).</p>
      <div class="grid2">${C.AREAS.map((a) => `<button class="pick ${o.areas.includes(a.id) ? 'on' : ''}" data-action="ob-area" data-id="${a.id}"><span class="pick-icon">${a.icon}</span>${a.name}</button>`).join('')}</div></div>
      <button class="btn primary wide" data-action="ob-next" ${o.areas.length ? '' : 'disabled'}>다음</button>`;
  } else if (o.step === 3) {
    body = `<div class="sys-window"><div class="sys-title">[ 난이도 선택 ]</div>
      <button class="mode-card ${o.mode === 'normal' ? 'on' : ''}" data-action="ob-mode" data-id="normal">
        <b>🙂 일반 모드</b><span>하루 퀘스트의 80% 이상 완료하면 클리어. 실패해도 연속 기록만 끊겨요.</span></button>
      <button class="mode-card hard ${o.mode === 'hard' ? 'on' : ''}" data-action="ob-mode" data-id="hard">
        <b>💀 하드 모드</b><span>100% 완료해야 클리어. 실패하면 못 한 퀘스트 XP의 절반이 깎이고, 다음 날 패널티 퀘스트(푸시업 등)가 추가돼요.</span></button>
      <p class="muted small">설정에서 언제든 바꿀 수 있어요.</p></div>
      <button class="btn primary wide" data-action="ob-next">다음</button>`;
  } else {
    if (!o.picks) {
      o.picks = [];
      for (const a of o.areas) C.TEMPLATES.filter((t) => t.area === a).slice(0, 2).forEach((t) => o.picks.push(t.title));
    }
    const tpls = C.TEMPLATES.filter((t) => o.areas.includes(t.area));
    const customs = o.picks.filter((p) => !C.TEMPLATES.some((t) => t.title === p));
    body = `<div class="sys-window"><div class="sys-title">[ 일일 퀘스트 설정 ]</div>
      <p class="muted">매일 반복할 퀘스트를 고르세요. 처음엔 4~6개를 추천해요.</p>
      <div class="tpl-list">${[...tpls.map((t) => ({ ...t })), ...customs.map((title) => ({ title, ...(o.customMeta[title] || { stat: 'dis', difficulty: 'normal' }) }))]
        .map(
          (t) => `<button class="tpl ${o.picks.includes(t.title) ? 'on' : ''}" data-action="ob-pick" data-title="${esc(t.title)}">
          <span class="check-mini">${o.picks.includes(t.title) ? '✓' : ''}</span><span class="tpl-t">${esc(t.title)}</span>
          <span class="chip">${statOf(t.stat).icon} ${statOf(t.stat).name}</span><span class="tpl-xp">+${C.DIFFICULTY[t.difficulty].xp}</span></button>`,
        )
        .join('')}</div>
      <div class="custom-add"><div class="row"><input id="ob-custom" maxlength="60" placeholder="직접 추가 (예: 영어 일기 쓰기)"/><button class="btn" data-action="ob-custom">추가</button></div>
        <div class="row"><select id="ob-cstat" aria-label="능력치">${C.STATS.map((st) => `<option value="${st.id}" ${st.id === o.cStat ? 'selected' : ''}>${st.icon} ${st.name}</option>`).join('')}</select>
        <select id="ob-cdiff" aria-label="난이도">${Object.entries(C.DIFFICULTY).map(([k, d]) => `<option value="${k}" ${k === o.cDiff ? 'selected' : ''}>${d.name} +${d.xp}</option>`).join('')}</select></div></div>
      <p class="muted small">선택 ${o.picks.length}개</p></div>
      <button class="btn primary wide" data-action="ob-finish" ${o.picks.length ? '' : 'disabled'}>여정 시작하기 ▶</button>`;
  }
  $app.innerHTML = `<main class="onboard">${o.step > 0 ? `<button class="back" data-action="ob-back">← 이전</button>` : ''}
    <div class="brand">${avatar(1, 72, A.defaultLook(o.gender))}<div><div class="brand-name">LEVEL UP DAYS</div><div class="muted small">60일 습관 RPG</div></div></div>
    ${body}${dots}</main>`;
  V.hydrateAvatars();
}

// ---------- 화면: 오늘 ----------
function questItem(q, date, editable) {
  const log = state.log[date];
  const done = log && log.done[q.id] != null;
  // 완료 보너스: 같은 퀘스트를 연속으로 할수록 더(받은 XP 는 기록 그대로, 안 했으면 지금 하면 받을 XP)
  const run = C.questRun(state, q, date);
  const xp = done ? log.done[q.id] : C.questXp(q) + C.comboBonus(run);
  const comboTag = run >= 2 ? `<span class="chip combo" title="연속 완료 보너스 +${C.comboBonus(run)} XP">🔥 ${run}일 연속</span>` : '';
  const st = statOf(q.stat);
  const df = C.DIFFICULTY[q.difficulty];
  return `<li class="quest ${done ? 'done' : ''} ${q.penalty ? 'penalty' : ''}">
    <button class="check" data-action="toggle" data-id="${q.id}" ${editable ? '' : 'disabled'} aria-label="${esc(q.title)} ${done ? '완료 취소' : '완료'}">${done ? '✓' : ''}</button>
    <div class="qbody"><div class="qtitle">${esc(q.title)}</div>
      <div class="qmeta"><span class="chip" style="--sc:${st.color}">${st.icon} ${st.name} +${df.stat}</span><span class="diff d-${q.difficulty}">${df.name}</span>${comboTag}${q.kind === 'workout' ? '<a class="chip plan-tag" href="#/workout">🏋️ 운동 보기</a>' : q.planned ? `<span class="chip plan-tag">📅 계획 +${C.PLAN_BONUS}</span>` : q.repeat === 'once' ? '<span class="muted">오늘만</span>' : ''}</div></div>
    <div class="qxp">+${xp}<small>XP</small></div></li>`;
}

function renderToday() {
  const li = C.levelInfo(state.xp);
  const rank = C.rankFor(li.level);
  const minDay = C.backfillMin(state, today);
  if (ui.viewDate && (ui.viewDate >= today || ui.viewDate < minDay)) ui.viewDate = null;
  const date = ui.viewDate || today; // 지난 날을 골랐으면 그날 퀘스트를 체크한다
  const past = date < today;
  const list = C.questsFor(state, date);
  const prog = C.dayProgress(state, date);
  const log = state.log[date] || { journal: '' };
  const hard = state.profile.mode === 'hard';
  const need = hard ? prog.total : Math.ceil(prog.total * C.NORMAL_CLEAR_RATIO - 1e-9);
  const remain = Math.max(0, need - prog.done);
  let statusText;
  if (!prog.total) statusText = past ? '이 날은 퀘스트가 없었어요.' : '오늘 퀘스트가 없어요. 아래에서 추가해 보세요.';
  else if (past) {
    const r = state.log[date]?.result;
    statusText = `${r === 'clear' ? '<b class="good">클리어한 날</b>' : r === 'fail' ? '<b class="bad">실패한 날</b>' : '정산 전'} · ${prog.done}/${prog.total} 완료${remain && r !== 'clear' ? ` · 클리어까지 <b>${remain}개</b>` : ''}`;
  }
  else if (prog.done === prog.total) statusText = `<b class="good">모든 퀘스트 완료!</b> 완벽한 하루 보너스 +${C.PERFECT_BONUS} XP`;
  else if (remain === 0) statusText = `<b class="good">오늘 클리어 조건 달성!</b> 남은 퀘스트까지 끝내면 보너스 +${C.PERFECT_BONUS} XP`;
  else statusText = `클리어까지 <b>${remain}개</b> 남음${hard ? ' · <span class="bad">미완료 시 패널티</span>' : ''}`;
  const day = C.planDay(state, date);
  const sorted = [...list].sort((a, b) => (b.penalty ? 1 : 0) - (a.penalty ? 1 : 0));
  // 능력치별로 골라 보기(보기만 바뀌고 클리어 계산은 전체 기준)
  const logToday = state.log[date];
  const isDone = (q) => !!logToday && logToday.done[q.id] != null;
  const statsHere = C.STATS.filter((st) => list.some((q) => q.stat === st.id));
  if (ui.todayStat !== 'all' && !statsHere.some((st) => st.id === ui.todayStat)) ui.todayStat = 'all';
  const shown = ui.todayStat === 'all' ? sorted : sorted.filter((q) => q.stat === ui.todayStat);
  const filterChips =
    statsHere.length > 1
      ? `<div class="tabs-scroll stat-filter">${[{ id: 'all', icon: '📋', name: '전체' }, ...statsHere]
          .map((st) => {
            const qs = st.id === 'all' ? list : list.filter((q) => q.stat === st.id);
            const d = qs.filter(isDone).length;
            return `<button class="tab-chip ${ui.todayStat === st.id ? 'on' : ''} ${d === qs.length ? 'all-done' : ''}" data-action="today-stat" data-id="${st.id}" aria-pressed="${ui.todayStat === st.id}">${st.icon} ${st.name} <small>${d}/${qs.length}</small></button>`;
          })
          .join('')}</div>`
      : '';

  return `
  <section class="player card">
    <div class="player-top"><a href="#/closet" class="avatar-link" aria-label="캐릭터 꾸미기">${avatar(li.level, 76)}<span class="avatar-edit">✎</span></a>
      <div class="player-info"><div class="pname">${esc(state.profile.name)} ${rankBadge(li.level)}</div>
        <div class="ptitle" style="color:${rank.color}">${rank.title}</div>
        <div class="plevel">Lv.<b>${li.level}</b></div></div>
      <div class="streak" title="연속 클리어"><div class="flame ${state.streak.current ? 'lit' : ''}">🔥</div><b>${state.streak.current}</b><small>일 연속</small></div>
    </div>
    ${xpBar()}
  </section>

  ${state.messages.length ? `<section class="sys-window msgs"><div class="sys-title">[ 시스템 알림 ] <button class="link" data-action="clear-msgs">모두 지우기</button></div>
    ${state.messages.map((m) => `<div class="msg ${m.type}">${m.type === 'good' ? '◆' : '⚠'} ${esc(m.text)}</div>`).join('')}</section>` : ''}

  <section class="card daily">
    <div class="daily-head">${ring(prog.done, prog.total)}
      <div><div class="sys-title plain">DAILY QUEST · DAY ${day}/${C.PLAN_DAYS}</div>
      <div class="date-nav">
        <button class="icon-btn" data-action="day-prev" ${date <= minDay ? 'disabled' : ''} aria-label="전날">◀</button>
        <label class="date-pick ${past ? 'past' : ''}">📅 <span>${fmtDate(date)}${past ? '' : ' <small>오늘</small>'}</span><input type="date" id="day-pick" min="${minDay}" max="${today}" value="${date}" aria-label="날짜 고르기"/></label>
        <button class="icon-btn" data-action="day-next" ${past ? '' : 'disabled'} aria-label="다음 날">▶</button>
      </div>
      <div class="status-text">${statusText}</div></div></div>
    ${past ? `<div class="past-note">⏪ 지난 날 기록 중 · 빼먹은 체크를 여기서 하면 그날 결과와 연속 기록이 다시 계산돼요 <button class="link" data-action="day-today">오늘로 ▶</button></div>` : ''}
    ${filterChips}
    <ul class="quests">${shown.map((q) => questItem(q, date, true)).join('') || '<li class="empty">퀘스트가 없습니다.</li>'}</ul>
    ${
      past
        ? ''
        : ui.showQuickAdd
        ? `<form class="quick-add" data-form="quick-add">
        <input name="title" maxlength="60" placeholder="오늘 할 일 (오늘만 나타나요)" required autofocus/>
        <div class="row">${statSelect('str')}${diffSelect('normal')}<button class="btn primary" type="submit">추가</button></div></form>`
        : `<button class="btn ghost wide" data-action="quick-add">＋ 오늘 할 일 추가</button>`
    }
  </section>

  ${past ? '' : todayExtras()}

  <section class="card">
    <div class="sys-title plain">${past ? `${fmtDate(date, false)} 회고` : '오늘의 회고'} ${log.journalXp ? '<span class="chip ok">+10 XP 획득</span>' : `<span class="chip">첫 작성 +${C.JOURNAL_XP} XP</span>`}</div>
    <textarea id="journal" rows="3" maxlength="2000" placeholder="오늘 잘한 점, 아쉬운 점, 내일의 다짐">${esc(log.journal)}</textarea>
    <button class="btn" data-action="save-journal">저장</button>
  </section>`;
}

// ---------- 오늘 화면의 바로가기(운동 추천·내일 계획) ----------
function wkSettings() {
  if (!state.workout) state.workout = { goal: 'strength', level: 1, part: 'auto', quiet: false };
  return state.workout;
}
function routineFor(date) {
  return W.dailyRoutine(date, { ...wkSettings(), seed: date === today ? ui.wkSeed : 0 });
}
function workoutQuest() {
  return state.quests.find((q) => q.kind === 'workout' && q.date === today && !(q.archived && q.archived <= today));
}
function dayLabel(i, date) {
  return i === 0 ? '오늘' : i === 1 ? '내일' : i === 2 ? '모레' : `${WD[C.weekday(date)]}요일`;
}
function todayExtras() {
  const r = routineFor(today);
  const wq = workoutQuest();
  const wDone = wq && state.log[today]?.done[wq.id] != null;
  const tmr = C.plansFor(state, C.addDays(today, 1));
  const ahead = C.plannedDaysAhead(state, today);
  return `<section class="mini-cards">
    <a class="mini-card" href="#/workout"><span class="mc-icon">🏋️</span><div class="mc-body"><small>오늘의 운동 추천</small><b>${esc(r.title)}</b>
      <span class="muted small">약 ${r.minutes}분 · 운동 ${r.items.length}개</span></div>${wDone ? '<span class="mc-done">✓</span>' : '<span class="mc-go">›</span>'}</a>
    <a class="mini-card" href="#/plan"><span class="mc-icon">📅</span><div class="mc-body"><small>내일 할 일</small><b>${tmr.length ? `${tmr.length}개 계획됨` : '아직 비어 있어요'}</b>
      <span class="muted small">일주일 계획 ${Math.min(ahead, C.PLAN_AHEAD)}/${C.PLAN_AHEAD}일</span></div><span class="mc-go">›</span></a>
  </section>`;
}

// ---------- 화면: 주간 계획 ----------
function planRow(q, date) {
  if (date === today) {
    return questItem(q, today, true).replace('</li>', `<button class="icon-btn" data-action="plan-del" data-id="${q.id}" aria-label="삭제">🗑</button></li>`);
  }
  const st = statOf(q.stat);
  return `<li class="quest future"><span class="check ghost" aria-hidden="true"></span>
    <div class="qbody"><div class="qtitle">${esc(q.title)}</div>
      <div class="qmeta"><span class="chip" style="--sc:${st.color}">${st.icon} ${st.name}</span><span class="diff d-${q.difficulty}">${C.DIFFICULTY[q.difficulty].name}</span>${q.planned ? `<span class="chip plan-tag">📅 +${C.PLAN_BONUS}</span>` : ''}</div></div>
    <div class="qxp">+${C.questXp(q)}<small>XP</small></div>
    <button class="icon-btn" data-action="plan-del" data-id="${q.id}" aria-label="삭제">🗑</button></li>`;
}
function renderPlan() {
  const ahead = C.plannedDaysAhead(state, today);
  const planAch = C.ACHIEVEMENTS.filter((a) => a.cat === 'plan');
  const days = [];
  for (let i = 0; i <= C.PLAN_AHEAD; i++) {
    const date = C.addDays(today, i);
    const plans = C.plansFor(state, date);
    const reps = C.questsFor(state, date).filter((q) => q.repeat !== 'once').length;
    const log = state.log[date];
    const done = plans.filter((q) => log?.done[q.id] != null).length;
    const open = ui.planOpen === date;
    days.push(`<section class="card plan-day ${i === 0 ? 'is-today' : ''}">
      <div class="pd-head"><div><b>${dayLabel(i, date)}</b> <span class="muted small">${fmtDate(date)}</span></div>
        <span class="muted small">${plans.length ? (i === 0 ? `${done}/${plans.length} 완료 · ` : `${plans.length}개 · `) : ''}반복 ${reps}개</span></div>
      ${plans.length ? `<ul class="quests">${plans.map((q) => planRow(q, date)).join('')}</ul>` : ''}
      ${
        open
          ? `<form class="quick-add" data-form="plan" data-date="${date}">
        <input name="title" maxlength="60" placeholder="${dayLabel(i, date)} 할 일 (예: 장보기, 독서 30분)" required autofocus/>
        <div class="row">${statSelect('foc')}${diffSelect('normal')}<button class="btn primary" type="submit">추가</button></div></form>`
          : `<button class="btn ghost wide" data-action="plan-open" data-date="${date}">＋ ${dayLabel(i, date)} 할 일 적기</button>`
      }
    </section>`);
  }
  return `
  <section class="sys-window plan-intro"><div class="sys-title">[ 주간 계획 ]</div>
    <p>오늘부터 <b>일주일</b> 동안 할 일을 미리 적어 두세요. 그날이 되면 오늘의 퀘스트에 나타나고, 체크하면 XP를 받아요.</p>
    <p class="small">📅 <b>미리 계획한 일</b>은 그날 완료하면 <b class="good">계획 보너스 +${C.PLAN_BONUS} XP</b> · 앞으로 계획된 날 <b>${Math.min(ahead, C.PLAN_AHEAD)}/${C.PLAN_AHEAD}일</b></p>
    <div class="ach-mini">${planAch.map((a) => `<span class="chip ${state.achievements[a.id] ? 'ok' : ''}" title="${esc(a.desc)}">${state.achievements[a.id] ? a.icon : '🔒'} ${esc(a.name)} +${a.xp}</span>`).join('')}</div>
  </section>
  ${days.join('')}
  <a class="btn wide" href="#/quests">📜 매일 반복하는 퀘스트 관리 ›</a>`;
}

// ---------- 화면: 운동 ----------
const PHASE = { warm: '준비 운동', main: '본운동', cool: '마무리 스트레칭' };
function howTo(ex) {
  const parts = ex.parts.map((id) => W.PARTS.find((p) => p.id === id)).filter(Boolean);
  const goals = ex.goals.map((id) => W.GOALS.find((g) => g.id === id)).filter(Boolean);
  return `<div class="wk-how">
    <ol>${ex.steps.map((x) => `<li>${esc(x)}</li>`).join('')}</ol>
    ${ex.tips?.length ? `<ul class="wk-tips">${ex.tips.map((x) => `<li>💡 ${esc(x)}</li>`).join('')}</ul>` : ''}
    <div class="wk-var">${ex.easier ? `<span>⬇️ 쉽게: ${esc(ex.easier)}</span>` : ''}${ex.harder ? `<span>⬆️ 어렵게: ${esc(ex.harder)}</span>` : ''}</div>
    <div class="wk-tags">${parts.map((p) => `<span class="chip">${p.icon} ${p.name}</span>`).join('')}${goals.map((g) => `<span class="chip">${g.icon} ${g.short}</span>`).join('')}
      <span class="chip">${W.LEVELS.find((l) => l.id === ex.level)?.name || ''}</span>${ex.quiet ? '<span class="chip">🤫 조용히</span>' : ''}</div></div>`;
}
function exRow(ex, extra = '', dose = W.doseText(ex, 3)) {
  return `<li class="wk-item"><details><summary><span class="wk-ic">${ex.icon}</span><span class="wk-name">${esc(ex.name)}${extra}</span><span class="wk-dose">${esc(dose)}</span></summary>${howTo(ex)}</details></li>`;
}
function renderWorkout() {
  const w = wkSettings();
  const r = routineFor(today);
  const wq = workoutQuest();
  const wDone = wq && state.log[today]?.done[wq.id] != null;
  const xp = C.DIFFICULTY[w.level >= 3 ? 'hard' : 'normal'].xp;
  const action = wDone
    ? `<div class="wk-done">✓ 오늘 운동 완료! <button class="link" data-action="wk-done">취소</button></div>`
    : wq
      ? `<button class="btn primary wide" data-action="wk-done">✅ 운동 완료 체크 (+${C.questXp(wq) + C.comboBonus(C.questRun(state, wq, today))} XP)</button>`
      : `<div class="row"><button class="btn" data-action="wk-add">＋ 오늘 퀘스트에 넣기</button><button class="btn primary" data-action="wk-done" style="flex:1">✅ 다 했어요 (+${xp} XP)</button></div>`;
  const chip = (key, val, label, on) => `<button class="tab-chip ${on ? 'on' : ''}" data-action="wk-set" data-key="${key}" data-val="${val}">${label}</button>`;
  const wd = C.weekday(today);
  const lib = W.filterExercises({ part: ui.wkPart, goal: ui.wkGoal });
  return `
  <section class="sys-window wk-hero"><div class="sys-title">[ 오늘의 운동 ]</div>
    <div class="wk-title">${esc(r.title)}</div>
    <div class="muted small">${fmtDate(today)} · 약 ${r.minutes}분 · ${r.goal.icon} ${esc(r.goal.desc)}</div>
    <ol class="wk-list">${r.items.map((it) => exRow(it.ex, `<small class="ph-${it.phase}">${PHASE[it.phase]}</small>`, it.text)).join('')}</ol>
    <p class="muted small">운동 이름을 누르면 방법이 나와요. 아프면 바로 멈추고 쉬운 동작으로 바꾸세요.</p>
    <div class="wk-actions">${action}<button class="btn ghost wide" data-action="wk-reroll">🔀 다른 운동으로 바꾸기</button></div>
  </section>
  <section class="card"><div class="sys-title plain">루틴 설정</div>
    <div class="field"><span>운동 목적</span><div class="tabs-scroll">${W.GOALS.map((g) => chip('goal', g.id, `${g.icon} ${g.short}`, w.goal === g.id)).join('')}</div></div>
    <div class="field"><span>몸 부위</span><div class="tabs-scroll">${chip('part', 'auto', `📆 요일 추천(${W.WEEK_PLAN[wd].name})`, w.part === 'auto')}${chip('part', 'all', '🌐 전신 고르게', w.part === 'all')}${W.PARTS.map((p) => chip('part', p.id, `${p.icon} ${p.name}`, w.part === p.id)).join('')}</div></div>
    <div class="field"><span>수준</span><div class="tabs-scroll">${W.LEVELS.map((l) => chip('level', l.id, `${l.name} <small>${l.desc}</small>`, w.level === l.id)).join('')}</div></div>
    <label class="switch"><input type="checkbox" data-action="wk-quiet" ${w.quiet ? 'checked' : ''}/><span>🤫 층간소음 없는 운동만 (점프 X)</span></label>
  </section>
  <section class="card"><div class="sys-title plain">요일별 추천 부위</div>
    <ul class="week-plan">${W.WEEK_PLAN.map((d, i) => `<li class="${i === wd ? 'on' : ''}"><b>${WD[i]}</b><span>${esc(d.name)}</span></li>`).join('')}</ul></section>
  <section class="card"><div class="sys-title plain">맨몸 운동 사전 · ${lib.length}개</div>
    <div class="field"><span>부위별</span><div class="tabs-scroll">${[{ id: 'all', icon: '📋', name: '전체' }, ...W.PARTS].map((p) => `<button class="tab-chip ${ui.wkPart === p.id ? 'on' : ''}" data-action="wk-lib" data-key="part" data-val="${p.id}">${p.icon} ${p.name}</button>`).join('')}</div></div>
    <div class="field"><span>목적별</span><div class="tabs-scroll">${[{ id: 'all', icon: '📋', short: '전체' }, ...W.GOALS].map((g) => `<button class="tab-chip ${ui.wkGoal === g.id ? 'on' : ''}" data-action="wk-lib" data-key="goal" data-val="${g.id}">${g.icon} ${g.short}</button>`).join('')}</div></div>
    <ul class="wk-list lib">${lib.map((ex) => exRow(ex, '', W.doseText(ex, ex.role === 'main' ? 3 : 1))).join('') || '<li class="empty">조건에 맞는 운동이 없어요.</li>'}</ul>
  </section>`;
}

function statSelect(v) {
  return `<select name="stat" aria-label="능력치">${C.STATS.map((s) => `<option value="${s.id}" ${s.id === v ? 'selected' : ''}>${s.icon} ${s.name}</option>`).join('')}</select>`;
}
function diffSelect(v) {
  return `<select name="difficulty" aria-label="난이도">${Object.entries(C.DIFFICULTY)
    .map(([k, d]) => `<option value="${k}" ${k === v ? 'selected' : ''}>${d.name} +${d.xp}</option>`)
    .join('')}</select>`;
}

// ---------- 화면: 퀘스트 관리 ----------
function repeatLabel(q) {
  if (q.repeat === 'once') return `${fmtDate(q.date, false)} 하루`;
  if (q.repeat === 'weekly') return q.days.length === 7 ? '매일' : `매주 ${[...q.days].sort().map((d) => WD[d]).join('·')}`;
  return '매일';
}

function renderQuests() {
  const active = state.quests.filter((q) => !q.archived && (q.repeat !== 'once' || q.date >= today));
  const repeating = active.filter((q) => q.repeat !== 'once');
  const onces = active.filter((q) => q.repeat === 'once').sort((a, b) => (a.date < b.date ? -1 : 1));
  const row = (q) => {
    const st = statOf(q.stat);
    const df = C.DIFFICULTY[q.difficulty];
    return `<li class="qrow ${q.penalty ? 'penalty' : ''}"><div class="qbody"><div class="qtitle">${esc(q.title)}</div>
      <div class="qmeta"><span class="chip" style="--sc:${st.color}">${st.icon} ${st.name}</span><span class="diff d-${q.difficulty}">${df.name} +${df.xp}</span><span class="muted">${repeatLabel(q)}</span></div></div>
      <button class="icon-btn" data-action="edit" data-id="${q.id}" aria-label="수정">✎</button>
      <button class="icon-btn" data-action="delete" data-id="${q.id}" aria-label="삭제">🗑</button></li>`;
  };
  const areaTabs = [{ id: 'all', name: '전체', icon: '' }, ...C.AREAS];
  const tpls = C.TEMPLATES.filter((t) => ui.tplArea === 'all' || t.area === ui.tplArea);
  return `
  <section class="card"><div class="sys-title plain">반복 퀘스트 (${repeating.length})</div>
    <ul class="qlist">${repeating.map(row).join('') || '<li class="empty">반복 퀘스트가 없어요.</li>'}</ul>
    <button class="btn primary wide" data-action="new-quest">＋ 새 퀘스트 만들기</button></section>
  ${onces.length ? `<section class="card"><div class="sys-title plain">하루짜리 퀘스트</div><ul class="qlist">${onces.map(row).join('')}</ul></section>` : ''}
  <section class="card"><div class="sys-title plain">추천 퀘스트 (눌러서 매일 퀘스트로 추가)</div>
    <div class="tabs-scroll">${areaTabs.map((a) => `<button class="tab-chip ${ui.tplArea === a.id ? 'on' : ''}" data-action="tpl-area" data-id="${a.id}">${a.icon} ${a.name}</button>`).join('')}</div>
    <div class="tpl-list">${tpls
      .map((t) => {
        const exists = active.some((q) => q.title === t.title && q.repeat !== 'once');
        return `<button class="tpl ${exists ? 'on' : ''}" data-action="add-tpl" data-title="${esc(t.title)}" ${exists ? 'disabled' : ''}>
        <span class="check-mini">${exists ? '✓' : '＋'}</span><span class="tpl-t">${esc(t.title)}</span>
        <span class="chip">${statOf(t.stat).icon} ${statOf(t.stat).name}</span><span class="tpl-xp">+${C.DIFFICULTY[t.difficulty].xp}</span></button>`;
      })
      .join('')}</div></section>`;
}

function openQuestForm(q) {
  const isNew = !q;
  q = q || { title: '', stat: 'str', difficulty: 'normal', repeat: 'daily', days: [1, 2, 3, 4, 5], date: today };
  const days = q.repeat === 'weekly' ? q.days : [1, 2, 3, 4, 5];
  openModal(`<form class="sys-window modal-box" data-form="quest" data-id="${isNew ? '' : q.id}">
    <div class="sys-title">[ ${isNew ? '새 퀘스트' : '퀘스트 수정'} ]</div>
    <label class="field"><span>퀘스트 이름</span><input name="title" maxlength="60" required value="${esc(q.title)}" placeholder="예: 아침 7시 기상"/></label>
    <div class="row2"><label class="field"><span>능력치</span>${statSelect(q.stat)}</label><label class="field"><span>난이도</span>${diffSelect(q.difficulty)}</label></div>
    <div class="field"><span>반복</span><div class="seg">
      ${[['daily', '매일'], ['weekly', '요일 선택'], ['once', '하루만']].map(([v, l]) => `<label><input type="radio" name="repeat" value="${v}" ${q.repeat === v ? 'checked' : ''}/><span>${l}</span></label>`).join('')}</div></div>
    <div class="field when-weekly"><span>요일</span><div class="days">${WD.map((w, i) => `<label><input type="checkbox" name="days" value="${i}" ${days.includes(i) ? 'checked' : ''}/><span>${w}</span></label>`).join('')}</div></div>
    <label class="field when-once"><span>날짜</span><input type="date" name="date" min="${today}" value="${esc(q.repeat === 'once' ? q.date : today)}"/></label>
    ${isNew ? '' : '<p class="muted small">수정 내용은 오늘부터 적용돼요. 이미 받은 XP는 그대로예요.</p>'}
    <div class="row end"><button type="button" class="btn" data-action="close-modal">취소</button><button class="btn primary" type="submit">${isNew ? '만들기' : '저장'}</button></div>
  </form>`);
  syncRepeatFields();
}
function syncRepeatFields() {
  const f = $modal.querySelector('form[data-form="quest"]');
  if (!f) return;
  const r = f.repeat.value;
  f.querySelector('.when-weekly').hidden = r !== 'weekly';
  f.querySelector('.when-once').hidden = r !== 'once';
}

// ---------- 화면: 꾸미기 ----------
function renderCloset() {
  const li = C.levelInfo(state.xp);
  // 사람은 모든 칸을, 다른 캐릭터는 눈·장식 칸만 바꿀 수 있다
  const slots = A.slotsFor(state.look);
  const slot = slots.find((x) => x.id === ui.closetSlot) || slots[0];
  const total = A.SLOTS.reduce((n, x) => n + A.ITEMS[x.id].length, 0);
  const open = A.SLOTS.reduce((n, x) => n + A.ITEMS[x.id].filter((it) => it.lv <= li.level).length, 0);
  const next = A.nextUnlock(li.level);
  const colorSlot = slot.id === 'skin' || slot.id === 'hairColor';
  const preset = A.presetFor(state.look)[slot.id]; // 이 캐릭터의 기본 꾸미기('없음'을 고르면 이게 나온다)
  const cards = A.ITEMS[slot.id]
    .map((it) => {
      const locked = it.lv > li.level;
      const on = state.look[slot.id] === it.id;
      let preview;
      if (colorSlot) {
        const bg = it.color === 'rainbow' ? 'conic-gradient(#ff6b6b,#fcc419,#51cf66,#4dabf7,#9775fa,#ff6b6b)' : it.color;
        preview = `<span class="swatch" style="background:${bg}"></span>`;
      } else {
        preview = avatar(li.level, 72, slot.id === 'gender' ? A.withGender(state.look, it.id) : { ...state.look, [slot.id]: it.id });
      }
      return `<button class="closet-item ${on ? 'on' : ''} ${locked ? 'locked' : ''}" data-action="wear" data-slot="${slot.id}" data-id="${it.id}" aria-pressed="${on}">
        ${preview}<span class="ci-name">${it.id === 'none' && preset && preset !== 'none' ? `기본 · ${esc(A.itemOf(slot.id, preset).name)}` : esc(it.name)}</span>${locked ? `<span class="ci-lock">🔒 Lv.${it.lv}</span>` : on ? '<span class="ci-on">착용 중</span>' : ''}</button>`;
    })
    .join('');
  // 캐릭터는 화면 위에 붙어 있어서, 아래로 내려 아이템을 고를 때도 바로 보인다
  return `
  ${stage('closet sticky')}
  <section class="sys-window closet-hero">
    <div class="closet-info"><div class="pname">${esc(state.profile.name)} ${rankBadge(li.level)}</div>
      <div class="muted small">Lv.${li.level} · 해금 ${open}/${total}</div>
      ${next ? `<div class="next-unlock">다음 해금: <b>Lv.${next.item.lv}</b> ${next.slot.icon} ${esc(next.item.name)}</div>` : '<div class="next-unlock">모든 아이템을 해금했어요! 👑</div>'}
      <div class="row wrap"><button class="btn" data-action="look-random">🎲 랜덤</button><button class="btn" data-action="look-reset">기본으로</button></div></div>
  </section>
  <section class="card"><div class="sys-title plain">캐릭터 선택 <span class="muted small">${A.CHARACTERS.filter((c) => A.characterLevel(c) <= li.level).length}/${A.CHARACTERS.length}</span></div>
    <div class="chara-pick">${A.CHARACTERS.map((c) => {
      const need = A.characterLevel(c);
      const locked = need > li.level;
      const on = A.matchCharacter(state.look)?.id === c.id;
      return `<button class="chara-card ${on ? 'on' : ''} ${locked ? 'locked' : ''}" data-action="pick-chara" data-id="${c.id}" aria-pressed="${on}">
        ${avatar(li.level, 84, on ? state.look : state.looks?.[c.id] || A.characterLook(c, state.look.gender))}<b>${esc(c.name)}</b><small>${esc(c.role)}</small>${locked ? `<span class="ci-lock">🔒 Lv.${need}</span>` : on ? '<span class="ci-on">선택됨</span>' : ''}</button>`;
    }).join('')}</div>
    <p class="muted small">어떤 캐릭터든 머리·옷·장식을 다 바꿀 수 있고, 캐릭터마다 꾸민 모습을 따로 기억해요.</p></section>
  <section class="card">
    <div class="tabs-scroll">${slots.map((x) => {
      const n = A.ITEMS[x.id].filter((it) => it.lv <= li.level).length;
      return `<button class="tab-chip ${x.id === slot.id ? 'on' : ''}" data-action="closet-slot" data-id="${x.id}">${x.icon} ${x.name} <small>${n}/${A.ITEMS[x.id].length}</small></button>`;
    }).join('')}</div>
    <div class="closet-grid ${colorSlot ? 'colors' : ''}">${cards}</div>
    <p class="muted small">레벨이 오를수록 더 많은 아이템이 열려요. 퀘스트를 완료해서 레벨을 올려 보세요!</p>
  </section>`;
}

// ---------- 화면: 상태창 ----------
function radar() {
  const n = C.STATS.length;
  const max = Math.max(10, ...C.STATS.map((s) => state.stats[s.id]));
  const R = 80;
  const pt = (i, v) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / n;
    return [100 + Math.cos(a) * R * v, 100 + Math.sin(a) * R * v];
  };
  const grid = [0.25, 0.5, 0.75, 1].map((k) => `<polygon points="${C.STATS.map((_, i) => pt(i, k).join(',')).join(' ')}" class="radar-grid"/>`).join('');
  const axes = C.STATS.map((_, i) => `<line x1="100" y1="100" x2="${pt(i, 1)[0]}" y2="${pt(i, 1)[1]}" class="radar-grid"/>`).join('');
  const poly = C.STATS.map((s, i) => pt(i, state.stats[s.id] / max).join(',')).join(' ');
  const labels = C.STATS.map((s, i) => {
    const [x, y] = pt(i, 1.22);
    return `<text x="${x}" y="${y + 4}" text-anchor="middle" class="radar-label">${s.icon} ${s.name}</text>`;
  }).join('');
  return `<svg viewBox="-20 -10 240 220" class="radar" role="img" aria-label="능력치 그래프">${grid}${axes}<polygon points="${poly}" class="radar-poly"/>${labels}</svg>`;
}

function renderStatus() {
  const li = C.levelInfo(state.xp);
  const rank = C.rankFor(li.level);
  const nextRank = C.RANKS[C.RANKS.indexOf(rank) + 1];
  const max = Math.max(10, ...C.STATS.map((s) => state.stats[s.id]));
  const gotCount = C.ACHIEVEMENTS.filter((a) => state.achievements[a.id]).length;
  return `
  <section class="sys-window status">
    <div class="sys-title">[ 상태창 ]</div>
    ${stage('status')}
    <div class="status-hero"><div><div class="pname big">${esc(state.profile.name)}</div>
      <div class="ptitle" style="color:${rank.color}">칭호: ${rank.title}</div>
      <div class="kv"><span>레벨</span><b>${li.level}</b></div>
      <div class="kv"><span>랭크</span>${rankBadge(li.level)}</div>
      <div class="kv"><span>모드</span><b>${state.profile.mode === 'hard' ? '💀 하드' : '🙂 일반'}</b></div></div>
      <a class="btn" href="#/closet">👗 꾸미기</a></div>
    ${xpBar()}
    ${nextRank ? `<p class="muted small">레벨 ${nextRank.min}에 ${nextRank.id}랭크 「${nextRank.title}」로 승급합니다.</p>` : '<p class="muted small">최고 랭크에 도달했습니다.</p>'}
  </section>
  <section class="card"><div class="sys-title plain">능력치</div>
    ${radar()}
    <ul class="stat-list">${C.STATS.map((s) => `<li><span>${s.icon} ${s.name}</span><div class="sbar"><i style="width:${(state.stats[s.id] / max) * 100}%;background:${s.color}"></i></div><b>${state.stats[s.id]}</b></li>`).join('')}</ul>
    <p class="muted small">퀘스트 난이도에 따라 능력치가 +1 / +2 / +3 올라요.</p></section>
  <section class="card"><div class="sys-title plain">업적 ${gotCount}/${C.ACHIEVEMENTS.length}</div>
    <p class="muted small">업적을 달성하면 보너스 XP를 받아요. 지금까지 업적으로 받은 XP: <b>${C.ACHIEVEMENTS.filter((a) => state.achievements[a.id]).reduce((n, a) => n + a.xp, 0).toLocaleString()}</b></p>
    <div class="xpbar ach-bar"><div class="xpfill" style="width:${(gotCount / C.ACHIEVEMENTS.length) * 100}%"></div></div>
    <div class="tabs-scroll ach-tabs">${[{ id: 'all', name: '전체' }, ...C.ACH_CATS]
      .map((c) => {
        const list = c.id === 'all' ? C.ACHIEVEMENTS : C.ACHIEVEMENTS.filter((a) => a.cat === c.id);
        const n = list.filter((a) => state.achievements[a.id]).length;
        return `<button class="tab-chip ${ui.achCat === c.id ? 'on' : ''}" data-action="ach-cat" data-id="${c.id}">${c.name} <small>${n}/${list.length}</small></button>`;
      })
      .join('')}</div>
    <div class="badges">${C.ACHIEVEMENTS.filter((a) => ui.achCat === 'all' || a.cat === ui.achCat)
      .sort((a, b) => (state.achievements[b.id] ? 1 : 0) - (state.achievements[a.id] ? 1 : 0))
      .map((a) => {
        const got = state.achievements[a.id];
        return `<div class="badge ${got ? 'got' : ''}"><div class="b-icon">${got ? a.icon : '🔒'}</div><div class="b-name">${esc(a.name)}</div><div class="b-desc">${esc(a.desc)}</div><div class="b-xp">+${a.xp} XP</div>${got ? `<div class="b-date">${fmtDate(got, false)} 달성</div>` : ''}</div>`;
      })
      .join('')}</div></section>`;
}

// ---------- 화면: 기록 ----------
function renderRecords() {
  const grid = C.planGrid(state, today);
  const minDay = C.backfillMin(state, today);
  const cleared = grid.filter((c) => c.status === 'clear').length;
  const past = grid.filter((c) => c.status === 'clear' || c.status === 'fail').length;
  const hist = C.xpHistory(state, today, 7);
  const maxXp = Math.max(50, ...hist.map((h) => h.xp));
  const bars = hist
    .map((h, i) => {
      const bh = (h.xp / maxXp) * 110;
      const x = 12 + i * 44;
      return `<g><rect x="${x}" y="${130 - bh}" width="26" height="${bh}" rx="5" class="bar ${h.date === today ? 'today' : ''}"/>
      <text x="${x + 13}" y="${124 - bh}" text-anchor="middle" class="bar-val">${h.xp || ''}</text>
      <text x="${x + 13}" y="148" text-anchor="middle" class="bar-label">${WD[C.weekday(h.date)]}</text>
      ${h.penalty ? `<text x="${x + 13}" y="162" text-anchor="middle" class="bar-pen">−${h.penalty}</text>` : ''}</g>`;
    })
    .join('');
  const journals = Object.entries(state.log)
    .filter(([, l]) => l.journal && l.journal.trim())
    .sort((a, b) => (a[0] < b[0] ? 1 : -1))
    .slice(0, 10);
  return `
  <section class="tiles">
    <div class="tile"><small>현재 연속</small><b>🔥 ${state.streak.current}일</b></div>
    <div class="tile"><small>최고 연속</small><b>🏅 ${state.streak.best}일</b></div>
    <div class="tile"><small>완료한 퀘스트</small><b>⚔️ ${state.totalCompleted}</b></div>
    <div class="tile"><small>클리어율</small><b>📊 ${past ? Math.round((cleared / past) * 100) : 0}%</b></div>
  </section>
  <section class="card"><div class="sys-title plain">60일 여정 · 시즌 ${state.profile.season} <span class="muted">(${fmtDate(state.profile.startDate, false)} 시작)</span></div>
    <div class="plan">${grid
      .map((c) =>
        c.date < today && c.date >= minDay
          ? `<button class="cell ${c.status}" data-action="goto-day" data-date="${c.date}" title="DAY ${c.day} · ${fmtDate(c.date)} · 눌러서 체크 고치기">${c.day}</button>`
          : `<div class="cell ${c.status}" title="DAY ${c.day} · ${fmtDate(c.date)}">${c.day}</div>`,
      )
      .join('')}</div>
    <p class="muted small">지난 날 칸을 누르면 그날로 가서 빼먹은 체크를 할 수 있어요(최근 ${C.BACKFILL_DAYS}일).</p>
    <div class="legend"><span><i class="cell clear"></i>클리어</span><span><i class="cell fail"></i>실패</span><span><i class="cell rest"></i>휴식·기록 없음</span><span><i class="cell today"></i>오늘</span></div>
    ${C.daysBetween(state.profile.startDate, today) >= C.PLAN_DAYS ? '<button class="btn primary wide" data-action="new-season">🎖️ 60일 완주! 새 시즌 시작하기</button>' : ''}
  </section>
  <section class="card"><div class="sys-title plain">최근 7일 획득 XP</div>
    <svg viewBox="0 0 320 168" class="bars" role="img" aria-label="최근 7일 XP">${bars}</svg></section>
  <section class="card"><div class="sys-title plain">회고 기록</div>
    ${journals.length ? journals.map(([d, l]) => `<div class="journal-item"><div class="muted small">${fmtDate(d)} ${l.result === 'clear' ? '◆ 클리어' : l.result === 'fail' ? '⚠ 실패' : ''}</div><p>${esc(l.journal)}</p></div>`).join('') : '<p class="muted">아직 회고가 없어요. 오늘 탭에서 남겨 보세요.</p>'}
  </section>`;
}

// ---------- 화면: 설정 ----------
function renderSettings() {
  return `
  <section class="card"><div class="sys-title plain">플레이어</div>
    <label class="field"><span>이름</span><input id="set-name" maxlength="16" value="${esc(state.profile.name)}"/></label>
    <button class="btn" data-action="save-name">이름 저장</button></section>
  <section class="card"><div class="sys-title plain">난이도</div>
    <div class="seg">${['normal', 'hard'].map((m) => `<label><input type="radio" name="mode" value="${m}" ${state.profile.mode === m ? 'checked' : ''} data-action="set-mode"/><span>${m === 'hard' ? '💀 하드' : '🙂 일반'}</span></label>`).join('')}</div>
    <p class="muted small">일반: 80% 이상 완료 시 클리어 · 하드: 100% 필요, 실패 시 XP 차감 + 패널티 퀘스트</p></section>
  <section class="card"><div class="sys-title plain">효과음</div>
    <label class="switch"><input type="checkbox" data-action="toggle-sound" ${state.settings.sound ? 'checked' : ''}/><span>퀘스트 완료·레벨업 효과음</span></label></section>
  <section class="card"><div class="sys-title plain">데이터</div>
    <p class="muted small">기록은 이 기기의 브라우저에만 저장돼요. 기기를 바꿀 땐 백업 파일을 내보내서 가져오세요.</p>
    <div class="row wrap"><button class="btn" data-action="export">백업 내보내기</button>
    <label class="btn">백업 가져오기<input type="file" accept="application/json" id="import-file" hidden/></label></div></section>
  <section class="card"><div class="sys-title plain">여정</div>
    <div class="row wrap"><button class="btn" data-action="new-season">새 60일 시즌 시작</button>
    <button class="btn danger" data-action="reset-all">모든 기록 초기화</button></div>
    <p class="muted small">새 시즌: 레벨·능력치·업적은 유지하고 60일 카운트만 오늘부터 다시 시작해요.</p></section>
  <p class="muted small version">앱 버전 ${APP_VERSION}</p>`;
}

// ---------- 레이아웃 ----------
function render() {
  if (!state) return renderOnboarding();
  const r = route();
  const day = C.planDay(state, today);
  const page = { today: renderToday, plan: renderPlan, workout: renderWorkout, quests: renderQuests, closet: renderCloset, status: renderStatus, records: renderRecords, settings: renderSettings }[r]();
  const titles = { today: '오늘', plan: '주간 계획', workout: '운동', quests: '퀘스트 관리', closet: '꾸미기', status: '상태창', records: '기록', settings: '설정' };
  const nav = [
    ['today', '⚔️', '오늘'],
    ['plan', '📅', '계획'],
    ['workout', '🏋️', '운동'],
    ['closet', '👗', '꾸미기'],
    ['status', '🧍', '상태창'],
    ['records', '📊', '기록'],
  ];
  // 같은 화면을 다시 그릴 때 가로로 넘기는 목록(탭·캐릭터 고르기)의 위치를 그대로 둔다
  const keepX = lastRoute === r ? [...$app.querySelectorAll(H_SCROLL)].map((e) => e.scrollLeft) : [];
  lastRoute = r;
  $app.innerHTML = `
  <header class="topbar"><div><div class="tb-small">DAY ${day} / ${C.PLAN_DAYS}${state.profile.mode === 'hard' ? ' · 💀 HARD' : ''}</div><h1>${titles[r]}</h1></div>
    <a class="icon-btn" href="#/settings" aria-label="설정">⚙️</a></header>
  <main class="page">${page}</main>
  <nav class="bottom-nav">${nav.map(([id, ic, l]) => `<a href="#/${id}" class="${r === id || (r === 'quests' && id === 'plan') ? 'on' : ''}"><span>${ic}</span>${l}</a>`).join('')}</nav>`;
  $app.querySelectorAll(H_SCROLL).forEach((e, i) => {
    if (keepX[i] !== undefined) e.scrollLeft = keepX[i];
    keepInView(e);
  });
  drawCharacters();
}
const H_SCROLL = '.tabs-scroll, .chara-pick';
let lastRoute = null;
/** 고른 탭이 가로 목록 밖에 있으면 보이는 곳까지만 살짝 민다(화면 세로 위치는 그대로) */
function keepInView(list) {
  const on = list.querySelector('.on');
  if (!on) return;
  const l = on.offsetLeft - list.offsetLeft;
  const pad = 12;
  if (l < list.scrollLeft) list.scrollLeft = Math.max(0, l - pad);
  else if (l + on.offsetWidth > list.scrollLeft + list.clientWidth) list.scrollLeft = l + on.offsetWidth - list.clientWidth + pad;
}

/** 화면의 캐릭터 그림 채우기 + 돌려 보는 캐릭터 붙이기 */
function drawCharacters() {
  V.hydrateAvatars();
  if (state && $app.querySelector('.chara-stage')) V.mountViewer($app, state.look, { rankColor: C.rankFor(C.levelInfo(state.xp).level).color });
}
/** XP 가 오른 뒤 레벨이 올랐으면 레벨업 창 */
function checkLevelUp() {
  syncLevelUp();
  localStorage.setItem(KEY, JSON.stringify(state));
}

// ---------- 효과 ----------
function floatText(x, y, text, cls = '') {
  const el = document.createElement('div');
  el.className = `float ${cls}`;
  el.textContent = text;
  el.style.left = `${x}px`;
  el.style.top = `${y}px`;
  $fx.appendChild(el);
  setTimeout(() => el.remove(), 1300);
}
function burst(x, y, color) {
  for (let i = 0; i < 14; i++) {
    const p = document.createElement('i');
    p.className = 'particle';
    const a = (i / 14) * Math.PI * 2;
    p.style.left = `${x}px`;
    p.style.top = `${y}px`;
    p.style.background = color;
    p.style.setProperty('--dx', `${Math.cos(a) * (40 + Math.random() * 30)}px`);
    p.style.setProperty('--dy', `${Math.sin(a) * (40 + Math.random() * 30)}px`);
    $fx.appendChild(p);
    setTimeout(() => p.remove(), 800);
  }
}
let toastQueue = Promise.resolve();
function toast(html) {
  toastQueue = toastQueue.then(
    () =>
      new Promise((res) => {
        const el = document.createElement('div');
        el.className = 'toast';
        el.innerHTML = html;
        $fx.appendChild(el);
        setTimeout(() => {
          el.classList.add('out');
          setTimeout(() => {
            el.remove();
            res();
          }, 300);
        }, 2200);
      }),
  );
}
function openModal(html) {
  $modal.innerHTML = `<div class="modal-bg" data-action="close-modal-bg">${html}</div>`;
  V.hydrateAvatars();
}
function closeModal() {
  $modal.innerHTML = '';
}
function levelUpModal(level, from = level - 1) {
  const rank = C.rankFor(level);
  const prevRank = C.rankFor(from);
  const items = A.unlockedBetween(from, level);
  const charas = A.charactersBetween(from, level);
  const nextItem = A.nextUnlock(level);
  const nextChara = A.nextCharacter(level);
  // 꾸미기 칸별로 묶어서 보여 준다
  const bySlot = A.SLOTS.map((sl) => ({ sl, list: items.filter((x) => x.slot.id === sl.id) })).filter((g) => g.list.length);
  const news = [];
  if (rank !== prevRank) news.push(`<div class="lu-rank">🏅 랭크 승급 ${rankBadge(level)} 「${esc(rank.title)}」<small>캐릭터 둘레의 빛 색이 바뀌어요</small></div>`);
  if (charas.length)
    news.push(`<div class="lu-sec"><div class="lu-h">🐾 새 캐릭터</div><div class="lu-charas">${charas
      .map((c) => `<div class="lu-chara">${avatar(level, 64, A.characterLook(c, state.look.gender))}<b>${esc(c.name)}</b><small>${esc(c.role)}</small></div>`)
      .join('')}</div></div>`);
  if (bySlot.length)
    news.push(`<div class="lu-sec"><div class="lu-h">🎁 새 꾸미기 아이템 ${items.length}개</div>${bySlot
      .map(({ sl, list }) => `<div class="lu-row"><span class="lu-slot">${sl.icon} ${esc(sl.name)}</span><span class="lu-items">${list.map(({ item }) => `<span class="chip">${esc(item.name)}</span>`).join('')}</span></div>`)
      .join('')}</div>`);
  const nextBits = [];
  if (nextChara) nextBits.push(`Lv.${nextChara.lv} 🐾 ${esc(nextChara.name)}(${esc(nextChara.role)})`);
  if (nextItem && (!nextChara || nextItem.item.lv <= nextChara.lv)) nextBits.unshift(`Lv.${nextItem.item.lv} ${nextItem.slot.icon} ${esc(nextItem.item.name)}`);
  const canDress = charas.length || items.length;
  beep('level');
  openModal(`<div class="sys-window modal-box levelup" role="dialog" aria-label="레벨 업">
    <div class="lu-rays" aria-hidden="true"></div>
    <div class="lv-big">LEVEL UP!</div>
    <div class="lu-levels"><span>Lv.${from}</span><span class="lu-arrow">▶</span><b>Lv.${level}</b></div>
    <div class="lv-glow">${avatar(level, 120)}</div>
    ${news.length ? `<div class="lu-title">이제 쓸 수 있어요</div>${news.join('')}` : '<p class="muted small">이번 레벨에는 새로 열린 게 없어요. 조금만 더!</p>'}
    ${nextBits.length ? `<div class="lu-next">다음 해금 · ${nextBits.join(' · ')}</div>` : '<div class="lu-next">모든 캐릭터와 아이템을 열었어요! 👑</div>'}
    ${
      canDress
        ? '<div class="row"><button class="btn" data-action="close-modal">확인</button><a class="btn primary" href="#/closet" style="flex:1">꾸미러 가기 ▶</a></div>'
        : '<button class="btn primary wide" data-action="close-modal">확인</button>'
    }</div>`);
}
function announce(unlocked) {
  for (const a of unlocked || []) {
    beep('badge');
    toast(`<span class="t-icon">${a.icon}</span><div><small>업적 달성 · 보너스 +${a.xp} XP</small><b>${a.name}</b></div>`);
  }
}

/** 퀘스트 완료/취소 + 효과(XP 글자, 소리, 업적, 레벨업) */
function toggleAndShow(id, t) {
  const rect = t.getBoundingClientRect();
  const date = ui.viewDate && ui.viewDate < today ? ui.viewDate : today;
  const res = C.toggleQuest(state, id, date, date === today ? new Date().getHours() : null);
  const re = C.resettleDay(state, date, today); // 지난 날이면 그날 결과·연속 기록 다시 정산
  if (re) res.unlocked = [...res.unlocked, ...re.unlocked];
  save();
  render();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  if (res.gained > 0) {
    beep(res.perfect ? 'perfect' : 'done');
    floatText(cx + 20, cy - 10, `+${res.gained} XP`);
    setTimeout(() => floatText(cx + 20, cy + 14, res.combo >= 2 ? `🔥 ${res.combo}일 연속 +${res.comboXp}` : `완료 보너스 +${res.comboXp}`, 'combo'), 180);
    if (res.combo >= 2 && (res.combo === C.COMBO_MAX_DAYS || res.combo % 5 === 0))
      toast(`<span class="t-icon">🔥</span><div><small>연속 완료</small><b>「${esc(state.quests.find((x) => x.id === id)?.title || '')}」 ${res.combo}일 연속! +${res.comboXp} XP</b></div>`);
    burst(cx, cy, '#22d3ee');
    if (navigator.vibrate) navigator.vibrate(20);
  } else {
    beep('undo');
    floatText(cx + 20, cy - 10, `${res.gained} XP`, 'neg');
  }
  if (res.perfect) toast(`<span class="t-icon">🌟</span><div><small>${date === today ? '일일 퀘스트 완료' : fmtDate(date, false)}</small><b>완벽한 하루! +${C.PERFECT_BONUS} XP</b></div>`);
  if (re && re.before !== re.after) {
    const name = { clear: '클리어', fail: '실패', rest: '휴식' };
    let text = `${name[re.before]} → <b>${name[re.after]}</b> · 연속 ${re.streak}일`;
    if (re.bonus > 0) text += ` · 연속 보너스 +${re.bonus} XP`;
    if (re.bonus < 0) text += ` · 연속 보너스 ${re.bonus} XP`;
    if (re.penaltyBack > 0) text += ` · 패널티 +${re.penaltyBack} XP 돌려받음`;
    if (re.penaltyBack < 0) text += ` · 패널티 ${re.penaltyBack} XP`;
    toast(`<span class="t-icon">${re.after === 'clear' ? '🔥' : '📅'}</span><div><small>${fmtDate(date, false)} 다시 정산</small><b>${text}</b></div>`);
  }
  announce(res.unlocked);
  checkLevelUp();
}

// ---------- 이벤트 ----------
document.addEventListener('click', (e) => {
  const t = e.target.closest('[data-action]');
  if (!t) return;
  const a = t.dataset.action;
  const o = ui.onboard;
  switch (a) {
    case 'ob-next': {
      if (o.step === 1) {
        o.name = document.getElementById('ob-name').value.trim();
        if (!o.name) return document.getElementById('ob-name').focus();
      }
      o.step++;
      if (o.step === 4) o.picks = null;
      return render();
    }
    case 'ob-back':
      if (o.step === 1) o.name = document.getElementById('ob-name').value.trim();
      o.step--;
      return render();
    case 'ob-gender':
      o.name = document.getElementById('ob-name').value.trim();
      o.gender = t.dataset.id;
      return render();
    case 'ob-area':
      o.areas = o.areas.includes(t.dataset.id) ? o.areas.filter((x) => x !== t.dataset.id) : [...o.areas, t.dataset.id];
      return render();
    case 'ob-mode':
      o.mode = t.dataset.id;
      return render();
    case 'ob-pick': {
      const title = t.dataset.title;
      o.picks = o.picks.includes(title) ? o.picks.filter((x) => x !== title) : [...o.picks, title];
      return render();
    }
    case 'ob-custom': {
      const v = document.getElementById('ob-custom').value.trim();
      o.cStat = document.getElementById('ob-cstat').value;
      o.cDiff = document.getElementById('ob-cdiff').value;
      if (v) {
        if (!C.TEMPLATES.some((tp) => tp.title === v)) o.customMeta[v] = { stat: o.cStat, difficulty: o.cDiff };
        if (!o.picks.includes(v)) o.picks.push(v);
      }
      return render();
    }
    case 'ob-finish': {
      const quests = o.picks.map((title) => {
        const tp = C.TEMPLATES.find((x) => x.title === title);
        return tp ? { title, stat: tp.stat, difficulty: tp.difficulty } : { title, ...(o.customMeta[title] || { stat: 'dis', difficulty: 'normal' }) };
      });
      state = C.createState({ name: o.name, mode: o.mode, areas: o.areas, quests, today });
      state.look = A.defaultLook(o.gender);
      state.messages.unshift({ id: C.newId(), type: 'good', text: `60일 여정이 시작되었습니다. 오늘의 일일 퀘스트 ${quests.length}개를 완료하세요.` });
      save();
      location.hash = '#/today';
      return render();
    }
    case 'toggle':
      return toggleAndShow(t.dataset.id, t);
    case 'day-prev':
    case 'day-next': {
      const cur = ui.viewDate || today;
      const next = C.addDays(cur, a === 'day-prev' ? -1 : 1);
      if (next < C.backfillMin(state, today)) return;
      ui.viewDate = next >= today ? null : next;
      return render();
    }
    case 'day-today':
      ui.viewDate = null;
      return render();
    case 'goto-day':
      ui.viewDate = t.dataset.date < today ? t.dataset.date : null;
      ui.keepViewDate = true;
      location.hash = '#/today';
      return;
    case 'spin':
      return V.spinTo(Number(t.dataset.yaw));
    case 'plan-open':
      ui.planOpen = t.dataset.date;
      render();
      document.querySelector('form[data-form="plan"] input')?.focus();
      return;
    case 'plan-del': {
      const q = state.quests.find((x) => x.id === t.dataset.id);
      if (!q) return;
      if (state.log[q.date]?.done[q.id] != null) C.toggleQuest(state, q.id, q.date); // 완료했던 일이면 XP 도 되돌린다
      state.quests = state.quests.filter((x) => x !== q);
      save();
      return render();
    }
    case 'wk-set': {
      const w = wkSettings();
      const k = t.dataset.key;
      w[k] = k === 'level' ? Number(t.dataset.val) : t.dataset.val;
      ui.wkSeed = 0;
      save();
      const y = window.scrollY;
      render();
      window.scrollTo(0, y);
      return;
    }
    case 'wk-lib': {
      if (t.dataset.key === 'part') ui.wkPart = t.dataset.val;
      else ui.wkGoal = t.dataset.val;
      const y = window.scrollY;
      render();
      window.scrollTo(0, y);
      return;
    }
    case 'wk-reroll':
      ui.wkSeed++;
      return render();
    case 'wk-add':
    case 'wk-done': {
      let q = workoutQuest();
      if (!q) {
        const w = wkSettings();
        const r = routineFor(today);
        q = C.makeQuest({
          title: `오늘의 운동: ${r.title} (${r.minutes}분)`,
          stat: ['flex', 'relax', 'posture'].includes(r.goal.id) ? 'dis' : 'str',
          difficulty: w.level >= 3 ? 'hard' : 'normal',
          repeat: 'once',
          date: today,
          createdDate: today,
          kind: 'workout',
        });
        state.quests.push(q);
        save();
      }
      if (a === 'wk-add') {
        render();
        toast(`<span class="t-icon">🏋️</span><div><small>오늘 퀘스트에 추가</small><b>${esc(q.title)}</b></div>`);
        return;
      }
      return toggleAndShow(q.id, t);
    }
    case 'quick-add':
      ui.showQuickAdd = true;
      render();
      document.querySelector('.quick-add input')?.focus();
      return;
    case 'save-journal': {
      const res = C.saveJournal(state, ui.viewDate && ui.viewDate < today ? ui.viewDate : today, document.getElementById('journal').value);
      save();
      render();
      toast(res.gained ? `<span class="t-icon">📝</span><div><small>회고 저장</small><b>+${res.gained} XP · 지혜 +1</b></div>` : `<span class="t-icon">📝</span><div><b>회고를 저장했어요</b></div>`);
      announce(res.unlocked);
      return;
    }
    case 'clear-msgs':
      state.messages = [];
      save();
      return render();
    case 'new-quest':
      return openQuestForm(null);
    case 'edit':
      return openQuestForm(state.quests.find((q) => q.id === t.dataset.id));
    case 'delete': {
      const q = state.quests.find((x) => x.id === t.dataset.id);
      if (!q || !confirm(`「${q.title}」 퀘스트를 삭제할까요?\n지난 기록과 받은 XP는 그대로 남아요.`)) return;
      archiveQuest(q);
      save();
      return render();
    }
    case 'today-stat':
      ui.todayStat = t.dataset.id;
      return render();
    case 'ach-cat':
      ui.achCat = t.dataset.id;
      return render();
    case 'closet-slot': {
      ui.closetSlot = t.dataset.id;
      const y = window.scrollY;
      render();
      window.scrollTo(0, y);
      return;
    }
    case 'wear': {
      const lv = C.levelInfo(state.xp).level;
      const it = A.itemOf(t.dataset.slot, t.dataset.id);
      if (it.lv > lv) {
        toast(`<span class="t-icon">🔒</span><div><small>아직 잠겨 있어요</small><b>Lv.${it.lv}에 「${esc(it.name)}」 해금</b></div>`);
        return;
      }
      if (t.dataset.slot === 'gender') state.look = A.withGender(state.look, t.dataset.id);
      else state.look[t.dataset.slot] = t.dataset.id;
      const got = C.lookChanged(state, today, state.look, it.lv);
      save();
      announce(got);
      checkLevelUp();
      beep('done');
      const y = window.scrollY;
      render();
      window.scrollTo(0, y);
      return;
    }
    case 'pick-chara': {
      const c = A.CHARACTERS.find((x) => x.id === t.dataset.id);
      if (!c) return;
      const need = A.characterLevel(c);
      if (need > C.levelInfo(state.xp).level) {
        toast(`<span class="t-icon">🔒</span><div><small>아직 잠겨 있어요</small><b>Lv.${need}에 「${esc(c.name)}」 해금</b></div>`);
        return;
      }
      Object.assign(state, A.switchCharacter(state.look, state.looks, c)); // 지금 모습은 기억해 두고 고른 캐릭터의 모습을 꺼낸다
      announce(C.lookChanged(state, today, state.look, need));
      checkLevelUp();
      save();
      beep('badge');
      toast(`<span class="t-icon">✨</span><div><small>캐릭터 변경</small><b>${esc(c.role)} ${esc(c.name)}</b></div>`);
      const y = window.scrollY;
      render();
      window.scrollTo(0, y);
      return;
    }
    case 'look-random': {
      const lv = C.levelInfo(state.xp).level;
      const slots = A.slotsFor(state.look);
      for (const sl of slots) {
        if (sl.id === 'gender') continue; // 성별은 그대로
        const pool = A.ITEMS[sl.id].filter((it) => it.lv <= lv);
        state.look[sl.id] = pool[Math.floor(Math.random() * pool.length)].id;
      }
      const topLv = Math.max(...slots.map((sl) => A.itemOf(sl.id, state.look[sl.id]).lv));
      announce(C.lookChanged(state, today, state.look, topLv));
      checkLevelUp();
      save();
      beep('badge');
      return render();
    }
    case 'look-reset':
      state.look = A.characterLook(A.matchCharacter(state.look), state.look.gender);
      save();
      return render();
    case 'tpl-area':
      ui.tplArea = t.dataset.id;
      return render();
    case 'add-tpl': {
      const tp = C.TEMPLATES.find((x) => x.title === t.dataset.title);
      state.quests.push(C.makeQuest({ ...tp, repeat: 'daily', createdDate: today }));
      save();
      render();
      toast(`<span class="t-icon">📜</span><div><small>퀘스트 추가</small><b>${esc(tp.title)}</b></div>`);
      return;
    }
    case 'close-modal':
      return closeModal();
    case 'close-modal-bg':
      if (e.target === t) closeModal();
      return;
    case 'save-name': {
      const v = document.getElementById('set-name').value.trim();
      if (v) state.profile.name = v.slice(0, 16);
      save();
      toast('<span class="t-icon">✔</span><div><b>이름을 저장했어요</b></div>');
      return render();
    }
    case 'export': {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `levelup-days-${today}.json`;
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      return;
    }
    case 'new-season':
      if (!confirm('오늘부터 새 60일 시즌을 시작할까요?\n레벨·능력치·업적·퀘스트는 그대로예요.')) return;
      C.newSeason(state, today);
      announce(C.checkAchievements(state, today, {}));
      state.messages.unshift({ id: C.newId(), type: 'good', text: `시즌 ${state.profile.season} 시작! 다시 60일 동안 달려 봅시다.` });
      save();
      location.hash = '#/today';
      return render();
    case 'reset-all':
      if (!confirm('정말 모든 기록을 지울까요? 되돌릴 수 없어요.')) return;
      localStorage.removeItem(KEY);
      state = null;
      ui.onboard = { step: 0, name: '', gender: 'male', areas: [], mode: 'normal', picks: null, customMeta: {}, cStat: 'dis', cDiff: 'normal' };
      location.hash = '';
      return render();
  }
});

document.addEventListener('change', (e) => {
  const t = e.target;
  if (t.id === 'day-pick') {
    const v = t.value;
    ui.viewDate = v && v < today && v >= C.backfillMin(state, today) ? v : null;
    return render();
  }
  if (t.matches('form[data-form="quest"] input[name="repeat"]')) return syncRepeatFields();
  if (t.dataset.action === 'set-mode') {
    state.profile.mode = t.value;
    save();
    toast(`<span class="t-icon">${t.value === 'hard' ? '💀' : '🙂'}</span><div><b>${t.value === 'hard' ? '하드' : '일반'} 모드로 바꿨어요</b></div>`);
    return render();
  }
  if (t.dataset.action === 'wk-quiet') {
    wkSettings().quiet = t.checked;
    ui.wkSeed = 0;
    save();
    return render();
  }
  if (t.dataset.action === 'toggle-sound') {
    state.settings.sound = t.checked;
    save();
    return;
  }
  if (t.id === 'import-file' && t.files[0]) {
    t.files[0].text().then((txt) => {
      try {
        const s = JSON.parse(txt);
        if (!C.validateState(s)) throw new Error('bad');
        if (!confirm('백업을 불러오면 지금 기록을 덮어써요. 계속할까요?')) return;
        state = s;
        runEvaluation();
        save();
        render();
        toast('<span class="t-icon">✔</span><div><b>백업을 불러왔어요</b></div>');
      } catch {
        alert('올바른 백업 파일이 아니에요.');
      }
    });
  }
});

function archiveQuest(q) {
  // 오늘 이미 완료했으면 오늘까지는 남겨 두고 내일부터 숨긴다
  const doneToday = state.log[today]?.done[q.id] != null;
  q.archived = doneToday ? C.addDays(today, 1) : today;
}

document.addEventListener('submit', (e) => {
  const f = e.target;
  const kind = f.dataset.form;
  if (!kind) return;
  e.preventDefault();
  const fd = new FormData(f);
  const title = String(fd.get('title') || '').trim();
  if (!title) return;
  if (kind === 'plan') {
    const res = C.addPlan(state, today, f.dataset.date, { title, stat: fd.get('stat'), difficulty: fd.get('difficulty') });
    if (!res) return;
    save();
    render();
    document.querySelector(`form[data-form="plan"][data-date="${f.dataset.date}"] input`)?.focus();
    announce(res.unlocked);
    checkLevelUp();
    return;
  }
  if (kind === 'quick-add') {
    state.quests.push(C.makeQuest({ title, stat: fd.get('stat'), difficulty: fd.get('difficulty'), repeat: 'once', date: today, createdDate: today }));
    ui.showQuickAdd = false;
    save();
    return render();
  }
  if (kind === 'quest') {
    const repeat = fd.get('repeat');
    const days = fd.getAll('days').map(Number);
    if (repeat === 'weekly' && !days.length) return alert('요일을 하나 이상 골라 주세요.');
    const date = repeat === 'once' ? String(fd.get('date') || today) : null;
    const data = { title, stat: fd.get('stat'), difficulty: fd.get('difficulty'), repeat, days: repeat === 'weekly' ? days : [], date, createdDate: today };
    const id = f.dataset.id;
    if (id) {
      // 수정: 옛 퀘스트는 오늘부터(오늘 완료했으면 내일부터) 숨기고 새 퀘스트로 바꾼다 → 지난 기록은 그대로
      const old = state.quests.find((q) => q.id === id);
      const doneToday = state.log[today]?.done[id] != null;
      if (old) archiveQuest(old);
      const nq = C.makeQuest({ ...data, penalty: old?.penalty, createdDate: doneToday ? C.addDays(today, 1) : today });
      if (repeat === 'once' && doneToday && date === today) {
        // 오늘 완료한 하루짜리 퀘스트를 고치면 제목·속성만 바로 바꾼다
        Object.assign(old, { title: nq.title, stat: nq.stat }, { archived: null });
      } else state.quests.push(nq);
    } else {
      state.quests.push(C.makeQuest(data));
    }
    closeModal();
    save();
    render();
    toast(`<span class="t-icon">📜</span><div><small>${id ? '퀘스트 수정' : '새 퀘스트'}</small><b>${esc(title)}</b></div>`);
  }
});

// 직접 추가 칸에서 엔터를 누르면 '추가' 버튼과 같게
document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && !e.isComposing && e.target.id === 'ob-custom') {
    e.preventDefault();
    document.querySelector('[data-action="ob-custom"]')?.click();
    document.getElementById('ob-custom')?.focus();
  }
});

window.addEventListener('hashchange', () => {
  if (!ui.keepViewDate) ui.viewDate = null; // 다른 화면에 다녀오면 다시 오늘
  ui.keepViewDate = false;
  closeModal();
  render();
  window.scrollTo(0, 0);
});

// ---------- 시작 ----------
{
  const lvBefore = state ? C.levelInfo(state.xp).level : 0;
  const saved = state && JSON.parse(localStorage.getItem(KEY) || 'null');
  const lvSaved = saved ? C.levelInfo(saved.xp).level : lvBefore; // 업적 보상(처음 한 번)으로 오른 레벨까지
  if (state && state.seenLevel == null) state.seenLevel = Math.min(lvBefore, lvSaved); // 이 기능 전에 쓰던 사람
  runEvaluation();
  render();
  if (state) {
    checkLevelUp();
  }
}
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  // 새 버전이 배포되면: 새 서비스 워커가 자리를 잡는 순간 한 번 새로고침해서 바로 새 화면을 보여 준다
  const hadController = !!navigator.serviceWorker.controller;
  let reloaded = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadController || reloaded) return;
    reloaded = true;
    location.reload();
  });
  navigator.serviceWorker
    .register('./sw.js', { updateViaCache: 'none' })
    .then((reg) => {
      // 앱으로 돌아올 때마다 새 버전이 있는지 확인
      document.addEventListener('visibilitychange', () => document.visibilityState === 'visible' && reg.update().catch(() => {}));
    })
    .catch(() => {});
}
