const { useState, useEffect } = React;

// Tokens for the embedded phone preview (light only — phone screen stays bright)
const PHONE_TOKENS = {
  lilac: '#C5B4E3',
  lilacDeep: '#A693D1',
  peach: '#F7C5A0',
  peachDeep: '#E8A87C',
  mint: '#B8DDD0',
  blush: '#F4C7CD',
  sky: '#BCD4E6',
  charcoal: '#333333',
  charcoalSoft: '#5C5965',
  charcoalMute: '#8E8A99',
};
const PFH = "'DM Serif Display', Georgia, serif";
const PFB = "'Quicksand', system-ui, sans-serif";

function MiniRing({ size = 60, stroke = 5, value = 0, color }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const [v, setV] = useState(0);
  useEffect(() => { const t = setTimeout(() => setV(value), 200); return () => clearTimeout(t); }, [value]);
  const offset = c - (v / 100) * c;
  return (
    <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={`${color}26`} strokeWidth={stroke} strokeLinecap="round" />
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round"
        strokeDasharray={c} strokeDashoffset={offset}
        style={{ transition: 'stroke-dashoffset 1.6s cubic-bezier(0.22, 1, 0.36, 1)' }} />
    </svg>
  );
}

function PhoneApp() {
  const [phase, setPhase] = useState('In');
  const [active, setActive] = useState(true);

  useEffect(() => {
    if (!active) return;
    const tl = [{ p: 'Inhale', d: 4000 }, { p: 'Hold', d: 2000 }, { p: 'Exhale', d: 4000 }, { p: 'Rest', d: 2000 }];
    let i = 0, alive = true;
    function step() {
      if (!alive) return;
      setPhase(tl[i].p);
      const d = tl[i].d;
      i = (i + 1) % tl.length;
      setTimeout(step, d);
    }
    step();
    return () => { alive = false; };
  }, [active]);

  const rings = [
    { label: 'Mindful', detail: '12 / 20 min', value: 60, color: PHONE_TOKENS.lilacDeep },
    { label: 'Breathe', detail: '4 / 5 sets', value: 80, color: PHONE_TOKENS.peachDeep },
    { label: 'Sleep', detail: '7.4 / 8 hr', value: 92, color: '#7AB8A0' },
  ];

  const sessions = [
    { title: 'Morning sunrise', duration: 10, category: 'Calm', bg: '#EFE9F7', tag: PHONE_TOKENS.lilacDeep },
    { title: 'Drift to sleep', duration: 25, category: 'Sleep', bg: '#E8EEF5', tag: '#6E94B5' },
  ];

  return (
    <div style={{
      width: '100%', height: '100%',
      background: 'linear-gradient(180deg, #FFFFFF 0%, #F5EFFB 55%, #EFE6F8 100%)',
      fontFamily: PFB,
      color: PHONE_TOKENS.charcoal,
      position: 'relative',
      overflow: 'hidden',
      paddingTop: 56,
    }}>
      <div style={{ position: 'absolute', width: 200, height: 200, top: -50, right: -70, background: PHONE_TOKENS.peach, opacity: 0.2, borderRadius: '50%', filter: 'blur(40px)' }} />
      <div style={{ position: 'absolute', width: 240, height: 240, top: 220, left: -80, background: PHONE_TOKENS.lilac, opacity: 0.25, borderRadius: '50%', filter: 'blur(45px)' }} />

      <div style={{ position: 'relative', padding: '12px 22px 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
          <div style={{ width: 32, height: 32, borderRadius: '50%', background: `linear-gradient(135deg, ${PHONE_TOKENS.lilac}, ${PHONE_TOKENS.peach})`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 12px rgba(166,147,209,0.4)' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 3c2 3 4 5 4 9a4 4 0 1 1-8 0c0-4 2-6 4-9z" />
              <path d="M12 12v9" opacity="0.6" />
            </svg>
          </div>
          <div style={{ fontSize: 11, color: PHONE_TOKENS.charcoalMute, fontWeight: 600 }}>Tuesday, May 5</div>
        </div>
        <h1 style={{ fontFamily: PFH, fontWeight: 400, fontSize: 26, lineHeight: 1.1, color: PHONE_TOKENS.charcoal, margin: '0 0 4px', letterSpacing: -0.4, display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <span>Good morning,</span>
          <span ref={(el) => {
            if (!el || el.dataset.lottieMounted || !window.lottie) return;
            el.dataset.lottieMounted = '1';
            window.lottie.loadAnimation({
              container: el, renderer: 'svg', loop: true, autoplay: true,
              path: 'morning.json',
            });
          }} style={{ width: 36, height: 36, display: 'inline-block', filter: 'drop-shadow(0 4px 10px rgba(247,197,160,0.5))' }} aria-hidden="true" />
          <span style={{ width: '100%' }}>Supun</span>
        </h1>
        <p style={{ fontSize: 12, color: PHONE_TOKENS.charcoalSoft, margin: 0, fontWeight: 500 }}>Take a deep breath. Today is yours.</p>
      </div>

      {/* Streak rings */}
      <div style={{ position: 'relative', margin: '18px 22px 0', borderRadius: 22, background: 'linear-gradient(135deg, rgba(197,180,227,0.16), rgba(247,197,160,0.16))', padding: 14, border: '1px solid rgba(255,255,255,0.6)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
          <div>
            <div style={{ fontSize: 10, fontWeight: 700, color: PHONE_TOKENS.charcoalMute, textTransform: 'uppercase', letterSpacing: 0.8 }}>Today's progress</div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginTop: 2 }}>
              <span style={{ fontFamily: PFH, fontSize: 22, color: PHONE_TOKENS.charcoal, lineHeight: 1 }}>12</span>
              <span style={{ fontSize: 11, color: PHONE_TOKENS.charcoalSoft, fontWeight: 700 }}>day streak</span>
            </div>
          </div>
          <div style={{ padding: '6px 10px', borderRadius: 999, background: 'rgba(255,255,255,0.7)', color: PHONE_TOKENS.peachDeep, fontSize: 11, fontWeight: 700 }}>🔥 On fire</div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6 }}>
          {rings.map((r, i) => (
            <div key={i} style={{ background: 'rgba(255,255,255,0.7)', borderRadius: 16, padding: '10px 6px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
              <div style={{ position: 'relative', width: 60, height: 60, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <MiniRing size={60} stroke={5} value={r.value} color={r.color} />
                <span style={{ position: 'absolute', fontFamily: PFH, fontSize: 13, color: PHONE_TOKENS.charcoal }}>{r.value}<span style={{ fontSize: 8, color: PHONE_TOKENS.charcoalMute }}>%</span></span>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 10, fontWeight: 700, color: PHONE_TOKENS.charcoal }}>{r.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Breathing widget */}
      <div style={{ position: 'relative', margin: '14px 22px 0', borderRadius: 22, background: `linear-gradient(160deg, ${PHONE_TOKENS.sky} 0%, ${PHONE_TOKENS.lilac} 60%, ${PHONE_TOKENS.peach} 110%)`, padding: '18px 16px', overflow: 'hidden', minHeight: 130, boxShadow: '0 12px 28px rgba(166,147,209,0.28)' }}>
        <div style={{ position: 'absolute', width: 120, height: 120, top: -30, right: -20, background: 'rgba(255,255,255,0.35)', borderRadius: '50%', filter: 'blur(24px)' }} />
        <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: 1, color: 'rgba(255,255,255,0.85)', textTransform: 'uppercase' }}>Live session</div>
            <div style={{ fontFamily: PFH, fontSize: 18, color: '#fff', marginTop: 3, lineHeight: 1.2 }}>{phase}...</div>
            <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.85)', marginTop: 4, fontWeight: 500 }}>Box breathing • 1 min</div>
          </div>
          <button onClick={() => setActive(a => !a)} style={{ border: 'none', cursor: 'pointer', padding: '6px 10px', borderRadius: 999, background: 'rgba(255,255,255,0.95)', color: PHONE_TOKENS.charcoal, fontWeight: 700, fontSize: 10, height: 24, alignSelf: 'flex-start' }}>
            {active ? '❚❚' : '▶'}
          </button>
        </div>
        <div style={{ position: 'absolute', bottom: -60, right: -20, width: 160, height: 160, pointerEvents: 'none' }}>
          <div className={active ? 'breathe' : ''} style={{ width: '100%', height: '100%', borderRadius: '50%', background: 'radial-gradient(circle at 35% 35%, rgba(255,255,255,0.95), rgba(255,255,255,0.25) 60%, rgba(255,255,255,0) 75%)' }} />
        </div>
      </div>

      {/* Sessions */}
      <div style={{ padding: '14px 22px 0' }}>
        <div style={{ fontFamily: PFH, fontSize: 18, color: PHONE_TOKENS.charcoal, letterSpacing: -0.2 }}>For you, today</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginTop: 10 }}>
          {sessions.map((s, i) => (
            <div key={i} style={{ background: s.bg, borderRadius: 18, padding: 12, minHeight: 110, position: 'relative', overflow: 'hidden', boxShadow: '0 6px 16px rgba(51,51,51,0.05)' }}>
              <div style={{ display: 'inline-flex', padding: '3px 8px', borderRadius: 999, background: 'rgba(255,255,255,0.7)', fontSize: 8, fontWeight: 700, color: s.tag, textTransform: 'uppercase', letterSpacing: 0.6 }}>● {s.category}</div>
              <div style={{ fontFamily: PFH, fontSize: 14, color: PHONE_TOKENS.charcoal, marginTop: 28, lineHeight: 1.15 }}>{s.title}</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 6 }}>
                <span style={{ fontSize: 10, fontWeight: 700, color: PHONE_TOKENS.charcoalSoft }}>{s.duration} min</span>
                <div style={{ width: 22, height: 22, borderRadius: '50%', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 8, color: PHONE_TOKENS.charcoal, boxShadow: '0 2px 8px rgba(51,51,51,0.1)' }}>▶</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Nav */}
      <div style={{ position: 'absolute', bottom: 14, left: 14, right: 14, background: '#fff', borderRadius: 22, padding: '8px 10px', display: 'flex', justifyContent: 'space-around', boxShadow: '0 10px 24px rgba(51,51,51,0.1), 0 0 0 1px rgba(51,51,51,0.04)' }}>
        {[
          { label: 'Home', active: true, icon: 'M3 11.5 12 4l9 7.5 M5 10v9h5v-6h4v6h5v-9' },
          { label: 'Meditate', icon: 'M12 6a2 2 0 1 0 0 4 2 2 0 0 0 0-4 M5 19c0-3 3-5 7-5s7 2 7 5' },
          { label: 'Insights', icon: 'M5 19V11M12 19V5M19 19v-6' },
          { label: 'You', icon: 'M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6 M5 20c1.2-3 4-4 7-4s5.8 1 7 4' },
        ].map((it, i) => (
          <div key={i} style={{ padding: '6px 8px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, color: it.active ? PHONE_TOKENS.lilacDeep : PHONE_TOKENS.charcoalMute }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d={it.icon} />
            </svg>
            <span style={{ fontSize: 8, fontWeight: 700 }}>{it.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

window.PhoneApp = PhoneApp;