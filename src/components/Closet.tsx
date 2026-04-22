import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Package, 
  ShoppingBag, 
  TrendingUp, 
  Plus, 
  Heart, 
  Download,
  ExternalLink,
  BarChart3,
  Activity,
  Calendar,
  ArrowUpRight,
  Palette,
  Sparkles,
  Camera,
  X,
  History,
  Tag,
  Hash,
  CheckCircle2,
  RefreshCcw,
  BarChart,
  Gauge,
  Bookmark
} from 'lucide-react';
import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer, 
  Radar, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  AreaChart, 
  Area,
  XAxis,
  Tooltip
} from 'recharts';

const CATEGORY_DATA = [
  { name: '上装', value: 45, color: '#1A1A1A' },
  { name: '下装', value: 30, color: '#2F2F2F' },
  { name: '配饰', value: 15, color: '#C5A059' },
  { name: '鞋子', value: 10, color: '#EAE9E4' },
];

const STYLE_PROFILE = [
  { subject: '简约', A: 120, fullMark: 150 },
  { subject: '先锋', A: 98, fullMark: 150 },
  { subject: '复古', A: 86, fullMark: 150 },
  { subject: '静奢', A: 145, fullMark: 150 },
  { subject: '街头', A: 65, fullMark: 150 },
];

const VALUE_HISTORY = [
  { month: '1月', value: 120000 },
  { month: '2月', value: 145000 },
  { month: '3月', value: 180000 },
  { month: '4月', value: 248500 },
];

