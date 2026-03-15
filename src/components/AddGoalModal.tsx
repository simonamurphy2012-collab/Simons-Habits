'use client';
import { useState } from 'react';
import { GOAL_TEMPLATES, COLORS, GoalTemplate } from '@/lib/data';

interface Props {
  open: boolean;
  onClose: () => void;
  onAdd: (name:string, desc:string, date:string, templateId:string|null, habits:Array<{emoji:string;name:string;color:string}>) => void;
}

export default function AddGoalModal({ open, onClose, onAdd }: Props) {
  const [name, setName]         = useState('');
  const [desc, setDesc]         = useState('');
  const [date, setDate]         = useState('');
  const [tplId, setTplId]       = useState<string|null>(null);
  const [checked, setChecked]   = useState<Record<number,boolean>>({});

  if (!open) return null;

  const tpl: GoalTemplate | null = tplId ? GOAL_TEMPLATES.find(t=>t.id===tplId) || null : null;

  const selectTemplate = (t: GoalTemplate) => {
    setTplId(t.id);
    if (t.id !== 'custom') { setName(t.name); setDesc(t.desc); }
    const init: Record<number,boolean> = {};
    t.habits.forEach((_, i) => { init[i] = true; });
    setChecked(init);
  };

  const handleAdd = () => {
    if (!name.trim()) return;
    const selectedHabits = tpl ? tpl.habits
      .map((h,i) => ({ ...h, color: COLORS[i % COLORS.length], selected: checked[i] }))
      .filter(h => h.selected)
      .map(({ emoji, name, color }) => ({ emoji, name, color }))
      : [];
    onAdd(name.trim(), desc.trim(), date, tplId, selectedHabits);
    setName(''); setDesc(''); setDate(''); setTplId(null); setChecked({});
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={e=>{ if(e.target===e.currentTarget) onClose(); }}>
      <div className="modal">
        <div className="modal-handle" />
        <h2>New Goal</h2>

        <label>Choose a Template</label>
        <div className="goal-template-grid">
          {GOAL_TEMPLATES.map(t => (
            <div key={t.id} className={`goal-template-btn${tplId===t.id?' selected':''}`} onClick={()=>selectTemplate(t)}>
              <span className="gt-icon">{t.icon}</span>
              <span className="gt-name">{t.name}</span>
            </div>
          ))}
        </div>

        <label style={{ marginTop:16 }}>Goal Name</label>
        <input value={name} onChange={e=>setName(e.target.value)} placeholder="e.g. Learn guitar" maxLength={50} />
        <label>Description (optional)</label>
        <textarea value={desc} onChange={e=>setDesc(e.target.value)} placeholder="What does success look like?" rows={2} style={{ resize:'none' }} />
        <label>Target Date (optional)</label>
        <input type="date" value={date} onChange={e=>setDate(e.target.value)} />

        {tpl && tpl.habits.length > 0 && (
          <div>
            <h3>Suggested Habits for {tpl.name}</h3>
            <div style={{ fontSize:12, color:'var(--muted)', marginBottom:10 }}>Tick the habits you want to add:</div>
            {tpl.habits.map((h,i) => (
              <div key={i} className="goal-habit-suggestion">
                <div className={`ghs-check${checked[i]?' checked':''}`} onClick={()=>setChecked(p=>({...p,[i]:!p[i]}))}>
                  {checked[i] && (
                    <svg fill="none" stroke="#fff" viewBox="0 0 24 24" width="13" height="13">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"/>
                    </svg>
                  )}
                </div>
                <div className="ghs-info">
                  <div className="ghs-name">{h.emoji} {h.name}</div>
                  <div className="ghs-desc">{h.desc}</div>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="modal-btns">
          <button className="btn-secondary" onClick={onClose}>Cancel</button>
          <button className="btn-primary" onClick={handleAdd}>Set Goal 🎯</button>
        </div>
      </div>
    </div>
  );
}
