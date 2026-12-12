import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Music, BookOpen, Database, ArrowRight, ChevronRight, ChevronDown, HelpCircle, Monitor } from 'lucide-react';
import OriginStory from './OriginStory.jsx';
import CaseStudyPost from './CaseStudyPost.jsx';
import ServiceDeskSimDetails from './ServiceDeskSimDetails.jsx';
import { usePrefersReducedMotion } from '../lib/simBus';
import { playSound } from '../lib/audio';
import useIsMobile from '../hooks/useIsMobile';

/* 
  Khurram Nazir - Multi-Stage Digital Ecosystem Hub (V1.5.0 Gold Master)
  Controlled Component for App.jsx integration.
  
  Styling: 
  - Signature Gradient: Azure-Light (khurram) | White (nazir) | AmberGold (.com)
  - Layout: Optimized for Pixel 4a 5G (393px)
  - UX: Natural Scroll Guidance & Cinematic Digital Case Study
*/

// Particle Canvas Component for interactive background constellation
const ParticleCanvas = ({ isMobile }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Track mouse coordinates
    const mouse = {
      x: null,
      y: null,
      radius: isMobile ? 80 : 160,
    };

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Create particles
    const particleCount = isMobile ? 25 : 75;
    const particles = [];

    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.35;
        this.vy = (Math.random() - 0.5) * 0.35;
        this.radius = Math.random() * 1.8 + 0.8;
        // Brand aligned: azure, deep blue, white/slate
        const rand = Math.random();
        this.color = rand > 0.6 
          ? 'rgba(0, 240, 255, 0.45)' // Azure
          : rand > 0.3 
            ? 'rgba(59, 130, 246, 0.3)' // Blue
            : 'rgba(255, 255, 255, 0.2)'; // White
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        // Bounce boundaries
        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;

        // Gravitation pull towards mouse cursor
        if (mouse.x !== null && mouse.y !== null) {
          const dx = mouse.x - this.x;
          const dy = mouse.y - this.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < mouse.radius) {
            const force = (mouse.radius - dist) / mouse.radius;
            this.x += (dx / dist) * force * 0.25;
            this.y += (dy / dist) * force * 0.25;
          }
        }
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    // Main Draw loop
    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Render & connect particles
      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];
        p1.update();
        p1.draw();

        // Lines between close nodes
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 110) {
            const alpha = ((110 - dist) / 110) * 0.12;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(0, 240, 255, ${alpha})`;
            ctx.lineWidth = 0.55;
            ctx.stroke();
          }
        }

        // Connection lines to active cursor
        if (mouse.x !== null && mouse.y !== null) {
          const dx = p1.x - mouse.x;
          const dy = p1.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < mouse.radius) {
            const alpha = ((mouse.radius - dist) / mouse.radius) * 0.22;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(0, 240, 255, ${alpha})`;
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('resize', handleResize);
    };
  }, [isMobile]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none opacity-60 z-[2]"
    />
  );
};

