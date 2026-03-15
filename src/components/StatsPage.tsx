'use client';
import { AppState, getLevel, isFormed, todayKey } from '@/lib/data';

export default function StatsPage({ state }: { state: AppState }) {
  const totalLogs = Object.values(state.logs).reduce((a, d) => a + Object.values(d).filter(Boolean).length, 0);
  const longestStreak = state.habits.reduce((m, h) => Math.max(m, h.bestStreak || 0), 0);
  const totalDays = Object.keys(state.logs).length;
  const lv = getLevel(state.xp || 0);
  const xpStarts = [0, 150, 400, 800, 1500, 3000];
  const xpPct = lv.x ? Math.round(((state.xp || 0) - xpStarts[lv.l - 1]) / (lv.x - xpStarts[lv.l - 1]) * 100) : 100;

  const now = new Date();
  const days7 = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(now); d.setDate(now.getDate() - (6 - i)); return d;
  });
  const comp7 = days7.map(d => {
    const k = d.toISOString().split('T')[0];
    const logs = state.logs[k] || {};
    const done = state.habits.filter(h => logs[h.id]).length;
    return { d, pct: state.habits.length ? Math.round(done / state.habits.length * 100) : 0 };
  });
  const maxComp = Math.max(...comp7.map(x => x.pct), 1);

  const rates = state.habits.map(h => {
    const done = Object.values(state.logs).filter(d => d[h.id]).length;
    return { h, rate: totalDays > 0 ? Math.round(done / totalDays * 100) : 0 };
  }).sort((a, b) => b.rate - a.rate);

  const heatCells = Array.from({ length: 14 }, (_, i) => {
    const d = new Date(now); d.setDate(now.getDate() - (13 - i));
    const k = d.toISOString().split('T')[0];
    const logs = state.logs[k] || {};
    const done = state.habits.filter(h => logs[h.id]).length;
    const pct = state.habits.length > 0 ? done / state.habits.length : 0;
    const isTd = i === 13;
    const cls = pct >= 0.8 ? 'great' : pct > 0 ? 'active' : '';
    return { key: k, cls, isTd };
  });

  return (
    <div className="page" style={{ display:'flex' }}>
      <div className="page-header"><h1>Stats</h1><p>Your habit analytics</p></div>
      <div className="stats-pad">
        <div className="level-badge">
          <div style={{ fontSize:22 }}>{lv.emoji}</div>
          <div style={{ flex:1 }}>
            <div style={{ fontSize:12, fontWeight:700, color:'var(--c2)' }}>Level {lv.l} · {lv.n}</div>
            <div style={{ fontSize:10, color:'var(--muted)', marginTop:1 }}>
              {state.xp || 0} XP{lv.x ? ` · next level at ${lv.x}` : ' · MAX LEVEL'}
            </div>
          </div>
          <div className="xp-bar-track" style={{ width:70 }}>
            <div className="xp-bar-fill" style={{ width:`${xpPct}%` }} />
          </div>
        </div>

        <div className="stats-grid">
          {[
            { icon:'🔥', num:longestStreak, lbl:'Best Streak', sub:'days in a row', color:'var(--c1)' },
            { icon:'✅', num:totalLogs,      lbl:'Total Check-ins', sub:'all time',  color:'var(--c3)' },
            { icon:'📅', num:totalDays,      lbl:'Days Tracked', sub:'since day 1',  color:'var(--c2)' },
            { icon:'⚡', num:state.habits.length, lbl:'Habits Active',
              sub:`${state.habits.filter(h=>isFormed(h)).length} formed`, color:'var(--c4)' },
          ].map((s, i) => (
            <div key={i} className="stat-card">
              <div style={{ fontSize:20, marginBottom:5 }}>{s.icon}</div>
              <div className="stat-num" style={{ color:s.color }}>{s.num}</div>
              <div className="stat-lbl">{s.lbl}</div>
              <div className="stat-sub">{s.sub}</div>
            </div>
          ))}
        </div>

        <div className="section-label">7-Day Completion</div>
        <div className="stat-card wide" style={{ marginBottom:14 }}>
          <div className="bar-chart">
            {comp7.map((x, i) => {
              const pct = Math.max(4, x.pct / maxComp * 100);
              const isTd = i === 6;
              const col = x.pct >= 80 ? '#00ff88' : x.pct >= 50 ? '#f7b731' : '#ff3cac';
              return (
                <div className="bar-col" key={i}>
                  <div className="bar" style={{ height:`${pct}%`, background: isTd ? col : `${col}55`, boxShadow: isTd ? `0 0 8px ${col}44` : undefined }} />
                  <div className="bar-lbl" style={isTd ? { color:'#fff' } : {}}>
                    {x.d.toLocaleDateString('en', { weekday:'short' })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {rates.length > 0 && (
          <>
            <div className="section-label">Habit Leaderboard</div>
            <div className="stat-card wide" style={{ marginBottom:14 }}>
              {rates.map((item, i) => {
                const medals = ['🥇','🥈','🥉'];
                return (
                  <div key={item.h.id} className="best-habit-row">
                    <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:20, color:'var(--muted)', width:26, flexShrink:0 }}>
                      {medals[i] || `#${i+1}`}
                    </div>
                    <div style={{ display:'flex', alignItems:'center', gap:7, flex:1 }}>
                      <div style={{ width:6, height:6, borderRadius:'50%', background:item.h.color, flexShrink:0 }} />
                      <div style={{ fontSize:13, fontWeight:600, flex:1 }}>{item.h.emoji} {item.h.name}</div>
                    </div>
                    <div style={{ fontSize:12, fontWeight:700, color:item.h.color }}>{item.rate}%</div>
                  </div>
                );
              })}
            </div>
          </>
        )}

        <div className="section-label">Activity Heatmap (14 days)</div>
        <div className="stat-card wide" style={{ marginBottom:14 }}>
          <div className="heatmap">
            {heatCells.map(cell => (
              <div key={cell.key} className={`hm-cell ${cell.cls} ${cell.isTd ? 'today' : ''}`} />
            ))}
          </div>
          <div style={{ fontSize:10, color:'var(--muted)', marginTop:6, textAlign:'right' }}>
            Last 14 days · today outlined
          </div>
        </div>
      </div>
    </div>
  );
}
