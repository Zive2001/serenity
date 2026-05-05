// Serenity — wellness & meditation app
// Soft pastel calm aesthetic

const { useState, useEffect, useRef, useMemo } = React;

// ─────────────────────────────────────────────────────────────
// Tokens
// ─────────────────────────────────────────────────────────────
const TOKENS = {
  lilac: '#C5B4E3',
  lilacDeep: '#A693D1',
  peach: '#F7C5A0',
  peachDeep: '#E8A87C',
  mint: '#B8DDD0',
  blush: '#F4C7CD',
  sky: '#BCD4E6',
  cream: '#FBF6EE',
  charcoal: '#333333',
  charcoalSoft: '#5C5965',
  charcoalMute: '#8E8A99',
  bgTop: '#FFFFFF',
  bgBot: '#EFE9F7',
  surface: '#FFFFFF',
  hairline: 'rgba(51, 51, 51, 0.06)',
};

const FONT_HEAD = "'DM Serif Display', Georgia, serif";
const FONT_BODY = "'Quicksand', system-ui, sans-serif";

// ─────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────
function getGreeting(hour) {
  if (hour < 5) return { text: 'Rest well', icon: '🌙' };
  if (hour < 12) return { text: 'Good morning', icon: '🌅' };
  if (hour < 17) return { text: 'Good afternoon', icon: '☀️' };
  if (hour < 21) return { text: 'Good evening', icon: '🌇' };
  return { text: 'Good night', icon: '🌙' };
}

// ─────────────────────────────────────────────────────────────
// Animated Ring (SVG)
// ─────────────────────────────────────────────────────────────
function ProgressRing({ size = 84, stroke = 8, value = 0, color = TOKENS.lilac, track = 'rgba(197, 180, 227, 0.18)', children }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const [animVal, setAnimVal] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setAnimVal(value), 120);
    return () => clearTimeout(t);
  }, [value]);
  const offset = c - (animVal / 100) * c;
  return (
    <div style={{ position: 'relative', width: size, height: size, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={track} strokeWidth={stroke} strokeLinecap="round" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 1.4s cubic-bezier(0.22, 1, 0.36, 1)' }}
        />
      </svg>
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {children}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Inline icons (line, soft)
// ─────────────────────────────────────────────────────────────
const Icon = {
  home: (s = 22, c = 'currentColor') => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 11.5 12 4l9 7.5" />
      <path d="M5 10v9a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1v-9" />
    </svg>
  ),
  meditate: (s = 22, c = 'currentColor') => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="6" r="2.2" />
      <path d="M5 20c0-3 3-5 7-5s7 2 7 5" />
      <path d="M3 14c2 0 3-1 4-2M21 14c-2 0-3-1-4-2" />
    </svg>
  ),
  stats: (s = 22, c = 'currentColor') => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 19V11M12 19V5M19 19v-6" />
    </svg>
  ),
  profile: (s = 22, c = 'currentColor') => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="9" r="3.4" />
      <path d="M5 20c1.2-3 4-4 7-4s5.8 1 7 4" />
    </svg>
  ),
  bell: (s = 18, c = 'currentColor') => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15L6 16Z" />
      <path d="M10 20a2 2 0 0 0 4 0" />
    </svg>
  ),
  play: (s = 16, c = 'currentColor') => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill={c} stroke="none">
      <path d="M8 5.5v13c0 .8.9 1.3 1.6.9l11-6.5a1 1 0 0 0 0-1.7l-11-6.5A1 1 0 0 0 8 5.5Z" />
    </svg>
  ),
  flame: (s = 16, c = 'currentColor') => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3c1 3-2 4-2 7a2.5 2.5 0 0 0 5 0c0-1-.5-2-.5-2 2 1 4 3.5 4 7a6.5 6.5 0 1 1-13 0c0-4 3-6 4-8 1-1.5 2-3 2.5-4Z" />
    </svg>
  ),
  arrow: (s = 14, c = 'currentColor') => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  ),
  pause: (s = 16, c = 'currentColor') => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill={c}>
      <rect x="6" y="5" width="4" height="14" rx="1.5" />
      <rect x="14" y="5" width="4" height="14" rx="1.5" />
    </svg>
  ),
};