// Portal Card Component with localized mouse-tracking gradient glows
const PortalCard = ({ card, index, isMobile, hoveredId, setHoveredId, handleAction }) => {
  const cardRef = useRef(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const rafRef = useRef(null);

  /*
    Throttled to one update per frame. Un-throttled this fires a state update per
    mousemove (60-120/s) on an element that is also framer-motion `layout`-animated,
    so every event forced a re-render plus a layout re-measure — on the splash, the
    most performance-sensitive screen on the site. Still gated on isMobile: never
    track pointer coordinates on touch (invariant §4).
  */
  const handleMouseMove = (e) => {
    if (isMobile || !cardRef.current) return;
    if (rafRef.current) return; // a frame is already pending
    const { clientX, clientY } = e;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      if (!cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      setCoords({ x: clientX - rect.left, y: clientY - rect.top });
    });
  };

  useEffect(() => () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
  }, []);

  return (
    <motion.div
      ref={cardRef}
      layout
      initial={{ y: 60, opacity: 0 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.8, 
        delay: 0.4 + index * 0.15, 
        ease: [0.16, 1, 0.3, 1],
        layout: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
      }}
      onMouseEnter={() => {
        if (!isMobile) {
          setHoveredId(card.id);
          playSound('hover');
        }
      }}
      /* handleMouseMove existed but was never wired up, so `coords` never left
         (0,0) and the spotlight gradient below was frozen in the corner. The
         handler self-gates on isMobile, per the touch-coordinate rule. */
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        if (!isMobile) setHoveredId(null);
      }}
      role="button"
      tabIndex={0}
      aria-label={`Launch ${card.title}`}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          playSound('enter');
          handleAction(card.url);
        }
      }}
      className={`relative group cursor-pointer overflow-hidden rounded-[2.5rem] border border-white/10 shadow-2xl transition-all duration-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-azure-light focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505]
        ${isMobile ? 'h-[480px] w-full' : 'h-full'}
        ${card.id === 'homelab' ? 'order-first lg:order-none' : ''}
        ${card.id === 'music' ? 'order-last' : ''}
        ${!isMobile && hoveredId === card.id ? 'flex-[2.5] border-white/40 shadow-[0_0_50px_rgba(0,240,255,0.15)]' : !isMobile && hoveredId !== null ? 'flex-1 opacity-60 grayscale-[0.3]' : !isMobile ? 'flex-[1.5]' : ''}
      `}
      onClick={() => {
        playSound('enter');
        handleAction(card.url);
      }}
    >
      {/* Background Image with Zoom and Overlay */}
      <div className="absolute inset-0 bg-cover bg-center transition-transform duration-[2s] ease-out group-hover:scale-110" style={{ backgroundImage: `url(${card.image})` }} />
      <div className={`absolute inset-0 bg-gradient-to-t ${card.color} transition-all duration-500 ${hoveredId === card.id ? 'opacity-90' : 'opacity-85'}`} />
      
      {/* Dynamic Mouse-tracking Glow */}
      {!isMobile && (
        <div 
          className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-[2]"
          style={{
            background: `radial-gradient(300px circle at ${coords.x}px ${coords.y}px, rgba(0, 240, 255, 0.12), transparent 80%)`
          }}
        />
      )}
      
      {/* Content Container */}
      <div className={`absolute inset-0 p-8 lg:p-10 flex flex-col justify-end transition-all duration-500 z-[3] ${!isMobile && hoveredId === card.id ? 'bg-black/10' : ''}`}>
         <motion.div 
          layout
          className="mb-6 w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center text-azure-light group-hover:scale-110 group-hover:bg-white/20 transition-all duration-500"
         >
           {card.icon}
         </motion.div>

         <div className="space-y-1 mb-4">
           <div className="flex items-center gap-2 flex-wrap">
             <span className="text-meta font-mono tracking-[0.3em] text-white/50 uppercase font-bold">{card.tag}</span>
             {card.id === 'servicedesk' && (
               <span className="px-2 py-0.5 rounded bg-blue-500/20 border border-blue-400/30 text-label font-mono uppercase tracking-wider text-blue-300 font-bold flex items-center gap-1">
                 <svg className="w-2.5 h-2.5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                   <path d="M12 0C5.38 0 0 5.38 0 12c0 5.58 3.82 10.28 9 11.62V15.7c-.8-.34-1.36-1.12-1.36-2.05 0-1.22 1-2.22 2.22-2.22.25 0 .48.04.7.12l2.67-3.83c-.02-.15-.04-.3-.04-.46 0-1.78 1.44-3.22 3.22-3.22s3.22 1.44 3.22 3.22c0 1.78-1.44 3.22-3.22 3.22-.26 0-.5-.04-.73-.1l-3.5 2.53c.03.17.05.34.05.52 0 .6-.2 1.15-.55 1.6l2.36 1c4.28-1.16 7.4-5.06 7.4-9.7C24 5.38 18.62 0 12 0zm5.22 6.58c0-.73.6-1.33 1.33-1.33s1.33.6 1.33 1.33c0 .73-.6 1.33-1.33 1.33s-1.33-.6-1.33-1.33zm-9.35 6.07c0-.62.5-1.12 1.12-1.12.16 0 .3.03.44.1l-1.33 1.6c-.14-.15-.23-.35-.23-.58zm1.12 2.24c-.62 0-1.12-.5-1.12-1.12 0-.08.02-.16.04-.24l1.37-1.65c.57.17.97.7 1 1.3-.02.94-.65 1.7-1.3 1.71z"/>
                 </svg>
                 Steam Wishlist
               </span>
             )}
           </div>
           <h3 className={`font-black text-white leading-none transition-all duration-500 ${!isMobile && hoveredId === card.id ? 'text-4xl' : 'text-2xl'}`}>
             {card.title}
           </h3>
           <p className="text-azure-light/80 text-xs font-mono font-bold tracking-widest uppercase">{card.tagline}</p>
         </div>

         <motion.p 
          layout
          className={`text-white/60 text-sm leading-relaxed mb-8 max-w-[320px] transition-all duration-500 
            ${isMobile ? 'opacity-100' : (hoveredId === card.id ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none')}
          `}
         >
          {card.description}
         </motion.p>

         <div 
          className="flex items-center gap-3 text-white font-bold text-sm tracking-wide group-hover:gap-4 transition-all uppercase"
         >
          <span className="relative">
            {card.id === 'homelab' ? 'Enter Dashboard' : card.id === 'origin' ? 'Explore Design' : 'Launch Site'}
            <div className="absolute -bottom-1 left-0 w-0 h-px bg-white/40 group-hover:w-full transition-all duration-500" />
          </span>
          <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
         </div>
      </div>

      {/* Edge Highlight (Premium touch) */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity z-[4]" />
    </motion.div>
  );
};

