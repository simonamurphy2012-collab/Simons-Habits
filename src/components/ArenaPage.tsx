'use client';
import { AppState, isFormed } from '@/lib/data';

export default function ArenaPage({ state }: { state: AppState }) {
  const formed = state.habits.filter(isFormed);

  if (formed.length < 2) {
    return (
      <div className="page" style={{ display:'flex' }}>
        <div className="page-header"><h1>Arena</h1><p>Formed habits battle by streak</p></div>
        <div className="arena-pad">
          <div className="empty">
            <div className="empty-icon">⚔️</div>
            <p>Arena unlocks when <strong>2+ habits</strong> reach a 21-day streak.<br />Keep going!</p>
          </div>
          {state.habits.map(h => {
            const pct = Math.min(100, Math.round((h.streak || 0) / 21 * 100));
            return (
              <div key={h.id} style={{ background:'var(--card)', borderRadius:'var(--radius-sm)', padding:'11px 13px', marginBottom:7, border:'1px solid var(--border)' }}>
                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:7 }}>
                  <div style={{ fontSize:13, fontWeight:600 }}>{h.emoji} {h.name}</div>
                  <div style={{ fontSize:11, color:h.color, fontWeight:700 }}>{h.streak || 0}/21</div>
                </div>
                <div style={{ height:5, background:'var(--card2)', borderRadius:3, overflow:'hidden' }}>
                  <div style={{ height:'100%', width:`${pct}%`, background:h.color, borderRadius:3, transition:'width .5s' }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  const pairs: [typeof formed[0], typeof formed[0]][] = [];
  for (let i = 0; i + 1 < formed.length; i += 2) pairs.push([formed[i], formed[i+1]]);

  return (
    <div className="page" style={{ display:'flex' }}>
      <div className="page-header"><h1>Arena</h1><p>Formed habits battle by streak</p></div>
      <div className="arena-pad">
        <div style={{ marginBottom:12 }}>
          <div className="section-label">⚔️ {formed.length} formed habits competing</div>
        </div>
        {pairs.map(([a, b]) => {
          const maxS = Math.max(a.streak||0, b.streak||0, 1);
          const aW = (a.streak||0) > (b.streak||0);
          const bW = (b.streak||0) > (a.streak||0);
          return (
            <div key={`${a.id}-${b.id}`} className="arena-card fade-up">
              <div style={{ fontSize:10, fontWeight:700, letterSpacing:'.12em', textTransform:'uppercase', color:'var(--muted)', marginBottom:13 }}>🏆 Streak Battle</div>
              <div className="arena-vs-row">
                <div className="arena-habit-col">
                  <div className="arena-habit-name" style={{ color:a.color }}>{a.emoji} {a.name}</div>
                  <div style={{ fontSize:11, color:'var(--muted)' }}>Best: {a.bestStreak||0}d</div>
                  <div className="arena-bar-track">
                    <div className="arena-bar-fill" style={{ width:`${(a.streak||0)/maxS*100}%`, background:a.color }} />
                  </div>
                  {aW && <div className="arena-winner-tag" style={{ color:a.color }}>LEADING 👑</div>}
                </div>
                <div className="arena-score-center">
                  <div className="arena-score-num" style={{ color:a.color }}>{a.streak||0}</div>
                  <div className="arena-vs-tag">VS</div>
                  <div className="arena-score-num" style={{ color:b.color }}>{b.streak||0}</div>
                </div>
                <div className="arena-habit-col" style={{ textAlign:'right' }}>
                  <div className="arena-habit-name" style={{ color:b.color }}>{b.emoji} {b.name}</div>
                  <div style={{ fontSize:11, color:'var(--muted)' }}>Best: {b.bestStreak||0}d</div>
                  <div className="arena-bar-track">
                    <div className="arena-bar-fill" style={{ width:`${(b.streak||0)/maxS*100}%`, background:b.color, marginLeft:'auto' }} />
                  </div>
                  {bW && <div className="arena-winner-tag" style={{ color:b.color }}>LEADING 👑</div>}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
