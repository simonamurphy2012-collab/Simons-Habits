// ── COLORS ──────────────────────────────────────────────────────
export const COLORS = [
  '#ff3cac','#f7b731','#2de2e6','#a259ff',
  '#00ff88','#ff6b35','#4facfe','#f093fb',
];

// ── QUOTES ──────────────────────────────────────────────────────
export const QUOTES = [
  { icon:'🔥', text:'<strong>Small steps</strong> every day beat big leaps once in a while.' },
  { icon:'⚙️', text:"You don't rise to your goals. You fall to the level of your <strong>systems</strong>." },
  { icon:'💎', text:'Discipline is choosing what you want <strong>most</strong> over what you want now.' },
  { icon:'⭐', text:'Every action is a <strong>vote for the person</strong> you want to become.' },
  { icon:'🔮', text:'Your future is hidden in your <strong>daily routine</strong>.' },
  { icon:'🏆', text:'We are what we repeatedly do. Excellence is a <strong>habit</strong>, not an act.' },
  { icon:'💡', text:"Show up every day, even when you <strong>don't feel like it</strong>. That's the secret." },
  { icon:'🚀', text:'1% better every day is <strong>37× better</strong> in a year.' },
];

// ── STEP OPTIONS ────────────────────────────────────────────────
export const STEP_OPTIONS = [
  { label:'Light Day',  icon:'🚶',   steps:3000,  color:'#7a6b9a' },
  { label:'Moderate',   icon:'🚶‍♂️', steps:6000,  color:'#f7b731' },
  { label:'Active',     icon:'🏃',   steps:8000,  color:'#ff6b35' },
  { label:'Goal Hit!',  icon:'🏅',   steps:10000, color:'#00ff88' },
];

// ── WHOOP OPTIONS ───────────────────────────────────────────────
export const WHOOP_OPTIONS = [
  { label:'Low',      icon:'🔴', score:25, color:'#ff4d4d', bg:'rgba(255,77,77,.12)',   border:'rgba(255,77,77,.35)'   },
  { label:'Moderate', icon:'🟡', score:55, color:'#ffd700', bg:'rgba(255,215,0,.12)',   border:'rgba(255,215,0,.35)'   },
  { label:'Good',     icon:'🟢', score:75, color:'#00c853', bg:'rgba(0,200,83,.12)',    border:'rgba(0,200,83,.35)'    },
  { label:'Peak',     icon:'⚡', score:90, color:'#00ff88', bg:'rgba(0,255,136,.12)',   border:'rgba(0,255,136,.35)'   },
];

// ── STREAK MILESTONES ───────────────────────────────────────────
export const STREAK_MILESTONES = [
  { days:3,   xp:10,   msg:"🔥 3-day streak! On a roll! +10 XP" },
  { days:7,   xp:25,   msg:"🔥 One week streak! Incredible! +25 XP" },
  { days:14,  xp:40,   msg:"⚡ Two weeks straight! You're unstoppable! +40 XP" },
  { days:21,  xp:75,   msg:"🏆 Habit FORMED! 21 days! +75 XP" },
  { days:30,  xp:100,  msg:"💎 30-day streak! Legend territory! +100 XP" },
  { days:50,  xp:150,  msg:"🌟 50 DAYS! You are elite! +150 XP" },
  { days:66,  xp:200,  msg:"🧠 66 days — science says it's permanent! +200 XP" },
  { days:100, xp:300,  msg:"👑 100-DAY STREAK! GOAT status! +300 XP" },
  { days:365, xp:1000, msg:"🌍 365 DAYS! A full year! LEGENDARY! +1000 XP" },
];

// ── LEVELS ──────────────────────────────────────────────────────
export const LEVELS = [
  { l:1, n:'Beginner',   emoji:'🌱', x:150  },
  { l:2, n:'Consistent', emoji:'🔥', x:400  },
  { l:3, n:'Dedicated',  emoji:'⚡', x:800  },
  { l:4, n:'Champion',   emoji:'💎', x:1500 },
  { l:5, n:'Elite',      emoji:'🏆', x:3000 },
  { l:6, n:'Legend',     emoji:'👑', x:null },
];

