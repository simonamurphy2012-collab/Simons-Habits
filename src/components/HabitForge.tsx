'use client';
import { useState } from 'react';
import { useStore } from '@/lib/useStore';
import { COLORS, todayKey } from '@/lib/data';
import { Toast, Confetti } from '@/components/Toast';
import TodayPage    from '@/components/TodayPage';
import HealthPage   from '@/components/HealthPage';
import StatsPage    from '@/components/StatsPage';
import ArenaPage    from '@/components/ArenaPage';
import MorePage     from '@/components/MorePage';
import AddHabitModal from '@/components/AddHabitModal';
import AddGoalModal  from '@/components/AddGoalModal';

type Page = 'today' | 'health' | 'stats' | 'arena' | 'more';

const NAV_ITEMS: { id: Page; label: string; icon: JSX.Element }[] = [
  {
    id: 'today', label: 'Today',
    icon: <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>,
  },
  {
    id: 'health', label: 'Health',
    icon: <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>,
  },
  {
    id: 'stats', label: 'Stats',
    icon: <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/></svg>,
  },
  {
    id: 'arena', label: 'Arena',
    icon: <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"/></svg>,
  },
  {
    id: 'more', label: 'More',
    icon: <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"/></svg>,
  },
];

export default function HabitForge() {
  const [page, setPage]           = useState<Page>('today');
  const [habitModalOpen, setHabitModalOpen] = useState(false);
  const [goalModalOpen, setGoalModalOpen]   = useState(false);
  const {
    state, mounted, toast, confetti,
    addHabit, toggleHabit, deleteHabit,
    setSteps, setSleep,
    addGoal, deleteGoal,
  } = useStore();

  if (!mounted) return null;

  const xp = state.xp || 0;

  return (
    <>
      {/* TOP BAR */}
      <div className="top-bar">
        <div>
          <div className="top-bar-title">⚡ HABITFORGE</div>
          <div className="top-bar-date">
            {new Date().toLocaleDateString('en-US', { weekday:'long', month:'long', day:'numeric' })}
          </div>
        </div>
        <div className="xp-pill">⚡ {xp} XP</div>
      </div>

      {/* PAGES */}
      {page === 'today'  && (
        <TodayPage
          state={state}
          onToggle={toggleHabit}
          onDelete={deleteHabit}
          onAddHabit={() => setHabitModalOpen(true)}
          onGoHealth={() => setPage('health')}
        />
      )}
      {page === 'health' && (
        <HealthPage state={state} onSetSteps={setSteps} onSetSleep={setSleep} />
      )}
      {page === 'stats'  && <StatsPage  state={state} />}
      {page === 'arena'  && <ArenaPage  state={state} />}
      {page === 'more'   && (
        <MorePage
          state={state}
          onAddGoal={() => setGoalModalOpen(true)}
          onDeleteGoal={deleteGoal}
          onAddSuggestion={(name, emoji) => {
            addHabit(name, emoji, COLORS[Math.floor(Math.random() * COLORS.length)], 'daily');
          }}
        />
      )}

      {/* BOTTOM NAV */}
      <nav className="nav">
        {NAV_ITEMS.map(item => (
          <button
            key={item.id}
            className={`nav-btn${page === item.id ? ' active' : ''}`}
            onClick={() => setPage(item.id)}
          >
            {item.icon}
            {item.label}
            <div className="nav-dot" />
          </button>
        ))}
      </nav>

      {/* MODALS */}
      <AddHabitModal
        open={habitModalOpen}
        onClose={() => setHabitModalOpen(false)}
        onAdd={addHabit}
      />
      <AddGoalModal
        open={goalModalOpen}
        onClose={() => setGoalModalOpen(false)}
        onAdd={addGoal}
      />

      {/* TOAST + CONFETTI */}
      <Toast message={toast} />
      <Confetti trigger={confetti} />
    </>
  );
}
