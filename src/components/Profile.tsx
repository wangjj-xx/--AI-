import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Heart, 
  Settings, 
  Bookmark, 
  Edit3, 
  Camera, 
  History, 
  Calendar,
  ChevronRight,
  PlusCircle,
  Image,
  MessageCircle,
  Stars,
  X,
  MapPin,
  User,
  Save,
  Send
} from 'lucide-react';

export default function ProfileScreen() {
  const [activeTab, setActiveTab] = useState<'works' | 'diary' | 'favorites' | 'history'>('works');
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [isCreatingPost, setIsCreatingPost] = useState(false);
  const [showDraftsInline, setShowDraftsInline] = useState(false);
  const [profileData, setProfileData] = useState({
    nickname: 'Aura Maven',
    bio: 'Fashion is the art of self-expression; AuraCloset is my digital canvas.',
    region: '上海 · 静安',
    gender: '女',
    avatar: 'https://picsum.photos/seed/user123/400/400'
  });

  const diaryEntries = [
    { date: '2026.04.18', mood: 'Elegant', items: 3, img: 'https://picsum.photos/seed/d1/200/300' },
    { date: '2026.04.17', mood: 'Cozy', items: 5, img: 'https://picsum.photos/seed/d2/200/300' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      className="pb-40 pt-12 px-4 md:px-6 max-w-5xl mx-auto"
    >
      {/* Profile Header - Compact Douyin Style */}
      <div className="flex items-start gap-4 md:gap-8 mb-8">
        <div className="relative shrink-0">
          <div className="w-20 h-20 md:w-28 md:h-28 rounded-full overflow-hidden border-2 border-primary p-0.5 bg-white shadow-lg relative">
            <img src={profileData.avatar} alt="Avatar" className="w-full h-full object-cover rounded-full" referrerPolicy="no-referrer" />
          </div>
          <button className="absolute bottom-0 right-0 w-7 h-7 bg-primary text-secondary-fixed rounded-full flex items-center justify-center shadow-lg border-2 border-white">
            <PlusCircle className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="flex-1 pt-1">
          <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 mb-3">
            <h1 className="text-2xl md:text-3xl font-serif font-black text-primary tracking-tight">{profileData.nickname}</h1>
            <div className="flex gap-1.5 overflow-x-auto scrollbar-hide">
              <span className="bg-[#C5A059]/10 text-[#C5A059] text-[8px] px-2 py-0.5 rounded font-black tracking-widest uppercase whitespace-nowrap">LV.5 Pro</span>
              <span className="bg-stone-100 text-stone-400 text-[8px] px-2 py-0.5 rounded font-black tracking-widest uppercase whitespace-nowrap">ID: AM-2830</span>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-4 md:gap-10 mb-4">
             <StatItem label="获赞" val="2.8k" />
             <StatItem label="粉丝" val="842" />
             <StatItem label="关注" val="1.4k" />
          </div>
        </div>
      </div>

      {/* Bio and Edit Action */}
      <div className="mb-8 space-y-4">
        <p className="text-stone-500 text-xs md:text-sm font-medium leading-relaxed max-w-2xl bg-stone-50 p-3 rounded-xl border border-stone-100">
          “{profileData.bio}”
        </p>
        
        <div className="flex flex-wrap gap-2 mb-4">
           <div className="px-2.5 py-1 bg-stone-100/50 rounded-lg text-[9px] font-bold text-stone-400 flex items-center gap-1.5">
              <MapPin className="w-3 h-3" /> {profileData.region}
           </div>
           <div className="px-2.5 py-1 bg-stone-100/50 rounded-lg text-[9px] font-bold text-stone-400 flex items-center gap-1.5">
              <User className="w-3 h-3" /> {profileData.gender}
           </div>
           <div className="px-2.5 py-1 bg-stone-100/50 rounded-lg text-[9px] font-bold text-stone-400 flex items-center gap-1.5">
              <Stars className="w-3 h-3" /> 摩羯座
           </div>
        </div>

        <div className="flex gap-2">
          <button 
            onClick={() => setIsEditingProfile(true)}
            className="flex-1 md:flex-none flex items-center justify-center gap-2 px-8 py-3 bg-stone-100 text-primary rounded-xl font-black text-[11px] tracking-widest uppercase hover:bg-stone-200 transition-all active:scale-95"
          >
            <Edit3 className="w-3.5 h-3.5" /> 编辑资料
          </button>
          <button className="flex items-center justify-center gap-2 px-4 py-3 bg-stone-100 text-primary rounded-xl transition-all active:scale-95">
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-stone-200 mb-10 gap-4 md:gap-10 overflow-x-auto scrollbar-hide shrink-0 pb-1">
        <button 
          onClick={() => setActiveTab('works')}
          className={`pb-4 border-b-2 transition-all font-bold text-xs md:text-sm tracking-widest uppercase flex items-center gap-2 whitespace-nowrap ${activeTab === 'works' ? 'border-primary text-primary' : 'border-transparent text-stone-400'}`}
        >
          <Image className="w-4 h-4" /> 穿搭作品
        </button>
        <button 
          onClick={() => setActiveTab('diary')}
          className={`pb-4 border-b-2 transition-all font-bold text-xs md:text-sm tracking-widest uppercase flex items-center gap-2 whitespace-nowrap ${activeTab === 'diary' ? 'border-primary text-primary' : 'border-transparent text-stone-400'}`}
        >
          <Calendar className="w-4 h-4" /> 穿搭日记
        </button>
        <button 
          onClick={() => setActiveTab('favorites')}
          className={`pb-4 border-b-2 transition-all font-bold text-xs md:text-sm tracking-widest uppercase flex items-center gap-2 whitespace-nowrap ${activeTab === 'favorites' ? 'border-primary text-primary' : 'border-transparent text-stone-400'}`}
        >
          <Bookmark className="w-4 h-4" /> 收藏与喜欢
        </button>
        <button 
          onClick={() => setActiveTab('history')}
          className={`pb-4 border-b-2 transition-all font-bold text-xs md:text-sm tracking-widest uppercase flex items-center gap-2 whitespace-nowrap ${activeTab === 'history' ? 'border-primary text-primary' : 'border-transparent text-stone-400'}`}
        >
          <History className="w-4 h-4" /> 历史足迹
        </button>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'works' && (
          <motion.div 
            key="works"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
             {/* Integrated Drafts Section */}
             <div className="bg-stone-50/50 rounded-3xl p-1 border border-stone-100 shadow-inner">
                <div className="flex items-center justify-between p-4">
                   <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-primary/5 flex items-center justify-center">
                         <Save className="w-5 h-5 text-[#C5A059]" />
                      </div>
                      <div>
                         <h4 className="text-sm font-black text-primary uppercase tracking-widest">我的草稿箱</h4>
                         <p className="text-[10px] text-stone-400 font-bold uppercase tracking-tighter">您有 2 个待完善的穿搭灵感</p>
                      </div>
                   </div>
                   <button 
                     onClick={() => setShowDraftsInline(!showDraftsInline)}
                     className="px-4 py-2 bg-white rounded-lg border border-stone-200 text-[10px] font-black uppercase tracking-widest text-[#1A1A1A] hover:bg-stone-50 transition-all flex items-center gap-2"
                   >
                     {showDraftsInline ? '收起草稿' : '查看草稿'} <ChevronRight className={`w-3.5 h-3.5 transition-transform ${showDraftsInline ? 'rotate-90' : ''}`} />
                   </button>
                </div>

                <AnimatePresence>
                   {showDraftsInline && (
                     <motion.div 
                       initial={{ height: 0, opacity: 0 }}
                       animate={{ height: 'auto', opacity: 1 }}
                       exit={{ height: 0, opacity: 0 }}
                       className="px-4 pb-4 overflow-hidden"
                     >
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-stone-200/50">
                           {[1, 2].map(i => (
                              <div key={i} className="bg-white rounded-2xl p-4 flex gap-4 items-center border border-stone-100 group hover:border-[#C5A059] transition-all shadow-sm">
                                 <div className="w-16 h-20 bg-stone-100 rounded-lg overflow-hidden shrink-0">
                                    <img src={`https://picsum.photos/seed/draft${i}/300/400`} className="w-full h-full object-cover grayscale opacity-60" />
                                 </div>
                                 <div className="flex-1 min-w-0">
                                    <h5 className="text-[12px] font-bold text-primary truncate">{i === 1 ? '都市简约穿搭草案' : '周末约会灵感备份'}</h5>
                                    <p className="text-[9px] text-stone-400 mb-3">最后编辑于 {i === 1 ? '2小时前' : '昨天'}</p>
                                    <button className="text-[9px] font-black uppercase tracking-widest text-[#C5A059] hover:underline">继续完善</button>
                                 </div>
                              </div>
                           ))}
                        </div>
                     </motion.div>
                   )}
                </AnimatePresence>
             </div>

             <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
                <div 
                  onClick={() => setIsCreatingPost(true)}
                  className="aspect-[3/4.5] border-2 border-dashed border-stone-200 rounded-[1.5rem] md:rounded-[2rem] flex flex-col items-center justify-center text-stone-400 group hover:border-primary transition-all cursor-pointer bg-stone-50/50 order-first"
                >
                    <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-white shadow-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <PlusCircle className="w-6 h-6 md:w-8 md:h-8 text-[#C5A059]" />
                    </div>
                    <span className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.2em]">发布新作品</span>
                </div>

                {[
                   { id: 1, title: '简约静奢风尝试', likes: '2.1k', comments: '124', favs: '432' },
                   { id: 2, title: '复古运动美学', likes: '1.5k', comments: '86', favs: '210' },
                   { id: 3, title: '都会干练日常', likes: '3.2k', comments: '245', favs: '890' }
                 ].map(work => (
                    <div key={work.id} className="aspect-[3/4.5] bg-stone-100 rounded-[1.5rem] md:rounded-[2rem] overflow-hidden relative group cursor-pointer shadow-sm border border-stone-100">
                      <img src={`https://picsum.photos/seed/work${work.id}/600/900`} alt="work" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" referrerPolicy="no-referrer" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4 md:p-6">
                         <p className="text-white text-[10px] md:text-[11px] font-black tracking-widest uppercase mb-3 md:mb-4">{work.title}</p>
                         <div className="flex gap-4">
                            <div className="flex items-center gap-1">
                               <Heart className="w-3.5 h-3.5 text-white fill-white/20" />
                               <span className="text-white text-[9px] font-black">{work.likes}</span>
                            </div>
                            <div className="flex items-center gap-1">
                               <MessageCircle className="w-3.5 h-3.5 text-white fill-white/20" />
                               <span className="text-white text-[9px] font-black">{work.comments}</span>
                            </div>
                         </div>
                      </div>
                    </div>
                 ))}
             </div>
          </motion.div>
        )}

        {activeTab === 'favorites' && (
          <motion.div 
            key="favs"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
          >
             {[
               { id: 1, likes: '1.2k', comments: '45' },
               { id: 2, likes: '840', comments: '12' },
               { id: 3, likes: '2.5k', comments: '89' },
               { id: 4, likes: '920', comments: '34' },
               { id: 5, likes: '1.4k', comments: '56' }
             ].map(fav => (
                <div key={fav.id} className="aspect-[3/4] bg-stone-100 rounded-3xl overflow-hidden relative group cursor-pointer shadow-sm">
                  <img src={`https://picsum.photos/seed/fav${fav.id}/400/600`} alt="fav" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-6">
                     <div className="flex flex-col items-center gap-1">
                        <Heart className="w-5 h-5 text-white fill-white" />
                        <span className="text-white text-[10px] font-black">{fav.likes}</span>
                     </div>
                     <div className="flex flex-col items-center gap-1">
                        <MessageCircle className="w-5 h-5 text-white fill-white" />
                        <span className="text-white text-[10px] font-black">{fav.comments}</span>
                     </div>
                  </div>
                  <div className="absolute top-4 right-4 group-hover:hidden"><Heart className="w-4 h-4 text-[#C5A059] fill-[#C5A059]" /></div>
                </div>
             ))}
             <div className="aspect-[3/4] border-2 border-dashed border-stone-200 rounded-3xl flex flex-col items-center justify-center text-stone-400 group hover:border-primary/50 transition-colors cursor-pointer">
                <PlusCircle className="w-8 h-8 mb-2 group-hover:scale-110 transition-transform" />
                <span className="text-[10px] font-bold uppercase tracking-widest">新建板块</span>
             </div>
          </motion.div>
        )}

        {activeTab === 'diary' && (
          <motion.div 
            key="diary"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
             {diaryEntries.map(entry => (
                <div key={entry.date} className="glass-card rounded-3xl p-6 flex gap-6 items-center border border-stone-200 shadow-sm hover:shadow-md transition-shadow">
                   <div className="w-24 h-32 bg-stone-100 rounded-2xl overflow-hidden shadow-sm">
                     <img src={entry.img} alt="diary" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                   </div>
                   <div className="flex-1">
                     <p className="text-xs font-serif italic text-[#C5A059] mb-1">{entry.date}</p>
                     <h4 className="font-bold text-lg text-primary mb-2">心情：{entry.mood}</h4>
                     <p className="text-xs text-on-surface-variant uppercase tracking-widest font-bold">由 {entry.items} 件单品组成</p>
                   </div>
                   <button className="p-3 bg-surface-container rounded-2xl text-primary hover:bg-primary hover:text-white transition-colors">
                     <ChevronRight className="w-5 h-5" />
                   </button>
                </div>
             ))}
             <button className="w-full py-8 border-2 border-dashed border-stone-200 rounded-3xl flex items-center justify-center gap-3 text-stone-400 hover:text-primary hover:border-primary/50 transition-all">
                <History className="w-5 h-5" />
                <span className="text-sm font-bold tracking-widest uppercase">回顾去年的今天</span>
             </button>
          </motion.div>
        )}

        {activeTab === 'history' && (
          <motion.div 
            key="history"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {[1,2,3,4].map(i => (
              <div key={i} className="flex gap-4 p-4 border border-stone-100 rounded-2xl hover:bg-stone-50 transition-colors">
                <div className="w-20 h-20 rounded-xl bg-stone-100 overflow-hidden flex-shrink-0">
                  <img src={`https://picsum.photos/seed/hist${i}/200/200`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div className="flex flex-col justify-center">
                  <p className="text-[10px] font-black text-[#C5A059] uppercase tracking-widest">{i === 1 ? '刚刚' : `${i*2} 小时前`}</p>
                  <h5 className="text-sm font-bold text-primary">浏览了：Loro Piana 羊绒开衫</h5>
                  <p className="text-[9px] text-stone-400 font-medium tracking-tight">Atelier 沉浸式试衣间</p>
                </div>
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* 1. Edit Profile Modal (Douyin Style) */}
      <AnimatePresence>
         {isEditingProfile && (
           <div className="fixed inset-0 z-[600] flex items-center justify-center p-4">
             <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               exit={{ opacity: 0 }}
               onClick={() => setIsEditingProfile(false)}
               className="absolute inset-0 bg-black/60 backdrop-blur-md"
             />
             <motion.div 
               initial={{ scale: 0.95, opacity: 0 }}
               animate={{ scale: 1, opacity: 1 }}
               exit={{ scale: 0.95, opacity: 0 }}
               className="relative w-full max-w-lg bg-white rounded-[2.5rem] shadow-2xl overflow-hidden"
             >
               <div className="p-8 space-y-8">
                 <div className="flex justify-between items-center">
                    <h3 className="text-xl font-bold text-primary">编辑个人资料</h3>
                    <button onClick={() => setIsEditingProfile(false)}><X className="w-6 h-6 text-stone-300" /></button>
                 </div>

                 {/* Avatar Edit */}
                 <div className="flex flex-col items-center gap-4">
                    <div className="relative group cursor-pointer">
                       <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-stone-100">
                          <img src={profileData.avatar} className="w-full h-full object-cover" />
                       </div>
                       <div className="absolute inset-0 bg-black/20 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <Camera className="w-6 h-6 text-white" />
                       </div>
                    </div>
                    <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">点击更换头像</p>
                 </div>

                 <div className="space-y-4">
                    <div className="space-y-1.5">
                       <label className="text-[10px] font-black uppercase tracking-widest text-stone-300 ml-2">名字 (Nickname)</label>
                       <input 
                         type="text" 
                         value={profileData.nickname}
                         onChange={(e) => setProfileData({...profileData, nickname: e.target.value})}
                         className="w-full bg-stone-50 border-none rounded-2xl p-4 text-sm font-bold text-primary focus:ring-1 focus:ring-primary"
                       />
                    </div>
                    <div className="space-y-1.5">
                       <label className="text-[10px] font-black uppercase tracking-widest text-stone-300 ml-2">简介 (Bio)</label>
                       <textarea 
                         rows={2}
                         value={profileData.bio}
                         onChange={(e) => setProfileData({...profileData, bio: e.target.value})}
                         className="w-full bg-stone-50 border-none rounded-2xl p-4 text-sm font-medium text-primary focus:ring-1 focus:ring-primary leading-relaxed"
                       />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                       <div className="space-y-1.5">
                          <label className="text-[10px] font-black uppercase tracking-widest text-stone-300 ml-2">地区 (Region)</label>
                          <input 
                            type="text" 
                            value={profileData.region}
                            onChange={(e) => setProfileData({...profileData, region: e.target.value})}
                            className="w-full bg-stone-50 border-none rounded-2xl p-4 text-sm font-bold text-primary focus:ring-1 focus:ring-primary"
                          />
                       </div>
                       <div className="space-y-1.5">
                          <label className="text-[10px] font-black uppercase tracking-widest text-stone-300 ml-2">性别 (Gender)</label>
                          <select 
                            value={profileData.gender}
                            onChange={(e) => setProfileData({...profileData, gender: e.target.value})}
                            className="w-full bg-stone-50 border-none rounded-2xl p-4 text-sm font-bold text-primary focus:ring-1 focus:ring-primary"
                          >
                             <option>女</option>
                             <option>男</option>
                             <option>非二元</option>
                          </select>
                       </div>
                    </div>
                 </div>

                 <div className="flex gap-3 pt-4">
                    <button 
                      onClick={() => setIsEditingProfile(false)}
                      className="flex-1 py-4 bg-stone-50 text-stone-400 rounded-2xl text-[11px] font-black uppercase tracking-widest hover:bg-stone-100 transition-colors"
                    >
                      退出
                    </button>
                    <button 
                      onClick={() => setIsEditingProfile(false)}
                      className="flex-[2] py-4 bg-primary text-secondary-fixed rounded-2xl text-[11px] font-black uppercase tracking-widest shadow-xl"
                    >
                      保存修改
                    </button>
                 </div>
               </div>
             </motion.div>
           </div>
         )}
      </AnimatePresence>

      {/* 2. Create Post Modal (Consistent with Community) */}
      <AnimatePresence>
        {isCreatingPost && (
          <div className="fixed inset-0 z-[600] flex items-center justify-center p-4">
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
              <div className="w-full md:w-[35%] bg-stone-50 p-6 md:p-10 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-stone-100 shrink-0 text-center">
                 <div className="w-40 md:w-full aspect-[3/4] bg-white rounded-3xl border-2 border-dashed border-stone-200 flex flex-col items-center justify-center group cursor-pointer hover:border-[#C5A059] transition-all overflow-hidden relative">
                    <div className="text-center group-hover:scale-110 transition-transform">
                       <PlusCircle className="w-12 h-12 text-stone-300 mb-4 mx-auto" />
                       <p className="text-[10px] font-black uppercase tracking-widest text-stone-400">点击上传穿搭图片</p>
                    </div>
                 </div>
              </div>

              {/* Right: Editor Area */}
              <div className="flex-1 p-8 md:p-12 overflow-y-auto flex flex-col">
                 <div className="mb-10">
                    <h3 className="text-3xl font-serif font-black text-primary mb-1 italic">灵感编辑</h3>
                    <p className="text-[10px] font-black text-[#C5A059] uppercase tracking-[0.2em]">Creation from Profile</p>
                 </div>

                 <div className="space-y-8 flex-1">
                    <input 
                      type="text" 
                      placeholder="标题..."
                      className="w-full bg-stone-50 border-none rounded-2xl p-5 text-xl font-serif font-bold text-primary focus:ring-1 focus:ring-[#C5A059] placeholder:text-stone-300"
                    />
                    <textarea 
                      rows={4}
                      placeholder="这一刻的想法..."
                      className="w-full bg-stone-50 border-none rounded-2xl p-5 text-sm font-medium text-primary focus:ring-1 focus:ring-[#C5A059] placeholder:text-stone-300"
                    />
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
                      className="flex-[1.5] py-5 bg-primary text-secondary-fixed rounded-2xl text-[11px] font-black uppercase tracking-widest shadow-2xl transition-all flex items-center justify-center gap-3"
                    >
                       <Send className="w-4 h-4" /> 发布此作品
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

function StatItem({ label, val }: any) {
  return (
    <div className="text-center md:text-left">
      <p className="text-2xl font-serif font-black text-primary">{val}</p>
      <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">{label}</p>
    </div>
  );
}