export function getLevel(xp: number) {
  for (const lv of LEVELS) if (!lv.x || xp < lv.x) return lv;
  return LEVELS[LEVELS.length - 1];
}

// ── GOAL TEMPLATES ──────────────────────────────────────────────
export interface GoalHabitSuggestion { emoji:string; name:string; desc:string }
export interface GoalTemplate { id:string; icon:string; name:string; desc:string; habits:GoalHabitSuggestion[] }

export const GOAL_TEMPLATES: GoalTemplate[] = [
  { id:'guitar', icon:'🎸', name:'Learn Guitar', desc:'Play my first full song', habits:[
    { emoji:'🎸', name:'Practice Guitar 10min', desc:'Even 10 minutes daily builds muscle memory fast' },
    { emoji:'🎵', name:'Learn One Chord/Scale',  desc:'One new chord or scale per day adds up quickly' },
    { emoji:'👂', name:'Listen & Analyse Music', desc:'Train your ear by actively listening to songs you want to learn' },
    { emoji:'📹', name:'Watch One Guitar Tutorial', desc:'YouTube has endless free lessons — just one a day' },
  ]},
  { id:'fitness', icon:'💪', name:'Get Fit & Strong', desc:'Build strength and improve body composition', habits:[
    { emoji:'💪', name:'Strength Training',  desc:'3–4x per week progressive overload lifting' },
    { emoji:'🏃', name:'30-Min Cardio',      desc:'Daily walk/run for cardiovascular health' },
    { emoji:'🦵', name:'Stretch & Mobility', desc:'10 minutes daily — injury prevention and flexibility' },
    { emoji:'🥩', name:'High Protein Meals', desc:'Hit 150g+ protein per day for muscle building' },
    { emoji:'💧', name:'Drink 3L Water',     desc:'Proper hydration fuels every rep and recovery' },
  ]},
  { id:'sleep', icon:'😴', name:'Master Your Sleep', desc:'Wake up every morning feeling genuinely rested', habits:[
    { emoji:'🌙', name:'Same Bedtime Every Night', desc:"Circadian rhythm consistency is the #1 sleep hack" },
    { emoji:'📵', name:'No Screens 1hr Before Bed', desc:'Blue light suppresses melatonin — swap for a book' },
    { emoji:'🌡️', name:'Cool Room Before Bed',    desc:'Lower your room temp 1hr before sleep for deeper rest' },
    { emoji:'☕', name:'No Caffeine After 2pm',    desc:'Caffeine has a 6hr half-life — it silently wrecks sleep' },
    { emoji:'🌅', name:'Same Wake Time Every Day', desc:'Even weekends — this is what locks in your rhythm' },
    { emoji:'🧘', name:'5min Wind-Down Routine',   desc:"Tell your brain it's time to sleep with a consistent ritual" },
  ]},
  { id:'health', icon:'❤️', name:'Optimise My Health', desc:'Build a complete daily health foundation', habits:[
    { emoji:'💊', name:'Daily Supplements',   desc:'Vitamin D3, Omega-3, Magnesium — foundational stack' },
    { emoji:'💧', name:'Drink 8 Glasses Water', desc:'Hydration is the most underrated health lever' },
    { emoji:'🚶', name:'10,000 Steps Daily',  desc:'Walking daily reduces all-cause mortality significantly' },
    { emoji:'🧊', name:'Cold Shower 30sec',   desc:'Dopamine spike, inflammation reduction, mental toughness' },
    { emoji:'🥗', name:'Eat One Veggie Meal', desc:'Plant-heavy meals are anti-inflammatory and gut-healing' },
    { emoji:'🌬️', name:'Deep Breathing 5min', desc:'Activates the parasympathetic nervous system — reduces cortisol' },
  ]},
  { id:'recovery', icon:'🫁', name:'Improve Recovery', desc:'Recover faster, perform better, feel less sore', habits:[
    { emoji:'😴', name:'8hrs Sleep',          desc:"Sleep is the #1 recovery tool — nothing else comes close" },
    { emoji:'💧', name:'Drink 3L Water',       desc:'Dehydration by just 2% tanks physical and mental performance' },
    { emoji:'🦵', name:'Stretch & Mobility',   desc:'10 min post-workout stretching cuts recovery time dramatically' },
    { emoji:'🧊', name:'Cold Exposure',        desc:'Ice bath or cold shower post-training reduces DOMS' },
    { emoji:'🥩', name:'Post-Workout Protein', desc:'30g protein within 90 minutes of training' },
    { emoji:'🧘', name:'Meditation 10min',     desc:'Mental recovery is as important as physical — never skip it' },
  ]},
  { id:'language', icon:'🗣️', name:'Learn a Language', desc:'Hold a real conversation in 6 months', habits:[
    { emoji:'📱', name:'Duolingo 15min Daily',      desc:'Consistency beats intensity — daily streaks compound fast' },
    { emoji:'👂', name:'Listen to Native Content',  desc:'Podcast or show in your target language every day' },
    { emoji:'✍️', name:'Write 5 New Words',         desc:'Build vocabulary with active recall and spaced repetition' },
    { emoji:'🗣️', name:'Speak Out Loud Practice',  desc:'Even talking to yourself in the language accelerates fluency' },
  ]},
  { id:'run5k', icon:'🏅', name:'Run a 5K', desc:'Complete my first 5K race', habits:[
    { emoji:'🏃', name:'Run 3x Per Week',     desc:'Follow a Couch-to-5K progressive plan — trust the process' },
    { emoji:'🦵', name:'Post-Run Stretch',    desc:'5 minutes after every run is non-negotiable for injury prevention' },
    { emoji:'💧', name:'Drink 8 Glasses Water', desc:'Hydration directly determines running performance' },
    { emoji:'😴', name:'8hrs Sleep',          desc:'Distance runners who sleep 8hrs improve performance by 21%' },
  ]},
  { id:'mindfulness', icon:'🧘', name:'Daily Mindfulness', desc:'Build a consistent meditation practice', habits:[
    { emoji:'🧘', name:'Meditate 10min',       desc:'Same time every day — morning works best for most people' },
    { emoji:'✍️', name:'Journal 5min',         desc:'Write your thoughts before or after meditating' },
    { emoji:'📵', name:'No Phone First Hour',  desc:'Protect your morning headspace before the world floods in' },
    { emoji:'🌬️', name:'Box Breathing',        desc:'4-4-4-4 breath pattern — use it any time stress spikes' },
    { emoji:'🌿', name:'Time in Nature',       desc:'Even 15 minutes outside lowers cortisol measurably' },
  ]},
  { id:'nutrition', icon:'🥗', name:'Eat Healthier', desc:'Build sustainable clean eating habits', habits:[
    { emoji:'🥗', name:'Eat One Veggie Meal',       desc:'Replace one meal with something plant-heavy daily' },
    { emoji:'🥩', name:'High Protein Breakfast',    desc:'30g protein at breakfast sets blood sugar for the whole day' },
    { emoji:'💧', name:'Drink 8 Glasses Water',     desc:"Often we eat when we're actually just thirsty" },
    { emoji:'🚫', name:'No Processed Snacks',       desc:'Replace with nuts, fruit, or protein — habit stacking works' },
    { emoji:'🍽️', name:'Eat Slowly & Mindfully',   desc:'Slowing down improves digestion and reduces overeating by 20%' },
  ]},
  { id:'coding', icon:'💻', name:'Learn to Code', desc:'Build my first real project', habits:[
    { emoji:'💻', name:'Code for 30min Daily',  desc:'Consistent daily practice beats weekend binges every time' },
    { emoji:'📚', name:'Complete One Lesson',   desc:'Work through a structured course or tutorial every day' },
    { emoji:'🛠️', name:'Build Something Small', desc:'Apply what you learn — even tiny projects cement the knowledge' },
  ]},
  { id:'writing', icon:'✍️', name:'Write Daily', desc:'Build a consistent daily writing habit', habits:[
    { emoji:'✍️', name:'Write 200 Words',   desc:'Just 200 words — remove the pressure, just start' },
    { emoji:'📖', name:'Read for 20min',   desc:'Reading makes you a better writer — always' },
    { emoji:'💡', name:'Capture One Idea', desc:'Keep a note with random thoughts and observations daily' },
  ]},
  { id:'stress', icon:'🧠', name:'Reduce Stress', desc:'Feel calmer, less reactive, more in control', habits:[
    { emoji:'🧘', name:'Meditate 10min',       desc:'Proven to shrink the amygdala and reduce anxiety over time' },
    { emoji:'🏃', name:'Exercise Daily',       desc:'The most powerful antidepressant and stress reducer available' },
    { emoji:'📵', name:'Phone-Free Hour',      desc:'Constant notifications are a chronic low-grade stressor' },
    { emoji:'🌿', name:'Time in Nature Daily', desc:'15 minutes outside lowers cortisol and improves mood' },
    { emoji:'✍️', name:'Gratitude Journal',    desc:"Writing 3 things you're grateful for rewires your brain" },
    { emoji:'🌬️', name:'Deep Breathing 5min',  desc:'Activates rest-and-digest response within minutes' },
  ]},
  { id:'custom', icon:'🌟', name:'Custom Goal', desc:'Set your own goal', habits:[] },
];

