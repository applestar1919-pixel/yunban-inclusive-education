import { useState, useCallback } from 'react';
import Landing from './sections/Landing';
import StudentView from './sections/StudentView';
import TeacherView from './sections/TeacherView';
import ParentView from './sections/ParentView';
import StatsView from './sections/StatsView';

type Role = 'landing' | 'student' | 'teacher' | 'parent';

export default function App() {
  const [role, setRole] = useState<Role>('landing');

  const handleSelectRole = useCallback((r: 'student' | 'teacher' | 'parent') => {
    setRole(r);
    setTimeout(() => {
      const el = document.getElementById('product-view');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  }, []);

  const handleBack = useCallback(() => {
    setRole('landing');
    setTimeout(() => {
      const el = document.getElementById('landing');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  }, []);

  return (
    <div className="relative min-h-screen" style={{ backgroundColor: '#0d1117' }}>
      {/* Landing Screen - always visible */}
      <Landing onSelectRole={handleSelectRole} />

      {/* Product Views */}
      {role !== 'landing' && (
        <div id="product-view">
          {/* Role Navigation Bar */}
          <div className="sticky top-0 z-40 border-b border-white/5 backdrop-blur-xl" style={{ backgroundColor: 'rgba(13,17,23,0.85)' }}>
            <div className="max-w-6xl mx-auto px-6 md:px-12 h-14 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-lg font-bold gradient-text">云伴</span>
                <span className="text-[10px] text-[#484F58] px-1.5 py-0.5 rounded bg-white/5">产品演示</span>
              </div>
              <div className="flex items-center gap-1">
                {(['student', 'teacher', 'parent'] as const).map((r) => (
                  <button
                    key={r}
                    onClick={() => setRole(r)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                      role === r
                        ? 'bg-[#38BDF8]/10 text-[#38BDF8] border border-[#38BDF8]/20'
                        : 'text-[#8B949E] hover:text-white hover:bg-white/5 border border-transparent'
                    }`}
                  >
                    {r === 'student' && '🧒 学生'}
                    {r === 'teacher' && '👩‍🏫 教师'}
                    {r === 'parent' && '👨‍👩‍👧 家长'}
                  </button>
                ))}
                <div className="w-px h-4 bg-white/10 mx-2" />
                <button onClick={handleBack} className="px-3 py-1.5 rounded-lg text-xs text-[#8B949E] hover:text-white hover:bg-white/5 transition-all cursor-pointer">
                  返回入口
                </button>
              </div>
            </div>
          </div>

          {role === 'student' && <StudentView />}
          {role === 'teacher' && <TeacherView />}
          {role === 'parent' && <ParentView />}

          <StatsView />
        </div>
      )}
    </div>
  );
}
