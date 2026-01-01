
import React, { useState, useMemo } from 'react';
import { useAppContext } from '../context/AppContext';
import { 
  Trash2, CreditCard, LayoutDashboard, Store, TrendingUp, Package, Users
} from 'lucide-react';
import { Product, GlassCategory, Order, User, Role } from '../types';
import { AreaChart, Area, Tooltip, ResponsiveContainer } from 'recharts';

export const SellerDashboard: React.FC = () => {
  const { products, setProducts, orders, user, formatPrice, t } = useAppContext();
  const [activeTab, setActiveTab] = useState<'products' | 'orders'>('products');
  
  const sellerProducts = products.filter(p => p.sellerId === user?.id || p.sellerId === 'seller1' || p.sellerId === 'u2');

  return (
    <div className="container mx-auto px-4 py-8 md:py-12 flex flex-col gap-8 md:gap-12 bg-black min-h-screen">
      <div className="flex flex-col lg:flex-row justify-between items-start gap-6">
        <div className="flex items-center gap-4">
           <div className="w-10 h-10 bg-zinc-900 border border-zinc-800 rounded-full flex items-center justify-center">
              <div className="w-2 h-2 bg-blue-500 rounded-full shadow-[0_0_10px_#0071e3] animate-pulse"></div>
           </div>
           <div>
              <h1 className="text-3xl md:text-5xl font-black tracking-tighter text-white uppercase">{t.dashboard.seller}</h1>
              <p className="text-zinc-500 text-sm">Vision Studio by {user?.name}</p>
           </div>
        </div>

        <div className="flex bg-zinc-900/60 p-1 rounded-2xl border border-zinc-800 overflow-x-auto w-full lg:w-auto hide-scrollbar">
           <button onClick={() => setActiveTab('products')} className={`flex-1 lg:flex-none px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'products' ? 'bg-zinc-800 text-white' : 'text-zinc-500'}`}>Katalog</button>
           <button onClick={() => setActiveTab('orders')} className={`flex-1 lg:flex-none px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'orders' ? 'bg-zinc-800 text-white' : 'text-zinc-500'}`}>Pesanan</button>
        </div>
      </div>

      {activeTab === 'products' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
           {sellerProducts.map(p => (
              <div key={p.id} className="p-6 bg-[#111111] rounded-[2.5rem] border border-zinc-800/60 group">
                 <div className="relative aspect-video rounded-2xl overflow-hidden mb-6 bg-zinc-950">
                    <img src={p.image} className="w-full h-full object-cover" alt={p.name} />
                 </div>
                 <div className="flex justify-between items-center text-white mb-6">
                    <h4 className="font-black text-lg truncate pr-4">{p.name}</h4>
                    <span className="font-black text-blue-500">{formatPrice(p.price)}</span>
                 </div>
                 <div className="flex gap-3">
                    <button className="flex-1 py-3 bg-zinc-800 text-white rounded-xl text-[9px] font-black tracking-widest uppercase border border-zinc-700">EDIT</button>
                    <button onClick={() => setProducts(prev => prev.filter(x => x.id !== p.id))} className="w-12 h-12 bg-red-950/20 text-red-500 rounded-xl flex items-center justify-center border border-red-900/30"><Trash2 size={16} /></button>
                 </div>
              </div>
           ))}
        </div>
      )}
    </div>
  );
};

export const AdminDashboard: React.FC = () => {
  const { orders, products, formatPrice } = useAppContext();
  
  const chartData = [
    { name: 'Jan', value: 45000000 }, { name: 'Feb', value: 42000000 }, { name: 'Mar', value: 50000000 }, { name: 'Apr', value: 48000000 }, { name: 'May', value: 55000000 }, { name: 'Jun', value: 70000000 }, { name: 'Jul', value: 85000000 },
  ];

  return (
    <div className="min-h-screen bg-black text-white p-4 md:p-12 font-inter">
      <div className="mb-10">
        <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-2">Konsol Utama</h1>
        <p className="text-zinc-500 text-sm">Manajemen Global Vision Marketplace</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
         {[
           { label: 'PENDAPATAN', value: formatPrice(29000000), icon: TrendingUp },
           { label: 'PESANAN', value: orders.length, icon: Package },
           { label: 'PRODUK', value: products.length, icon: LayoutDashboard },
           { label: 'USER', value: '12', icon: Users }
         ].map((s, i) => (
           <div key={i} className="p-6 bg-zinc-900/50 rounded-[2rem] border border-zinc-800/50 flex flex-col gap-2 relative overflow-hidden">
             <s.icon className="absolute right-4 top-4 text-zinc-800" size={40} />
             <span className="text-[9px] font-black text-zinc-500 uppercase tracking-widest z-10">{s.label}</span>
             <p className="text-2xl font-black tracking-tighter z-10">{s.value}</p>
           </div>
         ))}
      </div>

      <div className="p-6 md:p-10 bg-zinc-900/30 rounded-[2.5rem] border border-zinc-800/40">
        <h3 className="text-xl font-black mb-10">Aktivitas Pasar</h3>
        <div className="w-full h-[300px] md:h-[400px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
               <Area type="monotone" dataKey="value" stroke="#0071e3" fill="#0071e333" strokeWidth={3} />
               <Tooltip contentStyle={{ backgroundColor: '#0c0c0c', border: 'none', borderRadius: '1rem' }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
