import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, 
  Grid2X2, 
  Sparkles, 
  User, 
  View, 
  ArrowRight,
  Stars,
  CreditCard,
  Link as LinkIcon,
  X,
  Settings,
  MapPin,
  CloudSun,
  Sun,
  CloudLightning
} from 'lucide-react';

import Onboarding from './components/Onboarding';
import Membership from './components/Membership';
import Login from './components/Login';
import Atelier from './components/Atelier';
import ClosetScreen from './components/Closet';
import CommunityScreen from './components/Community';
import ProfileScreen from './components/Profile';

type SessionStep = 'login' | 'onboarding-data' | 'onboarding-membership' | 'app';
type Screen = 'atelier' | 'closet' | 'community' | 'profile';
type Version = 'Basic' | 'Pro' | 'Family';

export default function App() {
  const [sessionStep, setSessionStep] = useState<SessionStep>('login');
  const [activeScreen, setActiveScreen] = useState<Screen>('atelier');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [version, setVersion] = useState<Version>('Pro');
  const [bodyData, setBodyData] = useState({ height: 168, weight: 52, gender: '女' });
  const [isSettingsMode, setIsSettingsMode] = useState<SessionStep | null>(null);

  const handleOnboardingComplete = (data: { height: number; weight: number; bodyType: string; gender: string }) => {
    setBodyData({ height: data.height, weight: data.weight, gender: data.gender });
    if (isSettingsMode) {
      setIsSettingsMode(null);
    } else {
      setSessionStep('onboarding-membership');
    }
  };

  const handleMembershipSelect = (tier: Version) => {
    setVersion(tier);
    if (isSettingsMode) {
      setIsSettingsMode(null);
    } else {
      setSessionStep('app');
    }
  };

  if (sessionStep === 'login') {
    return <Login onNext={() => setSessionStep('onboarding-data')} />;
  }

  if (sessionStep === 'onboarding-data' || isSettingsMode === 'onboarding-data') {
    return <Onboarding onComplete={handleOnboardingComplete} />;
  }

  if (sessionStep === 'onboarding-membership' || isSettingsMode === 'onboarding-membership') {
    return <Membership onSelect={handleMembershipSelect as any} />;
  }

  return (
    <div className="min-h-screen bg-stone-50 overflow-x-hidden">
      {/* Sidebar Drawer */}
      <AnimatePresence>
        {isSidebarOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSidebarOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[550]"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed left-0 top-0 h-full w-80 bg-stone-50 z-[560] shadow-2xl p-8 flex flex-col"
            >
              <div className="flex justify-between items-center mb-8">
                <span className="text-xl font-serif text-primary tracking-widest uppercase font-bold">AuraCloset</span>
                <button onClick={() => setIsSidebarOpen(false)}><X className="w-6 h-6 text-stone-400" /></button>
              </div>

              <div className="flex items-center gap-4 mb-8 p-4 bg-surface-container rounded-2xl">
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-primary">
                  <img src="https://picsum.photos/seed/user123/200/200" alt="Avatar" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div>
                  <h3 className="font-bold text-primary">Aura Maven</h3>
                  <p className="text-xs text-on-surface-variant font-mono uppercase tracking-tighter">Gold Contributor</p>
                </div>
              </div>

              <div className="space-y-6 flex-1 overflow-y-auto scrollbar-hide">
                <section>
                   <p className="px-4 text-[9px] font-black uppercase tracking-[0.2em] text-stone-300 mb-2">系统控制</p>
                    {/* Version Switcher Inside Sidebar */}
                   <div className="px-4 py-2">
                      <div className="flex bg-[#1A1A1A] p-1 rounded-xl shadow-inner gap-1">
                        <button 
                          onClick={() => setVersion('Basic')}
                          className={`flex-1 py-2 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all ${version === 'Basic' ? 'bg-[#C5A059] text-[#1A1A1A]' : 'text-white/40 hover:text-white/60'}`}
                        >
                          基础版
                        </button>
                        <button 
                          onClick={() => setVersion('Pro')}
                          className={`flex-1 py-2 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all ${version === 'Pro' ? 'bg-[#C5A059] text-[#1A1A1A]' : 'text-white/40 hover:text-white/60'}`}
                        >
                          专业版
                        </button>
                        <button 
                          onClick={() => setVersion('Family')}
                          className={`flex-1 py-2 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all ${version === 'Family' ? 'bg-[#C5A059] text-[#1A1A1A]' : 'text-white/40 hover:text-white/60'}`}
                        >
                          家庭版
                        </button>
                      </div>
                   </div>
                </section>

                <section>
                  <p className="px-4 text-[9px] font-black uppercase tracking-[0.2em] text-stone-300 mb-2">数据与权限</p>
                  <div className="space-y-1">
                    <SidebarItem 
                      icon={User} 
                      label="3D 模型数据" 
                      sub={`身高: ${bodyData.height}cm, 体重: ${bodyData.weight}kg, 性别: ${bodyData.gender}`} 
                      onClick={() => {
                        setIsSettingsMode('onboarding-data');
                        setIsSidebarOpen(false);
                      }}
                    />
                    <SidebarItem 
                      icon={Stars} 
                      label="订阅信息" 
                      sub={`${version === 'Basic' ? '基础版' : '专业版'} 尊显会员`} 
                      onClick={() => {
                        setIsSettingsMode('onboarding-membership');
                        setIsSidebarOpen(false);
                      }}
                    />
                    <SidebarItem icon={LinkIcon} label="关联账号" sub="微信、淘宝、得物已绑定" onClick={() => setIsSidebarOpen(false)} />
                    <SidebarItem icon={Settings} label="设置" sub="偏好设置、隐私保护、清除缓存" onClick={() => setIsSidebarOpen(false)} />
                  </div>
                </section>
              </div>

              <div className="pt-8 border-t border-stone-200 mt-auto flex justify-between items-center">
                <p className="text-[10px] text-stone-400 font-bold uppercase tracking-widest">Version Alpha 2.0.4</p>
                <div className="flex gap-2 text-stone-300">
                   <div className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]" />
                   <span className="text-[8px] font-black uppercase">Server Online</span>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Top App Bar - Visible across all for Version Switching */}
      <header className="fixed top-0 w-full z-[150] px-6 py-4 flex justify-between items-center pointer-events-none">
        <div className="flex items-center gap-4 pointer-events-auto">
          <Menu className="w-6 h-6 text-primary cursor-pointer active:scale-95 transition-transform" onClick={() => setIsSidebarOpen(true)} />
          
          {activeScreen === 'atelier' ? (
            <div className="flex items-center gap-2 px-3 py-1.5 bg-white/40 backdrop-blur-xl border border-white/40 rounded-full shadow-sm ml-2">
               <MapPin className="w-3.5 h-3.5 text-[#C5A059]" />
               <span className="text-[10px] font-black uppercase tracking-widest text-[#1A1A1A]/80">上海 · 静安</span>
            </div>
          ) : (
             <span className="text-xl font-serif text-primary tracking-widest uppercase font-bold">AuraCloset</span>
          )}
        </div>
        
        <div className="flex items-center gap-4 pointer-events-auto origin-right">
           <div className="w-10 h-10 rounded-full overflow-hidden border border-outline-variant/30 cursor-pointer shadow-lg active:scale-90 transition-transform" onClick={() => setActiveScreen('profile')}>
             <img className="w-full h-full object-cover" src="https://picsum.photos/seed/user123/200/200" alt="Profile" referrerPolicy="no-referrer" />
           </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className={`mx-auto leading-normal ${activeScreen === 'atelier' ? 'pt-0' : 'pt-2'}`}>
        <AnimatePresence mode="wait">
          {activeScreen === 'atelier' && (
            <motion.div key="atelier" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
               <Atelier />
            </motion.div>
          )}
          {activeScreen === 'closet' && (
             <motion.div key="closet" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="pt-10 lg:pt-14">
                <ClosetScreen />
             </motion.div>
          )}
          {activeScreen === 'community' && (
             <motion.div key="community" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="pt-10 lg:pt-14">
                <CommunityScreen />
             </motion.div>
          )}
          {activeScreen === 'profile' && (
             <motion.div key="profile" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="pt-10 lg:pt-14">
                <ProfileScreen />
             </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Bottom Navigation Pill - Ultra Thin Luxury Style */}
      <nav className={`fixed bottom-8 left-1/2 -translate-x-1/2 w-[90%] max-w-sm rounded-full backdrop-blur-3xl border shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)] flex justify-around items-center px-6 py-3.5 z-[400] transition-all duration-500 origin-bottom ${activeScreen === 'atelier' ? 'bg-[#1A1A1A]/95 border-white/10' : 'bg-white/90 border-stone-200/50'}`}>
        <NavItem active={activeScreen === 'atelier'} onClick={() => setActiveScreen('atelier')} icon={View} label="试衣间" isDark={activeScreen === 'atelier'} />
        <NavItem active={activeScreen === 'closet'} onClick={() => setActiveScreen('closet')} icon={Grid2X2} label="衣橱" isDark={activeScreen === 'atelier'} />
        <NavItem active={activeScreen === 'community'} onClick={() => setActiveScreen('community')} icon={Sparkles} label="社区" isDark={activeScreen === 'atelier'} />
        <NavItem active={activeScreen === 'profile'} onClick={() => setActiveScreen('profile')} icon={User} label="我的" isDark={activeScreen === 'atelier'} />
      </nav>
    </div>
  );
}

