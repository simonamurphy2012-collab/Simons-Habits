'use client';
import { useRef, useEffect } from 'react';
import { AppState, Habit, STREAK_MILESTONES, isFormed, todayKey, QUOTES } from '@/lib/data';

interface Props {
  state: AppState;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
  onAddHabit: () => void;
  onGoHealth: () => void;
}

function ProgressRing({ done, total }: { done: number; total: number }) {
  const pct = total ? Math.round(done / total * 100) : 0;
  const circ = 251.3;
  const offset = circ - (circ * pct / 100);
  return (
    <div className="ring-wrap">
      <div className="ring-container">
        <svg width="96" height="96" viewBox="0 0 96 96">
          <circle cx="48" cy="48" r="40" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="9"/>
          <circle cx="48" cy="48" r="40" fill="none" stroke="url(#rg)" strokeWidth="9"
            strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={offset}
            style={{ transition:'stroke-dashoffset .6s cubic-bezier(.4,0,.2,1)' }}/>
          <defs>
            <linearGradient id="rg" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ff3cac"/>
              <stop offset="100%" stopColor="#f7b731"/>
            </linearGradient>
          </defs>
        </svg>
        <div className="ring-text">
          <div className="ring-pct">{pct}%</div>
          <div className="ring-lbl">DONE</div>
        </div>
      </div>
      <div className="ring-sub">{done} / {total}</div>
    </div>
  );
}

