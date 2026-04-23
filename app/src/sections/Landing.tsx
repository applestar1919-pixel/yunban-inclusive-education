import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import ParticleBackground from './ParticleBackground';

interface LandingProps {
  onSelectRole: (role: 'student' | 'teacher' | 'parent') => void;
}

export default function Landing({ onSelectRole }: LandingProps) {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const btnsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.3 });
    tl.fromTo(titleRef.current, { opacity: 0, y: 40, scale: 0.95 }, { opacity: 1, y: 0, scale: 1, duration: 1, ease: 'power3.out' })
      .fromTo(subtitleRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, '-=0.5')
      .fromTo(btnsRef.current?.children || [], { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.7, stagger: 0.12, ease: 'power3.out' }, '-=0.3');
    return () => { tl.kill(); };
  }, []);

  return (
    <section id="landing" className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden">
      <ParticleBackground />
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <h1 ref={titleRef} className="text-6xl sm:text-7xl md:text-[80px] font-bold gradient-text mb-4 opacity-0 tracking-tight" style={{ lineHeight: 1.1 }}>
          云伴
        </h1>
        <p ref={subtitleRef} className="text-lg sm:text-xl md:text-2xl text-[#8B949E] mb-14 opacity-0 tracking-wide">
          每个孩子都被看见
        </p>
        <div ref={btnsRef} className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5">
          <button onClick={() => onSelectRole('student')} className="role-btn role-btn-student w-full sm:w-auto">
            <div className="relative z-10 flex items-center gap-3">
              <span className="text-2xl">🧒</span>
              <div className="text-left">
                <div className="text-white font-semibold text-base">我是学生</div>
                <div className="text-[#8B949E] text-xs mt-0.5">记录情绪 · 获取支持</div>
              </div>
            </div>
          </button>
          <button onClick={() => onSelectRole('teacher')} className="role-btn role-btn-teacher w-full sm:w-auto">
            <div className="relative z-10 flex items-center gap-3">
              <span className="text-2xl">👩‍🏫</span>
              <div className="text-left">
                <div className="text-white font-semibold text-base">我是老师</div>
                <div className="text-[#8B949E] text-xs mt-0.5">班级管理 · 确认干预</div>
              </div>
            </div>
          </button>
          <button onClick={() => onSelectRole('parent')} className="role-btn role-btn-parent w-full sm:w-auto">
            <div className="relative z-10 flex items-center gap-3">
              <span className="text-2xl">👨‍👩‍👧</span>
              <div className="text-left">
                <div className="text-white font-semibold text-base">我是家长</div>
                <div className="text-[#8B949E] text-xs mt-0.5">接收建议 · 协同守护</div>
              </div>
            </div>
          </button>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-32 z-[5] pointer-events-none" style={{ background: 'linear-gradient(to top, #0d1117 0%, transparent 100%)' }} />
    </section>
  );
}