// ── SUGGESTIONS ─────────────────────────────────────────────────
export interface Suggestion { emoji:string; name:string; desc:string; cat:string }
export const SUGGESTIONS: Suggestion[] = [
  { emoji:'🧘', name:'Morning Meditation',       desc:'5–10 minutes of mindfulness to start with clarity.',                          cat:'mindfulness' },
  { emoji:'💧', name:'Drink 8 Glasses of Water', desc:'Hydration improves energy, cognition, and metabolism.',                       cat:'health' },
  { emoji:'📚', name:'Read for 20 Minutes',       desc:'Daily reading compounds — a book a week from small sessions.',                cat:'skills' },
  { emoji:'🏃', name:'30-Minute Walk/Run',        desc:'Consistent cardio is the highest-ROI health habit.',                         cat:'fitness' },
  { emoji:'✍️', name:'Journal 3 Gratitudes',      desc:'Rewires your brain toward positivity. Takes 2 mins.',                       cat:'mindfulness' },
  { emoji:'📵', name:'No Phone First Hour',        desc:'Protect your morning focus before the world floods in.',                     cat:'mindfulness' },
  { emoji:'💪', name:'Strength Training',          desc:'3x/week resistance builds muscle, metabolism, bone density.',               cat:'fitness' },
  { emoji:'🌙', name:'10pm Digital Curfew',        desc:'Cut screens 1hr before bed for dramatically better sleep.',                  cat:'sleep' },
  { emoji:'🥗', name:'Eat One Veggie Meal',        desc:'Replace one meal daily with something plant-heavy.',                        cat:'health' },
  { emoji:'🎯', name:'90-Min Deep Work Block',     desc:'Zero distraction focus. The highest-value productivity habit.',             cat:'skills' },
  { emoji:'🧊', name:'Cold Shower 30sec',          desc:'Builds mental toughness and improves morning energy.',                      cat:'health' },
  { emoji:'🌅', name:'Wake Up at 6am',             desc:'Consistent early rising aligns your circadian rhythm.',                     cat:'sleep' },
  { emoji:'🦵', name:'Daily Mobility & Stretch',   desc:'10 min/day prevents injury and compounds over months.',                    cat:'fitness' },
  { emoji:'❤️', name:'Zone 2 Cardio 45min',        desc:'Low-intensity 3x/week — the best long-term heart habit.',                   cat:'fitness' },
  { emoji:'🗣️', name:'Language Practice 15min',    desc:'Duolingo daily. A new language is achievable in 12 months.',               cat:'skills' },
  { emoji:'💊', name:'Daily Supplements',           desc:'Vitamin D3, Omega-3, Magnesium. High return, minimal effort.',             cat:'health' },
  { emoji:'🚶', name:'10,000 Steps Daily',          desc:'Walking improves mood, longevity, and metabolic health.',                  cat:'fitness' },
  { emoji:'😴', name:'Consistent Sleep Schedule',  desc:'Same bedtime every day — the anchor of all health habits.',                 cat:'sleep' },
  { emoji:'✏️', name:'Write 200 Words Daily',       desc:'Journaling or a project. Writing sharpens thinking.',                     cat:'skills' },
  { emoji:'🥩', name:'High Protein Breakfast',      desc:'30g+ protein first meal sets blood sugar for the whole day.',             cat:'health' },
  { emoji:'🧠', name:'Learn Something Daily',       desc:'One lesson or article. Tiny edges stack up.',                             cat:'skills' },
  { emoji:'🎸', name:'Practice Guitar 10min',       desc:'Daily practice compounds — real skill in 3–6 months.',                   cat:'skills' },
  { emoji:'🌡️', name:'Cool Room Before Bed',        desc:'Lower your room temp to 65–68°F for deeper, longer sleep.',              cat:'sleep' },
  { emoji:'☕', name:'No Caffeine After 2pm',       desc:'Caffeine has a 6hr half-life — it silently ruins sleep quality.',         cat:'sleep' },
  { emoji:'🌬️', name:'Box Breathing 5min',           desc:'4-4-4-4 breathing activates the parasympathetic nervous system.',       cat:'mindfulness' },
  { emoji:'🌿', name:'Time in Nature 15min',         desc:'Proven to lower cortisol and restore mental energy.',                    cat:'mindfulness' },
  { emoji:'🍽️', name:'Eat Slowly & Mindfully',       desc:'Slower eating improves digestion and cuts overeating by ~20%.',        cat:'health' },
  { emoji:'🥦', name:'Eat 5 Colours of Veg',         desc:'Different colours = different phytonutrients. Aim for a rainbow.',      cat:'health' },
  { emoji:'🏊', name:'Swim 30min',                    desc:'Full-body low-impact exercise. Great for joint health and cardio.',     cat:'fitness' },
  { emoji:'🚴', name:'Cycle 20min Daily',             desc:'Easy daily cardio that compounds into serious fitness.',                cat:'fitness' },
  { emoji:'🧘', name:'Yin Yoga 20min',                desc:'Deep stretching and recovery — incredible for sleep quality too.',     cat:'fitness' },
  { emoji:'📵', name:'No Screens After 9pm',          desc:'Better than a sleeping pill. Protects melatonin production.',          cat:'sleep' },
  { emoji:'🌅', name:'Watch the Sunrise',             desc:'Morning light exposure sets your circadian clock for the whole day.',  cat:'sleep' },
  { emoji:'🤸', name:'5min Morning Movement',         desc:'Jumpstart circulation and energy without a full workout.',             cat:'fitness' },
  { emoji:'🫁', name:'Breathwork 5min',               desc:'Wim Hof or Buteyko breathing improves O2 efficiency and calm.',       cat:'health' },
];