// ─────────────────────────────────────────────────────────────
// Greeting Hero
// ─────────────────────────────────────────────────────────────
function GreetingHero({ name, hour }) {
  const g = getGreeting(hour);
  return (
    <div className="fade-in" style={{ padding: '8px 24px 0' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 38, height: 38, borderRadius: '50%',
            background: `linear-gradient(135deg, ${TOKENS.lilac}, ${TOKENS.peach})`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: FONT_HEAD, color: '#fff', fontSize: 16,
            boxShadow: '0 6px 16px rgba(166, 147, 209, 0.35)',
          }}>S</div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 13, color: TOKENS.charcoalMute, letterSpacing: 0.4 }}>
            {new Date(2026, 3, 27, hour).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
          </div>
        </div>
        <button style={{
          width: 38, height: 38, borderRadius: '50%', border: 'none',
          background: TOKENS.surface, color: TOKENS.charcoalSoft,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 4px 14px rgba(51, 51, 51, 0.05)', cursor: 'pointer',
          position: 'relative',
        }}>
          {Icon.bell()}
          <span style={{ position: 'absolute', top: 9, right: 11, width: 7, height: 7, borderRadius: '50%', background: TOKENS.peach }} />
        </button>
      </div>
      <h1 style={{
        fontFamily: FONT_HEAD, fontWeight: 400,
        fontSize: 36, lineHeight: 1.1, color: TOKENS.charcoal,
        margin: '0 0 6px', letterSpacing: -0.4,
      }}>
        {g.text},<br />{name} <span style={{ fontFamily: FONT_BODY }}>{g.icon}</span>
      </h1>
      <p style={{
        fontFamily: FONT_BODY, fontSize: 15, color: TOKENS.charcoalSoft,
        margin: 0, fontWeight: 500,
      }}>
        Take a deep breath. Today is yours.
      </p>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Streak / Daily Goals
// ─────────────────────────────────────────────────────────────
function StreakCard({ rings }) {
  return (
    <div className="fade-in delay-1" style={{
      margin: '24px 24px 0',
      borderRadius: 28,
      background: `linear-gradient(135deg, ${TOKENS.lilac}1a 0%, ${TOKENS.peach}1a 100%)`,
      padding: 22,
      border: '1px solid rgba(255,255,255,0.6)',
      boxShadow: '0 12px 30px rgba(166, 147, 209, 0.12)',
      backdropFilter: 'blur(20px)',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 12, fontWeight: 600, color: TOKENS.charcoalMute, textTransform: 'uppercase', letterSpacing: 1 }}>
            Today's progress
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginTop: 4 }}>
            <span style={{ fontFamily: FONT_HEAD, fontSize: 30, color: TOKENS.charcoal, lineHeight: 1 }}>12</span>
            <span style={{ fontFamily: FONT_BODY, fontSize: 14, color: TOKENS.charcoalSoft, fontWeight: 600 }}>day streak</span>
          </div>
        </div>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 6,
          padding: '8px 12px', borderRadius: 999,
          background: 'rgba(255,255,255,0.7)',
          color: TOKENS.peachDeep,
        }}>
          {Icon.flame(14, TOKENS.peachDeep)}
          <span style={{ fontFamily: FONT_BODY, fontSize: 13, fontWeight: 700 }}>On fire</span>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
        {rings.map((r, i) => (
          <div key={i} style={{
            background: 'rgba(255,255,255,0.7)',
            borderRadius: 22,
            padding: '14px 10px 12px',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
          }}>
            <ProgressRing size={62} stroke={6} value={r.value} color={r.color} track={`${r.color}26`}>
              <span style={{ fontFamily: FONT_HEAD, fontSize: 16, color: TOKENS.charcoal }}>{r.value}<span style={{ fontSize: 9, color: TOKENS.charcoalMute }}>%</span></span>
            </ProgressRing>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: FONT_BODY, fontSize: 12, fontWeight: 700, color: TOKENS.charcoal }}>{r.label}</div>
              <div style={{ fontFamily: FONT_BODY, fontSize: 10, color: TOKENS.charcoalMute, marginTop: 1 }}>{r.detail}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Breathing widget
// ─────────────────────────────────────────────────────────────
function BreathingWidget({ onOpen }) {
  const [phase, setPhase] = useState('In');
  const [active, setActive] = useState(true);

  useEffect(() => {
    if (!active) return;
    // 4s in, 2s hold, 4s out, 2s rest = 12s cycle
    const timeline = [
      { p: 'In', d: 4000 },
      { p: 'Hold', d: 2000 },
      { p: 'Out', d: 4000 },
      { p: 'Rest', d: 2000 },
    ];
    let i = 0, alive = true;
    function step() {
      if (!alive) return;
      setPhase(timeline[i].p);
      const d = timeline[i].d;
      i = (i + 1) % timeline.length;
      setTimeout(step, d);
    }
    step();
    return () => { alive = false; };
  }, [active]);

  return (
    <div className="fade-in delay-2" style={{ margin: '22px 24px 0' }}>
      <SectionHeader title="Breathe with me" subtitle="Box breathing • 1 min" onMore="See all" />
      <div style={{
        position: 'relative',
        marginTop: 14,
        borderRadius: 28,
        background: `linear-gradient(160deg, ${TOKENS.sky} 0%, ${TOKENS.lilac} 60%, ${TOKENS.peach} 110%)`,
        padding: '28px 22px 26px',
        overflow: 'hidden',
        minHeight: 230,
        boxShadow: '0 18px 40px rgba(166, 147, 209, 0.28)',
      }}>
        {/* soft glow blobs */}
        <div style={{ position: 'absolute', width: 160, height: 160, top: -40, right: -30, background: 'rgba(255,255,255,0.35)', borderRadius: '50%', filter: 'blur(30px)' }} />
        <div style={{ position: 'absolute', width: 120, height: 120, bottom: -30, left: -20, background: 'rgba(247, 197, 160, 0.45)', borderRadius: '50%', filter: 'blur(24px)' }} />

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', position: 'relative' }}>
          <div>
            <div style={{ fontFamily: FONT_BODY, fontSize: 11, fontWeight: 700, letterSpacing: 1.2, color: 'rgba(255,255,255,0.85)', textTransform: 'uppercase' }}>
              Live session
            </div>
            <div style={{ fontFamily: FONT_HEAD, fontSize: 22, color: '#fff', marginTop: 4, lineHeight: 1.2 }}>
              {active ? phase + '...' : 'Tap to begin'}
            </div>
            <div style={{ fontFamily: FONT_BODY, fontSize: 12, color: 'rgba(255,255,255,0.85)', marginTop: 6, fontWeight: 500, maxWidth: 150 }}>
              Inhale 4s • Hold 2s<br />Exhale 4s • Rest 2s
            </div>
          </div>
          <button
            onClick={() => setActive(a => !a)}
            style={{
              border: 'none', cursor: 'pointer',
              padding: '8px 14px', borderRadius: 999,
              background: 'rgba(255,255,255,0.95)', color: TOKENS.charcoal,
              fontFamily: FONT_BODY, fontWeight: 700, fontSize: 12,
              display: 'flex', alignItems: 'center', gap: 6,
              boxShadow: '0 4px 14px rgba(0,0,0,0.08)',
            }}
          >
            {active ? Icon.pause(13, TOKENS.charcoal) : Icon.play(11, TOKENS.charcoal)}
            {active ? 'Pause' : 'Start'}
          </button>
        </div>

        {/* Pulsing circle */}
        <div style={{
          position: 'absolute', bottom: -90, right: -40,
          width: 230, height: 230, pointerEvents: 'none',
        }}>
          <div className={active ? 'breathe' : ''} style={{
            width: '100%', height: '100%', borderRadius: '50%',
            background: 'radial-gradient(circle at 35% 35%, rgba(255,255,255,0.95), rgba(255,255,255,0.25) 60%, rgba(255,255,255,0) 75%)',
          }} />
          <div className={active ? 'breathe-inner' : ''} style={{
            position: 'absolute', inset: 0, margin: 'auto',
            width: 110, height: 110, borderRadius: '50%',
            background: 'rgba(255,255,255,0.55)',
            border: '1px solid rgba(255,255,255,0.6)',
            backdropFilter: 'blur(8px)',
            top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
          }} />
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Section header
// ─────────────────────────────────────────────────────────────
function SectionHeader({ title, subtitle, onMore }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
      <div>
        <h2 style={{ fontFamily: FONT_HEAD, fontWeight: 400, fontSize: 22, color: TOKENS.charcoal, margin: 0, letterSpacing: -0.2 }}>{title}</h2>
        {subtitle && (
          <div style={{ fontFamily: FONT_BODY, fontSize: 12, color: TOKENS.charcoalMute, marginTop: 2, fontWeight: 600 }}>{subtitle}</div>
        )}
      </div>
      {onMore && (
        <button style={{
          border: 'none', background: 'transparent', cursor: 'pointer',
          fontFamily: FONT_BODY, fontWeight: 700, fontSize: 13,
          color: TOKENS.lilacDeep, display: 'flex', alignItems: 'center', gap: 4,
        }}>
          {onMore} {Icon.arrow(12, TOKENS.lilacDeep)}
        </button>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Session cards
// ─────────────────────────────────────────────────────────────
function SessionCard({ session, onPlay, playing }) {
  return (
    <button
      onClick={onPlay}
      style={{
        textAlign: 'left', border: 'none', cursor: 'pointer',
        background: session.bg,
        borderRadius: 24,
        padding: 16,
        display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
        minHeight: 160,
        boxShadow: '0 10px 24px rgba(51, 51, 51, 0.06)',
        position: 'relative',
        overflow: 'hidden',
        transition: 'transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.3s',
      }}
      onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 18px 36px rgba(51, 51, 51, 0.1)'; }}
      onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 10px 24px rgba(51, 51, 51, 0.06)'; }}
    >
      {/* category dot/bg accent */}
      <div style={{
        position: 'absolute', top: -20, right: -20,
        width: 90, height: 90, borderRadius: '50%',
        background: session.accent, opacity: 0.55,
      }} />
      <div style={{ position: 'relative' }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 5,
          padding: '4px 10px', borderRadius: 999,
          background: 'rgba(255,255,255,0.7)', backdropFilter: 'blur(8px)',
          fontFamily: FONT_BODY, fontSize: 10, fontWeight: 700,
          color: session.tagColor, textTransform: 'uppercase', letterSpacing: 0.8,
        }}>
          <span style={{ width: 5, height: 5, borderRadius: '50%', background: session.tagColor }} />
          {session.category}
        </div>
      </div>
      <div style={{ position: 'relative' }}>
        <h3 style={{
          fontFamily: FONT_HEAD, fontWeight: 400,
          fontSize: 18, color: TOKENS.charcoal,
          margin: '0 0 4px', lineHeight: 1.15, letterSpacing: -0.2,
        }}>
          {session.title}
        </h3>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 10 }}>
          <span style={{ fontFamily: FONT_BODY, fontSize: 12, fontWeight: 600, color: TOKENS.charcoalSoft }}>
            {session.duration} min
          </span>
          <div style={{
            width: 32, height: 32, borderRadius: '50%',
            background: '#fff',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: TOKENS.charcoal,
            boxShadow: '0 4px 12px rgba(51, 51, 51, 0.1)',
          }}>
            {playing ? Icon.pause(11, TOKENS.charcoal) : Icon.play(11, TOKENS.charcoal)}
          </div>
        </div>
      </div>
    </button>
  );
}

function SessionGrid({ sessions, playingId, setPlayingId }) {
  const [filter, setFilter] = useState('All');
  const filters = ['All', 'Calm', 'Sleep', 'Focus', 'Joy'];
  const visible = filter === 'All' ? sessions : sessions.filter(s => s.category === filter);

  return (
    <div className="fade-in delay-3" style={{ margin: '26px 0 0' }}>
      <div style={{ padding: '0 24px' }}>
        <SectionHeader title="For you, today" subtitle="Curated based on your mood" onMore="Library" />
      </div>
      {/* filter chips */}
      <div style={{
        display: 'flex', gap: 8, padding: '14px 24px 4px',
        overflowX: 'auto', scrollbarWidth: 'none',
      }}>
        {filters.map(f => (
          <button key={f} onClick={() => setFilter(f)} style={{
            border: 'none', cursor: 'pointer',
            padding: '8px 14px', borderRadius: 999,
            background: filter === f ? TOKENS.charcoal : 'rgba(255,255,255,0.7)',
            color: filter === f ? '#fff' : TOKENS.charcoalSoft,
            fontFamily: FONT_BODY, fontSize: 12, fontWeight: 700,
            whiteSpace: 'nowrap',
            boxShadow: filter === f ? 'none' : '0 2px 8px rgba(51, 51, 51, 0.04)',
            transition: 'all 0.25s ease',
          }}>{f}</button>
        ))}
      </div>
      <div style={{
        display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12,
        padding: '12px 24px 0',
      }}>
        {visible.map(s => (
          <SessionCard
            key={s.id}
            session={s}
            playing={playingId === s.id}
            onPlay={() => setPlayingId(playingId === s.id ? null : s.id)}
          />
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Mood check-in
// ─────────────────────────────────────────────────────────────
function MoodCheckIn({ mood, setMood }) {
  const moods = [
    { id: 'calm', label: 'Calm', emoji: '😌', color: TOKENS.mint },
    { id: 'happy', label: 'Happy', emoji: '🌼', color: TOKENS.peach },
    { id: 'okay', label: 'Okay', emoji: '☁️', color: TOKENS.sky },
    { id: 'low', label: 'Low', emoji: '🌧️', color: TOKENS.lilac },
    { id: 'tense', label: 'Tense', emoji: '🌪️', color: TOKENS.blush },
  ];
  return (
    <div className="fade-in delay-2" style={{ margin: '26px 0 0' }}>
      <div style={{ padding: '0 24px' }}>
        <SectionHeader title="How are you feeling?" subtitle="Tap to check in" />
      </div>
      <div style={{
        display: 'flex', gap: 10, padding: '14px 24px 4px',
        overflowX: 'auto', scrollbarWidth: 'none',
      }}>
        {moods.map(m => {
          const active = mood === m.id;
          return (
            <button key={m.id} onClick={() => setMood(m.id)} style={{
              border: 'none', cursor: 'pointer',
              minWidth: 78, padding: '14px 8px',
              borderRadius: 22,
              background: active ? m.color : '#fff',
              boxShadow: active
                ? `0 8px 20px ${m.color}80`
                : '0 4px 14px rgba(51, 51, 51, 0.05)',
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
              transition: 'all 0.3s cubic-bezier(0.22, 1, 0.36, 1)',
              transform: active ? 'translateY(-3px)' : 'none',
            }}>
              <span style={{ fontSize: 26 }}>{m.emoji}</span>
              <span style={{ fontFamily: FONT_BODY, fontSize: 12, fontWeight: 700, color: TOKENS.charcoal }}>{m.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Bottom Nav
// ─────────────────────────────────────────────────────────────
function BottomNav({ active, setActive }) {
  const items = [
    { id: 'home', label: 'Home', icon: Icon.home },
    { id: 'meditate', label: 'Meditate', icon: Icon.meditate },
    { id: 'stats', label: 'Insights', icon: Icon.stats },
    { id: 'profile', label: 'You', icon: Icon.profile },
  ];
  return (
    <div style={{
      position: 'absolute', bottom: 0, left: 0, right: 0,
      padding: '10px 14px 24px',
      background: 'linear-gradient(to top, rgba(255,255,255,0.95) 60%, rgba(255,255,255,0) 100%)',
      backdropFilter: 'blur(20px)',
      pointerEvents: 'none',
      zIndex: 5,
    }}>
      <div style={{
        background: '#fff',
        borderRadius: 28,
        padding: '8px 12px',
        display: 'flex', justifyContent: 'space-around', alignItems: 'center',
        boxShadow: '0 12px 32px rgba(51, 51, 51, 0.1), 0 0 0 1px rgba(51, 51, 51, 0.04)',
        pointerEvents: 'auto',
      }}>
        {items.map(it => {
          const isActive = active === it.id;
          return (
            <button key={it.id} onClick={() => setActive(it.id)} style={{
              border: 'none', cursor: 'pointer', background: 'transparent',
              padding: '10px 14px', borderRadius: 18,
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3,
              color: isActive ? TOKENS.lilacDeep : TOKENS.charcoalMute,
              position: 'relative',
              transition: 'color 0.25s ease',
            }}>
              {isActive && (
                <span style={{
                  position: 'absolute', top: 4, width: 5, height: 5,
                  borderRadius: '50%', background: TOKENS.lilacDeep,
                }} />
              )}
              {it.icon(22, isActive ? TOKENS.lilacDeep : TOKENS.charcoalMute)}
              <span style={{ fontFamily: FONT_BODY, fontSize: 10, fontWeight: 700 }}>{it.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Main App
// ─────────────────────────────────────────────────────────────
function SerenityApp({ tweaks }) {
  const [activeTab, setActiveTab] = useState('home');
  const [mood, setMood] = useState('calm');
  const [playingId, setPlayingId] = useState(null);

  const hour = tweaks.hour;
  const name = tweaks.name;

  const rings = [
    { label: 'Mindful', detail: '12 / 20 min', value: 60, color: TOKENS.lilacDeep },
    { label: 'Breathe', detail: '4 / 5 sets', value: 80, color: TOKENS.peachDeep },
    { label: 'Sleep', detail: '7.4 / 8 hr', value: 92, color: '#7AB8A0' },
  ];

  const sessions = [
    { id: 1, title: 'Morning sunrise meditation', duration: 10, category: 'Calm', bg: '#EFE9F7', accent: TOKENS.lilac, tagColor: TOKENS.lilacDeep },
    { id: 2, title: 'Drift into deep sleep', duration: 25, category: 'Sleep', bg: '#E8EEF5', accent: TOKENS.sky, tagColor: '#6E94B5' },
    { id: 3, title: 'Focus flow for deep work', duration: 15, category: 'Focus', bg: '#FFF1E6', accent: TOKENS.peach, tagColor: TOKENS.peachDeep },
    { id: 4, title: 'Gratitude reflection', duration: 8, category: 'Joy', bg: '#FCEAEC', accent: TOKENS.blush, tagColor: '#C58993' },
    { id: 5, title: 'Anxiety relief breathing', duration: 5, category: 'Calm', bg: '#E8F2EE', accent: TOKENS.mint, tagColor: '#5C9986' },
    { id: 6, title: 'Forest sounds for focus', duration: 30, category: 'Focus', bg: '#FFF1E6', accent: TOKENS.peach, tagColor: TOKENS.peachDeep },
  ];

  return (
    <div style={{
      width: '100%', height: '100%',
      background: `linear-gradient(180deg, ${TOKENS.bgTop} 0%, #F5EFFB 55%, ${TOKENS.bgBot} 100%)`,
      fontFamily: FONT_BODY,
      color: TOKENS.charcoal,
      position: 'relative',
      overflow: 'hidden',
    }} data-screen-label="01 Home">
      {/* soft ambient blobs */}
      <div style={{ position: 'absolute', width: 220, height: 220, top: -60, right: -80, background: TOKENS.peach, opacity: 0.18, borderRadius: '50%', filter: 'blur(40px)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', width: 280, height: 280, top: 200, left: -100, background: TOKENS.lilac, opacity: 0.22, borderRadius: '50%', filter: 'blur(50px)', pointerEvents: 'none' }} />

      <div style={{
        position: 'relative', height: '100%', overflowY: 'auto',
        paddingBottom: 120, scrollbarWidth: 'none',
      }} className="hide-scroll">
        <div style={{ paddingTop: 8 }}>
          <GreetingHero name={name} hour={hour} />
          <StreakCard rings={rings} />
          <MoodCheckIn mood={mood} setMood={setMood} />
          <BreathingWidget />
          <SessionGrid sessions={sessions} playingId={playingId} setPlayingId={setPlayingId} />
          <div style={{ height: 30 }} />
          <QuoteCard />
        </div>
      </div>
      <BottomNav active={activeTab} setActive={setActiveTab} />
    </div>
  );
}

function QuoteCard() {
  return (
    <div className="fade-in delay-3" style={{
      margin: '26px 24px 0',
      borderRadius: 26,
      padding: '24px 22px',
      background: '#fff',
      border: `1px dashed ${TOKENS.lilac}80`,
      textAlign: 'center',
      position: 'relative',
    }}>
      <div style={{
        fontFamily: FONT_HEAD, fontSize: 60, color: TOKENS.lilac,
        position: 'absolute', top: -8, left: 16, lineHeight: 1, opacity: 0.6,
      }}>"</div>
      <p style={{
        fontFamily: FONT_HEAD, fontWeight: 400,
        fontSize: 18, lineHeight: 1.4, color: TOKENS.charcoal,
        margin: 0, letterSpacing: -0.2,
      }}>
        Within you there is a stillness and a sanctuary to which you can retreat at any time.
      </p>
      <div style={{
        fontFamily: FONT_BODY, fontSize: 11, fontWeight: 700,
        color: TOKENS.charcoalMute, marginTop: 10, letterSpacing: 1, textTransform: 'uppercase',
      }}>— Hermann Hesse</div>
    </div>
  );
}

window.SerenityApp = SerenityApp;
