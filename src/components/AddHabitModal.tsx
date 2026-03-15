'use client';
import { useState } from 'react';
import { COLORS } from '@/lib/data';

interface Props {
  open: boolean;
  onClose: () => void;
  onAdd: (name: string, emoji: string, color: string, freq: string) => void;
}

export default function AddHabitModal({ open, onClose, onAdd }: Props) {
  const [name, setName]   = useState('');
  const [emoji, setEmoji] = useState('⭐');
  const [color, setColor] = useState(COLORS[0]);
  const [freq, setFreq]   = useState('daily');

  if (!open) return null;

  const handleAdd = () => {
    if (!name.trim()) return;
    onAdd(name.trim(), emoji || '⭐', color, freq);
    setName(''); setEmoji('⭐'); setColor(COLORS[0]); setFreq('daily');
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal">
        <div className="modal-handle" />
        <h2>New Habit</h2>
        <label>Name</label>
        <input value={name} onChange={e=>setName(e.target.value)} placeholder="e.g. Morning run" maxLength={40} autoFocus />
        <label>Emoji</label>
        <input value={emoji} onChange={e=>setEmoji(e.target.value)} placeholder="🏃" maxLength={4} />
        <label>Color</label>
        <div className="color-picker">
          {COLORS.map(c => (
            <div key={c} className={`color-dot${color===c?' selected':''}`} style={{ background:c }} onClick={()=>setColor(c)} />
          ))}
        </div>
        <label>Frequency</label>
        <select value={freq} onChange={e=>setFreq(e.target.value)}>
          <option value="daily">Every day</option>
          <option value="weekdays">Weekdays</option>
          <option value="weekends">Weekends</option>
        </select>
        <div className="modal-btns">
          <button className="btn-secondary" onClick={onClose}>Cancel</button>
          <button className="btn-primary" onClick={handleAdd}>Create ⚡</button>
        </div>
      </div>
    </div>
  );
}