function NavItem({ active, onClick, icon: Icon, label, isDark }: any) {
  const activeColor = isDark ? 'text-[#C5A059]' : 'text-amber-600';
  const inactiveColor = isDark ? 'text-white/40' : 'text-stone-400';

  return (
    <button 
      onClick={onClick}
      className={`flex flex-col items-center justify-center transition-all ${active ? `${activeColor} scale-105` : `${inactiveColor} hover:opacity-100`}`}
    >
      <Icon className={`w-4 h-4 transition-all ${active ? 'opacity-100' : 'opacity-70'}`} strokeWidth={active ? 2.5 : 2} />
      <span className="text-[7px] font-black mt-1 uppercase tracking-[0.1em]">{label}</span>
    </button>
  );
}

function SidebarItem({ icon: Icon, label, sub }: any) {
  return (
    <button className="w-full flex items-center gap-4 p-4 hover:bg-surface-container-high rounded-2xl transition-colors text-left group">
      <div className="w-10 h-10 rounded-xl bg-surface-container flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
        <Icon className="w-5 h-5" />
      </div>
      <div className="flex-1">
        <p className="text-sm font-bold text-primary">{label}</p>
        {sub && <p className="text-[10px] text-stone-400 uppercase font-bold tracking-tighter line-clamp-1">{sub}</p>}
      </div>
      <ArrowRight className="w-4 h-4 text-stone-300 opacity-0 group-hover:opacity-100 transition-all" />
    </button>
  );
}
