import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Heart, 
  MessageSquare, 
  Share2, 
  Bookmark, 
  PlusCircle, 
  Search, 
  ChevronRight,
  TrendingUp,
  ShoppingBag,
  ExternalLink,
  Stars,
  X,
  ArrowUpRight,
  Sparkles,
  Camera,
  Image as ImageIcon,
  Tag as TagIcon,
  Hash,
  Send,
  Save
} from 'lucide-react';

export default function CommunityScreen() {
  const [activeTab, setActiveTab] = useState<'inspiration' | 'resale'>('inspiration');
  const [selectedFeed, setSelectedFeed] = useState<any>(null);
  const [showSimilar, setShowSimilar] = useState(false);
  const [isCreatingPost, setIsCreatingPost] = useState(false);
  const [newPost, setNewPost] = useState({ title: '', content: '', tags: [] as string[] });

  const feeds = [
    { 
      id: 1, 
      user: 'Aris_Fashion', 
      avatar: 'https://picsum.photos/seed/a1/100/100', 
      img: 'https://picsum.photos/seed/c1/400/600', 
      likes: '1.2k', 
      bookmarks: '432',
      comments: '56',
      title: '静奢风：如何在都市森林保持松弛感', 
      content: '今日穿搭灵感来源于 Loro Piana 的静奢主义。亚麻与真丝的碰撞，不仅仅是材质的堆砌，更是对生活品质的一种无声表达。在繁杂的城市中，我们需要这样一套装备来维持内在的秩序与平静。',
      tags: ['#QuietLuxury', '#DailyLook', '#Minimalism'] 
    },
    { 
      id: 2, 
      user: 'VogueVibe', 
      avatar: 'https://picsum.photos/seed/a2/100/100', 
      img: 'https://picsum.photos/seed/c2/400/600', 
      likes: '840', 
      bookmarks: '128',
      comments: '34',
      title: 'Margiela 10周年珍藏款试穿报告', 
      content: '终于拿到了这件收藏级的解构西装。Margiela 的魅力在于他永远在挑战传统剪裁的边界。这件衣服的每一个线头、每一个褶皱都在讲述着关于反时尚的故事。',
      tags: ['#Margiela', '#Vibe', '#FashionArchive'] 
    },
    { id: 3, user: 'Minimalist_Lab', avatar: 'https://picsum.photos/seed/a3/100/100', img: 'https://picsum.photos/seed/c3/400/600', likes: '2.5k', bookmarks: '890', comments: '120', title: '3件单品搞定一周工作穿搭', content: '胶囊衣橱的极致实践。', tags: ['#OOTD', '#Workwear'] },
    { id: 4, user: 'FutureWear', avatar: 'https://picsum.photos/seed/a4/100/100', img: 'https://picsum.photos/seed/c4/400/600', likes: '920', bookmarks: '240', comments: '45', title: '数字时尚：实体衣橱的3D投影化', content: 'AuraCloset 给我们带来了无限可能。', tags: ['#DigitalFashion'] },
    { id: 5, user: 'StreetSoul', avatar: 'https://picsum.photos/seed/a5/100/100', img: 'https://picsum.photos/seed/c5/400/600', likes: '1.4k', bookmarks: '310', comments: '67', title: '复古运动风：让穿搭会呼吸', content: 'Vintage 的永恒力量。', tags: ['#Vintage'] },
    { id: 6, user: 'Elegant_Echo', avatar: 'https://picsum.photos/seed/a6/100/100', img: 'https://picsum.photos/seed/c6/400/600', likes: '760', bookmarks: '150', comments: '23', title: '真丝与亚麻：夏季的极简碰撞', content: '凉爽而体面。', tags: ['#SummerStyle'] },
  ];

  const resaleItems = [
    { id: 1, name: '99新 PRADA 尼龙托特包', price: '¥6,800', img: 'https://picsum.photos/seed/p1/400/400' },
    { id: 2, name: 'Acne Studios 宽腿牛仔裤 (31)', price: '¥850', img: 'https://picsum.photos/seed/p2/400/400' },
    { id: 3, name: 'CELINE 凯旋门皮带', price: '¥2,400', img: 'https://picsum.photos/seed/p3/400/400' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pb-32 px-6 pt-4 max-w-7xl mx-auto"
    >
      {/* Header - Beautified */}
      <div className="mb-12 flex flex-col md:flex-row md:items-start justify-between gap-10">
        <div className="space-y-4">
           <div className="flex items-center gap-3">
              <span className="w-1.5 h-1.5 bg-[#C5A059] rounded-full animate-pulse" />
              <span className="text-[10px] font-black tracking-[0.5em] uppercase text-stone-400">Global Fashion Hub</span>
           </div>
           <h2 className="text-5xl md:text-6xl font-serif text-primary tracking-tighter leading-tight">
              灵感<span className="italic font-light text-[#C5A059]">广场</span>
           </h2>
           <div className="flex gap-8 border-b border-stone-100">
             <button 
               onClick={() => setActiveTab('inspiration')}
               className={`pb-4 transition-all font-black text-[11px] tracking-[0.2em] uppercase flex items-center gap-2 border-b-2 ${activeTab === 'inspiration' ? 'border-primary text-primary' : 'border-transparent text-stone-400'}`}
             >
               灵感推荐 <Stars className="w-3.5 h-3.5" />
             </button>
             <button 
               onClick={() => setActiveTab('resale')}
               className={`pb-4 transition-all font-black text-[11px] tracking-[0.2em] uppercase flex items-center gap-2 border-b-2 ${activeTab === 'resale' ? 'border-primary text-primary' : 'border-transparent text-stone-400'}`}
             >
               二奢转卖 <span className="bg-[#C5A059]/10 text-[#C5A059] text-[8px] px-2 py-0.5 rounded-full">Pro Only</span>
             </button>
           </div>
        </div>

        <div className="flex bg-stone-50 border border-stone-100 p-4 rounded-[2rem] items-center gap-4 w-full md:w-96 shadow-inner focus-within:bg-white focus-within:border-[#C5A059]/30 transition-all">
          <Search className="w-5 h-5 text-stone-300" />
          <input className="bg-transparent border-none focus:ring-0 text-[13px] font-medium text-primary w-full placeholder:text-stone-300" placeholder="搜索穿搭、趋势、用户..." />
        </div>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'inspiration' ? (
          <motion.div 
            key="feed"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="columns-2 md:columns-3 lg:columns-4 gap-6 space-y-6"
          >
            {feeds.map((feed) => (
              <CommunityCard key={feed.id} feed={feed} onClick={() => setSelectedFeed(feed)} />
            ))}
          </motion.div>
        ) : (
          <motion.div 
            key="resale"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-12"
          >
             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {resaleItems.map(item => (
                  <div key={item.id} className="glass-card rounded-[2rem] overflow-hidden p-4 border border-stone-200">
                    <div className="aspect-square bg-stone-100 rounded-2xl mb-4 overflow-hidden group">
                      <img src={item.img} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
                    </div>
                    <div className="space-y-2">
                       <p className="text-sm font-bold text-primary line-clamp-1">{item.name}</p>
                       <div className="flex justify-between items-center">
                         <span className="text-xl font-serif font-black text-secondary">{item.price}</span>
                         <button className="bg-primary text-secondary-fixed text-[10px] font-bold px-4 py-2 rounded-full tracking-widest uppercase">联系卖家</button>
                       </div>
                    </div>
                  </div>
                ))}
             </div>
             
             <div className="bg-surface-container rounded-[2.5rem] p-12 text-center border-2 border-dashed border-stone-200">
                <p className="text-stone-400 font-serif italic text-lg mb-4">You have 12 items valued at ¥45,000 suitable for resale</p>
                <div className="flex justify-center flex-wrap gap-4">
                  <button className="bg-primary text-secondary-fixed px-10 py-5 rounded-2xl font-bold tracking-[0.2em] shadow-2xl flex items-center gap-2 uppercase text-sm">一键发布全网闲置</button>
                </div>
             </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Post Detail Modal */}
      <AnimatePresence>
        {selectedFeed && (
          <div className="fixed inset-0 z-[300] flex items-center justify-center p-4 md:p-10">
             <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               exit={{ opacity: 0 }}
               onClick={() => {
                 setSelectedFeed(null);
                 setShowSimilar(false);
               }}
               className="absolute inset-0 bg-black/80 backdrop-blur-md"
             />
             <motion.div 
               initial={{ scale: 0.9, opacity: 0, y: 20 }}
               animate={{ scale: 1, opacity: 1, y: 0 }}
               exit={{ scale: 0.9, opacity: 0, y: 20 }}
               className="relative w-full max-w-5xl h-full md:h-[80vh] bg-white rounded-[3rem] overflow-hidden flex flex-col md:flex-row shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)]"
             >
                <button 
                  onClick={() => {
                    setSelectedFeed(null);
                    setShowSimilar(false);
                  }}
                  className="absolute top-6 right-6 w-10 h-10 rounded-full bg-black/10 backdrop-blur-md flex items-center justify-center text-primary z-10 hover:bg-black/20 transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
                
                {/* Left: Image */}
                <div className="w-full md:w-[60%] h-[50vh] md:h-full bg-stone-100 overflow-hidden">
                   <img src={selectedFeed.img} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>

                {/* Right: Content */}
                <div className="flex-1 flex flex-col p-8 md:p-12 overflow-y-auto bg-white">
                   <div className="flex items-center gap-4 mb-8">
                      <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-[#C5A059]">
                         <img src={selectedFeed.avatar} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </div>
                      <div>
                         <h3 className="font-bold text-primary">{selectedFeed.user}</h3>
                         <p className="text-[10px] text-stone-400 font-bold uppercase tracking-tight">Verified Fashion Icon</p>
                      </div>
                      <button className="ml-auto px-6 py-2 rounded-full border border-primary text-primary text-[10px] font-black uppercase tracking-widest hover:bg-primary hover:text-white transition-all">关注</button>
                   </div>

                   <div className="space-y-6 flex-1">
                      <h2 className="text-2xl md:text-3xl font-serif font-black text-primary leading-tight">{selectedFeed.title}</h2>
                      <p className="text-stone-500 leading-relaxed text-sm">{selectedFeed.content}</p>
                      <div className="flex flex-wrap gap-2">
                        {selectedFeed.tags.map((tag: string) => (
                          <span key={tag} className="text-[11px] font-black italic text-[#C5A059] cursor-pointer hover:underline">{tag}</span>
                        ))}
                      </div>
                      
                      <div className="pt-4">
                         <button 
                           onClick={() => setShowSimilar(true)}
                           className="w-full py-4 bg-stone-50 border border-stone-200 rounded-2xl flex items-center justify-center gap-3 group hover:border-[#C5A059] transition-all"
                         >
                            <Sparkles className="w-4 h-4 text-[#C5A059] group-hover:scale-125 transition-transform" />
                            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">找同款 / 定制类似款</span>
                         </button>

                         <AnimatePresence>
                           {showSimilar && (
                             <motion.div 
                               initial={{ height: 0, opacity: 0 }}
                               animate={{ height: 'auto', opacity: 1 }}
                               className="mt-6 space-y-4 overflow-hidden"
                             >
                                <p className="text-[10px] font-black uppercase tracking-widest text-[#C5A059]">AI 匹配到的相似真品 (2)</p>
                                <div className="grid grid-cols-2 gap-4">
                                   <div className="bg-stone-50 p-3 rounded-2xl flex items-center gap-4 group cursor-pointer hover:bg-white border border-transparent hover:border-stone-100 transition-all">
                                      <div className="w-16 h-16 rounded-xl overflow-hidden bg-white shrink-0">
                                         <img src="https://picsum.photos/seed/sim1/200/200" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                                      </div>
                                      <div className="flex-1">
                                         <p className="text-[9px] font-black text-[#C5A059] uppercase">Max Mara</p>
                                         <p className="text-[11px] font-bold text-primary line-clamp-1">羊绒系带大衣</p>
                                         <p className="text-[10px] font-serif font-black text-primary mt-1">¥24,500 <ArrowUpRight className="inline w-2 h-2 text-stone-300" /></p>
                                      </div>
                                   </div>
                                   <div className="bg-stone-50 p-3 rounded-2xl flex items-center gap-4 group cursor-pointer hover:bg-white border border-transparent hover:border-stone-100 transition-all">
                                      <div className="w-16 h-16 rounded-xl overflow-hidden bg-white shrink-0">
                                         <img src="https://picsum.photos/seed/sim2/200/200" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                                      </div>
                                      <div className="flex-1">
                                         <p className="text-[9px] font-black text-[#C5A059] uppercase">Loro Piana</p>
                                         <p className="text-[11px] font-bold text-primary line-clamp-1">经典款手工束腰袍</p>
                                         <p className="text-[10px] font-serif font-black text-primary mt-1">¥38,200 <ArrowUpRight className="inline w-2 h-2 text-stone-300" /></p>
                                      </div>
                                   </div>
                                </div>
                                <div className="p-3 bg-[#C5A059]/5 rounded-2xl border border-[#C5A059]/10 text-center">
                                   <p className="text-[9px] font-bold text-[#C5A059] uppercase tracking-tighter">找不到满意的？试试 1:1 数智私人定制定制服务</p>
                                </div>
                             </motion.div>
                           )}
                         </AnimatePresence>
                      </div>

                      <div className="pt-8 border-t border-stone-100 pb-12">
                         <div className="flex items-center gap-8 mb-8">
                            <div className="flex items-center gap-2 group cursor-pointer">
                               <Heart className="w-5 h-5 text-stone-400 group-hover:text-red-500 transition-colors" />
                               <span className="text-xs font-bold text-primary">{selectedFeed.likes}</span>
                            </div>
                            <div className="flex items-center gap-2 group cursor-pointer">
                               <Bookmark className="w-5 h-5 text-stone-400 group-hover:text-[#C5A059] transition-colors" />
                               <span className="text-xs font-bold text-primary">{selectedFeed.bookmarks}</span>
                            </div>
                            <div className="flex items-center gap-2 group cursor-pointer">
                               <MessageSquare className="w-5 h-5 text-stone-400 group-hover:text-primary transition-colors" />
                               <span className="text-xs font-bold text-primary">{selectedFeed.comments}</span>
                            </div>
                            <div className="ml-auto">
                               <Share2 className="w-5 h-5 text-stone-300 hover:text-primary cursor-pointer transition-colors" />
                            </div>
                         </div>

                         <div className="space-y-4">
                            <p className="text-[10px] font-black uppercase tracking-widest text-stone-300">热门评论 (2)</p>
                            <div className="flex gap-3">
                               <div className="w-8 h-8 rounded-full bg-stone-100 shrink-0 overflow-hidden">
                                  <img src="https://picsum.photos/seed/u1/100/100" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                               </div>
                               <div className="space-y-1">
                                  <p className="text-[10px] font-bold text-primary">Lucia_Chen <span className="text-stone-300 font-normal ml-2">2小时前</span></p>
                                  <p className="text-[11px] text-stone-500 leading-snug">这件西装的版型真的太正了，草单+1！</p>
                               </div>
                            </div>
                         </div>
                      </div>
                   </div>

                   <div className="mt-8 pt-4 border-t border-stone-100">
                      <div className="bg-stone-50 rounded-2xl p-4 flex gap-4 items-center">
                         <input className="bg-transparent border-none focus:ring-0 text-xs flex-1" placeholder="留下一句赞美吧..." />
                         <button className="text-[10px] font-black uppercase tracking-widest text-[#C5A059]">发送</button>
                      </div>
                   </div>
                </div>
             </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Floating Add Button */}
      <button 
        onClick={() => setIsCreatingPost(true)}
        className="fixed right-8 bottom-32 w-16 h-16 bg-primary text-secondary-fixed rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-[400]"
      >
        <PlusCircle className="w-8 h-8" />
      </button>

      {/* Content Creation Overlay */}
      <AnimatePresence>
        {isCreatingPost && (
          <div className="fixed inset-0 z-[500] flex items-center justify-center p-4 md:p-8">
            <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               exit={{ opacity: 0 }}
               onClick={() => setIsCreatingPost(false)}
               className="absolute inset-0 bg-[#1A1A1A]/80 backdrop-blur-xl"
            />
            <motion.div 
              initial={{ scale: 0.95, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 30 }}
              className="relative w-full max-w-5xl h-[90vh] bg-white rounded-[3rem] overflow-hidden shadow-2xl flex flex-col md:flex-row"
            >
              <button 
                onClick={() => setIsCreatingPost(false)}
                className="absolute top-6 right-6 w-10 h-10 rounded-full bg-stone-100 flex items-center justify-center text-primary z-20 hover:rotate-90 transition-all duration-500"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Left: Media Area */}
              <div className="w-full md:w-[35%] bg-stone-50 p-6 md:p-10 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-stone-100 shrink-0">
                 <div className="w-40 md:w-full aspect-[3/4] bg-white rounded-3xl border-2 border-dashed border-stone-200 flex flex-col items-center justify-center group cursor-pointer hover:border-[#C5A059] transition-all overflow-hidden relative">
                    <div className="text-center group-hover:scale-110 transition-transform">
                       <ImageIcon className="w-12 h-12 text-stone-300 mb-4 mx-auto" />
                       <p className="text-[10px] font-black uppercase tracking-widest text-stone-400">点击上传穿搭图片 / 视频</p>
                       <p className="text-[8px] text-stone-300 mt-2">支持高清 JPG, PNG, MP4</p>
                    </div>
                    {/* Simulated Uploaded Image */}
                    <img src="https://picsum.photos/seed/draft/600/800" className="absolute inset-0 w-full h-full object-cover opacity-0 group-active:opacity-100 transition-opacity" />
                 </div>
                 <div className="mt-8 grid grid-cols-2 gap-4 w-full">
                    <button className="py-3 px-4 bg-white border border-stone-100 rounded-xl flex items-center justify-center gap-2 text-[9px] font-black uppercase tracking-widest text-stone-400">
                       <Camera className="w-3.5 h-3.5" /> 实时拍摄
                    </button>
                    <button className="py-3 px-4 bg-white border border-stone-100 rounded-xl flex items-center justify-center gap-2 text-[9px] font-black uppercase tracking-widest text-stone-400">
                       <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" /> 3D 模型渲染
                    </button>
                 </div>
              </div>

              {/* Right: Editor Area */}
              <div className="flex-1 p-8 md:p-12 overflow-y-auto flex flex-col">
                 <div className="mb-10">
                    <h3 className="text-3xl font-serif font-black text-primary mb-1 italic">灵感编辑</h3>
                    <p className="text-[10px] font-black text-[#C5A059] uppercase tracking-[0.2em]">Creation & Inspiration</p>
                 </div>

                 <div className="space-y-8 flex-1">
                    <div className="space-y-2">
                       <label className="text-[10px] font-black uppercase tracking-widest text-stone-300">标题 (Title)</label>
                       <input 
                         type="text" 
                         placeholder="为您的穿搭起一个迷人的标题..."
                         className="w-full bg-stone-50 border-none rounded-2xl p-5 text-lg font-serif font-bold text-primary focus:ring-1 focus:ring-[#C5A059] placeholder:text-stone-300"
                       />
                    </div>

                    <div className="space-y-2">
                       <label className="text-[10px] font-black uppercase tracking-widest text-stone-300">正文内容 (Content)</label>
                       <textarea 
                         rows={4}
                         placeholder="分享这套穿搭的灵感、材质或是背后的故事..."
                         className="w-full bg-stone-50 border-none rounded-2xl p-5 text-sm font-medium text-primary focus:ring-1 focus:ring-[#C5A059] placeholder:text-stone-300 leading-relaxed"
                       />
                    </div>

                    <div className="space-y-4">
                       <div className="flex items-center justify-between">
                         <label className="text-[10px] font-black uppercase tracking-widest text-stone-300 flex items-center gap-2">
                           <Hash className="w-3 h-3" /> 添加话题标签
                         </label>
                         <span className="text-[8px] text-stone-300">已添加 2 个</span>
                       </div>
                       <div className="flex flex-wrap gap-2">
                          {['#QuietLuxury', '#DailyLook', '#SummerStyle', '#Vintage', '#AuraCloset'].map(tag => (
                            <button key={tag} className="px-4 py-2 rounded-full bg-stone-50 text-[10px] font-bold text-stone-500 border border-transparent hover:border-[#C5A059] hover:text-[#C5A059] transition-all">
                               {tag}
                            </button>
                          ))}
                          <button className="px-4 py-2 rounded-full border border-dashed border-stone-200 text-[10px] font-bold text-stone-300 flex items-center gap-2">
                             <PlusCircle className="w-3 h-3" /> 自定义
                          </button>
                       </div>
                    </div>

                    <div className="p-6 bg-stone-50 rounded-3xl border border-stone-100 flex items-center justify-between group cursor-pointer hover:bg-white transition-all">
                       <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center">
                             <ShoppingBag className="w-5 h-5 text-[#C5A059]" />
                          </div>
                          <div>
                             <p className="text-[10px] font-black text-primary uppercase">关联我的单品</p>
                             <p className="text-[8px] text-stone-400 mt-0.5 uppercase tracking-tighter">添加品牌、材质标签，开启“找同款”功能</p>
                          </div>
                       </div>
                       <ChevronRight className="w-4 h-4 text-stone-300 group-hover:translate-x-1 transition-transform" />
                    </div>
                 </div>

                 <div className="mt-12 flex flex-col sm:flex-row gap-4">
                    <button 
                      onClick={() => setIsCreatingPost(false)}
                      className="flex-1 py-5 bg-stone-50 text-stone-400 rounded-2xl text-[11px] font-black uppercase tracking-widest hover:bg-red-50 hover:text-red-400 transition-colors flex items-center justify-center gap-3 border border-transparent hover:border-red-100"
                    >
                       <X className="w-4 h-4" /> 放弃编辑
                    </button>
                    <button 
                      onClick={() => setIsCreatingPost(false)}
                      className="flex-1 py-5 bg-stone-50 text-stone-600 rounded-2xl text-[11px] font-black uppercase tracking-widest hover:bg-stone-100 transition-colors flex items-center justify-center gap-3 border border-stone-100"
                    >
                       <Save className="w-4 h-4" /> 存为草稿
                    </button>
                    <button 
                      onClick={() => setIsCreatingPost(false)}
                      className="flex-[1.5] py-5 bg-primary text-secondary-fixed rounded-2xl text-[11px] font-black uppercase tracking-widest shadow-2xl shadow-primary/20 hover:-translate-y-0.5 transition-all flex items-center justify-center gap-3"
                    >
                       <Send className="w-4 h-4" /> 发布到社区
                    </button>
                 </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function CommunityCard({ feed, onClick }: any) {
  return (
    <div 
      onClick={onClick}
      className="break-inside-avoid glass-card rounded-2xl overflow-hidden border border-stone-200 shadow-sm hover:shadow-xl transition-all group cursor-pointer"
    >
      <div className="aspect-[3/4] overflow-hidden relative">
        <img src={feed.img} alt={feed.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" referrerPolicy="no-referrer" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>
      <div className="p-4 space-y-3">
        <p className="text-sm font-bold text-primary line-clamp-2 leading-relaxed">{feed.title}</p>
        <div className="flex flex-wrap gap-1.5">
          {feed.tags.map((t: string) => <span key={t} className="text-[9px] font-bold text-secondary-fixed bg-secondary-fixed-dim/20 px-1.5 py-0.5 rounded italic">{t}</span>)}
        </div>
        <div className="pt-2 border-t border-stone-100 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full overflow-hidden border border-primary/20">
              <img src={feed.avatar} alt={feed.user} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <span className="text-[10px] font-bold text-on-surface-variant line-clamp-1">{feed.user}</span>
          </div>
          <div className="flex items-center gap-1.5 text-stone-400">
             <Heart className="w-3.5 h-3.5 hover:fill-error hover:text-error transition-colors cursor-pointer" />
             <span className="text-[10px] font-bold">{feed.likes}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