// ── ACHIEVEMENTS ────────────────────────────────────────────────
export interface Achievement {
  id: string; icon: string; name: string; cat: string; desc: string;
  check: (s: AppState) => boolean;
}

// imported below — defined after AppState
export const ACHIEVEMENT_CATS = [
  { id:'streak',      label:'🔥 Streak Milestones' },
  { id:'consistency', label:'✅ Consistency' },
  { id:'sleep',       label:'😴 Sleep' },
  { id:'health',      label:'❤️ Health & Steps' },
  { id:'xp',          label:'⚡ XP & Level' },
];

// ── APP STATE TYPES ──────────────────────────────────────────────
export interface Habit {
  id: number; name: string; emoji: string; color: string;
  freq: string; created: string; streak: number; bestStreak: number;
}
export interface Goal {
  id: number; name: string; desc: string; date: string;
  templateId: string|null; created: string; habitIds: number[];
}
export interface SleepEntry { score: number; label: string }
export interface AppState {
  habits: Habit[];
  goals: Goal[];
  logs: Record<string, Record<number, boolean>>;
  stepsLog: Record<string, number>;
  sleepLog: Record<string, SleepEntry>;
  xp: number;
  milestonesFired: Record<string, boolean>;
}

export const DEFAULT_STATE: AppState = {
  habits:[], goals:[], logs:{}, stepsLog:{}, sleepLog:{},
  xp:0, milestonesFired:{},
};

