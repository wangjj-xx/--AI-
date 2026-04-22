import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { User, UserCheck, Sparkles, Loader2, Camera } from 'lucide-react';

interface OnboardingProps {
  onComplete: (data: { height: number; weight: number; bodyType: string; gender: string }) => void;
}

export default function Onboarding({ onComplete }: OnboardingProps) {
  const [height, setHeight] = useState(168);
  const [weight, setWeight] = useState(52);
  const [bodyType, setBodyType] = useState('标准型');
  const [gender, setGender] = useState('女');
  const [isGenerating, setIsGenerating] = useState(false);
  const [hasGenerated, setHasGenerated] = useState(false);

  const handleGenerate = () => {
    setIsGenerating(true);
    // Simulate AI generation time
    setTimeout(() => {
      setIsGenerating(false);
      setHasGenerated(true);
    }, 2500);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-[#0c0c0c] text-white flex flex-col md:flex-row font-sans"
    >
      {/* Left: 3D Atelier Space (Fitting Room) */}
      <div className="w-full md:w-[50%] h-[45vh] md:h-screen sticky top-0 md:relative overflow-hidden bg-[#1a1a1a] flex-shrink-0 z-[100] shadow-2xl md:shadow-none">
        {/* Mirror & Wood Background Walls */}
        <div className="absolute inset-0 z-0">
          {/* Main Back Wall with Paneling */}
          <div className="absolute inset-0 bg-[#121212] opacity-50" />
          <div className="absolute inset-0" style={{ backgroundImage: 'linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)', backgroundSize: '15%' }} />
          
          {/* Floor: Luxury Marble/Wood Finish */}
          <div className="absolute bottom-0 w-full h-[35%] bg-[#0f0f0f] border-t border-white/5 shadow-[0_-20px_100px_rgba(0,0,0,0.8)] z-10">
             <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'linear-gradient(45deg, #000 25%, transparent 25%, transparent 75%, #000 75%, #000), linear-gradient(45deg, #000 25%, transparent 25%, transparent 75%, #000 75%, #000)', backgroundSize: '100px 100px', backgroundPosition: '0 0, 50px 50px' }} />
             <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
          </div>

          {/* Side Mirror Effects */}
          <div className="absolute left-0 top-0 w-16 h-full bg-gradient-to-r from-white/10 to-transparent blur-sm z-20" />
          <div className="absolute right-0 top-0 w-16 h-full bg-gradient-to-l from-white/10 to-transparent blur-sm z-20" />

          {/* Fitting Room Curtains (Decorative side elements) */}
          <div className="absolute left-0 top-0 w-24 md:w-32 h-full bg-[#2a1b15] shadow-2xl z-30 transform -skew-x-2 origin-top opacity-90 hidden lg:block">
            <div className="absolute inset-0" style={{ backgroundImage: 'linear-gradient(90deg, rgba(0,0,0,0.2) 0%, transparent 10%, rgba(0,0,0,0.1) 20%, transparent 30%, rgba(0,0,0,0.2) 50%, transparent 70%, rgba(0,0,0,0.1) 80%, transparent 90%, rgba(0,0,0,0.2) 100%)' }} />
          </div>
          <div className="absolute right-0 top-0 w-24 md:w-32 h-full bg-[#2a1b15] shadow-2xl z-30 transform skew-x-2 origin-top opacity-90 hidden lg:block">
            <div className="absolute inset-0" style={{ backgroundImage: 'linear-gradient(90deg, rgba(0,0,0,0.2) 0%, transparent 10%, rgba(0,0,0,0.1) 20%, transparent 30%, rgba(0,0,0,0.2) 50%, transparent 70%, rgba(0,0,0,0.1) 80%, transparent 90%, rgba(0,0,0,0.2) 100%)' }} />
          </div>
        </div>

        {/* Fitting Room Lighting (Overhead Spotlights) */}
        <div className="absolute top-0 w-full flex justify-around p-4 z-40 opacity-40">
           <div className="w-12 h-2 bg-amber-200/20 blur-xl rounded-full shadow-[0_0_100px_50px_rgba(251,191,36,0.1)]" />
           <div className="w-12 h-2 bg-amber-200/20 blur-xl rounded-full shadow-[0_0_100px_50px_rgba(251,191,36,0.1)]" />
           <div className="w-12 h-2 bg-amber-200/20 blur-xl rounded-full shadow-[0_0_100px_50px_rgba(251,191,36,0.1)]" />
        </div>

        {/* Mannequin Display Area with Podium */}
        <div className="absolute inset-0 flex items-center justify-center z-20 pt-12">
          {/* Podium Base Light */}
          <div className="absolute bottom-[28%] w-[300px] h-[60px] bg-white/5 blur-2xl rounded-[100%] scale-x-150 rotate-3" />
          <div className="absolute bottom-[32%] w-[200px] h-[20px] bg-amber-500/5 blur-xl rounded-[100%] translate-y-6" />

          <AnimatePresence mode="wait">
            {!hasGenerated ? (
              <motion.div 
                key="placeholder"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="relative h-[80%] flex items-center justify-center"
              >
                <img 
                  className="h-full w-auto object-contain brightness-75 contrast-125 mix-blend-screen opacity-60" 
                  src="https://picsum.photos/seed/basic_mannequin/800/1200" 
                  alt="Basic mannequin"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/40" />
              </motion.div>
            ) : (
              <motion.div 
                key="generated"
                initial={{ opacity: 0, scale: 1.1, filter: 'blur(10px)' }}
                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                className="relative h-[85%] flex items-center justify-center p-8"
              >
                <div className="absolute inset-0 bg-primary/5 blur-[100px] rounded-full" />
                <img 
                  className="h-full w-auto object-contain drop-shadow-[0_0_50px_rgba(255,255,255,0.2)]" 
                  src={gender === '女' ? 
                    "https://picsum.photos/seed/generated_female/800/1200" : 
                    "https://picsum.photos/seed/generated_male/800/1200"
                  }
                  alt="Generated 3D model"
                  referrerPolicy="no-referrer"
                />
                <motion.div 
                   initial={{ opacity: 0, y: 10 }}
                   animate={{ opacity: 1, y: 0 }}
                   className="absolute bottom-10 left-1/2 -translate-x-1/2 glass-card px-6 py-2 rounded-full border border-white/20 whitespace-nowrap"
                >
                   <p className="text-[10px] font-black tracking-[0.2em] uppercase text-secondary flex items-center gap-2">
                     <Sparkles className="w-3 h-3" /> 模型已生成 • 1:1 还原
                   </p>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Studio Lighting Effects */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-500/10 blur-[120px] rounded-full" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-amber-500/10 blur-[120px] rounded-full" />
        </div>

        {/* Generating Overlay */}
        <AnimatePresence>
          {isGenerating && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-50 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center"
            >
              <Loader2 className="w-12 h-12 text-secondary animate-spin mb-4" />
              <p className="font-serif italic text-xl">A.I. 正在构建您的数字轮廓...</p>
              <div className="w-48 h-1 bg-white/10 rounded-full mt-6 overflow-hidden">
                <motion.div 
                  initial={{ x: '-100%' }}
                  animate={{ x: '100%' }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                  className="w-1/2 h-full bg-secondary shadow-[0_0_15px_rgba(255,255,255,0.5)]"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Right: Interface */}
      <div className="w-full md:w-[50%] min-h-[50vh] md:min-h-screen bg-white text-primary p-8 md:p-12 lg:p-20 flex flex-col justify-center gap-6 lg:gap-10">
        <div className="space-y-2">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-[10px] font-black tracking-widest text-secondary uppercase bg-secondary-fixed px-2 py-1 rounded">Volume 01</span>
            <span className="h-[1px] w-8 bg-stone-200" />
            <span className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">Aura Modeling</span>
          </div>
          <h2 className="text-4xl lg:text-6xl font-serif font-black leading-tight">
            定义您的 <span className="italic text-secondary">数字分身</span>
          </h2>
          <p className="text-stone-500 max-w-md font-medium text-sm leading-relaxed opacity-70">
            仅需基础身体指标，我们即可在云端为您构建 1:1 的三维虚拟身形，解锁沉浸式试穿新纪元。
          </p>
        </div>

        <div className="space-y-6 lg:space-y-8 max-w-lg">
          {/* Gender */}
          <div className="space-y-3">
             <div className="flex justify-between items-center">
               <label className="text-[10px] font-black tracking-[0.2em] uppercase text-stone-400">01. 性别选择</label>
               <span className="text-[10px] font-serif italic text-primary">{gender === '女' ? 'Female' : 'Male'}</span>
             </div>
             <div className="flex gap-4">
               {['女', '男'].map(g => (
                 <button 
                   key={g} 
                   onClick={() => setGender(g)}
                   className={`flex-1 py-4 rounded-xl text-sm font-bold transition-all border-2 flex items-center justify-center gap-2 ${gender === g ? 'bg-primary text-secondary-fixed border-primary shadow-xl scale-[1.02]' : 'bg-stone-50 text-stone-400 border-stone-100 hover:border-stone-200'}`}
                 >
                   {gender === g && <UserCheck className="w-4 h-4" />}
                   {g === '女' ? '女性' : '男性'}
                 </button>
               ))}
             </div>
          </div>

          {/* Biometrics */}
          <div className="grid grid-cols-2 gap-8">
            <div className="space-y-4">
              <div className="flex justify-between items-end">
                <label className="text-[10px] font-black tracking-[0.2em] uppercase text-stone-400">02. 身高 (cm)</label>
                <span className="text-2xl font-serif font-black text-primary">{height}</span>
              </div>
              <input 
                type="range" min="140" max="210" value={height} 
                onChange={(e) => setHeight(Number(e.target.value))}
                className="w-full h-1 bg-stone-100 rounded-full appearance-none cursor-pointer accent-primary" 
              />
            </div>
            <div className="space-y-4">
              <div className="flex justify-between items-end">
                <label className="text-[10px] font-black tracking-[0.2em] uppercase text-stone-400">03. 体重 (kg)</label>
                <span className="text-2xl font-serif font-black text-primary">{weight}</span>
              </div>
              <input 
                type="range" min="35" max="150" value={weight} 
                onChange={(e) => setWeight(Number(e.target.value))}
                className="w-full h-1 bg-stone-100 rounded-full appearance-none cursor-pointer accent-primary" 
              />
            </div>
          </div>

          {/* Body Type */}
          <div className="space-y-4">
            <label className="text-[10px] font-black tracking-[0.2em] uppercase text-stone-400">04. 体型参考</label>
            <div className="flex flex-wrap gap-3">
              {['娇小型', '标准型', '匀称型', '健硕型'].map((type) => (
                <button 
                  key={type}
                  onClick={() => setBodyType(type)}
                  className={`px-5 py-2 rounded-full font-bold text-xs transition-all border-2 ${bodyType === type ? 'bg-secondary text-primary border-secondary shadow-md scale-105' : 'bg-stone-50 text-stone-400 border-stone-100 hover:border-stone-200'}`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>
          {/* Full-body Photo (Optional) */}
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <label className="text-[10px] font-black tracking-[0.2em] uppercase text-stone-400">05. 全身照上传 (可选)</label>
              <span className="text-[10px] font-serif italic text-primary opacity-50 underline cursor-pointer">跳过</span>
            </div>
            <div className="border-2 border-dashed border-stone-200 rounded-2xl p-6 flex flex-col items-center justify-center gap-3 bg-stone-50 group hover:border-secondary transition-all cursor-pointer">
              <Camera className="w-10 h-10 text-stone-300 group-hover:text-secondary transition-colors" />
              <div className="text-center">
                <p className="text-xs font-bold text-primary mb-1">点此上传或拖拽图片</p>
                <p className="text-[10px] text-stone-400 font-medium tracking-tight">AI 将根据照片更精准地生成 3D 模型</p>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row gap-4">
          {!hasGenerated ? (
            <div className="flex flex-col sm:flex-row gap-4 w-full">
              <button 
                onClick={handleGenerate}
                className="flex-1 bg-primary text-secondary-fixed px-12 py-5 rounded-2xl font-black tracking-widest hover:shadow-2xl transition-all duration-500 hover:-translate-y-1 uppercase text-base shadow-xl"
              >
                生成我的 3D 模特
              </button>
              <button 
                onClick={() => onComplete({ height, weight, bodyType, gender })}
                className="px-8 py-5 border border-stone-200 text-stone-400 rounded-2xl font-black tracking-widest uppercase text-[11px] hover:bg-stone-50 transition-all"
              >
                直接跳过
              </button>
            </div>
          ) : (
            <button 
              onClick={() => onComplete({ height, weight, bodyType, gender })}
              className="w-full md:w-auto bg-secondary text-primary px-12 py-5 rounded-2xl font-black tracking-widest hover:shadow-2xl transition-all duration-500 hover:-translate-y-1 uppercase text-base shadow-xl flex items-center justify-center gap-3 group"
            >
              下一步：会员预选 <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
            </button>
          )}
          <p className="mt-4 text-[10px] text-stone-300 font-bold uppercase tracking-widest leading-relaxed">
            * 您的身体数据将仅用于生成数字模特，受加密保护。
          </p>
        </div>
      </div>
    </motion.div>
  );
}

function ArrowRight({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
    </svg>
  );
}