function HabitItem({ habit, checked, onToggle, onDelete }: {
  habit: Habit; checked: boolean;
  onToggle: () => void; onDelete: () => void;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const itemRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const item = itemRef.current;
    if (!wrap || !item) return;
    let startX = 0, startY = 0, swiping = false, confirmed = false;

    const onStart = (e: TouchEvent) => {
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
      swiping = false; confirmed = false;
      item.style.transition = 'none';
    };
    const onMove = (e: TouchEvent) => {
      const dx = e.touches[0].clientX - startX;
      const dy = e.touches[0].clientY - startY;
      if (!swiping && Math.abs(dy) > Math.abs(dx)) return;
      swiping = true;
      const curX = Math.min(0, dx);
      item.style.transform = `translateX(${curX}px)`;
      wrap.classList.toggle('revealing', curX < -30);
      confirmed = curX < -72;
      item.style.background = confirmed ? 'rgba(255,60,172,.15)' : '';
    };
    const onEnd = () => {
      item.style.transition = 'transform .22s cubic-bezier(.4,0,.2,1), background .2s';
      if (confirmed) {
        item.style.transform = 'translateX(-100%)';
        item.style.opacity = '0';
        setTimeout(onDelete, 220);
      } else {
        item.style.transform = 'translateX(0)';
        item.style.background = '';
        wrap.classList.remove('revealing');
      }
    };
    item.addEventListener('touchstart', onStart, { passive: true });
    item.addEventListener('touchmove', onMove, { passive: true });
    item.addEventListener('touchend', onEnd);
    return () => {
      item.removeEventListener('touchstart', onStart);
      item.removeEventListener('touchmove', onMove);
      item.removeEventListener('touchend', onEnd);
    };
  }, [onDelete]);

  const s = habit.streak || 0;
  const fc = s >= 21 ? '#f7b731' : s >= 7 ? '#ff6b35' : s >= 3 ? '#ff3cac' : '#7a6b9a';
  const fireSize = s >= 30 ? '18px' : s >= 14 ? '16px' : s >= 7 ? '14px' : '12px';
  const nextM = STREAK_MILESTONES.find(m => m.days > s);
  const daysToNext = nextM ? nextM.days - s : null;

  return (
    <div className="habit-row-wrap fade-up" ref={wrapRef}>
      <div className="habit-delete-bg">
        <div className="habit-delete-bg-icon">🗑️</div>
      </div>
      <div
        className={`habit-item${checked ? ' done' : ''}`}
        ref={itemRef}
        style={{ borderLeftColor: habit.color }}
        onClick={onToggle}
      >
        <div
          className={`habit-check${checked ? ' checked' : ''}`}
          style={{
            borderColor: habit.color,
            ...(checked ? { background: habit.color, boxShadow: `0 0 10px ${habit.color}55` } : {}),
          }}
        >
          {checked && (
            <svg fill="none" stroke="#000" viewBox="0 0 24 24" width="15" height="15">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"/>
            </svg>
          )}
        </div>
        <div className="habit-info">
          <div className="habit-name">
            {habit.emoji} {habit.name}{isFormed(habit) ? ' 🏆' : ''}
          </div>
          <div className="habit-meta">
            <span className="flame-streak" style={{ color: fc, fontSize: fireSize }}>
              {s > 0 ? '🔥' : ''} {s}d streak
            </span>
            {isFormed(habit) && (
              <span style={{ color: '#f7b731', fontSize: '9px', fontWeight: 800, letterSpacing: '.1em' }}>FORMED</span>
            )}
            {!checked && daysToNext && s > 0 && (
              <span style={{ fontSize: '10px', color: 'var(--muted)' }}>{daysToNext}d to bonus</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function TodayPage({ state, onToggle, onDelete, onAddHabit, onGoHealth }: Props) {
  const k = todayKey();
  const logs = state.logs[k] || {};
  const done = state.habits.filter(h => logs[h.id]).length;
  const sorted = [...state.habits].sort((a, b) => (logs[a.id] ? 1 : 0) - (logs[b.id] ? 1 : 0));

  const steps = (state.stepsLog && state.stepsLog[k]) || 0;
  const sleep = state.sleepLog && state.sleepLog[k];

  const stepsCls = steps >= 10000 ? 'done-green' : steps >= 6000 ? 'done-yellow' : '';
  const stepsVal = steps >= 10000 ? '10k ✓' : steps >= 1000 ? `${(steps/1000).toFixed(0)}k` : steps > 0 ? String(steps) : '--';
  const stepsColor = steps >= 10000 ? '#00ff88' : steps >= 6000 ? '#ffd700' : undefined;

  const sleepCls = sleep ? (sleep.score >= 85 ? 'done-green' : sleep.score >= 60 ? 'done-yellow' : 'done-red') : '';
  const sleepVal = sleep ? (sleep.score >= 85 ? 'Peak ✓' : sleep.label) : '--';
  const sleepColor = sleep ? (sleep.score >= 85 ? '#00ff88' : sleep.score >= 60 ? '#ffd700' : '#ff4d4d') : undefined;

  const q = QUOTES[new Date().getDay() % QUOTES.length];

  return (
    <div className="page" style={{ display:'flex' }}>
      <div className="today-top">
        <ProgressRing done={done} total={state.habits.length} />
        <div className="today-stats-col">
          <div className={`stat-mini ${stepsCls}`} onClick={onGoHealth}>
            <div className="stat-mini-icon">👟</div>
            <div>
              <div className="stat-mini-label">Steps</div>
              <div className="stat-mini-val" style={stepsColor ? { color: stepsColor } : {}}>{stepsVal}</div>
            </div>
          </div>
          <div className={`stat-mini ${sleepCls}`} onClick={onGoHealth}>
            <div className="stat-mini-icon">😴</div>
            <div>
              <div className="stat-mini-label">Recovery</div>
              <div className="stat-mini-val" style={sleepColor ? { color: sleepColor } : {}}>{sleepVal}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="motiv-banner">
        <div style={{ fontSize: 22 }}>{q.icon}</div>
        <div className="motiv-text" dangerouslySetInnerHTML={{ __html: q.text }} />
      </div>

      <div className="today-habits">
        <div className="section-label">Today&apos;s Habits</div>
        {state.habits.length === 0 ? (
          <div className="empty">
            <div className="empty-icon">🌱</div>
            <p>No habits yet.<br />Tap <strong>Add Habit</strong> to begin forging!</p>
          </div>
        ) : sorted.map(h => (
          <HabitItem
            key={h.id} habit={h} checked={!!logs[h.id]}
            onToggle={() => onToggle(h.id)}
            onDelete={() => onDelete(h.id)}
          />
        ))}
        <button className="add-btn add-btn-primary" onClick={onAddHabit}>
          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="16" height="16">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4"/>
          </svg>
          Add Habit
        </button>
      </div>
    </div>
  );
}
