import { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const messages = [
  {
    id: 1,
    time: '今天 09:30',
    from: '李老师',
    avatar: '👩‍🏫',
    title: '本周情绪观察',
    content: '孩子本周整体情绪平稳，积极参与课堂讨论。建议周末可以安排一些户外活动，帮助释放学习压力。',
    tips: ['每天睡前聊15分钟', '周末安排一次家庭运动'],
    read: false,
  },
  {
    id: 2,
    time: '昨天 16:00',
    from: '云伴AI',
    avatar: '☁',
    title: '社交技能训练反馈',
    content: '孩子完成了"同学不理我怎么办"的情景训练，选择了正确的应对策略。可以在生活中多创造类似的社交机会。',
    tips: ['鼓励孩子主动邀请同学来家里玩', '角色扮演练习礼貌表达'],
    read: true,
  },
  {
    id: 3,
    time: '3天前',
    from: '李老师',
    avatar: '👩‍🏫',
    title: '干预建议确认',
    content: '经观察，孩子在小组活动中发言较少。已安排同桌互助计划，建议家长在家也鼓励孩子表达想法。',
    tips: ['用餐时轮流分享今天的事', '耐心倾听不打断'],
    read: true,
  },
];

export default function ParentView() {
  const [expandedMsg, setExpandedMsg] = useState<number | null>(1);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const els = section.querySelectorAll('.pv-anim');
    const triggers: ScrollTrigger[] = [];
    els.forEach((el, i) => {
      const st = ScrollTrigger.create({
        trigger: el, start: 'top 88%',
        onEnter: () => { gsap.fromTo(el, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.7, delay: i * 0.1, ease: 'power3.out' }); },
        once: true,
      });
      triggers.push(st);
    });
    return () => { triggers.forEach(st => st.kill()); };
  }, []);

  return (
    <section ref={sectionRef} className="relative w-full py-24 px-6 md:px-12 lg:px-24" style={{ backgroundColor: '#0d1117' }}>
      <div className="max-w-3xl mx-auto">
        <div className="pv-anim mb-10 opacity-0">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-[#10B981]/10 flex items-center justify-center text-xl">👨‍👩‍👧</div>
            <div>
              <h2 className="text-2xl font-bold text-white">家长端</h2>
              <p className="text-sm text-[#8B949E]">接收教师建议 · 协同守护成长</p>
            </div>
          </div>
        </div>

        <div className="pv-anim opacity-0 space-y-4">
          {messages.map((msg) => (
            <div key={msg.id}
              className={`glass-card p-5 cursor-pointer transition-all ${expandedMsg === msg.id ? 'border-[#10B981]/20' : ''}`}
              onClick={() => setExpandedMsg(expandedMsg === msg.id ? null : msg.id)}>
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center text-base flex-shrink-0">{msg.avatar}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-medium text-white">{msg.title}</span>
                    {!msg.read && <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8]" />}
                    <span className="text-[10px] text-[#484F58] ml-auto flex-shrink-0">{msg.time}</span>
                  </div>
                  <p className="text-xs text-[#8B949E]">来自 {msg.from}</p>

                  {expandedMsg === msg.id && (
                    <div className="mt-4 pt-4 border-t border-white/5">
                      <p className="text-sm text-[#E6EDF3] leading-relaxed mb-4">{msg.content}</p>
                      <div className="space-y-2">
                        <p className="text-xs font-medium text-[#10B981]">💡 家庭支持建议</p>
                        {msg.tips.map((tip, i) => (
                          <div key={i} className="flex items-start gap-2 text-xs text-[#8B949E]">
                            <span className="text-[#10B981] mt-0.5">✓</span>
                            <span>{tip}</span>
                          </div>
                        ))}
                      </div>
                      <div className="flex gap-2 mt-5">
                        <button className="action-pill pill-confirm text-xs">已了解</button>
                        <button className="action-pill pill-edit text-xs">反馈执行情况</button>
                      </div>
                    </div>
                  )}
                </div>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className={`text-[#484F58] flex-shrink-0 mt-1 transition-transform ${expandedMsg === msg.id ? 'rotate-180' : ''}`}>
                  <path d="M3 5L7 9L11 5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