export function todayKey() {
  return new Date().toISOString().split('T')[0];
}

export function isFormed(h: Habit) {
  return (h.streak||0) >= 21 || (h.bestStreak||0) >= 21;
}

export function calcStreak(id: number, logs: AppState['logs']): number {
  let n = 0;
  const d = new Date();
  for (let i = 0; i < 365; i++) {
    const k = d.toISOString().split('T')[0];
    if (logs[k]?.[id]) n++;
    else if (i === 0) { d.setDate(d.getDate()-1); continue; }
    else break;
    d.setDate(d.getDate()-1);
  }
  return n;
}

export const ACHIEVEMENTS: Achievement[] = [
  // Streak
  { id:'s3',   icon:'🔥', name:'On Fire',         cat:'streak',      desc:'Keep any streak for 3 days',                    check:s=>s.habits.some(h=>(h.streak||0)>=3||(h.bestStreak||0)>=3) },
  { id:'s7',   icon:'🔥', name:'Week Warrior',     cat:'streak',      desc:'Keep any streak for 7 days',                    check:s=>s.habits.some(h=>(h.streak||0)>=7||(h.bestStreak||0)>=7) },
  { id:'s14',  icon:'⚡', name:'Fortnight Force',  cat:'streak',      desc:'Keep any streak for 14 days',                   check:s=>s.habits.some(h=>(h.streak||0)>=14||(h.bestStreak||0)>=14) },
  { id:'s21',  icon:'🏆', name:'Habit Formed',     cat:'streak',      desc:"21 days — it's automatic now",                  check:s=>s.habits.some(h=>(h.streak||0)>=21||(h.bestStreak||0)>=21) },
  { id:'s30',  icon:'💎', name:'Month Strong',     cat:'streak',      desc:'30-day streak on any habit',                    check:s=>s.habits.some(h=>(h.streak||0)>=30||(h.bestStreak||0)>=30) },
  { id:'s50',  icon:'🌟', name:'Fifty Days',       cat:'streak',      desc:'50-day streak — elite territory',               check:s=>s.habits.some(h=>(h.streak||0)>=50||(h.bestStreak||0)>=50) },
  { id:'s66',  icon:'🧠', name:'Wired In',         cat:'streak',      desc:"66 days — science says it's permanent",         check:s=>s.habits.some(h=>(h.streak||0)>=66||(h.bestStreak||0)>=66) },
  { id:'s100', icon:'👑', name:'Century King',     cat:'streak',      desc:'100-day streak on any habit',                   check:s=>s.habits.some(h=>(h.streak||0)>=100||(h.bestStreak||0)>=100) },
  { id:'s365', icon:'🌍', name:'Year Legend',      cat:'streak',      desc:'365-day streak — one full year',                check:s=>s.habits.some(h=>(h.streak||0)>=365||(h.bestStreak||0)>=365) },
  // Consistency
  { id:'first',       icon:'🌱', name:'First Step',     cat:'consistency', desc:'Log your very first habit check-in',              check:s=>Object.values(s.logs).some(d=>Object.values(d).some(v=>v)) },
  { id:'perfect',     icon:'💎', name:'Perfect Day',    cat:'consistency', desc:'Complete every single habit in one day',           check:s=>Object.keys(s.logs).some(k=>s.habits.length>0&&s.habits.every(h=>s.logs[k]?.[h.id])) },
  { id:'pp3',         icon:'🔑', name:'Hat Trick',      cat:'consistency', desc:'3 perfect days total',                             check:s=>Object.keys(s.logs).filter(k=>s.habits.length>0&&s.habits.every(h=>s.logs[k]?.[h.id])).length>=3 },
  { id:'pp7',         icon:'🎯', name:'Perfect Week',   cat:'consistency', desc:'7 perfect days total',                             check:s=>Object.keys(s.logs).filter(k=>s.habits.length>0&&s.habits.every(h=>s.logs[k]?.[h.id])).length>=7 },
  { id:'five',        icon:'🌟', name:'Power Stack',    cat:'consistency', desc:'Have 5 or more active habits',                     check:s=>s.habits.length>=5 },
  { id:'ten',         icon:'🎆', name:'Habit Machine',  cat:'consistency', desc:'Have 10 or more active habits',                    check:s=>s.habits.length>=10 },
  { id:'arena',       icon:'⚔️', name:'Arena Unlocked', cat:'consistency', desc:'Get 2+ habits to 21-day streaks',                  check:s=>s.habits.filter(h=>isFormed(h)).length>=2 },
  { id:'multistreak', icon:'🌈', name:'All Stars',      cat:'consistency', desc:'Have 3+ habits all with 7+ day streaks',            check:s=>s.habits.filter(h=>(h.streak||0)>=7).length>=3 },
  // Sleep
  { id:'sleep1',      icon:'😴', name:'Sleep Tracker',  cat:'sleep', desc:'Log your first sleep score',                            check:s=>Object.values(s.sleepLog).some(v=>v?.score!=null) },
  { id:'sleep7',      icon:'🌙', name:'Sleep Week',      cat:'sleep', desc:'Log sleep scores 7 days in a row',                     check:s=>{const k=Object.keys(s.sleepLog).sort();let c=0,max=0;k.forEach(d=>{c=s.sleepLog[d]?.score!=null?c+1:0;max=Math.max(max,c)});return max>=7} },
  { id:'sleepgood',   icon:'⭐', name:'Good Night',      cat:'sleep', desc:'Log a Good or Peak sleep score',                       check:s=>Object.values(s.sleepLog).some(v=>v?.score>=75) },
  { id:'sleeppeak',   icon:'🌟', name:'Peak Recovery',   cat:'sleep', desc:'Log a Peak WHOOP score (90%+)',                        check:s=>Object.values(s.sleepLog).some(v=>v?.score>=90) },
  { id:'sleep30',     icon:'👑', name:'Sleep Master',    cat:'sleep', desc:'Log sleep scores 30 times total',                      check:s=>Object.values(s.sleepLog).filter(v=>v?.score!=null).length>=30 },
  { id:'sleepstreak', icon:'💤', name:'Dream Streak',    cat:'sleep', desc:'Log Good/Peak sleep 5 nights in a row',                check:s=>{const keys=Object.keys(s.sleepLog).sort();let c=0,max=0;keys.forEach(k=>{c=s.sleepLog[k]?.score>=75?c+1:0;max=Math.max(max,c)});return max>=5} },
  // Health
  { id:'step1',       icon:'👟', name:'First Steps',      cat:'health', desc:'Log steps for the first time',                       check:s=>Object.values(s.stepsLog).some(v=>v>0) },
  { id:'step10k',     icon:'🏅', name:'Step Master',      cat:'health', desc:'Hit 10,000 steps in a single day',                   check:s=>Object.values(s.stepsLog).some(v=>v>=10000) },
  { id:'step7',       icon:'🚶', name:'Walking Habit',    cat:'health', desc:'Log steps 7 days in a row',                          check:s=>{const k=Object.keys(s.stepsLog).sort();let c=0,max=0;k.forEach(d=>{c=s.stepsLog[d]>0?c+1:0;max=Math.max(max,c)});return max>=7} },
  { id:'step30',      icon:'🏃', name:'Step Streak 30',   cat:'health', desc:'Hit 10k steps 30 times total',                       check:s=>Object.values(s.stepsLog).filter(v=>v>=10000).length>=30 },
  { id:'health_combo',icon:'💪', name:'Health Trifecta',  cat:'health', desc:'Log steps + sleep on the same day',                  check:s=>Object.keys(s.stepsLog).some(k=>s.stepsLog[k]>0&&s.sleepLog[k]?.score!=null) },
  // XP
  { id:'xp100',  icon:'⚡', name:'XP Rising',  cat:'xp', desc:'Earn 100 XP',                    check:s=>(s.xp||0)>=100 },
  { id:'xp500',  icon:'🎖️', name:'XP Grinder', cat:'xp', desc:'Earn 500 XP',                    check:s=>(s.xp||0)>=500 },
  { id:'xp1000', icon:'🔮', name:'XP Hunter',  cat:'xp', desc:'Earn 1,000 XP',                  check:s=>(s.xp||0)>=1000 },
  { id:'xp5000', icon:'💫', name:'XP Legend',  cat:'xp', desc:'Earn 5,000 XP — absolute grind', check:s=>(s.xp||0)>=5000 },
];