export default function ClosetScreen() {
  const [activeFilter, setActiveFilter] = useState('全部收藏');
  const [showManualImport, setShowManualImport] = useState(false);
  const [importStep, setImportStep] = useState<'upload' | 'recognizing' | 'correction'>('upload');
  const [detectedData, setDetectedData] = useState({ category: '上装', material: '100% 桑蚕丝' });
  const [activeTab, setActiveTab] = useState<'inventory' | 'analysis'>('inventory');

  const startImport = () => {
    setShowManualImport(true);
    setImportStep('upload');
  };

  const handleSimulatedCapture = () => {
    setImportStep('recognizing');
    setTimeout(() => {
      setImportStep('correction');
    }, 2000);
  };

  const allItems = [
    { id: 1, title: "羊毛大衣", brand: "Lemaire", price: "¥12,800", img: "https://picsum.photos/seed/lux_coat_1/500/700", category: '上装' },
    { id: 2, title: "真丝方领衬衫", brand: "THE ROW", price: "¥8,400", img: "https://picsum.photos/seed/lux_shirt_1/500/700", category: '上装' },
    { id: 3, title: "高腰西装裤", brand: "Old Celine", price: "¥6,200", img: "https://picsum.photos/seed/lux_pants_1/500/700", category: '下装' },
    { id: 4, title: "Tabi分趾靴", brand: "Margiela", price: "¥7,800", img: "https://picsum.photos/seed/lux_boots_1/500/700", category: '鞋履' },
    { id: 5, title: "极简单肩包", brand: "Toteme", price: "¥5,500", img: "https://picsum.photos/seed/lux_bag_1/500/700", category: '饰品' },
    { id: 6, title: "羊绒围巾", brand: "Brunello Cucinelli", price: "¥4,200", img: "https://picsum.photos/seed/lux_scarf_1/500/700", category: '饰品' },
  ];

  const filteredItems = activeFilter === '全部收藏' 
    ? allItems 
    : allItems.filter(item => item.category === activeFilter);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="pt-4 pb-32 px-6 md:px-12 max-w-7xl mx-auto"
    >
      {/* Header Section - Beautified */}
      <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-12">
        <div className="space-y-4 max-w-2xl text-center md:text-left">
          <div className="flex items-center gap-4 justify-center md:justify-start">
             <div className="w-8 h-8 rounded-full bg-[#C5A059]/10 flex items-center justify-center">
                <Bookmark className="w-4 h-4 text-[#C5A059]" />
             </div>
             <span className="text-[10px] font-black tracking-[0.5em] uppercase text-stone-400">Personal Archive</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-serif text-primary leading-tight relative">
            我的<span className="italic text-[#C5A059]">数字</span>衣橱
            <motion.div 
               initial={{ width: 0 }}
               animate={{ width: '60%' }}
               className="absolute -bottom-2 left-0 h-1 bg-gradient-to-r from-[#C5A059]/40 to-transparent hidden md:block" 
            />
          </h2>
          <p className="text-on-surface-variant font-medium text-xs md:text-sm opacity-60 tracking-wide whitespace-nowrap overflow-hidden text-ellipsis">
            数字化管理单品，精准洞悉穿搭频率与风格比例。
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full md:w-auto shrink-0 justify-end">
          <button 
            onClick={startImport}
            className="h-16 px-6 sm:px-10 rounded-2xl bg-[#1A1A1A] text-[#C5A059] flex items-center gap-3 shadow-2xl hover:bg-black transition-all active:scale-95 w-full sm:min-w-[200px] justify-center border border-white/5 group"
          >
            <div className="w-8 h-8 rounded-full bg-[#C5A059]/10 flex items-center justify-center group-hover:bg-[#C5A059] group-hover:text-[#1A1A1A] transition-all">
              <Plus className="w-4 h-4" />
            </div>
            <span className="font-black text-[11px] tracking-[0.2em] uppercase whitespace-nowrap">手动导入</span>
          </button>
          
          <div className="group relative w-full sm:w-auto">
            <button className="h-16 px-6 sm:px-10 rounded-2xl glass-card flex items-center gap-3 border border-[#C5A059]/10 bg-white/60 backdrop-blur-xl hover:bg-white transition-all shadow-xl w-full sm:min-w-[200px] justify-center">
              <div className="w-8 h-8 rounded-full bg-stone-100 flex items-center justify-center">
                <Download className="w-4 h-4 text-primary" />
              </div>
              <span className="font-black text-[11px] tracking-[0.2em] uppercase whitespace-nowrap">云端导入</span>
            </button>
            <div className="absolute top-full right-0 mt-3 w-56 bg-[#1A1A1A] rounded-2xl shadow-2xl border border-white/10 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50 p-3 space-y-1">
              <ImportLink label="淘宝授权" sub="一键同步订单" />
              <ImportLink label="得物鉴别" sub="导入球衣配饰" />
              <ImportLink label="京东订单" sub="同步高价值SKU" />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Tabs - Much more prominent design */}
      <div className="mb-12 flex justify-center">
        <div className="bg-stone-100/80 p-1.5 rounded-2xl flex gap-1 shadow-inner border border-stone-200/50">
          <button 
            onClick={() => setActiveTab('inventory')}
            className={`px-8 py-4 rounded-xl text-xs font-black uppercase tracking-[0.15em] transition-all flex items-center gap-3 ${activeTab === 'inventory' ? 'bg-primary text-white shadow-xl scale-105' : 'text-stone-400 hover:text-primary hover:bg-white/50'}`}
          >
            <Package className={`w-4 h-4 ${activeTab === 'inventory' ? 'text-[#C5A059]' : ''}`} />
            衣橱藏品
          </button>
          <button 
            onClick={() => setActiveTab('analysis')}
            className={`px-8 py-4 rounded-xl text-xs font-black uppercase tracking-[0.15em] transition-all flex items-center gap-3 ${activeTab === 'analysis' ? 'bg-[#1A1A1A] text-[#C5A059] shadow-xl scale-105 border border-[#C5A059]/30' : 'text-stone-400 hover:text-primary hover:bg-white/50'}`}
          >
            <Gauge className={`w-4 h-4 ${activeTab === 'analysis' ? 'text-[#C5A059]' : ''}`} />
            智能衣橱分析
            {activeTab !== 'analysis' && <div className="w-1.5 h-1.5 rounded-full bg-[#C5A059] animate-pulse" />}
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'inventory' ? (
          <motion.div 
            key="inventory"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
          >
            {/* Closet Inventory Grid */}
            <section className="mb-32">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 mb-12">
                 <div className="space-y-1">
                   <h3 className="text-3xl font-serif text-primary">藏品详单</h3>
                   <p className="text-[10px] font-black tracking-widest text-[#C5A059] uppercase opacity-60">Inventory Collection</p>
                 </div>
                 <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-hide">
                    {[
                      { label: '全部收藏', count: 142 },
                      { label: '上装', count: 45 },
                      { label: '下装', count: 32 },
                      { label: '饰品', count: 40 },
                      { label: '鞋履', count: 25 }
                    ].map(tag => (
                      <button 
                        key={tag.label}
                        onClick={() => setActiveFilter(tag.label)}
                        className={`px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-3 whitespace-nowrap ${activeFilter === tag.label ? 'bg-[#1A1A1A] text-[#C5A059] shadow-2xl scale-105' : 'bg-white border border-stone-100 text-stone-400 hover:border-stone-300'}`}
                      >
                        {tag.label}
                        <span className={`text-[8px] opacity-40 ${activeFilter === tag.label ? 'text-[#C5A059]' : 'text-stone-300'}`}>{tag.count}</span>
                      </button>
                    ))}
                 </div>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-10">
                  {filteredItems.map(item => (
                    <ClosetCard key={item.id} {...item} />
                  ))}
                  {filteredItems.length === 0 && (
                    <div className="col-span-full py-20 text-center text-stone-300 italic font-serif">
                      此分类暂无藏品...
                    </div>
                  )}
              </div>
            </section>
          </motion.div>
        ) : (
          <motion.div 
            key="analysis"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            {/* Analytics Dashboard */}
            <section className="space-y-8 pt-4 pb-20">
              <div className="flex items-center justify-between mb-8">
                 <h3 className="text-2xl font-serif font-bold text-primary flex items-center gap-4">
                   <BarChart3 className="w-6 h-6 text-[#C5A059]" />
                   智能数据看板
                 </h3>
                 <div className="text-[10px] font-black uppercase tracking-widest text-stone-400">实时更新于: 2026.04.19</div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <MetricCard icon={Activity} label="穿搭选择倾向" value="静奢风" sub="86% 的选择偏好" trend="+4%" />
                <MetricCard icon={ShoppingBag} label="常穿单品" value="羊毛大衣" sub="出镜率: 12次/月" trend="+2" />
                <MetricCard icon={Gauge} label="CPS (单次穿着成本)" value="¥32.5" sub="通过频繁穿着摊薄成本" trend="-15%" />
                <MetricCard icon={Palette} label="色系偏好" value="大地色" sub="占比 64% 的色彩库" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <MetricCard icon={History} label="闲置预警" value="12件" sub="超过90天未穿着" color="text-red-400" />
                <MetricCard icon={RefreshCcw} label="流转率" value="High" sub="库藏更新周期: 4.2月" />
                <MetricCard icon={BarChart} label="风格浓度" value="极简" sub="高度一致的个人美学" />
                <MetricCard icon={Sparkles} label="搭配兼容性" value="92/100" sub="单品间极易产生化学反应" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 pt-8">
                {/* Style Radar */}
                <div className="glass-card p-8 rounded-[2.5rem] border border-stone-200 min-h-[400px] flex flex-col shadow-sm">
                  <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-[#C5A059] mb-8">Style Radar Profile</h4>
                  <div className="flex-1 w-full h-full min-h-[250px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <RadarChart data={STYLE_PROFILE}>
                        <PolarGrid stroke="#EAE9E4" />
                        <PolarAngleAxis dataKey="subject" tick={{ fill: '#1A1A1A', fontSize: 10, fontWeight: 900 }} />
                        <Radar name="Aura Maven" dataKey="A" stroke="#C5A059" fill="#C5A059" fillOpacity={0.6} />
                      </RadarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* New: AI Purchase Recommendations */}
                <div className="glass-card p-8 rounded-[2.5rem] border border-secondary/20 bg-secondary/5 min-h-[400px] flex flex-col shadow-sm">
                  <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-[#1A1A1A] mb-8 flex items-center gap-2">
                    <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" /> AI 智能购买建议
                  </h4>
                  <div className="space-y-6 flex-1">
                     <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <p className="text-[11px] font-black text-primary uppercase">真丝长裙</p>
                          <span className="text-[8px] bg-white px-2 py-0.5 rounded-full border border-stone-100 font-bold">推荐理由</span>
                        </div>
                        <p className="text-[9px] text-stone-500 leading-relaxed">您的衣橱中缺少过渡季节的丝滑质感单品，这能完美平衡您现有的大衣与衬衫。</p>
                     </div>
                     <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <p className="text-[11px] font-black text-primary uppercase">复古金扣腰带</p>
                          <span className="text-[8px] bg-white px-2 py-0.5 rounded-full border border-stone-100 font-bold">推荐理由</span>
                        </div>
                        <p className="text-[9px] text-stone-500 leading-relaxed">您近期的穿搭高度集中于大地色系，金色配饰能显著提升整体的视觉层次感。</p>
                     </div>
                  </div>
                  <button className="w-full mt-6 py-4 bg-primary text-secondary-fixed rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl">
                     查看更多专属推荐
                  </button>
                </div>

                {/* Value Growth */}
                <div className="glass-card p-8 rounded-[2.5rem] border border-stone-200 min-h-[400px] flex flex-col shadow-sm">
                  <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-[#C5A059] mb-8">Asset Valuation Trend</h4>
                  <div className="flex-1 min-h-[250px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={VALUE_HISTORY}>
                        <defs>
                          <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#C5A059" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="#C5A059" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <XAxis dataKey="month" hide />
                        <Tooltip 
                          contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}
                          itemStyle={{ fontSize: '10px', fontWeight: 'bold' }}
                        />
                        <Area type="monotone" dataKey="value" stroke="#C5A059" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="pt-6 border-t border-stone-100 flex justify-between items-end">
                     <div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-stone-300">Total Asset Growth</p>
                        <p className="text-2xl font-serif font-black text-primary">¥248,500</p>
                     </div>
                     <div className="flex items-center gap-1 text-emerald-500 font-bold text-xs">
                       <ArrowUpRight className="w-3 h-3" />
                       <span>24% Annual</span>
                     </div>
                  </div>
                </div>
              </div>
            </section>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Manual Import Overlay */}
      <AnimatePresence>
        {showManualImport && (
          <div className="fixed inset-0 z-[500] flex items-center justify-center p-6 md:p-12">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowManualImport(false)}
              className="absolute inset-0 bg-[#1A1A1A]/80 backdrop-blur-xl"
            />
            <motion.div 
              initial={{ scale: 0.95, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 30 }}
              className="relative w-full max-w-4xl max-h-[90vh] bg-white rounded-[3rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] flex flex-col md:flex-row overflow-y-auto md:overflow-hidden"
            >
              <button 
                onClick={() => setShowManualImport(false)}
                className="absolute top-8 right-8 w-12 h-12 rounded-full bg-stone-100 flex items-center justify-center text-primary z-20 hover:rotate-90 transition-all duration-500"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Left: Interactive Interaction Zone */}
              <div className="w-full md:w-[45%] bg-stone-50 p-8 md:p-12 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-stone-100 shrink-0">
                {importStep === 'upload' && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center space-y-8"
                  >
                    <div 
                      onClick={handleSimulatedCapture}
                      className="w-48 h-48 rounded-[3rem] bg-white shadow-2xl flex flex-col items-center justify-center border-2 border-dashed border-[#C5A059]/30 hover:border-[#C5A059] transition-all cursor-pointer group group-active:scale-95"
                    >
                      <Camera className="w-12 h-12 text-[#C5A059] mb-4 group-hover:scale-110 transition-transform" />
                      <span className="text-[10px] font-black uppercase tracking-widest text-primary">点击拍照/上传</span>
                    </div>
                    <p className="text-[11px] text-stone-400 leading-relaxed max-w-[200px] mx-auto font-bold uppercase tracking-tighter">
                      AuraAI 将自动识别您的单品属性以完成初步建档
                    </p>
                  </motion.div>
                )}

                {importStep === 'recognizing' && (
                  <div className="text-center space-y-8">
                    <div className="relative">
                      <div className="w-48 h-48 rounded-[3rem] bg-white shadow-2xl flex items-center justify-center overflow-hidden">
                        <img 
                          src="https://picsum.photos/seed/capture/400/400" 
                          className="w-full h-full object-cover opacity-40 blur-sm scale-110" 
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                          <motion.div 
                            animate={{ rotate: 360 }}
                            transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                          >
                             <RefreshCcw className="w-8 h-8 text-[#C5A059]" />
                          </motion.div>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-2">
                       <p className="text-xl font-serif font-black text-primary italic">AI 分析中...</p>
                       <p className="text-[9px] font-black uppercase tracking-[0.2em] text-[#C5A059]">Digitalizing your asset</p>
                    </div>
                  </div>
                )}

                {importStep === 'correction' && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center space-y-6"
                  >
                    <div className="w-48 h-48 rounded-[3rem] bg-white shadow-2xl overflow-hidden border-4 border-[#C5A059]">
                       <img 
                         src="https://picsum.photos/seed/capture/400/400" 
                         className="w-full h-full object-cover" 
                         referrerPolicy="no-referrer"
                       />
                    </div>
                    <div className="flex items-center gap-2 justify-center bg-emerald-50 text-emerald-600 px-4 py-2 rounded-full">
                       <CheckCircle2 className="w-4 h-4" />
                       <span className="text-[10px] font-black uppercase tracking-widest">初步识别已完成</span>
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Right: Data Verification & Correction */}
              <div className="flex-1 p-8 md:p-12 overflow-y-auto">
                 <div className="mb-10 space-y-1">
                    <h3 className="text-2xl font-serif font-black text-primary">藏品建档</h3>
                    <p className="text-[10px] font-black text-[#C5A059] uppercase tracking-[0.2em]">Asset Validation</p>
                 </div>

                 <div className="space-y-8">
                    {/* Auto Recognition Area */}
                    <section className="space-y-4 pt-6 border-t border-stone-100">
                       <p className="text-[10px] font-black uppercase tracking-widest text-stone-300">自动识别区 (AI-Detected)</p>
                       <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                             <label className="text-[9px] font-black uppercase tracking-tighter text-stone-400">品类识别</label>
                             <select 
                               value={detectedData.category}
                               onChange={(e) => setDetectedData({...detectedData, category: e.target.value})}
                               className="w-full bg-stone-50 border-none rounded-xl p-3 text-xs font-bold text-primary focus:ring-1 focus:ring-[#C5A059]"
                             >
                                <option>上装</option>
                                <option>下装</option>
                                <option>连衣裙</option>
                                <option>外套</option>
                                <option>鞋履</option>
                                <option>饰品</option>
                             </select>
                          </div>
                          <div className="space-y-2">
                             <label className="text-[9px] font-black uppercase tracking-tighter text-stone-400">材质检测</label>
                             <div className="bg-[#C5A059]/10 border border-[#C5A059]/20 p-3 rounded-xl flex items-center justify-between">
                                <span className="text-xs font-bold text-[#C5A059] tracking-tighter">{detectedData.material}</span>
                                <Sparkles className="w-3 h-3 text-[#C5A059]" />
                             </div>
                          </div>
                       </div>
                    </section>

                    {/* Manual Correction Items */}
                    <section className="space-y-4 pt-6 border-t border-stone-100">
                       <p className="text-[10px] font-black uppercase tracking-widest text-stone-300">手动修正项 (Manual Inputs)</p>
                       <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                             <label className="text-[9px] font-black uppercase tracking-tighter text-stone-400 flex items-center gap-2">
                                <Hash className="w-3 h-3" /> 购买价格 (估算)
                             </label>
                             <input 
                               type="text" 
                               placeholder="¥ 0.00"
                               className="w-full bg-stone-50 border-none rounded-xl p-3 text-xs font-bold text-primary focus:ring-1 focus:ring-[#C5A059]" 
                             />
                          </div>
                          <div className="space-y-2">
                             <label className="text-[9px] font-black uppercase tracking-tighter text-stone-400 flex items-center gap-2">
                                <Tag className="w-3 h-3" /> 适用场景
                             </label>
                             <div className="flex flex-wrap gap-2">
                                {['通勤', '旅行', '深夜派对', '运动', '居家'].map(tag => (
                                  <button key={tag} className="px-3 py-1.5 rounded-lg bg-stone-50 text-[8px] font-black text-stone-400 uppercase tracking-tighter border border-transparent hover:border-[#C5A059] hover:text-[#C5A059] transition-all">
                                    {tag}
                                  </button>
                                ))}
                             </div>
                          </div>
                       </div>
                    </section>

                    <div className="pt-10 flex gap-4">
                       <button 
                         onClick={() => {
                           setShowManualImport(false);
                           setImportStep('upload');
                         }}
                         className="flex-1 py-4 bg-stone-50 text-stone-400 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-stone-100 transition-colors"
                       >
                         放弃退出
                       </button>
                       <button 
                         onClick={() => setImportStep('upload')}
                         className="flex-1 py-4 bg-stone-100 text-[#C5A059] rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-stone-200 transition-colors"
                       >
                         重新识别
                       </button>
                       <button 
                         onClick={() => {
                           setShowManualImport(false);
                           setImportStep('upload');
                         }}
                         className="flex-[2] py-4 bg-primary text-secondary-fixed rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-2xl shadow-primary/20 hover:-translate-y-0.5 transition-all"
                       >
                         确认加入衣橱
                       </button>
                    </div>
                 </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function ImportLink({ label, sub }: { label: string, sub: string }) {
  return (
    <button className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition-colors group text-left">
      <div>
        <p className="text-[10px] font-black text-[#C5A059] uppercase tracking-widest group-hover:translate-x-1 transition-transform">{label}</p>
        <p className="text-[8px] text-white/40 font-bold uppercase tracking-tighter mt-0.5">{sub}</p>
      </div>
      <ExternalLink className="w-3.5 h-3.5 text-white/20 group-hover:text-[#C5A059] transition-colors" />
    </button>
  );
}

