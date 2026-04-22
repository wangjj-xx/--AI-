import { motion } from 'motion/react';
import { CheckCircle2, Info } from 'lucide-react';

interface MembershipProps {
  onSelect: (tier: string) => void;
}

export default function Membership({ onSelect }: MembershipProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      className="min-h-screen pt-24 pb-20 px-6 flex flex-col items-center justify-center bg-[#f8f7f4] overflow-y-auto"
    >
      <div className="max-w-7xl w-full flex flex-col h-full">
        <section className="mb-10 text-center">
          <p className="text-secondary font-sans tracking-[0.4em] mb-3 uppercase text-[10px] font-black">Membership Selection</p>
          <h2 className="text-4xl md:text-5xl font-black text-primary leading-tight tracking-tighter font-serif">
            开启您的 <span className="italic font-normal">数字时尚特权</span>
          </h2>
          <p className="mt-4 text-on-surface-variant font-sans text-sm leading-relaxed max-w-xl mx-auto opacity-60">
            选择合适的订阅方案，解锁无限云端衣橱容量、高精度 3D 试穿体验及个人定制化的穿搭算法。
          </p>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 flex-grow items-stretch pb-6">
        <PricingCard 
          title="基础版" 
          subtitle="您的初次时尚触达" 
          price="待定" 
          features={['100件衣物数字化存档', '基础穿搭推荐引擎']} 
          disabledFeature="3D 试衣间访问"
          onClick={() => onSelect('basic')}
        />
        <PricingCard 
          title="专业版" 
          subtitle="尊享全方位的时尚策展" 
          price="待定" 
          features={['无限量衣物数字化', '高精度 3D 虚拟试衣', 'AI 智能季节趋势分析', '优先策展人人工咨询']} 
          isFeatured
          onClick={() => onSelect('pro')}
        />
        <PricingCard 
          title="家庭版" 
          subtitle="共享优雅，共建衣橱" 
          price="待定" 
          features={['支持多达 5 名家庭成员', '共享时尚建议与购物清单', '跨账号衣物调配功能']} 
          onClick={() => onSelect('family')}
        />
        </div>
        <div className="mt-12 text-center">
           <button 
             onClick={() => onSelect('basic')}
             className="text-[11px] font-black uppercase tracking-[0.2em] text-stone-300 hover:text-primary transition-all border-b border-stone-200 pb-1"
           >
             暂时跳过并使用基础版
           </button>
        </div>
      </div>
    </motion.div>
  );
}

function PricingCard({ title, subtitle, price, features, disabledFeature, isFeatured, onClick }: { title: string; subtitle: string; price: string; features: string[]; disabledFeature?: string; isFeatured?: boolean; onClick: () => void }) {
  return (
    <div className={`relative p-8 rounded-xl flex flex-col h-full transition-all duration-500 overflow-hidden ${isFeatured ? 'bg-primary text-secondary-fixed shadow-2xl scale-[1.03] z-10' : 'glass-card border border-stone-200/50 hover:-translate-y-2'}`}>
      {isFeatured && (
        <>
          <div className="absolute -top-24 -right-24 w-48 h-48 bg-secondary-fixed/10 rounded-full blur-3xl opacity-50" />
          <div className="absolute top-4 right-4 px-3 py-1 bg-secondary-fixed text-primary text-[8px] tracking-[0.2em] font-black uppercase rounded-full">
            Recommended
          </div>
        </>
      )}
      <h3 className="text-xl font-black font-serif mb-1">{title}</h3>
      <p className={`text-[10px] mb-6 font-sans uppercase tracking-widest ${isFeatured ? 'text-secondary-fixed/60' : 'text-stone-400'}`}>{subtitle}</p>
      
      <div className="mb-6 flex items-baseline">
        <span className="text-3xl font-black font-serif">{price === '待定' ? price : `¥${price}`}</span>
        {price !== '待定' && <span className={`text-[10px] ml-2 font-black uppercase tracking-widest opacity-60`}>/ Month</span>}
      </div>

      <ul className="space-y-4 mb-8 flex-grow">
        {features.map((f) => (
          <li key={f} className="flex items-start gap-3">
            <CheckCircle2 className={`w-3.5 h-3.5 mt-0.5 flex-shrink-0 ${isFeatured ? 'text-secondary-fixed' : 'text-secondary'}`} />
            <span className="text-xs font-semibold leading-tight">{f}</span>
          </li>
        ))}
        {disabledFeature && (
          <li className="flex items-center gap-3 opacity-30 grayscale">
            <Info className="w-3.5 h-3.5 flex-shrink-0" />
            <span className="text-xs font-medium">{disabledFeature}</span>
          </li>
        )}
      </ul>
      
      <button 
        onClick={onClick}
        className={`w-full py-4 rounded-xl font-black text-xs tracking-widest uppercase transition-all ${isFeatured ? 'bg-secondary-fixed text-primary hover:shadow-lg hover:scale-[1.02]' : 'bg-stone-100 text-stone-500 hover:bg-stone-200'}`}
      >
        {isFeatured ? '立即开启' : (price === '待定' ? '选择计划' : '开启试用')}
      </button>
    </div>
  );
}
