'use client';
import { AppState, STEP_OPTIONS, WHOOP_OPTIONS, todayKey } from '@/lib/data';

interface Props {
  state: AppState;
  onSetSteps: (steps: number) => void;
  onSetSleep: (score: number, label: string) => void;
}

function WeekChart({ data, type }: { data: number[]; type: 'steps' | 'sleep' }) {
  const days = [];
  const now = new Date();
  for (let i = 6; i >= 0; i--) {
    const d = new Date(now); d.setDate(now.getDate() - i);
    days.push(d);
  }
  const max = Math.max(...data, type === 'steps' ? 10000 : 100, 1);
  return (
    <div className="bar-chart">
      {days.map((d, i) => {
        const pct = Math.max(4, data[i] / max * 100);
        const isTd = i === 6;
        const col = type === 'sleep'
          ? (data[i] >= 85 ? '#00ff88' : data[i] >= 60 ? '#ffd700' : data[i] > 0 ? '#ff4d4d' : '#251e50')
          : (data[i] >= 10000 ? '#00ff88' : '#2de2e6');
        return (
          <div className="bar-col" key={i}>
            <div className="bar" style={{
              height: `${pct}%`,
              background: isTd ? col : `${col}66`,
              boxShadow: isTd ? `0 0 8px ${col}44` : undefined,
            }} />
            <div className="bar-lbl" style={isTd ? { color: '#fff' } : {}}>
              {d.toLocaleDateString('en', { weekday: 'short' })}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function HealthPage({ state, onSetSteps, onSetSleep }: Props) {
  const k = todayKey();
  const currentSteps = (state.stepsLog && state.stepsLog[k]) || 0;
  const currentSleep = state.sleepLog && state.sleepLog[k];

  const now = new Date();
  const stepsWeek = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(now); d.setDate(now.getDate() - (6 - i));
    return (state.stepsLog && state.stepsLog[d.toISOString().split('T')[0]]) || 0;
  });
  const sleepWeek = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(now); d.setDate(now.getDate() - (6 - i));
    const s = state.sleepLog && state.sleepLog[d.toISOString().split('T')[0]];
    return s ? s.score : 0;
  });

  return (
    <div className="page" style={{ display:'flex' }}>
      <div className="page-header"><h1>Health</h1><p>Tap to log — no numbers needed</p></div>
      <div className="health-pad">

        <div className="section-label">Daily Steps</div>
        <div className="health-toggle-grid">
          {STEP_OPTIONS.map(opt => {
            const selected = currentSteps === opt.steps;
            return (
              <div
                key={opt.steps}
                className={`toggle-card${selected ? ' toggled' : ''}`}
                style={selected ? { background: opt.color, boxShadow: `0 4px 16px ${opt.color}44` } : {}}
                onClick={() => onSetSteps(opt.steps)}
              >
                <div className="tc-check">{selected ? '✓' : ''}</div>
                <span className="tc-icon">{opt.icon}</span>
                <div className="tc-label" style={selected ? { color: 'rgba(0,0,0,.65)' } : {}}>{opt.label}</div>
                <div className="tc-status" style={{ color: selected ? '#000' : opt.color }}>
                  {(opt.steps / 1000).toFixed(0)}k steps
                </div>
              </div>
            );
          })}
        </div>

        {currentSteps > 0 && (
          <div className="steps-detail">
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
              <div>
                <div style={{ fontSize:10, fontWeight:700, letterSpacing:'.15em', textTransform:'uppercase', color:'var(--muted)', marginBottom:2 }}>Logged Today</div>
                <div style={{ fontSize:22, fontWeight:700 }}>{currentSteps.toLocaleString()} steps</div>
              </div>
              <button
                onClick={() => onSetSteps(currentSteps)}
                style={{ background:'rgba(255,60,172,.1)', border:'1px solid rgba(255,60,172,.25)', borderRadius:9, padding:'6px 12px', color:'var(--c1)', fontFamily:'DM Sans,sans-serif', fontWeight:700, fontSize:12, cursor:'pointer' }}
              >Clear</button>
            </div>
            <div className="steps-bar" style={{ marginTop:10 }}>
              <div className="steps-bar-fill" style={{ width: `${Math.min(100, currentSteps / 10000 * 100)}%` }} />
            </div>
            <div style={{ display:'flex', justifyContent:'space-between', marginTop:4 }}>
              <span style={{ fontSize:10, color:'var(--muted)' }}>0</span>
              <span style={{ fontSize:10, color:'var(--muted)' }}>10,000 🏁</span>
            </div>
          </div>
        )}

        <div className="section-label" style={{ marginTop: 4 }}>Steps — Last 7 Days</div>
        <div style={{ background:'var(--card)', border:'1px solid var(--border)', borderRadius:'var(--radius)', padding:14, marginBottom:16 }}>
          <WeekChart data={stepsWeek} type="steps" />
        </div>

        <div className="section-label">WHOOP Sleep Recovery</div>
        <div className="whoop-seg-row">
          {WHOOP_OPTIONS.map(opt => {
            const selected = currentSleep?.score === opt.score;
            return (
              <div
                key={opt.score}
                className="whoop-seg"
                style={{
                  background: selected ? opt.bg : 'var(--card)',
                  borderColor: selected ? opt.border : 'var(--border)',
                  flex: 1,
                }}
                onClick={() => onSetSleep(opt.score, opt.label)}
              >
                <div className="ws-icon">{opt.icon}</div>
                <div className="ws-label" style={{ color: selected ? opt.color : 'var(--text)' }}>{opt.label}</div>
                <div className="ws-score">{opt.score}%</div>
              </div>
            );
          })}
        </div>

        {currentSleep && (
          <div className="whoop-detail" style={{ marginTop:10 }}>
            <div className="whoop-score-row">
              <div className="whoop-score-big" style={{ color: currentSleep.score >= 85 ? '#00ff88' : currentSleep.score >= 60 ? '#ffd700' : '#ff4d4d' }}>
                {currentSleep.score}
              </div>
              <div>
                <div className="whoop-score-label">
                  {currentSleep.score >= 85 ? '🟢 Good Recovery' : currentSleep.score >= 60 ? '🟡 Moderate Recovery' : '🔴 Low Recovery'}
                </div>
                <div style={{ fontSize:11, color:'var(--muted)', marginTop:2 }}>Tap a zone above to change</div>
              </div>
            </div>
            <div className="hc-bar">
              <div className="hc-bar-fill" style={{
                width: `${currentSleep.score}%`,
                background: currentSleep.score >= 85 ? '#00ff88' : currentSleep.score >= 60 ? '#ffd700' : '#ff4d4d',
              }} />
            </div>
          </div>
        )}

        <div className="section-label" style={{ marginTop:14 }}>Sleep Score — Last 7 Days</div>
        <div style={{ background:'var(--card)', border:'1px solid var(--border)', borderRadius:'var(--radius)', padding:14, marginBottom:16 }}>
          <WeekChart data={sleepWeek} type="sleep" />
        </div>
      </div>
    </div>
  );
}
