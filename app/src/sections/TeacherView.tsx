import { useState, useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface Seat {
  id: number;
  status: 'green' | 'yellow' | 'red';
  name: string;
}

function generateSeats(): Seat[] {
  const seats: Seat[] = [];
  const names = ['小明', '小红', '小刚', '小丽', '小华', '小军', '小芳', '小强', '小敏', '小波', '小雪', '小鹏', '小婷', '小磊', '小静', '小超', '小慧', '小涛', '小艳', '小辉', '小娟', '小勇', '小玲', '小健', '小萍', '小俊', '小霞', '小峰', '小兰', '小宇', '小洁', '小宁', '小晶', '小晨', '小雯'];
  for (let i = 0; i < 35; i++) {
    let status: 'green' | 'yellow' | 'red';
    if (i < 28) status = 'green';
    else if (i < 33) status = 'yellow';
    else status = 'red';
    seats.push({ id: i + 1, status, name: names[i] || `学生${i + 1}` });
  }
  // Shuffle
  for (let i = seats.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [seats[i], seats[j]] = [seats[j], seats[i]];
  }
  return seats;
}

const initialSuggestions = [
  {
    id: 1,
    student: '学生A',
    content: '建议安排一次一对一谈话，关注近期"不想上学"的情绪表达',
    source: '知识库-学业焦虑干预',
    actions: { confirm: false, edit: false, reject: false },
  },
  {
    id: 2,
    student: '学生B',
    content: '可引导参与小组合作活动，增强同伴归属感',
    source: '知识库-社交融入策略',
    actions: { confirm: false, edit: false, reject: false },
  },
  {
    id: 3,
    student: '学生C',
    content: '推荐深呼吸训练，建议家长在家同步引导',
    source: '知识库-情绪调节训练',
    actions: { confirm: false, edit: false, reject: false },
  },
];

const alertDetail = {
  student: '张明',
  displayName: '学生A',
  trend: '近3天情绪评分持续>7',
  keywords: '「不想上学」「没人理我」',
  suggestion: '建议立即关注，安排一对一谈话，了解是否存在同伴关系困扰。',
  similar: '参考案例：三年级学生B，经早期干预2周后改善',
};

export default function TeacherView() {
  const [seats] = useState<Seat[]>(generateSeats);
  const [selectedSeat, setSelectedSeat] = useState<Seat | null>(null);
  const [suggestions, setSuggestions] = useState(initialSuggestions);
  const sectionRef = useRef<HTMLElement>(null);

  const handleAction = (id: number, action: 'confirm' | 'edit' | 'reject') => {
    setSuggestions(prev => prev.map(s => {
      if (s.id === id) return { ...s, actions: { ...s.actions, [action]: true } };
      return s;
    }));
  };

  const handleSeatClick = (seat: Seat) => {
    if (seat.status === 'red') setSelectedSeat(seat);
  };

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const els = section.querySelectorAll('.tv-anim');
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

  const redSeats = seats.filter(s => s.status === 'red');
  const yellowSeats = seats.filter(s => s.status === 'yellow');

  return (
    <section ref={sectionRef} className="relative w-full py-24 px-6 md:px-12 lg:px-24" style={{ backgroundColor: '#0d1117' }}>
      <div className="max-w-6xl mx-auto">
        <div className="tv-anim mb-10 opacity-0">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-[#F59E0B]/10 flex items-center justify-center text-xl">👩‍🏫</div>
            <div>
              <h2 className="text-2xl font-bold text-white">教师端</h2>
              <p className="text-sm text-[#8B949E]">班级情绪热力图 · 待确认建议</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Left: Heatmap */}
          <div className="lg:col-span-3 tv-anim opacity-0">
            <div className="glass-card p-6">
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-base font-semibold text-white">班级情绪分布</h3>
                <div className="flex items-center gap-4 text-xs">
                  <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#10B981]/50" />{seats.filter(s => s.status === 'green').length}人</span>
                  <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#EAB308]/50" />{yellowSeats.length}人</span>
                  <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]/50" />{redSeats.length}人</span>
                </div>
              </div>

              <div className="grid grid-cols-7 gap-2">
                {seats.map((seat) => (
                  <button key={seat.id}
                    onClick={() => handleSeatClick(seat)}
                    className={`aspect-square rounded-lg border text-[10px] font-medium transition-all duration-200 flex items-center justify-center
                      seat-${seat.status} ${seat.status === 'red' ? 'cursor-pointer animate-pulse' : 'cursor-default'}`}
                    title={`${seat.name} (${seat.status === 'green' ? '正常' : seat.status === 'yellow' ? '关注' : '预警'})`}
                  >
                    {seat.id}
                  </button>
                ))}
              </div>

              <p className="text-[10px] text-[#484F58] mt-4 text-center">点击红色座位查看预警详情</p>
            </div>
          </div>

          {/* Right: Suggestions */}
          <div className="lg:col-span-2 tv-anim opacity-0 space-y-4">
            <h3 className="text-base font-semibold text-white">今日待确认建议</h3>
            {suggestions.map((s) => (
              <div key={s.id} className="glass-card p-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs px-2 py-0.5 rounded bg-[#F59E0B]/10 text-[#F59E0B] font-medium">{s.student}</span>
                  <span className="text-[10px] text-[#484F58]">{s.source}</span>
                </div>
                <p className="text-sm text-[#E6EDF3] mb-3 leading-relaxed">{s.content}</p>
                <div className="flex gap-2 flex-wrap">
                  <button onClick={() => handleAction(s.id, 'confirm')} className={`action-pill pill-confirm ${s.actions.confirm ? 'opacity-50' : ''}`}>
                    {s.actions.confirm ? '✓ 已确认' : '确认'}
                  </button>
                  <button onClick={() => handleAction(s.id, 'edit')} className={`action-pill pill-edit ${s.actions.edit ? 'opacity-50' : ''}`}>
                    {s.actions.edit ? '✓ 已编辑' : '编辑'}
                  </button>
                  <button onClick={() => handleAction(s.id, 'reject')} className={`action-pill pill-reject ${s.actions.reject ? 'opacity-50' : ''}`}>
                    {s.actions.reject ? '✓ 已否决' : '不适用'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Alert Modal */}
        {selectedSeat && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={() => setSelectedSeat(null)}>
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
            <div className="relative glass-card p-6 max-w-md w-full" onClick={e => e.stopPropagation()}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-[#EF4444]/15 flex items-center justify-center text-lg">⚠</div>
                <div>
                  <h4 className="text-lg font-bold text-white">高风险预警</h4>
                  <p className="text-xs text-[#EF4444]">{alertDetail.displayName}（{alertDetail.student}）</p>
                </div>
                <button onClick={() => setSelectedSeat(null)} className="ml-auto text-[#8B949E] hover:text-white cursor-pointer">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M6 6L14 14M14 6L6 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
                </button>
              </div>

              <div className="space-y-3 mb-5">
                <div className="p-3 rounded-lg bg-[#EF4444]/5 border border-[#EF4444]/10">
                  <p className="text-xs text-[#8B949E] mb-1">情绪趋势</p>
                  <p className="text-sm text-[#E6EDF3]">{alertDetail.trend}</p>
                </div>
                <div className="p-3 rounded-lg bg-[#F59E0B]/5 border border-[#F59E0B]/10">
                  <p className="text-xs text-[#8B949E] mb-1">关键词</p>
                  <p className="text-sm text-[#E6EDF3]">{alertDetail.keywords}</p>
                </div>
                <div className="p-3 rounded-lg bg-white/[0.02]">
                  <p className="text-xs text-[#8B949E] mb-1">AI建议</p>
                  <p className="text-sm text-[#E6EDF3]">{alertDetail.suggestion}</p>
                  <p className="text-[10px] text-[#484F58] mt-1">{alertDetail.similar}</p>
                </div>
              </div>

              <div className="flex gap-3">
                <button onClick={() => { setSelectedSeat(null); }} className="flex-1 glass-btn py-2.5 text-sm font-medium text-white">
                  确认干预建议
                </button>
                <button onClick={() => { setSelectedSeat(null); }} className="flex-1 py-2.5 text-sm font-medium rounded-xl border border-white/10 text-[#8B949E] hover:text-white hover:border-white/20 transition-all cursor-pointer">
                  编辑后发送
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
