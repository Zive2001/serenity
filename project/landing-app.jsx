// Serenity — Landing Page Components
// Marketing site to promote the mobile meditation app

const { useState, useEffect, useRef } = React;

// ─────────────────────────────────────────────────────────────
// Reveal-on-scroll hook
// ─────────────────────────────────────────────────────────────
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    // Reveal anything already in viewport immediately (above-fold safety)
    const revealIfVisible = (el) => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) {
        el.classList.add('in');
        return true;
      }
      return false;
    };
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.05, rootMargin: '0px 0px -40px 0px' });
    els.forEach(el => {
      if (!revealIfVisible(el)) io.observe(el);
    });
    // Final safety: any element still hidden after 1.2s gets revealed
    const timer = setTimeout(() => {
      document.querySelectorAll('.reveal:not(.in)').forEach(el => el.classList.add('in'));
    }, 1200);
    return () => { io.disconnect(); clearTimeout(timer); };
  }, []);
}

// ─────────────────────────────────────────────────────────────
// Theme toggle
// ─────────────────────────────────────────────────────────────
function useTheme() {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('serenity-theme');
    if (saved) return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('serenity-theme', theme);
  }, [theme]);
  return [theme, setTheme];
}

// ─────────────────────────────────────────────────────────────
// Navigation
// ─────────────────────────────────────────────────────────────
function Nav({ theme, setTheme }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <nav className={`nav ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-inner">
        <a href="#" className="logo">
          <span className="logo-mark">S</span>
          Serenity
        </a>
        <div className="nav-links">
          <a href="#features">Features</a>
          <a href="#how">How it works</a>
          <a href="#stories">Stories</a>
          <a href="#pricing">Pricing</a>
        </div>
        <div className="nav-actions">
          <button className="theme-toggle" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label="Toggle theme">
            <span className="sun">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
              </svg>
            </span>
            <span className="moon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            </span>
          </button>
          <a href="#pricing" className="btn btn-primary">Get the app</a>
        </div>
      </div>
    </nav>
  );
}

// ─────────────────────────────────────────────────────────────
// Lottie greeting glyph
// ─────────────────────────────────────────────────────────────
function MorningLottie() {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current || !window.lottie) return;
    const anim = window.lottie.loadAnimation({
      container: ref.current,
      renderer: 'svg',
      loop: true,
      autoplay: true,
      path: 'morning.json',
    });
    return () => anim.destroy();
  }, []);
  return <span ref={ref} className="lottie-inline" aria-hidden="true" />;
}

// ─────────────────────────────────────────────────────────────
// Hero
// ─────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section className="hero">
      <div className="hero-blob b1" />
      <div className="hero-blob b2" />
      <div className="container hero-grid">
        <div className="hero-text">
          <div className="eyebrow reveal">
            <span className="dot"></span>
            <span>Now in iOS 26 & Android 16</span>
          </div>
          <h1 className="reveal delay-1">
            <span className="accent">
              Good morning <MorningLottie />
            </span>
            <br />
            meet your daily<br />
            calm.
          </h1>
          <p className="lede reveal delay-2">
            Serenity blends meditation, breathwork and sleep into a single soft, intuitive
            ritual — guiding you back to yourself, one breath at a time.
          </p>
          <div className="hero-cta reveal delay-3">
            <a href="#pricing" className="btn btn-primary">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13c0 .8.9 1.3 1.6.9l11-6.5a1 1 0 0 0 0-1.7l-11-6.5A1 1 0 0 0 8 5.5Z"/></svg>
              Start 7 days free
            </a>
            <a href="#how" className="btn btn-ghost">
              Watch the story
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
            </a>
          </div>
          <div className="hero-stats reveal delay-4">
            <div className="hero-stat"><span className="num">2.4M+</span><span className="lbl">Members</span></div>
            <div className="hero-stat"><span className="num">4.9★</span><span className="lbl">App Store</span></div>
            <div className="hero-stat"><span className="num">800+</span><span className="lbl">Sessions</span></div>
          </div>
        </div>

        {/* Phone */}
        <div className="phone-stage reveal delay-2">
          <div className="phone-bezel">
            <div className="phone-notch" />
            <div className="phone-screen">
              <PhoneApp />
            </div>
          </div>

          <div className="float-card fc1 reveal delay-3">
            <div className="ico" style={{ background: '#EFE9F7' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#A693D1" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3c1 3-2 4-2 7a2.5 2.5 0 0 0 5 0c0-1-.5-2-.5-2 2 1 4 3.5 4 7a6.5 6.5 0 1 1-13 0c0-4 3-6 4-8 1-1.5 2-3 2.5-4Z"/></svg>
            </div>
            <div>
              <div className="lbl-sm">Streak</div>
              <div className="val">12 days 🔥</div>
            </div>
          </div>

          <div className="float-card fc2 reveal delay-4">
            <div className="ico" style={{ background: '#FFF1E6' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#E8A87C" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>
            </div>
            <div>
              <div className="lbl-sm">Today</div>
              <div className="val">22 min calm</div>
            </div>
          </div>

          <div className="float-card fc3 reveal delay-5">
            <div className="ico" style={{ background: '#E8F2EE' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5C9986" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5"/></svg>
            </div>
            <div>
              <div className="lbl-sm">Mood</div>
              <div className="val">Calm 😌</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────
// Trust strip
// ─────────────────────────────────────────────────────────────
function Trust() {
  return (
    <section className="trust" style={{ padding: 0 }}>
      <div className="container trust-inner reveal">
        <div className="trust-label">As seen in</div>
        <div className="trust-logos">
          <span style={{ fontStyle: 'italic' }}>The New York Times</span>
          <span style={{ letterSpacing: 4, fontWeight: 700 }}>VOGUE</span>
          <span>Forbes</span>
          <span style={{ fontStyle: 'italic' }}>Wired</span>
          <span style={{ fontWeight: 700, letterSpacing: 1 }}>FAST CO.</span>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────
// Features (bento grid)
// ─────────────────────────────────────────────────────────────
function Features() {
  return (
    <section className="features" id="features">
      <div className="container">
        <div className="section-head reveal">
          <div className="section-tag">What's inside</div>
          <h2>A complete sanctuary,<br/>in your pocket.</h2>
          <p>Every feature is crafted to feel like a deep exhale — not another app fighting for your attention.</p>
        </div>

        <div className="bento">
          <div className="bento-card b-large reveal">
            <div>
              <div className="feat-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="11"/></svg>
              </div>
              <h3>Guided breathwork that adapts to you.</h3>
              <p>Box, 4-7-8, alternate nostril — five techniques with a soft pulsing visual that matches your pace.</p>
            </div>
            <div className="breath-vis">
              <div className="breath-ring" />
              <div className="breath-ring r2" />
              <div className="breath-ring r3" />
            </div>
          </div>

          <div className="bento-card b-tall gradient-mint reveal delay-1">
            <div className="feat-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 19V11M12 19V5M19 19v-6"/></svg>
            </div>
            <div>
              <h3>Insights that stay gentle.</h3>
              <p>Track streaks, mood and minutes — without the guilt-trip of a fitness tracker.</p>
            </div>
            <div className="stat-ring">
              <svg viewBox="0 0 110 110" width="110" height="110">
                <circle cx="55" cy="55" r="46" fill="none" stroke="rgba(0,0,0,0.08)" strokeWidth="8"/>
                <circle cx="55" cy="55" r="46" fill="none" stroke="#5C9986" strokeWidth="8" strokeLinecap="round"
                  strokeDasharray="289" strokeDashoffset="58" transform="rotate(-90 55 55)"/>
                <text x="55" y="58" textAnchor="middle" fontFamily="DM Serif Display" fontSize="22" fill="currentColor">80%</text>
              </svg>
            </div>
          </div>

          <div className="bento-card b-sm gradient-blush reveal delay-2">
            <div className="feat-icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
            </div>
            <h3>Sleep stories.</h3>
            <p>Drift off to softly-narrated tales by acclaimed voices.</p>
          </div>

          <div className="bento-card b-sm reveal delay-3">
            <div className="feat-icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v2M12 19v2M5 12H3M21 12h-2M6.34 6.34l1.42 1.42M16.24 16.24l1.42 1.42M6.34 17.66l1.42-1.42M16.24 7.76l1.42-1.42"/><circle cx="12" cy="12" r="4"/></svg>
            </div>
            <h3>Morning rituals.</h3>
            <p>A 5-minute reset to start the day grounded.</p>
          </div>

          <div className="bento-card b-wide dark-feature reveal delay-1">
            <div>
              <div className="feat-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18V6l4 2V4l8 4-8 4v-2l-4-2"/></svg>
              </div>
              <h3>800+ original soundscapes.</h3>
              <p>From rainfall in Kyoto to the hum of a quiet library — all recorded in lossless audio.</p>
            </div>
            <div className="wave">
              {Array.from({ length: 30 }).map((_, i) => (
                <span key={i} style={{ animationDelay: `${i * 0.05}s` }} />
              ))}
            </div>
          </div>

          <div className="bento-card b-sm reveal delay-2">
            <div className="feat-icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="9" r="3.4"/><path d="M5 20c1.2-3 4-4 7-4s5.8 1 7 4"/></svg>
            </div>
            <h3>For kids & families.</h3>
            <p>Bedtime breathing, stories and gentle yoga.</p>
          </div>

          <div className="bento-card b-sm reveal delay-3">
            <div className="feat-icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            </div>
            <h3>Real teachers.</h3>
            <p>Sessions led by certified mindfulness coaches.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────
// How it works
// ─────────────────────────────────────────────────────────────
function HowItWorks() {
  const steps = [
    { n: '01', title: 'Tell us how you feel', body: 'A 30-second mood check-in shapes your day.' },
    { n: '02', title: 'Pick your moment', body: 'Morning, midday, evening or sleep — find the right session.' },
    { n: '03', title: 'Settle in', body: 'Gentle voice, soft visuals, no ads. Ever.' },
  ];
  return (
    <section className="how" id="how">
      <div className="container">
        <div className="section-head reveal">
          <div className="section-tag">How it works</div>
          <h2>Three breaths from now,<br/>you'll feel different.</h2>
          <p>Designed for the moments your mind needs to land. No setup, no streaks-shaming, no guilt.</p>
        </div>
        <div className="steps">
          {steps.map((s, i) => (
            <div key={i} className={`step reveal delay-${i+1}`}>
              <div className="step-num">{s.n}</div>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────
// Showcase marquee
// ─────────────────────────────────────────────────────────────
function Showcase() {
  const sessions = [
    { title: 'Sunrise meditation', meta: '10 min · Calm', col: '#A693D1', icon: '☀' },
    { title: 'Drift to sleep', meta: '25 min · Sleep', col: '#6E94B5', icon: '☾' },
    { title: 'Anxiety relief', meta: '8 min · Calm', col: '#5C9986', icon: '✿' },
    { title: 'Focus flow', meta: '15 min · Work', col: '#E8A87C', icon: '◎' },
    { title: 'Forest sounds', meta: '60 min · Nature', col: '#7AB8A0', icon: '✺' },
    { title: 'Gratitude reflection', meta: '5 min · Joy', col: '#C58993', icon: '♡' },
    { title: 'Body scan', meta: '20 min · Restore', col: '#A693D1', icon: '◯' },
    { title: 'Loving-kindness', meta: '12 min · Heart', col: '#E8A87C', icon: '♢' },
  ];
  const all = [...sessions, ...sessions];
  return (
    <section className="showcase">
      <div className="container">
        <div className="section-head reveal">
          <div className="section-tag">The library</div>
          <h2>Find a session<br/>for any kind of day.</h2>
          <p>800+ guided practices, sleep stories, soundscapes and breathwork — fresh content every week.</p>
        </div>
      </div>
      <div className="marquee">
        {all.map((s, i) => (
          <div key={i} className="session-pill">
            <div className="swatch" style={{ background: s.col }}>{s.icon}</div>
            <div>
              <div className="stitle">{s.title}</div>
              <div className="smeta">{s.meta}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────
// Testimonials
// ─────────────────────────────────────────────────────────────
function Testimonials() {
  const quotes = [
    { text: 'I used to scroll my phone in bed. Now I open Serenity and actually fall asleep.', name: 'Maya R.', role: 'Designer, Brooklyn', initial: 'M' },
    { text: 'The breathing widget alone changed my mornings. Six months in, my anxiety is the lowest it\'s been in years.', name: 'David K.', role: 'Engineer, Berlin', initial: 'D', feat: true },
    { text: 'Finally a meditation app that doesn\'t feel like a cult or a productivity tool. Just calm, gently delivered.', name: 'Aisha P.', role: 'Therapist, Mumbai', initial: 'A' },
  ];
  return (
    <section className="testimonials" id="stories">
      <div className="container">
        <div className="section-head reveal">
          <div className="section-tag">Stories</div>
          <h2>Loved by 2.4M+<br/>quiet revolutionaries.</h2>
          <p>Real members, real changes — in their own words.</p>
        </div>
        <div className="t-grid">
          {quotes.map((q, i) => (
            <div key={i} className={`t-card ${q.feat ? 'feat' : ''} reveal delay-${i+1}`}>
              <div className="t-stars">
                {Array.from({ length: 5 }).map((_, j) => (
                  <svg key={j} width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                ))}
              </div>
              <p className="t-quote">"{q.text}"</p>
              <div className="t-author">
                <div className="t-avatar">{q.initial}</div>
                <div>
                  <div className="t-name">{q.name}</div>
                  <div className="t-role">{q.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────
// CTA
// ─────────────────────────────────────────────────────────────
function CTA() {
  return (
    <section className="cta" id="pricing">
      <div className="container">
        <div className="cta-card reveal">
          <div className="section-tag" style={{ background: 'rgba(255,255,255,0.4)' }}>Get started</div>
          <h2>Your calmer self is<br/>one download away.</h2>
          <p>Start with 7 days free. No ads, no upsells, no pressure. Cancel any time, with grace.</p>
          <div className="store-row">
            <a href="#" className="store-btn">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/></svg>
              <div>
                <div className="sm-lbl">Download on the</div>
                <div className="sm-name">App Store</div>
              </div>
            </a>
            <a href="#" className="store-btn">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M3.6 2.85c-.36.39-.55.92-.55 1.47v15.36c0 .55.19 1.08.55 1.47l8.05-8.15L3.6 2.85zM14.5 14.69l-2.85-2.69 2.85-2.69 3.41 1.95c1.04.59 1.04 1.79 0 2.38l-3.41 1.95v.1zm-1.13-3.79l-9.16 9.13c.35.06.74-.01 1.09-.21l9.42-5.36-1.35-3.56zm0-1.8l1.35-3.56-9.42-5.36c-.35-.2-.74-.27-1.09-.21l9.16 9.13z"/></svg>
              <div>
                <div className="sm-lbl">Get it on</div>
                <div className="sm-name">Google Play</div>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────
// Footer
// ─────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="foot-grid">
          <div>
            <a href="#" className="logo"><span className="logo-mark">S</span>Serenity</a>
            <p className="foot-tag">A daily sanctuary for your mind. Crafted with care in Colombo, San Francisco & Berlin.</p>
          </div>
          <div className="foot-col">
            <h4>App</h4>
            <ul>
              <li><a href="#features">Features</a></li>
              <li><a href="#pricing">Pricing</a></li>
              <li><a href="#">For teams</a></li>
              <li><a href="#">For schools</a></li>
            </ul>
          </div>
          <div className="foot-col">
            <h4>Company</h4>
            <ul>
              <li><a href="#">About</a></li>
              <li><a href="#">Press</a></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Contact</a></li>
            </ul>
          </div>
          <div className="foot-col">
            <h4>Resources</h4>
            <ul>
              <li><a href="#">Blog</a></li>
              <li><a href="#">Research</a></li>
              <li><a href="#">Help center</a></li>
              <li><a href="#">Privacy</a></li>
            </ul>
          </div>
        </div>
        <div className="foot-bot">
          <div>© 2026 Serenity Wellness, Inc. All rights reserved.</div>
          <div>Made with quiet intention 🌱</div>
        </div>
      </div>
    </footer>
  );
}

// ─────────────────────────────────────────────────────────────
// App
// ─────────────────────────────────────────────────────────────
function LandingApp() {
  const [theme, setTheme] = useTheme();
  useReveal();
  return (
    <>
      <Nav theme={theme} setTheme={setTheme} />
      <Hero />
      <Trust />
      <Features />
      <HowItWorks />
      <Showcase />
      <Testimonials />
      <CTA />
      <Footer />
    </>
  );
}

window.LandingApp = LandingApp;
