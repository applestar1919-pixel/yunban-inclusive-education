import { useState, useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const emotions = [
  { emoji: '😊', label: '开心', value: 2 },
  { emoji: '😐', label: '平静', value: 5 },
  { emoji: '😔', label: '难过', value: 7 },
  { emoji: '😤', label: '生气', value: 8 },
  { emoji: '😰', label: '紧张', value: 7 },
];

const aiResponses: Record<string, string> = {
  '😊': '看到你今天心情不错呢！这份开心可以和谁分享一下吗？记得把美好的感受存进"快乐储蓄罐"哦~',
  '😐': '平静也是一种很好的状态。今天有什么让你觉得"还可以"的事情吗？哪怕很小的事情也值得留意。',
  '😔': '感觉到你有点低落，抱抱你。难过的时候可以试试深呼吸3次，或者画一幅画把心情释放出来。愿意说说发生了什么吗？',
  '😤': '生气是很正常的情绪，说明你在意这件事。试试"暂停法"：数到10，喝口水，然后再想想怎么表达你的想法。需要我陪你一起想办法吗？',
  '😰': '感到紧张的时候，试试把双手放在胸口，慢慢地吸气4秒、屏住4秒、呼气6秒。你已经做得很好了，相信自己。',
};

const scenes = [
  {
    id: 1,
    title: '同学不和我一起玩',
    desc: '课间你想加入同学的游戏，但他们说"人够了"。',
    choices: [
      { text: 'A. 生气质问：你们凭什么不带我！', result: '同学感到被攻击，更不愿意接纳你。', good: false },
      { text: 'B. 默默走开，心里难过', result: '错过了加入的机会，情绪更低落。', good: false },
      { text: 'C. 等一轮结束后，礼貌询问', result: '同学感受到尊重，很可能同意你加入。', good: true },
    ],
    strategy: '礼貌询问 + 等待时机',
    steps: ['深呼吸平静', '观察等待时机', '礼貌表达愿望', '接受可能的结果'],
  },
  {
    id: 2,
    title: '被同学取了外号',
    desc: '有同学给你起了你不喜欢的外号，每次见面都叫你。',
    choices: [
      { text: 'A. 假装没听见，忍在心里', result: '对方可能变本加厉，你越来越不舒服。', good: false },
      { text: 'B. 严肃地告诉对方：我不喜欢这个外号，请叫我的名字', result: '对方看到你的态度，很可能会尊重你的边界。', good: true },
      { text: 'C. 也给对方起一个外号报复', result: '矛盾升级，关系变得更差。', good: false },
    ],
    strategy: '坚定表达边界',
    steps: ['直视对方眼睛', '用平静但坚定的语气', '明确说出自己的感受', '提出替代方案'],
  },
  {
    id: 3,
    title: '小组合作时被忽略',
    desc: '小组讨论时，你提出的想法没人回应，好像大家都没听见。',
    choices: [
      { text: 'A. 大声重复一遍，让大家注意', result: '可能显得急躁，同学反而有压力。', good: false },
      { text: 'B. 再也不发言了', result: '你的好想法没被听到，自己也感到委屈。', good: false },
      { text: 'C. 轻轻拍一下旁边的同学，再说一次', result: '获得了注意力，想法被认真听取。', good: true },
    ],
    strategy: '主动获取注意力',
    steps: ['找一个合适的时机', '用身体语言示意', '清晰简洁地表达', '邀请他人回应'],
  },
];

export default function StudentView() {
  const [selectedEmotion, setSelectedEmotion] = useState<string | null>(null);
  const [expandedScene, setExpandedScene] = useState<number | null>(null);
  const [aiReply, setAiReply] = useState<string | null>(null);
  const [showAI, setShowAI] = useState(false);
  const replyRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const handleEmotion = (emoji: string) => {
    setSelectedEmotion(emoji);
    setShowAI(false);
    setAiReply(null);
    setTimeout(() => {
      setAiReply(aiResponses[emoji]);
      setShowAI(true);
      setTimeout(() => {
        if (replyRef.current) {
          gsap.fromTo(replyRef.current, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' });
        }
      }, 50);
    }, 400);
  };

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const els = section.querySelectorAll('.st-anim');
    const triggers: ScrollTrigger[] = [];
    els.forEach((el, i) => {
      const st = ScrollTrigger.create({
        trigger: el,
        start: 'top 88%',
        onEnter: () => {
          gsap.fromTo(el, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.7, delay: i * 0.1, ease: 'power3.out' });
        },
        once: true,
      });
      triggers.push(st);
    });
    return () => { triggers.forEach(st => st.kill()); };
  }, []);

  return (
    <section ref={sectionRef} className="relative w-full py-24 px-6 md:px-12 lg:px-24" style={{ backgroundColor: '#0d1117' }}>
      <div className="max-w-6xl mx-auto">
        <div className="st-anim mb-10 opacity-0">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-[#38BDF8]/10 flex items-center justify-center text-xl">🧒</div>
            <div>
              <h2 className="text-2xl font-bold text-white">学生端</h2>
              <p className="text-sm text-[#8B949E]">选择情绪，获取AI支持</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left: Emotion Selector */}
          <div className="st-anim opacity-0">
            <div className="glass-card p-6 md:p-8">
              <h3 className="text-base font-semibold text-white mb-6">今天感觉怎么样？</h3>
              <div className="flex gap-3 mb-8 flex-wrap">
                {emotions.map((e) => (
                  <button key={e.emoji} onClick={() => handleEmotion(e.emoji)}
                    className={`emotion-btn ${selectedEmotion === e.emoji ? 'active' : ''}`}
                    title={e.label}>
                    {e.emoji}
                  </button>
                ))}
              </div>

              {showAI && aiReply && (
                <div ref={replyRef} className="glass-card p-5 opacity-0" style={{ borderColor: 'rgba(56,189,248,0.15)' }}>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#38BDF8] to-[#10B981] flex items-center justify-center flex-shrink-0 text-xs">☁</div>
                    <div>
                      <p className="text-sm text-[#E6EDF3] leading-relaxed">{aiReply}</p>
                      <p className="text-[10px] text-[#484F58] mt-2 flex items-center gap-1">
                        <span>🤖</span> AI生成
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {!selectedEmotion && (
                <div className="text-center py-8 text-[#484F58] text-sm">
                  点击上方表情，获取云伴的回应
                </div>
              )}
            </div>
          </div>

          {/* Right: Scene Cards */}
          <div className="st-anim opacity-0 space-y-4">
            <h3 className="text-base font-semibold text-white mb-4">社交情景训练</h3>
            {scenes.map((scene) => (
              <div key={scene.id}
                className={`scene-card ${expandedScene === scene.id ? 'expanded' : ''}`}
                onClick={() => setExpandedScene(expandedScene === scene.id ? null : scene.id)}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-white">{scene.title}</p>
                    <p className="text-xs text-[#8B949E] mt-1">{scene.desc}</p>
                  </div>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className={`text-[#8B949E] transition-transform duration-300 ${expandedScene === scene.id ? 'rotate-180' : ''}`}>
                    <path d="M4 6L8 10L12 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>

                {expandedScene === scene.id && (
                  <div className="mt-4 pt-4 border-t border-white/5 space-y-3">
                    {scene.choices.map((c, i) => (
                      <div key={i} className={`p-3 rounded-lg text-xs ${c.good ? 'bg-[#10B981]/10 border border-[#10B981]/20' : 'bg-white/[0.02]'}`}>
                        <p className="text-[#E6EDF3] mb-1">{c.text}</p>
                        <p className={c.good ? 'text-[#10B981]' : 'text-[#8B949E]'}>{c.result}</p>
                      </div>
                    ))}
                    <div className="mt-3 p-3 rounded-lg bg-[#38BDF8]/5 border border-[#38BDF8]/15">
                      <p className="text-xs font-medium text-[#38BDF8] mb-2">💡 正向策略：{scene.strategy}</p>
                      <div className="flex flex-wrap gap-2">
                        {scene.steps.map((s, i) => (
                          <span key={i} className="text-[10px] px-2 py-1 rounded-full bg-white/5 text-[#8B949E]">{i + 1}. {s}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
