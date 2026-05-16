import { useEffect, useRef, useState, useCallback, createContext, useContext } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Users, Activity, Server, HardDrive, Copy, Check, MessageSquare, BookOpen, ShoppingCart, Vote, Sparkles as SparklesIcon, Sword, Shield, Gem, Cloud, Heart, Crosshair, Flame, Map, Star, Trophy, Crown, Medal, Clock, ThumbsUp, Quote, Gamepad2, Pickaxe, Swords, Skull, Axe, Compass } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const BASE = import.meta.env.BASE_URL;

/* ═══════════════════════════════════════════════
   THEME SYSTEM — DARK ONLY
   ═══════════════════════════════════════════════ */
interface ThemeConfig {
  name: string;
  bgPrimary: string;
  bgSecondary: string;
  accent: string;
  accentGlow: string;
  textSecondary: string;
  labelColor: string;
  cardBorder: string;
  btnPrimaryBg: string;
  btnPrimaryColor: string;
}

const darkTheme: ThemeConfig = {
  name: 'dark',
  bgPrimary: '#050810',
  bgSecondary: '#0a0e17',
  accent: '#1e3a5f',
  accentGlow: 'rgba(30,58,95,0.5)',
  textSecondary: '#a0aec0',
  labelColor: '#f59e0b',
  cardBorder: 'rgba(255,255,255,0.08)',
  btnPrimaryBg: '#ffffff',
  btnPrimaryColor: '#050810',
};

const ThemeContext = createContext<{ theme: ThemeConfig }>({ theme: darkTheme });

/* ═══════════════════════════════════════════════
   FLOATING NAV — Logo only, no theme toggle
   ═══════════════════════════════════════════════ */
function FloatingNav() {
  const { theme } = useContext(ThemeContext);

  return (
    <>
      {/* Logo — Sol Alt Köşe */}
      <div className="mobile-logo" style={{ position: 'fixed', bottom: '2rem', left: '2rem', zIndex: 10000, display: 'flex', alignItems: 'center', gap: '0.75rem', background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(12px)', padding: '0.8rem 1.2rem', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)', transition: 'all 0.4s ease', }}>
        <Crosshair size={20} style={{ color: '#f59e0b' }} />
        <div>
          <p className="font-cinzel" style={{ fontSize: '0.85rem', letterSpacing: '0.15em', color: '#f59e0b', fontWeight: 700, lineHeight: 1 }}>AKTAR C2</p>
          <p className="font-inter" style={{ fontSize: '0.55rem', color: theme.textSecondary, letterSpacing: '0.1em', marginTop: '0.1rem' }}>SURVIVAL REALM</p>
        </div>
      </div>
    </>
  );
}

/* ═══════════════════════════════════════════════
   HERO — Video Background (NO 3D overlay)
   ═══════════════════════════════════════════════ */
function HeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const text = textRef.current;
    if (!text) return;
    gsap.from(text.querySelectorAll('.hero-anim'), { y: 80, opacity: 0, duration: 1.4, stagger: 0.2, ease: 'power3.out', delay: 0.3 });
  }, []);

  return (
    <section ref={sectionRef} style={{ position: 'relative', width: '100%', height: '100vh', overflow: 'hidden', background: '#050810' }}>
      {/* Video Background */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 1, overflow: 'hidden' }}>
        <video autoPlay loop muted playsInline preload="auto" style={{ width: '100%', height: '100%', objectFit: 'cover', transform: 'scale(1.05)' }}>
          <source src={BASE + "mc_anim_hero.mp4"} type="video/mp4" />
        </video>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(5,8,16,0.6) 0%, rgba(5,8,16,0.2) 30%, rgba(5,8,16,0.5) 70%, #050810 100%)' }} />
      </div>

      {/* Text */}
      <div ref={textRef} className="mobile-hero-pad" style={{ position: 'absolute', bottom: '14vh', left: 'clamp(2rem, 5vw, 4rem)', zIndex: 10, maxWidth: '800px' }}>
        <p className="hero-anim font-cinzel" style={{ fontSize: '0.85rem', letterSpacing: '0.35em', color: '#4ade80', textTransform: 'uppercase', marginBottom: '1rem' }}>
          <Heart size={14} style={{ display: 'inline', marginRight: '0.5rem', verticalAlign: 'middle' }} />
          THE ULTIMATE MINECRAFT REALM
        </p>
        <h1 className="hero-anim font-cinzel" style={{ fontSize: 'clamp(4.5rem, 10vw, 10rem)', fontWeight: 700, letterSpacing: '0.08em', lineHeight: 1, marginBottom: '1.5rem', color: '#f59e0b', textShadow: '0 0 80px rgba(245,158,11,0.4), 0 4px 20px rgba(0,0,0,0.9)' }}>
          AKTAR C2
        </h1>
        <p className="hero-anim font-inter" style={{ fontSize: 'clamp(1.1rem, 1.4vw, 1.3rem)', color: '#e2e8f0', fontWeight: 300, lineHeight: 1.8, marginBottom: '0.5rem', maxWidth: '500px' }}>
          Feed, build, fight, conquer. The ultimate survival experience.
        </p>
        <p className="hero-anim font-inter" style={{ fontSize: 'clamp(0.95rem, 1.1vw, 1.1rem)', color: '#a0aec0', fontWeight: 300, lineHeight: 1.7, marginBottom: '3rem', maxWidth: '480px' }}>
          200+ players. AI Builder. Dynamic weather. Faction wars. Zero lag.
        </p>
        <div className="hero-anim" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <a href="#join" className="font-cinzel" style={{ background: '#ffffff', color: '#050810', padding: '18px 40px', fontSize: '0.85rem', letterSpacing: '0.2em', fontWeight: 700, borderRadius: '2px', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', transition: 'all 0.3s ease', boxShadow: '0 0 40px rgba(30,58,95,0.5)' }}
            onMouseEnter={(e) => { (e.target as HTMLElement).style.transform = 'translateY(-3px) scale(1.02)'; }}
            onMouseLeave={(e) => { (e.target as HTMLElement).style.transform = 'translateY(0) scale(1)'; }}>
            <Flame size={16} /> JOIN THE REALM
          </a>
          <a href="#features" className="font-cinzel" style={{ background: 'rgba(255,255,255,0.08)', color: '#fff', padding: '18px 40px', fontSize: '0.85rem', letterSpacing: '0.2em', fontWeight: 700, border: '1px solid rgba(255,255,255,0.2)', borderRadius: '2px', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', transition: 'all 0.3s ease' }}
            onMouseEnter={(e) => { (e.target as HTMLElement).style.borderColor = '#1e3a5f'; (e.target as HTMLElement).style.background = 'rgba(30,58,95,0.15)'; }}
            onMouseLeave={(e) => { (e.target as HTMLElement).style.borderColor = 'rgba(255,255,255,0.2)'; (e.target as HTMLElement).style.background = 'rgba(255,255,255,0.08)'; }}>
            <Map size={16} /> EXPLORE
          </a>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   STATUS SECTION
   ═══════════════════════════════════════════════ */
function StatusSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    gsap.from(section.querySelectorAll('.status-anim'), { y: 60, opacity: 0, duration: 1, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: section, start: 'top 85%' } });
    const counters = section.querySelectorAll('.counter-num');
    counters.forEach((counter) => {
      const target = parseInt((counter as HTMLElement).dataset.target || '0');
      gsap.fromTo(counter, { innerText: '0' }, {
        innerText: target, duration: 2.5, ease: 'power2.out', snap: { innerText: 1 },
        scrollTrigger: { trigger: section, start: 'top 80%' },
      });
    });
  }, []);

  const stats = [
    { icon: Users, label: 'Players Online', target: 312 },
    { icon: Activity, label: 'Uptime %', target: 99 },
    { icon: Server, label: 'Version', display: '1.20.4' },
    { icon: HardDrive, label: 'World Size', display: '15GB' },
  ];

  return (
    <section id="status" ref={sectionRef} className="section-pad" style={{ position: 'relative', padding: '10rem 2rem', background: '#0a0e17', zIndex: 2 }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <p className="status-anim font-cinzel" style={{ fontSize: '0.75rem', letterSpacing: '0.3em', color: '#f59e0b', textTransform: 'uppercase', marginBottom: '1rem' }}>REALM STATUS</p>
        <h2 className="status-anim font-cinzel" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: '1.5rem', letterSpacing: '0.05em', textShadow: '0 0 60px rgba(30,58,95,0.5)' }}>The Forge is Active</h2>
        <p className="status-anim font-inter" style={{ fontSize: '1.05rem', color: '#a0aec0', lineHeight: 1.8, maxWidth: '650px', fontWeight: 300, marginBottom: '4rem' }}>Join over 200+ players. Zero-lag gameplay guaranteed.</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '2rem' }}>
          {stats.map((stat, i) => (
            <div key={i} className="status-anim"
              style={{ padding: '2.5rem', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', transition: 'all 0.4s cubic-bezier(0.23,1,0.32,1)', cursor: 'default', background: 'rgba(5,8,16,0.5)' }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = '#1e3a5f'; (e.currentTarget as HTMLElement).style.transform = 'translateY(-10px) scale(1.02)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 30px 80px rgba(0,0,0,0.9), 0 0 40px rgba(30,58,95,0.5)'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.08)'; (e.currentTarget as HTMLElement).style.transform = 'translateY(0) scale(1)'; (e.currentTarget as HTMLElement).style.boxShadow = 'none'; }}>
              <stat.icon style={{ width: 32, height: 32, color: '#1e3a5f', marginBottom: '1.2rem' }} />
              <p className="font-cinzel" style={{ fontSize: '3rem', fontWeight: 400, marginBottom: '0.5rem', color: '#fff' }}>
                {stat.target !== undefined ? (
                  <><span className="counter-num" data-target={stat.target}>{stat.target}</span>{stat.label === 'Uptime %' && <span style={{ fontSize: '1.5rem' }}>.9</span>}{stat.label === 'Players Online' && <span style={{ fontSize: '1rem', color: '#4ade80', marginLeft: '0.5rem' }}>●</span>}</>
                ) : <span>{stat.display}</span>}
              </p>
              <p className="font-inter" style={{ fontSize: '0.8rem', color: '#a0aec0', letterSpacing: '0.12em', textTransform: 'uppercase' }}>{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   AI BUILDER
   ═══════════════════════════════════════════════ */
function AIBuilderSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    gsap.from(section.querySelectorAll('.ai-anim'), { y: 60, opacity: 0, duration: 1, stagger: 0.12, ease: 'power3.out', scrollTrigger: { trigger: section, start: 'top 85%' } });
  }, []);

  return (
    <section ref={sectionRef} className="section-pad" style={{ position: 'relative', padding: '10rem 2rem', background: '#050810', zIndex: 2 }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div className="grid-ai-2">
          <div>
            <p className="ai-anim font-cinzel" style={{ fontSize: '0.75rem', letterSpacing: '0.25em', color: '#f59e0b', textTransform: 'uppercase', marginBottom: '1rem' }}>
              <SparklesIcon size={14} style={{ display: 'inline', marginRight: '0.5rem', verticalAlign: 'middle' }} /> AI-POWERED
            </p>
            <h2 className="ai-anim font-cinzel" style={{ fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', marginBottom: '1.5rem', letterSpacing: '0.05em', textShadow: '0 0 60px rgba(30,58,95,0.5)', lineHeight: 1.15 }}>Build Anything With AI</h2>
            <p className="ai-anim font-inter" style={{ fontSize: '1.05rem', color: '#a0aec0', lineHeight: 1.8, fontWeight: 300, marginBottom: '2rem' }}>Describe your dream structure and our AI Builder creates it instantly.</p>
            <div className="ai-anim" style={{ padding: '1.5rem', background: 'rgba(30,58,95,0.15)', border: '1px solid rgba(30,58,95,0.5)', borderRadius: '8px', marginBottom: '2rem', fontFamily: 'monospace' }}>
              <p style={{ fontSize: '0.75rem', color: '#a0aec0', marginBottom: '0.5rem' }}>COMMAND:</p>
              <p style={{ fontSize: '1.1rem', color: '#4ade80', letterSpacing: '0.05em' }}>/ev build a gothic cathedral</p>
              <p style={{ fontSize: '0.7rem', color: '#f59e0b', marginTop: '0.75rem' }}>Cost: 100,000 credits — Instant</p>
            </div>
            <div className="ai-anim" style={{ display: 'flex', gap: '0.8rem', flexWrap: 'wrap' }}>
              {['Castles', 'Dungeons', 'Villages', 'Monuments', 'Gardens', 'Redstone'].map((tag) => (
                <span key={tag} className="font-inter" style={{ fontSize: '0.7rem', color: '#a0aec0', padding: '0.5rem 1rem', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '20px', letterSpacing: '0.08em', textTransform: 'uppercase' }}>{tag}</span>
              ))}
            </div>
          </div>
          <div className="ai-anim" style={{ position: 'relative' }}>
            <img src={BASE + "img_aibuild.jpg"} alt="AI Builder" style={{ width: '100%', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.08)', boxShadow: '0 30px 80px rgba(0,0,0,0.9)' }} />
            <div style={{ position: 'absolute', bottom: '-1.5rem', left: '-1.5rem', padding: '1.2rem 2rem', background: '#0a0e17', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px' }}>
              <p className="font-cinzel" style={{ fontSize: '1.5rem', color: '#4ade80' }}>12,847</p>
              <p className="font-inter" style={{ fontSize: '0.7rem', color: '#a0aec0', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Structures Built</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   FEATURES
   ═══════════════════════════════════════════════ */
function FeaturesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    gsap.from(section.querySelectorAll('.feature-left'), { x: -80, opacity: 0, duration: 1, stagger: 0.2, ease: 'power3.out', scrollTrigger: { trigger: section, start: 'top 85%' } });
    gsap.from(section.querySelectorAll('.feature-right'), { x: 80, opacity: 0, duration: 1, stagger: 0.2, ease: 'power3.out', scrollTrigger: { trigger: section, start: 'top 85%' } });
  }, []);

  const features = [
    { icon: Cloud, title: 'Dynamic Weather', desc: 'Custom weather engine with cinematic storms. Lightning charges redstone, rain fills reservoirs.', img: BASE + 'img_feat_1.jpg' },
    { icon: Shield, title: 'Custom Dungeons', desc: '47 hand-built labyrinths with unique mechanics, boss fights, and legendary loot.', img: BASE + 'img_feat_2.jpg' },
    { icon: Sword, title: 'Faction Warfare', desc: 'Claim territory, defend your citadel, conquer rivals. Weekly wars across a 10,000-block world.', img: BASE + 'img_feat_3.jpg' },
    { icon: Gem, title: 'Economy & Trade', desc: 'Thriving player-driven market with shops, auctions, and central exchange. 2M+ transactions monthly.', img: BASE + 'img_feat_4.jpg' },
  ];

  return (
    <section id="features" ref={sectionRef} className="section-pad" style={{ position: 'relative', padding: '10rem 2rem', background: '#0a0e17', zIndex: 2, overflow: 'hidden' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <p className="font-cinzel" style={{ fontSize: '0.75rem', letterSpacing: '0.25em', color: '#f59e0b', textTransform: 'uppercase', marginBottom: '1rem' }}>FEATURES</p>
        <h2 className="font-cinzel" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: '4rem', letterSpacing: '0.05em', textShadow: '0 0 60px rgba(30,58,95,0.5)' }}>Survive the Depths</h2>
        <div className="grid-2-col" style={{ position: 'relative' }}>
          <div style={{ position: 'absolute', left: '50%', top: 0, bottom: 0, width: '1px', background: 'linear-gradient(180deg, transparent 0%, rgba(30,58,95,0.6) 30%, rgba(30,58,95,0.6) 70%, transparent 100%)', transform: 'translateX(-50%)' }} />
          {features.map((feat, i) => {
            const isLeft = i % 2 === 0;
            return (
              <div key={i} className={isLeft ? 'feature-left' : 'feature-right'} style={{ marginTop: isLeft ? 0 : '18vh' }}>
                <div style={{ border: '1px solid rgba(255,255,255,0.08)', borderRadius: '10px', overflow: 'hidden', background: 'rgba(5,8,16,0.4)', transition: 'all 0.4s ease' }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = '#1e3a5f'; (e.currentTarget as HTMLElement).style.boxShadow = '0 20px 60px rgba(0,0,0,0.8)'; const img = (e.currentTarget as HTMLElement).querySelector('img'); if (img) (img as HTMLElement).style.transform = 'scale(1.06)'; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.08)'; (e.currentTarget as HTMLElement).style.boxShadow = 'none'; const img = (e.currentTarget as HTMLElement).querySelector('img'); if (img) (img as HTMLElement).style.transform = 'scale(1)'; }}>
                  <div style={{ overflow: 'hidden', aspectRatio: '16/9' }}>
                    <img src={feat.img} alt={feat.title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.6s ease' }} />
                  </div>
                  <div style={{ padding: '2.2rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem', marginBottom: '1rem' }}>
                      <feat.icon style={{ width: 28, height: 28, color: '#1e3a5f' }} />
                      <h3 className="font-cinzel" style={{ fontSize: '1.3rem', letterSpacing: '0.02em' }}>{feat.title}</h3>
                    </div>
                    <p className="font-inter" style={{ fontSize: '0.95rem', color: '#a0aec0', lineHeight: 1.75, fontWeight: 300 }}>{feat.desc}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   CINEMATIC SHOWCASE — Photos at the bottom
   ═══════════════════════════════════════════════ */
function CinematicShowcase() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    gsap.from(section.querySelectorAll('.cinema-item'), { y: 100, opacity: 0, duration: 1.2, stagger: 0.3, ease: 'power3.out', scrollTrigger: { trigger: section, start: 'top 85%' } });
  }, []);

  const scenes = [
    { img: BASE + 'mc_hero_main.jpg', title: 'Explore the World', desc: 'Steve in full diamond armor overlooking a vast generated world at sunset.', tag: 'ADVENTURE' },
    { img: BASE + 'mc_pvp.jpg', title: 'Epic Faction Wars', desc: 'Massive PvP battles with 20+ players. TNT explosions, castle sieges.', tag: 'PVP' },
    { img: BASE + 'mc_anim_storm.mp4', title: 'Face the Storm', desc: 'Epic thunderstorms with real lightning. Watch the world change.', tag: 'WEATHER', isVideo: true },
    { img: BASE + 'mc_ocean.jpg', title: 'Dive into the Deep', desc: 'Explore ocean monuments, discover underwater temples.', tag: 'EXPLORATION' },
    { img: BASE + 'mc_end.jpg', title: 'Conquer the End', desc: 'Team up to defeat the Ender Dragon. Claim the ultimate prize.', tag: 'BOSS' },
    { img: BASE + 'mc_redstone.jpg', title: 'Master Redstone', desc: 'Build incredible machines. From auto-farms to super smelters.', tag: 'TECH' },
    { img: BASE + 'mc_home.jpg', title: 'Make It Home', desc: 'Cozy interiors with enchanting tables, storage rooms.', tag: 'BUILD' },
    { img: BASE + 'mc_event.jpg', title: 'Community Events', desc: 'Weekly server events with 50+ players. Fireworks, competitions.', tag: 'EVENTS' },
  ];

  return (
    <section ref={sectionRef} className="section-pad" style={{ position: 'relative', padding: '10rem 2rem', background: '#050810', zIndex: 2 }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        <p className="font-cinzel" style={{ fontSize: '0.75rem', letterSpacing: '0.25em', color: '#f59e0b', textTransform: 'uppercase', marginBottom: '1rem', textAlign: 'center' }}>
          <Flame size={14} style={{ display: 'inline', marginRight: '0.5rem', verticalAlign: 'middle' }} /> IMMERSIVE GAMEPLAY
        </p>
        <h2 className="font-cinzel" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: '6rem', letterSpacing: '0.05em', textShadow: '0 0 60px rgba(30,58,95,0.5)', textAlign: 'center' }}>Live the Adventure</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6rem' }}>
          {scenes.map((scene, i) => (
            <div key={i} className={`cinema-item grid-cinema ${i % 2 === 0 ? 'grid-cinema-even' : 'grid-cinema-odd'}`} style={{ alignItems: 'center' }}>
              <div className="cinema-media" style={{ overflow: 'hidden', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.08)', order: i % 2 === 0 ? 0 : 1, position: 'relative' }}>
                {scene.isVideo ? (
                  <video autoPlay loop muted playsInline style={{ width: '100%', display: 'block' }}>
                    <source src={scene.img} type="video/mp4" />
                  </video>
                ) : (
                  <img src={scene.img} alt={scene.title} style={{ width: '100%', display: 'block', transition: 'transform 0.6s ease' }}
                    onMouseEnter={(e) => { (e.target as HTMLElement).style.transform = 'scale(1.04)'; }}
                    onMouseLeave={(e) => { (e.target as HTMLElement).style.transform = 'scale(1)'; }} />
                )}
                <div style={{ position: 'absolute', top: '1rem', left: '1rem', padding: '0.4rem 0.8rem', background: 'rgba(0,0,0,0.7)', borderRadius: '4px' }}>
                  <p className="font-cinzel" style={{ fontSize: '0.65rem', letterSpacing: '0.2em', color: '#f59e0b' }}>{scene.tag}</p>
                </div>
              </div>
              <div className="cinema-text" style={{ padding: '2rem', order: i % 2 === 0 ? 1 : 0 }}>
                <h3 className="font-cinzel" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', marginBottom: '1rem', letterSpacing: '0.03em' }}>{scene.title}</h3>
                <p className="font-inter" style={{ fontSize: '1.05rem', color: '#a0aec0', lineHeight: 1.8, fontWeight: 300, marginBottom: '2rem' }}>{scene.desc}</p>
                <div style={{ width: '60px', height: '3px', background: '#1e3a5f', borderRadius: '2px' }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   GALLERY
   ═══════════════════════════════════════════════ */
function GallerySection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [lightbox, setLightbox] = useState<string | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    gsap.from(section.querySelectorAll('.gallery-item'), { y: 70, opacity: 0, duration: 1, stagger: 0.08, ease: 'power3.out', scrollTrigger: { trigger: section, start: 'top 85%' } });
  }, []);

  const images = [
    { src: BASE + 'img_gal_1.jpg', caption: 'The Obsidian Spire', author: 'VoidArchitect' },
    { src: BASE + 'img_gal_2.jpg', caption: 'Abyssal Gardens', author: 'DeepDiver' },
    { src: BASE + 'img_gal_3.jpg', caption: 'Aurora Tower', author: 'FrostWeaver' },
    { src: BASE + 'img_gal_4.jpg', caption: 'Nether Highway', author: 'BlazeRunner' },
    { src: BASE + 'img_gal_5.jpg', caption: 'Canopy Village', author: 'TreeMancer' },
    { src: BASE + 'img_gal_6.jpg', caption: 'Frozen Citadel', author: 'IceQueen' },
    { src: BASE + 'mc_hero_main.jpg', caption: 'Sunset Watch', author: 'PixelKing' },
    { src: BASE + 'mc_pvp.jpg', caption: 'The Great Siege', author: 'WarLord99' },
    { src: BASE + 'mc_end.jpg', caption: 'Dragon Slayer', author: 'EnderHunter' },
  ];

  return (
    <section id="gallery" ref={sectionRef} className="section-pad" style={{ position: 'relative', padding: '10rem 2rem', background: '#0a0e17', zIndex: 2 }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        <p className="font-cinzel" style={{ fontSize: '0.75rem', letterSpacing: '0.25em', color: '#f59e0b', textTransform: 'uppercase', marginBottom: '1rem' }}>GALLERY</p>
        <h2 className="font-cinzel" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: '1rem', letterSpacing: '0.05em', textShadow: '0 0 60px rgba(30,58,95,0.5)' }}>The Citadel</h2>
        <p className="font-inter" style={{ fontSize: '1rem', color: '#a0aec0', lineHeight: 1.7, marginBottom: '4rem', maxWidth: '500px', fontWeight: 300 }}>Community masterpieces. Click to view full size.</p>
        <div style={{ columnCount: 3, columnGap: '20px' }} className="gallery-masonry">
          {images.map((img, i) => (
            <div key={i} className="gallery-item" style={{ breakInside: 'avoid', marginBottom: '20px', borderRadius: '10px', overflow: 'hidden', cursor: 'pointer', position: 'relative' }}
              onClick={() => setLightbox(img.src)}>
              <div style={{ overflow: 'hidden' }}>
                <img src={img.src} alt={img.caption} style={{ width: '100%', display: 'block', filter: 'grayscale(20%)', transition: 'all 0.6s ease' }}
                  onMouseEnter={(e) => { (e.target as HTMLElement).style.filter = 'grayscale(0%) brightness(1.05)'; (e.target as HTMLElement).style.transform = 'scale(1.06)'; }}
                  onMouseLeave={(e) => { (e.target as HTMLElement).style.filter = 'grayscale(20%)'; (e.target as HTMLElement).style.transform = 'scale(1)'; }} />
              </div>
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '1.5rem 1rem 1rem', background: 'linear-gradient(transparent, rgba(0,0,0,0.85))', opacity: 0, transition: 'opacity 0.4s ease' }} className="gallery-caption-overlay">
                <p className="font-cinzel" style={{ fontSize: '0.85rem', color: '#fff', letterSpacing: '0.08em' }}>{img.caption}</p>
                <p className="font-inter" style={{ fontSize: '0.7rem', color: '#a0aec0', marginTop: '0.25rem' }}>by {img.author}</p>
              </div>
            </div>
          ))}
        </div>
        {lightbox && (
          <div style={{ position: 'fixed', inset: 0, zIndex: 99999, background: 'rgba(0,0,0,0.95)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
            onClick={() => setLightbox(null)}>
            <img src={lightbox} alt="Full size" style={{ maxWidth: '90%', maxHeight: '90%', objectFit: 'contain', borderRadius: '8px' }} />
            <button style={{ position: 'absolute', top: '2rem', right: '2rem', background: 'none', border: 'none', color: '#fff', fontSize: '2rem', cursor: 'pointer' }}>✕</button>
          </div>
        )}
        <style>{`
          @media (max-width: 768px) { .gallery-masonry { column-count: 2 !important; } }
          @media (max-width: 480px) { .gallery-masonry { column-count: 1 !important; } }
          .gallery-item:hover .gallery-caption-overlay { opacity: 1 !important; }
        `}</style>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   LEADERBOARD — Rich Visual Design
   ═══════════════════════════════════════════════ */
function LeaderboardSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    gsap.from(section.querySelectorAll('.lb-anim'), { y: 60, opacity: 0, duration: 0.9, stagger: 0.08, ease: 'power3.out', scrollTrigger: { trigger: section, start: 'top 85%' } });
  }, []);

  const leaders = [
    { name: 'VoidArchitect', score: '2.4M', rank: 1, category: 'Blocks Placed', icon: Pickaxe, level: 87, hours: '3,420h', color: '#f59e0b' },
    { name: 'PixelMage', score: '1.8M', rank: 2, category: 'Mobs Killed', icon: Swords, level: 82, hours: '2,890h', color: '#a0aec0' },
    { name: 'BlockLord42', score: '1.2M', rank: 3, category: 'PvP Kills', icon: Skull, level: 79, hours: '2,560h', color: '#cd7f32' },
    { name: 'CraftQueen', score: '980K', rank: 4, category: 'Items Crafted', icon: Gem, level: 75, hours: '2,310h', color: '#60a5fa' },
    { name: 'RedstoneWiz', score: '850K', rank: 5, category: 'Redstone Uses', icon: Compass, level: 71, hours: '2,180h', color: '#60a5fa' },
    { name: 'EnderSlayer', score: '720K', rank: 6, category: 'Boss Kills', icon: Sword, level: 68, hours: '1,950h', color: '#60a5fa' },
    { name: 'NetherKing', score: '640K', rank: 7, category: 'Dungeons', icon: Shield, level: 65, hours: '1,780h', color: '#60a5fa' },
    { name: 'TreeMancer', score: '510K', rank: 8, category: 'Trees Chopped', icon: Axe, level: 61, hours: '1,520h', color: '#60a5fa' },
  ];

  const maxScore = 2400000;

  return (
    <section ref={sectionRef} className="section-pad" style={{ position: 'relative', padding: '10rem 2rem', background: '#050810', zIndex: 2 }}>
      {/* Background glow */}
      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: '600px', height: '600px', background: 'radial-gradient(circle, rgba(245,158,11,0.04) 0%, transparent 70%)', pointerEvents: 'none' }} />
      <div style={{ maxWidth: '900px', margin: '0 auto', position: 'relative' }}>
        <p className="lb-anim font-cinzel" style={{ fontSize: '0.75rem', letterSpacing: '0.25em', color: '#f59e0b', textTransform: 'uppercase', marginBottom: '1rem', textAlign: 'center' }}>
          <Trophy size={14} style={{ display: 'inline', marginRight: '0.5rem', verticalAlign: 'middle' }} /> SEASON 4 RANKINGS
        </p>
        <h2 className="lb-anim font-cinzel" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: '1rem', letterSpacing: '0.05em', textShadow: '0 0 60px rgba(245,158,11,0.3)', textAlign: 'center' }}>Server Legends</h2>
        <p className="lb-anim font-inter" style={{ fontSize: '1rem', color: '#a0aec0', textAlign: 'center', marginBottom: '4rem', fontWeight: 300 }}>The most dedicated players of AKTAR C2. Compete to climb the ranks.</p>

        {/* Top 3 Podium */}
        <div className="lb-anim" style={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-end', gap: '1rem', marginBottom: '4rem' }}>
          {[leaders[1], leaders[0], leaders[2]].map((player, i) => {
            const heights = ['140px', '180px', '100px'];
            const positions = [0, 1, 2]; // 2nd, 1st, 3rd
            const actualIdx = positions[i];
            const RankIcon = actualIdx === 1 ? Crown : Medal;
            return (
              <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem', order: i }}>
                <div style={{ width: 56, height: 56, borderRadius: '50%', background: `linear-gradient(135deg, ${player.color}, ${player.color}60)`, display: 'flex', alignItems: 'center', justifyContent: 'center', border: `2px solid ${player.color}`, boxShadow: `0 0 30px ${player.color}40` }}>
                  <span className="font-cinzel" style={{ fontSize: '1.2rem', color: '#fff', fontWeight: 700 }}>{player.name[0]}</span>
                </div>
                <p className="font-cinzel" style={{ fontSize: '0.8rem', color: '#fff', letterSpacing: '0.05em' }}>{player.name}</p>
                <div style={{ width: '100px', height: heights[i], background: `linear-gradient(180deg, ${player.color}30 0%, ${player.color}10 100%)`, borderRadius: '8px 8px 0 0', border: `1px solid ${player.color}40`, borderBottom: 'none', display: 'flex', alignItems: 'flex-start', justifyContent: 'center', paddingTop: '0.75rem' }}>
                  <RankIcon size={20} style={{ color: player.color }} />
                </div>
              </div>
            );
          })}
        </div>

        {/* Full List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {leaders.map((player, i) => {
            const scoreNum = parseFloat(player.score.replace('M', '000000').replace('K', '000'));
            const pct = (scoreNum / maxScore) * 100;
            return (
              <div key={i} className="lb-anim" style={{ padding: '1.2rem 1.5rem', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '10px', background: 'rgba(10,14,23,0.6)', transition: 'all 0.3s ease', cursor: 'default' }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = player.color; (e.currentTarget as HTMLElement).style.transform = 'translateX(8px)'; (e.currentTarget as HTMLElement).style.boxShadow = `0 10px 40px rgba(0,0,0,0.5)`; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.08)'; (e.currentTarget as HTMLElement).style.transform = 'translateX(0)'; (e.currentTarget as HTMLElement).style.boxShadow = 'none'; }}>
                <div className="grid-lb-row">
                  {/* Rank */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {i < 3 ? (
                      <div style={{ width: 28, height: 28, borderRadius: '50%', background: `linear-gradient(135deg, ${player.color}, ${player.color}60)`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Crown size={14} style={{ color: '#fff' }} />
                      </div>
                    ) : (
                      <span className="font-cinzel" style={{ fontSize: '1rem', color: '#64748b', fontWeight: 700 }}>#{player.rank}</span>
                    )}
                  </div>
                  {/* Avatar */}
                  <div style={{ width: 40, height: 40, borderRadius: '50%', background: `linear-gradient(135deg, ${player.color}, ${player.color}40)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.85rem', fontWeight: 700, color: '#fff', fontFamily: "'Cinzel', serif" }}>
                    {player.name[0]}
                  </div>
                  {/* Name + Level + Progress */}
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.3rem' }}>
                      <p className="font-cinzel" style={{ fontSize: '0.9rem', color: '#fff', letterSpacing: '0.03em' }}>{player.name}</p>
                      <span className="font-inter" style={{ fontSize: '0.6rem', color: player.color, padding: '0.15rem 0.5rem', border: `1px solid ${player.color}50`, borderRadius: '4px', letterSpacing: '0.05em' }}>LVL {player.level}</span>
                    </div>
                    <div style={{ width: '100%', height: '4px', background: 'rgba(255,255,255,0.05)', borderRadius: '2px', overflow: 'hidden' }}>
                      <div style={{ width: `${pct}%`, height: '100%', background: `linear-gradient(90deg, ${player.color}, ${player.color}80)`, borderRadius: '2px', transition: 'width 1.5s ease' }} />
                    </div>
                  </div>
                  {/* Category */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <player.icon size={14} style={{ color: '#64748b' }} />
                    <span className="font-inter" style={{ fontSize: '0.7rem', color: '#a0aec0', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{player.category}</span>
                  </div>
                  {/* Score */}
                  <p className="font-cinzel" style={{ fontSize: '0.95rem', color: player.color, textAlign: 'right', fontWeight: 700 }}>{player.score}</p>
                  {/* Hours */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', justifyContent: 'flex-end' }}>
                    <Clock size={12} style={{ color: '#475569' }} />
                    <span className="font-inter" style={{ fontSize: '0.7rem', color: '#64748b' }}>{player.hours}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   PRAISE — Rich Player Stories
   ═══════════════════════════════════════════════ */
function PraiseSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    gsap.from(section.querySelectorAll('.praise-anim'), { y: 60, opacity: 0, duration: 1, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: section, start: 'top 85%' } });
  }, []);

  const reviews = [
    { text: "The most immersive Minecraft server I've ever played on. The custom dungeons are insane.", author: "PixelMage", role: "3-Year Veteran", level: 82, hours: '2,890h', color: '#f59e0b', rating: 5 },
    { text: "AKTAR C2 ruined other servers for me. Nothing else compares to the faction warfare here.", author: "BlockLord42", role: "Faction Leader", level: 79, hours: '2,560h', color: '#60a5fa', rating: 5 },
    { text: "The AI builder is pure magic. Described a gothic cathedral, had it built in seconds. Unreal.", author: "CraftQueen", role: "Master Builder", level: 75, hours: '2,310h', color: '#4ade80', rating: 5 },
    { text: "200+ players can't be wrong. Zero lag, perfect hit detection, amazing community.", author: "RedstoneWiz", role: "Redstone Engineer", level: 71, hours: '2,180h', color: '#a78bfa', rating: 5 },
    { text: "I came for the PvP, stayed for the people. Best community I've ever been part of.", author: "EnderSlayer", role: "PvP Champion", level: 68, hours: '1,950h', color: '#f472b6', rating: 5 },
    { text: "The weather system alone is worth joining. Lightning storms that actually affect gameplay.", author: "StormChaser", role: "Explorer", level: 64, hours: '1,720h', color: '#38bdf8', rating: 4 },
    { text: "I've built 12 castles using the AI builder. Each one unique. The economy system is brilliant.", author: "CastleForge", role: "Economy Trader", level: 70, hours: '2,040h', color: '#fb923c', rating: 5 },
    { text: "Ran my first dungeon raid last week. 10/10 experience. Loot system is perfectly balanced.", author: "LootGoblin", role: "Dungeon Raider", level: 58, hours: '1,480h', color: '#34d399', rating: 5 },
  ];

  const stats = [
    { icon: ThumbsUp, label: 'Positive Reviews', value: '200+' },
    { icon: Star, label: 'Average Rating', value: '4.9/5' },
    { icon: Gamepad2, label: 'Active Players', value: '12,847' },
    { icon: Clock, label: 'Avg. Playtime', value: '340h' },
  ];

  return (
    <section ref={sectionRef} className="section-pad" style={{ position: 'relative', padding: '10rem 2rem', background: '#0a0e17', zIndex: 2 }}>
      {/* Background glow */}
      <div style={{ position: 'absolute', top: '30%', left: '50%', transform: 'translate(-50%,-50%)', width: '800px', height: '500px', background: 'radial-gradient(ellipse, rgba(30,58,95,0.06) 0%, transparent 70%)', pointerEvents: 'none' }} />

      <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative' }}>
        <p className="praise-anim font-cinzel" style={{ fontSize: '0.75rem', letterSpacing: '0.25em', color: '#f59e0b', textTransform: 'uppercase', marginBottom: '1rem', textAlign: 'center' }}>
          <Heart size={14} style={{ display: 'inline', marginRight: '0.5rem', verticalAlign: 'middle' }} /> PLAYER STORIES
        </p>
        <h2 className="praise-anim font-cinzel" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: '1rem', letterSpacing: '0.05em', textShadow: '0 0 60px rgba(30,58,95,0.5)', textAlign: 'center' }}>Loved by Thousands</h2>
        <p className="praise-anim font-inter" style={{ fontSize: '1rem', color: '#a0aec0', textAlign: 'center', marginBottom: '4rem', fontWeight: 300 }}>Real stories from real players. See why 200+ call AKTAR C2 home.</p>

        {/* Stats Banner */}
        <div className="praise-anim grid-stats" style={{ marginBottom: '4rem' }}>
          {stats.map((s, i) => (
            <div key={i} style={{ padding: '1.5rem', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '10px', background: 'rgba(5,8,16,0.5)', textAlign: 'center', transition: 'all 0.3s ease' }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = '#1e3a5f'; (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.08)'; (e.currentTarget as HTMLElement).style.transform = 'translateY(0)'; }}>
              <s.icon size={24} style={{ color: '#f59e0b', marginBottom: '0.75rem' }} />
              <p className="font-cinzel" style={{ fontSize: '1.4rem', color: '#fff', fontWeight: 700, marginBottom: '0.25rem' }}>{s.value}</p>
              <p className="font-inter" style={{ fontSize: '0.7rem', color: '#a0aec0', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{s.label}</p>
            </div>
          ))}
        </div>

        {/* Review Cards */}
        <div className="grid-praise">
          {reviews.map((r, i) => (
            <div key={i} className="praise-anim" style={{ padding: '2rem', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', background: 'rgba(5,8,16,0.5)', transition: 'all 0.4s ease' }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = r.color; (e.currentTarget as HTMLElement).style.transform = 'translateY(-6px)'; (e.currentTarget as HTMLElement).style.boxShadow = `0 20px 50px rgba(0,0,0,0.6)`; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.08)'; (e.currentTarget as HTMLElement).style.transform = 'translateY(0)'; (e.currentTarget as HTMLElement).style.boxShadow = 'none'; }}>
              {/* Stars + Quote */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <div style={{ display: 'flex', gap: '0.15rem' }}>
                  {Array.from({ length: r.rating }).map((_, si) => <Star key={si} size={14} style={{ color: '#f59e0b', fill: '#f59e0b' }} />)}
                  {r.rating < 5 && Array.from({ length: 5 - r.rating }).map((_, si) => <Star key={`e${si}`} size={14} style={{ color: 'rgba(255,255,255,0.15)', fill: 'rgba(255,255,255,0.15)' }} />)}
                </div>
                <Quote size={18} style={{ color: 'rgba(255,255,255,0.1)' }} />
              </div>
              {/* Text */}
              <p className="font-inter" style={{ fontSize: '0.95rem', color: '#e2e8f0', lineHeight: 1.7, fontWeight: 300, fontStyle: 'italic', marginBottom: '1.5rem' }}>&ldquo;{r.text}&rdquo;</p>
              {/* Author Row */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div style={{ width: 44, height: 44, borderRadius: '50%', background: `linear-gradient(135deg, ${r.color}, ${r.color}50)`, display: 'flex', alignItems: 'center', justifyContent: 'center', border: `2px solid ${r.color}40` }}>
                    <span className="font-cinzel" style={{ fontSize: '1rem', color: '#fff', fontWeight: 700 }}>{r.author[0]}</span>
                  </div>
                  <div>
                    <p className="font-cinzel" style={{ fontSize: '0.85rem', color: '#fff' }}>{r.author}</p>
                    <p className="font-inter" style={{ fontSize: '0.65rem', color: r.color, letterSpacing: '0.05em' }}>{r.role}</p>
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <p className="font-inter" style={{ fontSize: '0.65rem', color: '#475569', letterSpacing: '0.05em' }}>LVL {r.level}</p>
                  <p className="font-inter" style={{ fontSize: '0.6rem', color: '#334155', letterSpacing: '0.05em' }}>{r.hours}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   FOOTER — With Developers Section
   ═══════════════════════════════════════════════ */
function FooterSection() {
  const [copied, setCopied] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    gsap.from(section.querySelectorAll('.footer-anim'), { y: 60, opacity: 0, duration: 1, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: section, start: 'top 85%' } });
  }, []);

  const copyIP = useCallback(() => {
    navigator.clipboard.writeText('94.100.18.18:50187').then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000); });
  }, []);

  return (
    <footer id="join" ref={sectionRef} style={{ position: 'relative', padding: '14rem 2rem 5rem', background: '#050810', zIndex: 2, textAlign: 'center' }}>
      <div style={{ maxWidth: '650px', margin: '0 auto' }}>
        <p className="footer-anim font-cinzel" style={{ fontSize: '0.75rem', letterSpacing: '0.3em', color: '#f59e0b', textTransform: 'uppercase', marginBottom: '1.2rem' }}>BEGIN YOUR JOURNEY</p>
        <h2 className="footer-anim font-cinzel" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: '1.5rem', letterSpacing: '0.05em', textShadow: '0 0 80px rgba(30,58,95,0.5)' }}>Your Legend Awaits</h2>
        <p className="footer-anim font-inter" style={{ fontSize: '1.15rem', color: '#a0aec0', marginBottom: '2.5rem', lineHeight: 1.8, fontWeight: 300 }}>
          Server IP: <span style={{ color: '#fff', fontWeight: 500 }}>94.100.18.18:50187</span><br />Join 200+ players.
        </p>
        <button className="footer-anim font-cinzel" onClick={copyIP}
          style={{ background: copied ? '#1e3a5f' : 'transparent', color: '#fff', padding: '18px 44px', fontSize: '0.85rem', letterSpacing: '0.2em', fontWeight: 700, border: '1px solid rgba(255,255,255,0.5)', borderRadius: '2px', cursor: 'pointer', transition: 'all 0.4s ease', display: 'inline-flex', alignItems: 'center', gap: '0.75rem', marginBottom: '3.5rem', boxShadow: copied ? '0 0 40px rgba(30,58,95,0.5)' : 'none' }}
          onMouseEnter={(e) => { if (!copied) { (e.target as HTMLElement).style.background = '#ffffff'; (e.target as HTMLElement).style.color = '#050810'; } }}
          onMouseLeave={(e) => { (e.target as HTMLElement).style.background = copied ? '#1e3a5f' : 'transparent'; (e.target as HTMLElement).style.color = '#fff'; }}>
          {copied ? <Check size={18} /> : <Copy size={18} />}{copied ? 'COPIED!' : 'COPY SERVER IP'}
        </button>
        <div className="footer-anim" style={{ display: 'flex', justifyContent: 'center', gap: '2.5rem', flexWrap: 'wrap', marginBottom: '5rem' }}>
          {[
            { icon: MessageSquare, label: 'Discord', href: 'https://discord.gg/aktar', color: '#5865F2' },
            { icon: BookOpen, label: 'Rules', href: '#', color: '#fff' },
            { icon: ShoppingCart, label: 'Store', href: '#', color: '#fff' },
            { icon: Vote, label: 'Vote', href: '#', color: '#fff' },
          ].map((link, i) => (
            <a key={i} href={link.href} target={link.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer"
              style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#a0aec0', textDecoration: 'none', fontSize: '0.85rem', letterSpacing: '0.1em', textTransform: 'uppercase', fontFamily: "'Cinzel', serif", transition: 'all 0.3s ease' }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = link.color; (e.currentTarget as HTMLElement).style.transform = 'translateY(-3px)'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = '#a0aec0'; (e.currentTarget as HTMLElement).style.transform = 'translateY(0)'; }}>
              <link.icon size={18} /> {link.label}
            </a>
          ))}
        </div>
        {/* Developers */}
        <div className="footer-anim" style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '3rem', marginBottom: '3rem' }}>
          <p className="font-cinzel" style={{ fontSize: '0.75rem', letterSpacing: '0.3em', color: '#f59e0b', textTransform: 'uppercase', marginBottom: '1.5rem', textAlign: 'center' }}>Developers</p>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.6rem' }}>
            {['Mami', 'Narco', 'Ramo', 'Kayra'].map((name) => (
              <p key={name} className="font-cinzel" style={{ fontSize: '0.9rem', color: '#fff', letterSpacing: '0.15em', transition: 'all 0.3s ease', cursor: 'default' }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = '#f59e0b'; (e.currentTarget as HTMLElement).style.transform = 'translateX(5px)'; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = '#fff'; (e.currentTarget as HTMLElement).style.transform = 'translateX(0)'; }}>
                {name}
              </p>
            ))}
          </div>
        </div>

        <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '2rem' }}>
          <p className="font-inter" style={{ fontSize: '0.75rem', color: '#a0aec0', fontWeight: 300 }}>
            AKTAR C2 &copy; 2025 — The Premier Minecraft Survival Experience<br />
            <span style={{ fontSize: '0.65rem' }}>Not affiliated with Mojang Studios</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

/* ═══════════════════════════════════════════════
   MAIN APP
   ═══════════════════════════════════════════════ */
export default function App() {
  useEffect(() => {
    // Lenis smooth scroll
    let lenisInstance: any;
    const initLenis = async () => {
      try {
        const { default: Lenis } = await import('lenis');
        lenisInstance = new Lenis({ duration: 1.2, easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
        function raf(time: number) { lenisInstance.raf(time); requestAnimationFrame(raf); }
        requestAnimationFrame(raf);
        lenisInstance.on('scroll', ScrollTrigger.update);
        gsap.ticker.add((time) => { lenisInstance.raf(time * 1000); });
        gsap.ticker.lagSmoothing(0);
      } catch (e) { /* Lenis not available */ }
    };
    initLenis();

    ScrollTrigger.refresh();
    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
      if (lenisInstance) lenisInstance.destroy();
    };
  }, []);

  return (
    <ThemeContext.Provider value={{ theme: darkTheme }}>
      <div style={{ position: 'relative', minHeight: '100vh', background: '#050810', color: '#fff' }}>
        <FloatingNav />
        <div className="grain-overlay" />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <HeroSection />
          <StatusSection />
          <AIBuilderSection />
          <FeaturesSection />
          <CinematicShowcase />
          <GallerySection />
          <LeaderboardSection />
          <PraiseSection />
          <FooterSection />
        </div>
      </div>
    </ThemeContext.Provider>
  );
}