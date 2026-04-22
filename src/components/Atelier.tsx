import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Shirt, 
  RefreshCw, 
  Heart, 
  ThumbsUp, 
  ThumbsDown, 
  MapPin, 
  CloudSun, 
  Calendar,
  Sparkles,
  ArrowRight,
  ShoppingBag,
  Check,
  ChevronLeft,
  ChevronRight,
  Palette,
  Watch,
  Footprints,
  CloudLightning,
  Sun,
  Layers,
  Award,
  ThermometerSnowflake,
  Wind,
  Tag,
  Wand2,
  X,
  SendHorizontal
} from 'lucide-react';

export default function Atelier() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [viewDate, setViewDate] = useState('今天');
  const [recommendationIndex, setRecommendationIndex] = useState(0);

  const categories = [
    { id: 'tops', label: '上装', icon: Shirt },
    { id: 'pants', label: '下装', icon: Footprints },
    { id: 'acc', label: '饰品', icon: Watch },
    { id: 'shoes', label: '鞋子', icon: Footprints },
  ];

  const days = [
    { day: '昨天', date: '4/18', weather: CloudSun, temp: '19°' },
    { day: '今天', date: '4/19', weather: Sun, temp: '22°' },
    { day: '明天', date: '4/20', weather: CloudSun, temp: '20°' },
    { day: '周二', date: '4/21', weather: CloudLightning, temp: '18°' },
    { day: '周三', date: '4/22', weather: Sun, temp: '24°' },
  ];

  const recommendations = [
    {
      title: '法式静奢风',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCmL6hfsdrXVZgTl9ewW9tp7lRG35ZSwK12VqAW7c2cKGtZbIsrqDQ67sMSQX5A9hl9xnnjsvMX8a5U4U-oAy7YTSN9vgb8sPj-iplC6rqbLdx2022C1Jykpin0ImJ2NFackT9dUjn-4n1sa1V-ftiEtSw2UUki021xjhT6kd1WT0_tQeesL_tRRrMcjz2keAJR52-hNNL7bYzyGLuZGY3P6cF53Imkm9YsFhIEUKTamC385tU__KpNUSA_e1eFC3QbLYBGbKSUpv8b',
      reason: '今日气温舒适，您的“静奢”投资偏好建议选择透气感棉麻。',
    },
    {
      title: '都会干练感',
      image: 'https://picsum.photos/seed/fashion_outfit_2/600/800',
      reason: '适合商务洽谈，轻量西装剪裁能凸显您的职业气场。',
    },
    {
      title: '假日慵懒度',
      image: 'https://picsum.photos/seed/fashion_outfit_3/600/800',
      reason: '天气多云转晴，推荐丝绸质地上装搭配阔腿裤。',
    }
  ];

  const mockItems = [
    { id: 1, material: '100% 桑蚕丝', brand: 'Loro Piana', season: '春/夏', icon: Wind },
    { id: 2, material: '精梳羊绒', brand: 'Brunello Cucinelli', season: '秋/冬', icon: ThermometerSnowflake },
    { id: 3, material: '埃及长绒棉', brand: 'Zegna', season: '全季', icon: Layers },
    { id: 4, material: '亚麻混纺', brand: 'Ralph Lauren', season: '夏季', icon: Sun },
    { id: 5, material: '真皮材质', brand: 'Hermès', season: '全季', icon: Award },
    { id: 6, material: '高科技面料', brand: 'Prada', season: '全季', icon: Sparkles },
  ];

  const handleShuffle = () => {
    setRecommendationIndex((prev) => (prev + 1) % recommendations.length);
  };

  const currentDay = days.find(d => d.day === viewDate) || days[0];

  return (
    <div className="fixed inset-0 bg-[#FAF9F6] text-[#1A1A1A] font-sans flex flex-col overflow-hidden">
      {/* 1. Base Layer: 3D Fitting Room Environment */}
      <div className="absolute inset-0 z-0 bg-[#FDFCFB] overflow-hidden">
        {/* The 3D Room Construction */}
        <div className="absolute inset-0 flex items-center justify-center">
          {/* Back Wall */}
          <div className="absolute inset-0 bg-[#F5F4F0]" />
          
          {/* Side Walls (Perspective) */}
          <div className="absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-[#EAE9E4] to-transparent opacity-50 origin-left skew-y-3" />
          <div className="absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-[#EAE9E4] to-transparent opacity-50 origin-right -skew-y-3" />
          
          {/* Floor (Perspective) */}
          <div className="absolute bottom-0 inset-x-0 h-[40%] bg-[#E2E1DB] origin-bottom -skew-x-1 border-t border-white/40 shadow-inner" />
          
          {/* Ceiling/Glow light */}
          <div className="absolute top-0 inset-x-0 h-48 bg-gradient-to-b from-white via-white/50 to-transparent z-10" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-1 bg-[#C5A059]/20 blur-xl" />
        </div>

        {/* Weather Bar - Floating in space */}
        <div className="absolute top-18 left-1/2 -translate-x-1/2 z-20 w-auto">
           <div className="flex items-center gap-3 px-5 py-2 bg-white/60 backdrop-blur-3xl border border-white/80 rounded-full shadow-xl">
              <div className="flex items-center gap-3">
                 {days.map((d, i) => (
                    <button 
                      key={d.date}
                      onClick={() => setViewDate(d.day)}
                      className={`text-[8px] font-black uppercase tracking-tighter transition-all px-2.5 py-1 rounded-md ${viewDate === d.day ? 'bg-[#1A1A1A] text-[#C5A059]' : 'text-stone-400 hover:text-stone-600'}`}
                    >
                      {d.day}
                    </button>
                 ))}
              </div>
              <div className="h-3 w-[1px] bg-[#1A1A1A]/10" />
              <div className="flex items-center gap-2">
                 <currentDay.weather className="w-4 h-4 text-[#C5A059]" />
                 <span className="text-sm font-serif italic font-bold text-[#1A1A1A]">{currentDay.temp}</span>
              </div>
           </div>
        </div>
        
        {/* Model Positioning - 3D Mannequin in Fitting Room */}
        <div className="absolute inset-0 flex items-center justify-center z-10 pb-20">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "circOut" }}
            className="relative h-[65%] aspect-[1/2] flex flex-col items-center justify-end"
          >
             {/* 3D Platform/Podium Construction */}
             <div className="absolute bottom-2 w-80 h-40 bg-[#1A1A1A]/5 blur-3xl transform rotate-x-60 translate-y-8" />
             
             {/* Podium Side/Depth */}
             <div className="absolute bottom-8 w-60 h-20 bg-[#E5E4DE] rounded-[100%] transform rotate-x-60 translate-y-2 border-b-4 border-[#D8D7CF]" />
             
             {/* Podium Top Face */}
             <div className="absolute bottom-10 w-60 h-20 bg-white rounded-[100%] border border-white shadow-xl transform rotate-x-60 flex items-center justify-center overflow-hidden">
                <div className="w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(197,160,89,0.3),transparent)]" />
                <div className="absolute inset-0 bg-gradient-to-b from-white/40 to-transparent" />
             </div>
             
             {/* The 3D Mannequin - Pure minimalist 3D form, slightly raised */}
             <img 
              src="https://cloud.githubusercontent.com/assets/10183419/18258243/401c107c-7389-11e6-8c4c-357be81c6a66.png" 
              className="h-full w-auto object-contain relative z-10 grayscale-[0.2] brightness-110 drop-shadow-[0_45px_100px_rgba(0,0,0,0.15)] contrast-125 mb-10 translate-y-6"
              alt="3D Mannequin Model"
            />
          </motion.div>
        </div>

        {/* Action Buttons - Positioned between model podium and input bar, made smaller */}
        <div className="absolute bottom-[180px] left-1/2 -translate-x-1/2 flex gap-3 z-[110] w-full justify-center">
            <button className="px-6 py-2.5 rounded-full border border-stone-200 bg-white/80 backdrop-blur-2xl text-[#1A1A1A] text-[9px] font-black uppercase tracking-widest hover:bg-white transition-all active:scale-95 shadow-sm">
            不喜欢
            </button>
            <button className="px-8 py-2.5 rounded-full bg-[#1A1A1A] text-[#C5A059] text-[9px] font-black uppercase tracking-widest shadow-xl hover:bg-black transition-all active:scale-95 flex items-center gap-2">
            确认穿搭 <ArrowRight className="w-3 h-3" />
            </button>
        </div>
      </div>

      {/* 2. Side Categorical Navigation (Left Sidebar) - Aligned with model center */}
      <nav className="absolute left-2 lg:left-14 top-[44%] -translate-y-1/2 z-50 flex flex-col items-center gap-4 transition-all duration-500">
        <div className="flex flex-col gap-3 p-1.5 lg:p-2.5 bg-[#1A1A1A]/85 backdrop-blur-2xl border border-white/5 rounded-[2rem] lg:rounded-[3rem] shadow-2xl">
          {categories.map((cat) => (
             <button 
              key={cat.id} 
              onClick={() => setSelectedCategory(selectedCategory === cat.id ? null : cat.id)}
              className="flex flex-col items-center group py-0.5 lg:py-1"
            >
               <div className={`w-10 h-10 lg:w-12 lg:h-12 rounded-full flex items-center justify-center transition-all ${selectedCategory === cat.id ? 'bg-[#C5A059] text-[#1A1A1A] scale-105 shadow-lg' : 'bg-white/5 text-[#C5A059]/80 hover:bg-white/10'}`}>
                 <cat.icon className="w-4 h-4 lg:w-5 lg:h-5" />
               </div>
               <span className={`text-[6px] lg:text-[8px] font-black uppercase tracking-widest mt-1 transition-opacity ${selectedCategory === cat.id ? 'opacity-100 text-[#C5A059]' : 'opacity-30 text-white'}`}>{cat.label}</span>
             </button>
          ))}
        </div>
      </nav>

      {/* 4. Right Selection Card */}
      <aside className="absolute right-2 lg:right-6 top-[22%] z-50 w-32 md:w-48 lg:w-56 flex flex-col gap-4 transition-all duration-500">
        <div className="glass-card bg-white/30 backdrop-blur-3xl border border-white/40 p-2.5 lg:p-4 rounded-2xl lg:rounded-[2.5rem] shadow-xl space-y-3 lg:space-y-4 transition-all">
          <div className="space-y-0.5 lg:space-y-1">
            <h4 className="text-[9px] lg:text-[11px] font-black text-[#1A1A1A] tracking-[0.15em] font-serif uppercase border-b border-[#C5A059]/10 pb-1 lg:pb-1.5">今日推荐穿搭</h4>
            <p className="text-[7px] lg:text-[9px] font-serif italic text-[#C5A059] truncate">{recommendations[recommendationIndex].title}</p>
          </div>
          
          <AnimatePresence mode="wait">
            <motion.div 
              key={recommendationIndex}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="aspect-[3/4.2] bg-stone-100 rounded-lg lg:rounded-2xl overflow-hidden shadow-inner border border-white/10"
            >
               <img src={recommendations[recommendationIndex].image} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </motion.div>
          </AnimatePresence>

          <div className="grid grid-cols-2 gap-1 lg:gap-2 pt-0.5">
            <button className="bg-[#1A1A1A] text-[#C5A059] py-1.5 lg:py-2.5 rounded-md lg:rounded-xl text-[6px] lg:text-[8px] font-black uppercase tracking-widest active:scale-95 shadow-lg">试穿</button>
            <button onClick={handleShuffle} className="bg-white/40 border border-[#1A1A1A]/5 py-1.5 lg:py-2.5 rounded-md lg:rounded-xl text-[6px] lg:text-[8px] font-black uppercase tracking-widest text-[#1A1A1A] hover:bg-white/60 shadow-sm">换一套</button>
          </div>
        </div>
      </aside>

      {/* 5. Bottom Action Cluster - Mini Footer */}
      <footer className="mt-auto relative z-[100] px-6 pb-22 shrink-0 pt-0 bg-transparent mb-6 lg:mb-12 transition-all duration-500">
        <div className="max-w-md mx-auto relative">
          <div className="absolute -top-12 inset-x-0 flex justify-center opacity-0 pointer-events-none">
             <div className="w-1/2 h-px bg-gradient-to-r from-transparent via-[#C5A059] to-transparent" />
          </div>
          <div className="bg-white/10 backdrop-blur-2xl p-1.5 rounded-full border border-white/30 shadow-[0_20px_50px_rgba(0,0,0,0.1)] flex items-center group focus-within:border-[#C5A059]/40 transition-all">
            <div className="pl-5 pr-3 text-[#C5A059] opacity-60">
              <Sparkles className="w-4 h-4" />
            </div>
            <input 
               value={query}
               onChange={(e) => setQuery(e.target.value)}
               placeholder="输入穿搭需求生成搭配..."
               className="flex-1 bg-transparent border-none focus:ring-0 text-[11px] font-bold text-primary placeholder:text-stone-500"
            />
            <button className="bg-[#1A1A1A] text-[#C5A059] px-6 py-2.5 rounded-full text-[9px] font-black uppercase tracking-[0.15em] shadow-xl active:scale-95 transition-all flex items-center gap-2 group-hover:bg-black">
               生成搭配 <SendHorizontal className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </footer>

      {/* Category Horizontal Drawer - Ensure it is at the very front */}
      <AnimatePresence>
        {selectedCategory && (
          <motion.div 
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            className="fixed bottom-[110px] inset-x-4 z-[450] glass-card bg-white/90 backdrop-blur-3xl rounded-[2.5rem] p-6 shadow-2xl border border-white/50"
          >
             <div className="flex justify-between items-center mb-5">
               <div className="flex items-center gap-2">
                 <div className="w-1 h-4 bg-[#C5A059] rounded-full" />
                 <h4 className="text-[12px] font-black tracking-[0.2em] uppercase text-primary">选择{categories.find(c => c.id === selectedCategory)?.label}</h4>
               </div>
               <button 
                onClick={() => setSelectedCategory(null)}
                className="w-8 h-8 rounded-full bg-stone-100 flex items-center justify-center text-stone-400 hover:text-primary transition-colors"
               >
                 <X className="w-4 h-4" />
               </button>
             </div>
             <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x px-2">
                {mockItems.map((item) => (
                  <div key={item.id} className="w-32 shrink-0 snap-center group">
                    <div className="aspect-square bg-stone-100 rounded-2xl overflow-hidden border border-stone-200/20 active:scale-95 transition-all shadow-sm mb-2 relative">
                        <img 
                          src={`https://picsum.photos/seed/lux_fashion_${selectedCategory}${item.id}/300/300`} 
                          alt="Clothing Item" 
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute top-1.5 right-1.5 py-0.5 px-1.5 bg-white/70 backdrop-blur-md rounded-md text-[5px] font-black uppercase tracking-tighter text-[#1A1A1A] border border-white/50">
                           {item.brand}
                        </div>
                    </div>
                    <div className="space-y-2 px-1">
                       <div className="flex items-center gap-1.5 text-[6px] font-black uppercase tracking-widest text-[#1A1A1A]/80">
                          <item.icon className="w-2.5 h-2.5 text-[#C5A059]" />
                          <span>{item.material}</span>
                       </div>
                       <div className="flex items-center justify-between mb-1">
                          <div className="flex items-center gap-1 text-[5px] font-black uppercase tracking-tighter text-[#1A1A1A]/40 bg-stone-50 px-1 py-0.5 rounded border border-stone-100">
                             <Calendar className="w-2 h-2" />
                             <span>{item.season}</span>
                          </div>
                          <div className="w-3.5 h-3.5 rounded-full border border-[#C5A059]/30 bg-[#C5A059]/10 flex items-center justify-center">
                             <Check className="w-2 h-2 text-[#C5A059]" />
                          </div>
                       </div>
                       <button className="w-full py-1.5 bg-[#1A1A1A] text-[#C5A059] text-[7px] font-black uppercase tracking-[0.1em] rounded-lg shadow-md hover:bg-black active:scale-95 transition-all">
                          进行 DIY 搭配
                       </button>
                    </div>
                  </div>
                ))}
             </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
