'use client';
import { useState } from 'react';
import { AppState, Goal, SUGGESTIONS, ACHIEVEMENTS, ACHIEVEMENT_CATS, GOAL_TEMPLATES, isFormed, todayKey } from '@/lib/data';

// ── GOALS ───────────────────────────────────────────────────────
function goalProgress(g: Goal, state: AppState): number {
  const linked = state.habits.filter(h => g.habitIds?.includes(h.id));
  if (linked.length > 0) {
    const avg = linked.reduce((a, h) => a + (h.streak||0), 0) / linked.length;
    return Math.min(100, Math.round(avg / 66 * 100));
  }
  if (!g.date) return 0;
  const s = new Date(g.created + 'T12:00:00'), e = new Date(g.date + 'T12:00:00'), n = new Date();
  return Math.min(100, Math.max(0, Math.round((+n - +s) / (+e - +s) * 100)));
}

function GoalsTab({ state, onAdd, onDelete }: { state: AppState; onAdd: () => void; onDelete: (id:number)=>void }) {
  return (
    <div>
      {state.goals.length === 0 ? (
        <div className="empty"><div className="empty-icon">🎯</div><p>No goals yet.<br />Pick a template to get started fast!</p></div>
      ) : state.goals.map(g => {
        const pct = goalProgress(g, state);
        const tpl = g.templateId ? GOAL_TEMPLATES.find(t => t.id === g.templateId) : null;
        const linked = state.habits.filter(h => g.habitIds?.includes(h.id));
        const daysLeft = g.date ? Math.max(0, Math.ceil((new Date(g.date+'T12:00:00').getTime()-Date.now())/86400000)) : null;
        const col = pct >= 100 ? '#00ff88' : pct >= 50 ? '#f7b731' : '#a259ff';
        return (
          <div key={g.id} className="goal-card fade-up">
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start' }}>
              <div style={{ flex:1, minWidth:0 }}>
                <div className="goal-name">{tpl?.icon||'🎯'} {g.name}</div>
                {g.desc && <div className="goal-desc">{g.desc}</div>}
                {daysLeft !== null && <div className="goal-deadline">⏳ {daysLeft} days left</div>}
              </div>
              <div style={{ display:'flex', flexDirection:'column', alignItems:'flex-end', gap:5, marginLeft:8, flexShrink:0 }}>
                <div className="goal-badge" style={{ color:col, borderColor:col }}>{pct}%</div>
                <button onClick={() => onDelete(g.id)} style={{ background:'none', border:'none', color:'rgba(255,255,255,.18)', fontSize:16, cursor:'pointer' }}>×</button>
              </div>
            </div>
            <div className="goal-prog-track"><div className="goal-prog-fill" style={{ width:`${pct}%`, background:`linear-gradient(90deg,${col},${col}aa)` }} /></div>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
              <div style={{ fontSize:11, color:'var(--muted)' }}>{pct >= 100 ? '🎉 Complete!' : `${pct}% progress`}</div>
            </div>
            {linked.length > 0 && (
              <div className="goal-habits-row">
                {linked.map(h => (
                  <div key={h.id} className="goal-habit-chip" style={{ borderColor:`${h.color}44`, color:h.color }}>{h.emoji} {h.name}</div>
                ))}
              </div>
            )}
          </div>
        );
      })}
      <button className="add-btn add-btn-teal" onClick={onAdd}>
        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="16" height="16">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4"/>
        </svg>
        Add Goal
      </button>
    </div>
  );
}