function MetricCard({ icon: Icon, label, value, sub, trend, color }: any) {
  return (
    <div className="glass-card p-6 rounded-[2rem] border border-stone-200 group hover:shadow-2xl transition-all duration-500">
      <div className="flex justify-between items-start mb-6">
        <div className="w-10 h-10 rounded-xl bg-stone-50 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
           <Icon className="w-5 h-5" />
        </div>
        {trend && (
           <span className="text-[10px] font-black text-emerald-500 bg-emerald-50 px-2 py-1 rounded-lg">
             {trend}
           </span>
        )}
      </div>
      <p className="text-[10px] font-black uppercase tracking-[0.2em] text-stone-300 mb-1">{label}</p>
      <h4 className={`text-3xl font-serif font-black ${color || 'text-primary'}`}>{value}</h4>
      <p className="text-[9px] font-bold text-stone-400 mt-2 uppercase tracking-tighter">{sub}</p>
    </div>
  );
}

function ClosetCard({ title, brand, price, img }: any) {
  return (
    <div className="group space-y-4">
       <div className="aspect-[4/5.5] bg-stone-100 rounded-[2.5rem] overflow-hidden relative shadow-sm border border-stone-100">
          <img src={img} alt={title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" referrerPolicy="no-referrer" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="absolute top-5 right-5 opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0">
             <button className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-xl flex items-center justify-center text-primary shadow-xl hover:bg-white transition-colors">
                <Heart className="w-4 h-4" />
             </button>
          </div>
          <div className="absolute bottom-6 left-6 right-6 opacity-0 group-hover:opacity-100 transition-all translate-y-4 group-hover:translate-y-0">
             <button className="w-full bg-[#C5A059] text-[#1A1A1A] py-3 rounded-2xl text-[9px] font-black uppercase tracking-widest shadow-2xl">
               查看档案
             </button>
          </div>
          <div className="absolute top-5 left-5">
             <span className="bg-white/80 backdrop-blur-md px-3 py-1 rounded-full text-[7px] font-black uppercase tracking-tighter text-primary border border-white">
                {price}
             </span>
          </div>
       </div>
       <div className="px-2">
          <p className="text-[9px] font-black uppercase tracking-[0.2em] text-[#C5A059] mb-1">{brand}</p>
          <h5 className="text-sm font-bold text-primary tracking-tight leading-tight">{title}</h5>
       </div>
    </div>
  );
}
