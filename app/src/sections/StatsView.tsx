import { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: 292, prefix: '+', suffix: '%', label: '学生情绪求助主动性提升', color: '#38BDF8' },
  { value: 61, prefix: '-', suffix: '%', label: '教师干预响应时效缩短', color: '#10B981' },
  { value: 188, prefix: '+', suffix: '%', label: '家校沟通频次增长', color: '#F59E0B' },
  { value: 39, prefix: '-', suffix: '%', label: '学生情绪问题持续率下降', color: '#A78BFA' },
];

function AnimatedNumber({ value, prefix, suffix, triggered }: { value: number; prefix: string; suffix: string; triggered: boolean }) {
  const [display, setDisplay] = useState(0);
  const numRef = useRef({ val: 0 });

  useEffect(() => {
    if (!triggered) return;
    numRef.current.val = 0;
    gsap.to(numRef.current, {
      val: value,
      duration: 2,
      ease: 'power2.out',
      onUpdate: () => setDisplay(Math.round(numRef.current.val)),
    });
  }, [triggered, value]);

  return (
    <span className="stat-number text-4xl sm:text-5xl md:text-6xl" style={{
      background: prefix === '+' 
        ? 'linear-gradient(135deg, #38BDF8, #10B981)' 
        : 'linear-gradient(135deg, #F59E0B, #EF4444)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text',
    }}>
      {prefix}{display}{suffix}
    </span>
  );
}

export default function StatsView() {
  const sectionRef = useRef<HTMLElement>(null);
  const [triggered, setTriggered] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const st = ScrollTrigger.create({
      trigger: section,
      start: 'top 70%',
      onEnter: () => setTriggered(true),
      once: true,
    });
    return () => { st.kill(); };
  }, []);

  return (
    <section ref={sectionRef} className="relative w-full py-32 px-6 md:px-12 lg:px-24" style={{ backgroundColor: '#0d1117' }}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-sm text-[#8B949E] mb-2 tracking-widest uppercase">实践成果</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">6周应用实践数据</h2>
          <p className="text-sm text-[#484F58] mt-2">1个班级 · 30余名学生 · 全纳教育场景</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {stats.map((s, i) => (
            <div key={i} className="glass-card p-6 md:p-8 text-center">
              <AnimatedNumber value={s.value} prefix={s.prefix} suffix={s.suffix} triggered={triggered} />
              <p className="text-xs md:text-sm text-[#8B949E] mt-3 leading-relaxed">{s.label}</p>
              <div className="w-8 h-0.5 mx-auto mt-4 rounded-full" style={{ background: `linear-gradient(90deg, ${s.color}, transparent)` }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