const SplashHub = ({ onDismiss }) => {
  const [stage, setStage] = useState('intro'); // 'intro', 'selection', 'origin', 'casestudy'
  const [dontShowAgain, setDontShowAgain] = useState(false);
  const isMobile = useIsMobile(1024);
  const [hasScrolled, setHasScrolled] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  const handleScroll = (e) => {
    if (e.target.scrollTop > 50 && !hasScrolled) {
      setHasScrolled(true);
    }
  };

  const portalCards = [
    {
      id: 'kb',
      title: 'Knowledge Base',
      tagline: 'Technical Archive',
      description: 'A curated repository of infrastructure deep-dives, VPS optimization guides, and DevOps best practices.',
      url: 'https://reprodev.com',
      image: '/splash/kb.webp',
      color: 'from-emerald-950/90 to-slate-900/40',
      icon: <BookOpen className="text-emerald-400" size={28} />,
      tag: 'REPRODEV'
    },
    {
      id: 'homelab',
      title: 'Homelab Dashboard',
      tagline: 'Infrastructure Viz',
      description: 'Real-time architectural showcase of a production-grade home datacenter built on Linux and GitOps.',
      url: 'homelab',
      image: '/splash/homelab.webp',
      color: 'from-amberGold-dark/90 to-orange-950/40',
      icon: <Database className="text-amberGold" size={28} />,
      tag: 'PRODUCTION / LIVE'
    },
    {
      id: 'servicedesk',
      title: 'Service Desk Sim',
      tagline: 'Operational Training',
      description: 'A dystopian corporate simulation exploring the high-stakes world of enterprise IT support and ticket resolution.',
      url: 'https://servicedesksim.com',
      image: '/splash/servicedesk.webp',
      color: 'from-violet-900/90 to-purple-950/40',
      icon: <Monitor className="text-violet-400" size={28} />,
      tag: 'GAME DEV / SIM'
    },
    {
      id: 'origin',
      title: 'The Origin Story',
      tagline: 'Architectural Design',
      description: 'A technical deep-dive into how this digital gateway was engineered through human-AI partnership.',
      url: 'origin',
      image: '/splash/origin.webp',
      color: 'from-slate-700/90 to-black/40',
      icon: <HelpCircle className="text-white" size={28} />,
      tag: 'DOCUMENTATION / AI'
    },
    {
      id: 'music',
      title: 'Music Portfolio',
      tagline: 'Sonic Landscapes',
      description: 'Original compositions and immersive digital soundscapes explore the intersection of rhythm and atmosphere.',
      url: 'https://allcloudsrun.com',
      image: '/splash/music.webp',
      color: 'from-azure-dark/90 to-blue-950/40',
      icon: <Music className="text-azure-light" size={28} />,
      tag: 'ALL CLOUDS RUN'
    }
  ];

  const [hoveredId, setHoveredId] = useState(null);

  const handleAction = (destination) => {
    // Stage-based navigation (V1.5.0)
    if (destination === 'origin') {
      setStage('origin');
      return;
    }

    if (destination === 'https://servicedesksim.com') {
      setStage('servicedesk');
      return;
    }

    // Sync persistence settings
    if (dontShowAgain) {
      localStorage.setItem('hideSplashPermanently', 'true');
    }

    // 📊 GA4 Tracking Safety Check
    if (window.gtag) {
      window.gtag('event', 'select_portal', {
        'portal_id': destination === 'homelab' ? 'homelab_dashboard' : destination,
        'event_category': 'navigation',
        'event_label': 'Splash Hub Selection',
        'is_retrospective': destination === 'origin'
      });
    }

    if (destination === 'homelab') {
      onDismiss();
    } else {
      setTimeout(() => {
        window.location.href = destination;
      }, 300);
    }
  };

  return (
    <motion.div 
      className={`fixed inset-0 z-[100] bg-[#050505] overflow-y-auto no-scrollbar scroll-smooth ${stage === 'casestudy' ? 'bg-[#0a0a0a]' : ''}`}
      onScroll={handleScroll}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: isMobile ? 0.6 : 0.8, ease: [0.16, 1, 0.3, 1] } }}
    >
      {/* Background Texture & Ambient Orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <motion.div 
          animate={reducedMotion ? false : { 
            scale: [1, 1.1, 1], 
            opacity: [0.1, 0.15, 0.1],
            x: hoveredId === 'music' ? -20 : hoveredId === 'homelab' ? 20 : 0 
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className={`absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-azure/20 rounded-full ${isMobile ? 'blur-2xl' : 'blur-[140px]'}`} 
        />
        <motion.div 
          animate={reducedMotion ? false : { 
            scale: [1, 1.2, 1], 
            opacity: [0.05, 0.08, 0.05],
            x: hoveredId === 'kb' ? -20 : hoveredId === 'origin' ? 20 : 0
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className={`absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-amberGold/10 rounded-full ${isMobile ? 'blur-2xl' : 'blur-[160px]'}`} 
        />
        
        {/* Grain Overlay (V1.5.0 Refinement) */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none grain-texture" />

        {/* Mouse-Reactive Particle Canvas Constellation (skipped on reduced motion) */}
        {(stage === 'intro' || stage === 'selection') && !reducedMotion && (
          <ParticleCanvas isMobile={isMobile} />
        )}
      </div>

      <div className="relative min-h-full flex flex-col items-center justify-center py-24 px-6 z-10 font-outfit">
        <AnimatePresence mode="wait">
          {stage === 'intro' ? (
            /* STAGE 1: BRANDING INTRO */
            <motion.div 
              key="intro"
              initial={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, scale: 1.05, filter: isMobile ? 'blur(10px)' : 'blur(20px)', transition: { duration: isMobile ? 0.4 : 0.6 } }}
              className="max-w-7xl w-full text-center px-10"
            >
              <div className="mb-8 overflow-visible">
                <motion.div
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3, duration: isMobile ? 0.6 : 0.8, ease: [0.16, 1, 0.3, 1] }}
                >
                  <span className={`text-copy md:text-sm font-mono font-bold text-azure-light tracking-[0.5em] uppercase mb-8 ${isMobile ? 'opacity-90' : 'opacity-60'} block`}>
                    Digital Presence Portal
                  </span>
                  
                  <motion.h1 
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.5, duration: isMobile ? 0.6 : 0.8 }}
                    className="text-[clamp(2.5rem,10vw,8rem)] font-black tracking-tighter leading-none mb-2"
                  >
                    <span className="bg-gradient-to-r from-azure-light via-white to-amberGold bg-clip-text text-transparent px-4 gradient-shimmer">
                      Khurram Nazir
                    </span>
                  </motion.h1>
                  
                  <p className={`${isMobile ? 'text-azure-light/90' : 'text-azure-light/40'} text-[clamp(0.85rem,1.5vw,1rem)] font-mono font-bold tracking-[0.4em] uppercase mt-6 mb-12 px-6 leading-relaxed`}>
                    IT Professional and Creative Technologist
                  </p>
                  
                  <div className="flex flex-col items-center gap-6">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => {
                        playSound('click');
                        setStage('selection');
                      }}
                      className="group relative px-10 py-5 bg-white text-slate-950 font-black uppercase tracking-widest rounded-full overflow-hidden transition-all hover:shadow-[0_0_40px_rgba(255,255,255,0.3)]"
                    >
                      <span className="relative z-10 flex items-center gap-3">
                        Enter the Ecosystem <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                      </span>
                    </motion.button>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          ) : stage === 'selection' ? (
            /* STAGE 2: PORTAL SELECTION */
            <motion.div 
              key="selection"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.4 } }}
              className="max-w-7xl w-full"
            >
              <div className="text-center mb-16 px-4">
                 <motion.h3 
                   initial={{ opacity: 0, y: 10 }}
                   animate={{ opacity: 1, y: 0 }}
                   className={`text-white font-mono tracking-[0.4em] uppercase mb-4 ${isMobile ? 'text-sm opacity-80' : 'text-xs opacity-50'}`}
                 >
                   Operational Sectors
                 </motion.h3>
                 <motion.div 
                   initial={{ width: 0 }}
                   animate={{ width: 48 }}
                   className="h-px bg-white/20 mx-auto" 
                 />
              </div>

              <div className={`flex flex-col lg:flex-row gap-6 lg:gap-4 h-auto lg:h-[600px] transition-all duration-700 ease-[0.16, 1, 0.3, 1]`}>
                {portalCards.map((card, index) => (
                  <PortalCard
                    key={card.id}
                    card={card}
                    index={index}
                    isMobile={isMobile}
                    hoveredId={hoveredId}
                    setHoveredId={setHoveredId}
                    handleAction={handleAction}
                  />
                ))}
              </div>


              {/* Interaction Footer */}
              <div className="mt-20 flex flex-col items-center gap-8">
                <div className="flex items-center gap-4 bg-white/5 px-6 py-3 rounded-2xl border border-white/10 backdrop-blur-md group hover:border-white/20 transition-all">
                  <label className="flex items-center gap-3 cursor-pointer select-none">
                    <div className="relative">
                      <input 
                        type="checkbox" 
                        className="sr-only peer"
                        checked={dontShowAgain}
                        onChange={(e) => {
                          playSound('click');
                          setDontShowAgain(e.target.checked);
                        }}
                      />
                      <div className="w-5 h-5 border border-white/30 rounded bg-black/40 peer-checked:bg-azure peer-checked:border-azure transition-all" />
                      <div className="absolute inset-0 flex items-center justify-center text-white scale-0 peer-checked:scale-100 transition-transform">
                        <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                      </div>
                    </div>
                    <span className="text-white/55 text-meta font-mono uppercase tracking-[0.2em] group-hover:text-white/70 transition-colors">Don't show this splash again</span>
                  </label>
                </div>
                
                <button 
                  onClick={() => {
                    playSound('enter');
                    handleAction('homelab');
                  }}
                  className="text-white/55 hover:text-white transition-colors text-meta font-mono uppercase tracking-[0.15em] flex items-center gap-4 group mb-20 py-3 px-4 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-azure-light"
                  aria-label="Skip Introduction"
                >
                  <div className="h-px w-8 bg-white/20 group-hover:w-12 transition-all" />
                  Skip Introduction
                  <div className="h-px w-8 bg-white/20 group-hover:w-12 transition-all" />
                </button>
              </div>
            </motion.div>
          ) : stage === 'origin' ? (
            /* STAGE 3: ORIGIN RETROSPECTIVE */
            <OriginStory key="origin-story" onBack={() => setStage('selection')} onOpenCaseStudy={() => setStage('casestudy')} />
          ) : stage === 'servicedesk' ? (
            /* STAGE 5: SERVICE DESK BLURB (V1.5.0) */
            <ServiceDeskSimDetails key="service-desk-details" onBack={() => setStage('selection')} />
          ) : (
             /* STAGE 4: DIGITAL CASE STUDY / BLOG (V1.5.0) */
            <CaseStudyPost key="case-study" onBack={() => setStage('origin')} />
          )}
        </AnimatePresence>

        {/* Natural Scroll Guidance (V1.3.8) */}
        <AnimatePresence>
          {stage === 'selection' && isMobile && !hasScrolled && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="fixed bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none z-50 px-6 py-3 rounded-full bg-black/40 backdrop-blur-md border border-white/5"
            >
              <span className="text-white/55 text-tag font-mono uppercase tracking-[0.3em] font-bold">Scroll to Explore</span>
              <motion.div
                animate={reducedMotion ? false : { y: [0, 5, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              >
                <ChevronDown size={14} className="text-azure-light" />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default SplashHub;
