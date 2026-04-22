import { useState } from 'react';
import { motion } from 'motion/react';
import { Phone, Mail, ChevronRight, Lock, User, Sparkles } from 'lucide-react';

interface LoginProps {
  onNext: () => void;
}

export default function Login({ onNext }: LoginProps) {
  const [method, setMethod] = useState<'phone' | 'email'>('phone');

  return (
    <div className="min-h-screen bg-[#F9F8F6] flex items-center justify-center p-6 font-sans">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full"
      >
        <div className="text-center mb-12 space-y-4">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center shadow-2xl rotate-3">
              <Sparkles className="w-8 h-8 text-[#C5A059]" />
            </div>
          </div>
          <h1 className="text-4xl font-serif text-primary font-black tracking-tight">欢迎来到 AURA</h1>
          <p className="text-stone-400 text-sm font-medium tracking-wide">定义您的数字时尚美学</p>
        </div>

        <div className="glass-card rounded-[2.5rem] p-8 bg-white/80 backdrop-blur-xl shadow-2xl border border-white">
          <div className="flex gap-4 mb-8 p-1 bg-stone-100 rounded-2xl">
            <button 
              onClick={() => setMethod('phone')}
              className={`flex-1 py-3 rounded-xl text-[11px] font-black uppercase tracking-widest transition-all ${method === 'phone' ? 'bg-white shadow-md text-primary' : 'text-stone-400'}`}
            >
              手机登录
            </button>
            <button 
              onClick={() => setMethod('email')}
              className={`flex-1 py-3 rounded-xl text-[11px] font-black uppercase tracking-widest transition-all ${method === 'email' ? 'bg-white shadow-md text-primary' : 'text-stone-400'}`}
            >
              邮箱登录
            </button>
          </div>

          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-black uppercase tracking-widest text-stone-300 ml-2">
                {method === 'phone' ? '手机号码 (Phone)' : '邮箱地址 (Email)'}
              </label>
              <div className="relative group">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-300 group-focus-within:text-primary transition-colors">
                  {method === 'phone' ? <Phone className="w-4 h-4" /> : <Mail className="w-4 h-4" />}
                </div>
                <input 
                  type={method === 'phone' ? 'tel' : 'email'} 
                  placeholder={method === 'phone' ? '1xx xxxx xxxx' : 'aura@maven.com'}
                  className="w-full bg-stone-50 border-none rounded-2xl p-4 pl-12 text-sm font-bold text-primary focus:ring-1 focus:ring-primary transition-all placeholder:text-stone-200"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-black uppercase tracking-widest text-stone-300 ml-2">验证码 (Verification)</label>
              <div className="relative group flex gap-3">
                <div className="relative flex-1">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-300">
                    <Lock className="w-4 h-4" />
                  </div>
                  <input 
                    type="text" 
                    placeholder="xxxxxx"
                    className="w-full bg-stone-50 border-none rounded-2xl p-4 pl-12 text-sm font-bold text-primary focus:ring-1 focus:ring-primary transition-all"
                  />
                </div>
                <button className="px-5 rounded-2xl bg-stone-100 text-[10px] font-black uppercase tracking-widest text-primary hover:bg-stone-200 transition-all whitespace-nowrap">获取</button>
              </div>
            </div>
          </div>

          <button 
            onClick={onNext}
            className="w-full mt-10 py-5 bg-primary text-secondary-fixed rounded-2xl font-black text-sm tracking-[0.2em] uppercase shadow-2xl flex items-center justify-center gap-3 hover:opacity-90 transition-all"
          >
            开启旅程 <ChevronRight className="w-5 h-5" />
          </button>

          <div className="mt-8 flex items-center justify-between">
            <button 
              onClick={onNext}
              className="text-[10px] font-black uppercase tracking-widest text-stone-300 hover:text-primary transition-colors"
            >
              暂时跳过
            </button>
            <div className="text-[10px] text-stone-300">
              新用户<span className="text-primary font-bold">自动注册</span>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center">
            <p className="text-[10px] text-stone-300 font-medium tracking-wide">
              登录即代表您同意 <span className="text-primary underline">服务协议</span> 与 <span className="text-primary underline">隐私政策</span>
            </p>
        </div>
      </motion.div>
    </div>
  );
}