// ── DISCOVER ────────────────────────────────────────────────────
function DiscoverTab({ state, onAdd }: { state: AppState; onAdd: (name:string, emoji:string)=>void }) {
  const [cat, setCat] = useState('all');
  const cats = ['all','health','fitness','mindfulness','skills','sleep'];
  const filtered = cat === 'all' ? SUGGESTIONS : SUGGESTIONS.filter(s => s.cat === cat);
  return (
    <div>
      <div className="suggest-tabs">
        {cats.map(c => (
          <div key={c} className={`suggest-tab${cat===c?' active':''}`} onClick={()=>setCat(c)}>
            {c.charAt(0).toUpperCase()+c.slice(1)}
          </div>
        ))}
      </div>
      {filtered.map((s, i) => {
        const exists = state.habits.some(h => h.name === s.name);
        return (
          <div key={i} className="suggest-card fade-up">
            <div className="suggest-icon">{s.emoji}</div>
            <div style={{ flex:1 }}>
              <div className="suggest-name">{s.name}</div>
              <div className="suggest-desc">{s.desc}</div>
              <button
                className="suggest-add-btn"
                disabled={exists}
                style={exists ? { opacity:.3 } : {}}
                onClick={() => !exists && onAdd(s.name, s.emoji)}
              >
                {exists ? '✓ Added' : '+ Add Habit'}
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ── ACHIEVEMENTS ────────────────────────────────────────────────
function AchievementsTab({ state }: { state: AppState }) {
  const unlocked = ACHIEVEMENTS.filter(a => (state as any)[`ach_${a.id}`]);
  return (
    <div>
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:14 }}>
        <div className="section-label" style={{ margin:0 }}>Your Badges</div>
        <div style={{ fontSize:12, fontWeight:700, color:'var(--c2)' }}>{unlocked.length} / {ACHIEVEMENTS.length} unlocked</div>
      </div>
      <div style={{ height:6, background:'var(--card2)', borderRadius:3, marginBottom:18, overflow:'hidden' }}>
        <div style={{ height:'100%', width:`${Math.round(unlocked.length/ACHIEVEMENTS.length*100)}%`, background:'linear-gradient(90deg,var(--c1),var(--c2))', borderRadius:3, transition:'width .5s' }} />
      </div>
      {ACHIEVEMENT_CATS.map(cat => (
        <div key={cat.id}>
          <div style={{ fontSize:10, fontWeight:700, letterSpacing:'.15em', textTransform:'uppercase', color:'var(--muted)', margin:'14px 0 8px' }}>{cat.label}</div>
          {ACHIEVEMENTS.filter(a => a.cat === cat.id).map(a => {
            const ts = (state as any)[`ach_${a.id}`] as number | undefined;
            return (
              <div key={a.id} className={`ach-card${ts?' unlocked':''}`} style={{ opacity: ts ? 1 : 0.3 }}>
                <div className="ach-icon">{a.icon}</div>
                <div>
                  <div className="ach-name">{a.name}</div>
                  <div className="ach-desc">{a.desc}</div>
                  {ts && <div className="ach-date">✓ {new Date(ts).toLocaleDateString()}</div>}
                </div>
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}

// ── MORE PAGE ───────────────────────────────────────────────────
interface Props {
  state: AppState;
  onAddGoal: () => void;
  onDeleteGoal: (id: number) => void;
  onAddSuggestion: (name: string, emoji: string) => void;
}

export default function MorePage({ state, onAddGoal, onDeleteGoal, onAddSuggestion }: Props) {
  const [tab, setTab] = useState<'goals'|'discover'|'achievements'>('goals');
  const tabs = [
    { id:'goals' as const,        label:'🎯 Goals' },
    { id:'discover' as const,     label:'✨ Discover' },
    { id:'achievements' as const, label:'🏆 Badges' },
  ];
  return (
    <div className="page" style={{ display:'flex' }}>
      <div className="page-header"><h1>More</h1><p>Goals, discover &amp; badges</p></div>
      <div style={{ padding:'0 16px' }}>
        <div className="suggest-tabs">
          {tabs.map(t => (
            <div key={t.id} className={`suggest-tab${tab===t.id?' active':''}`} onClick={()=>setTab(t.id)}>{t.label}</div>
          ))}
        </div>
        {tab === 'goals'        && <GoalsTab        state={state} onAdd={onAddGoal} onDelete={onDeleteGoal} />}
        {tab === 'discover'     && <DiscoverTab     state={state} onAdd={onAddSuggestion} />}
        {tab === 'achievements' && <AchievementsTab state={state} />}
      </div>
    </div>
  );
}
