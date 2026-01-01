import React, { useState } from 'react';
import { ArrowRight, Box, Zap, ShieldCheck, X, Sparkles, Layout } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { CategoryDetail } from '../types';

const Home: React.FC = () => {
  const { products, siteSettings, formatPrice, t } = useAppContext();
  const [selectedCategory, setSelectedCategory] = useState<CategoryDetail | null>(null);
  
  const navigateTo = (path: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    window.location.hash = path;
  };

  const handleCategoryClick = (cat: CategoryDetail) => (e: React.MouseEvent) => {
    e.preventDefault();
    setSelectedCategory(cat);
  };

  const goToProducts = (categoryName: string) => {
    window.location.hash = `#/products?category=${encodeURIComponent(categoryName)}`;
    setSelectedCategory(null);
  };

  const latestProducts = [...products].reverse().slice(0, 4);

  return (
    <div className="flex flex-col gap-10 md:gap-20 pb-20 overflow-hidden bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 transition-colors duration-500">
      <section className="relative h-[60vh] md:h-[85vh] flex items-center justify-center overflow-hidden bg-black text-white">
        <div className="absolute inset-0 opacity-60">
           <img 
             src={siteSettings.heroImage} 
             className="w-full h-full object-cover animate-bg-pan" 
             alt="VR Glasses Hero" 
           />
           <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/20 to-black/70"></div>
        </div>
        <div className="relative z-10 text-center flex flex-col items-center gap-4 md:gap-6 px-6">
          <h1 className="text-4xl sm:text-6xl md:text-9xl font-black tracking-tighter opacity-0 animate-fly-down drop-shadow-2xl">
            {t.home.heroTitle}
          </h1>
          <p className="text-sm md:text-2xl text-zinc-300 max-w-xl font-light opacity-0 animate-fly-up [animation-delay:300ms]">
            {t.home.heroSub}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 opacity-0 animate-fly-up [animation-delay:600ms] w-full sm:w-auto mt-4">
            <a href="#/products" onClick={navigateTo('#/products')} className="px-8 md:px-12 py-4 md:py-5 bg-blue-600 text-white rounded-xl md:rounded-2xl font-bold flex items-center justify-center gap-3 transition-all active:scale-95 group shadow-xl shadow-blue-500/10">
              {t.home.shopNow} <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#/about" onClick={navigateTo('#/about')} className="px-8 md:px-12 py-4 md:py-5 bg-white/10 backdrop-blur-md rounded-xl md:rounded-2xl font-bold transition-all border border-white/20 text-center text-sm md:text-base">
              {t.home.learnMore}
            </a>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 -mt-8 md:-mt-24 relative z-20">
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 perspective-container">
          {siteSettings.categories.map((cat, idx) => (
            <div 
              key={idx} 
              onClick={handleCategoryClick(cat)}
              className="group relative h-[380px] md:h-[650px] overflow-hidden rounded-[2rem] md:rounded-[3.5rem] bg-zinc-900 shadow-2xl border border-zinc-800/50 cursor-pointer opacity-0 animate-fly-up"
              style={{ animationDelay: `${400 + (idx * 150)}ms` }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent z-10"></div>
              <img 
                src={cat.img} 
                className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-110 opacity-70" 
                alt={cat.title} 
              />
              <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-12 text-white z-20">
                <span className="text-blue-500 font-black text-[10px] md:text-xs uppercase tracking-[0.4em] mb-2">
                  Premium Series
                </span>
                <h3 className="text-2xl md:text-5xl font-black tracking-tighter leading-none mb-4 group-hover:text-blue-50 transition-colors">
                  {cat.title}
                </h3>
                <div className="flex items-center gap-3">
                  <p className="flex items-center gap-2 font-black text-[9px] uppercase tracking-[0.3em] text-zinc-400 group-hover:text-blue-500 transition-colors">
                    DETAIL <ArrowRight size={14} />
                  </p>
                </div>
              </div>
            </div>
          ))}
        </section>
      </div>

      <section className="container mx-auto px-4 py-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-4">
          <div className="flex flex-col gap-1">
            <span className="text-blue-600 font-black uppercase tracking-[0.4em] text-[9px] md:text-xs">New Arrivals</span>
            <h2 className="text-3xl md:text-5xl font-black tracking-tighter">Koleksi Terbaru.</h2>
          </div>
          <a href="#/products" onClick={navigateTo('#/products')} className="flex items-center gap-2 text-zinc-500 hover:text-blue-600 font-bold transition-all group text-xs md:text-base">
            Lihat Semua <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {latestProducts.map((p, idx) => (
            <div 
              key={p.id}
              onClick={() => window.location.hash = `#/product/${p.id}`}
              className="group flex flex-col gap-4 bg-white dark:bg-zinc-900 p-4 rounded-[1.8rem] border border-zinc-100 dark:border-zinc-800 hover:shadow-xl transition-all cursor-pointer opacity-0 animate-fly-up"
              style={{ animationDelay: `${800 + (idx * 100)}ms` }}
            >
              <div className="relative h-44 md:h-64 overflow-hidden rounded-[1.3rem] bg-zinc-50 dark:bg-zinc-800">
                <img src={p.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt={p.name} />
                <div className="absolute top-3 right-3 bg-black/40 backdrop-blur-md px-2 py-1 rounded-lg text-[8px] font-black uppercase tracking-widest text-white border border-white/10">
                  {p.category}
                </div>
              </div>
              <div className="px-1">
                <h4 className="font-black text-base md:text-xl group-hover:text-blue-600 transition-colors line-clamp-1">{p.name}</h4>
                <p className="text-lg md:text-2xl font-light text-blue-600 mt-1">{formatPrice(p.price)}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {selectedCategory && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl animate-wow overflow-y-auto">
          <div className="bg-white dark:bg-zinc-950 w-full max-w-5xl rounded-[2rem] md:rounded-[3.5rem] shadow-2xl overflow-hidden border border-zinc-100 dark:border-zinc-800 flex flex-col md:flex-row animate-fly-up relative max-h-[90vh]">
            <button 
              onClick={() => setSelectedCategory(null)}
              className="absolute top-4 right-4 z-50 p-2 md:p-3 bg-zinc-100 dark:bg-white/10 hover:bg-red-500 hover:text-white rounded-full transition-all active:scale-90"
            >
              <X size={20} className="md:w-6 md:h-6" />
            </button>
            <div className="w-full md:w-[45%] h-48 md:h-auto overflow-hidden relative shrink-0">
              <img src={selectedCategory.img} className="w-full h-full object-cover" alt={selectedCategory.title} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent md:hidden"></div>
            </div>
            <div className="p-6 md:p-14 flex flex-col gap-6 flex-1 overflow-y-auto hide-scrollbar">
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-2">
                   <div className="w-8 h-8 rounded-lg bg-blue-600/10 flex items-center justify-center text-blue-600">
                      <Layout size={16} />
                   </div>
                   <span className="text-blue-600 font-black uppercase tracking-[0.3em] text-[8px]">Innovation</span>
                </div>
                <h2 className="text-2xl md:text-6xl font-black tracking-tighter leading-tight">{selectedCategory.title}</h2>
              </div>
              <div className="flex flex-col gap-5">
                <p className="text-zinc-500 dark:text-zinc-400 text-sm md:text-lg font-light leading-relaxed">
                  {selectedCategory.description}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 md:gap-4">
                  {selectedCategory.features.map((feat, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 md:p-4 bg-zinc-50 dark:bg-zinc-900 rounded-xl border border-zinc-100 dark:border-zinc-800 group/feat">
                      <div className="w-6 h-6 md:w-8 md:h-8 bg-blue-600 text-white rounded-lg flex items-center justify-center shadow-md shrink-0">
                        <Sparkles size={12} />
                      </div>
                      <span className="text-[9px] md:text-xs font-black uppercase tracking-widest text-zinc-700 dark:text-zinc-200">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-auto pt-6 border-t border-zinc-100 dark:border-zinc-800/50">
                <button 
                  onClick={() => goToProducts(selectedCategory.category)}
                  className="w-full py-4 md:py-6 bg-zinc-900 dark:bg-white text-white dark:text-zinc-950 rounded-xl md:rounded-2xl font-black text-sm md:text-xl flex items-center justify-center gap-3 md:gap-4 transition-all hover:scale-[1.01] active:scale-95 shadow-xl group"
                >
                  SHOP NOW <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <section className="container mx-auto px-4 py-12 border-t border-zinc-100 dark:border-zinc-800">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          {[
            { icon: Box, title: t.home.shippingTitle, desc: t.home.shippingDesc },
            { icon: Zap, title: t.home.opticTitle, desc: t.home.opticDesc },
            { icon: ShieldCheck, title: t.home.qualityTitle, desc: t.home.qualityDesc }
          ].map((feature, i) => (
            <div key={i} className="flex flex-col items-center gap-3">
              <div className="w-16 h-16 md:w-20 md:h-20 bg-zinc-100 dark:bg-zinc-900 rounded-2xl flex items-center justify-center text-blue-600 transition-colors hover:bg-blue-600 hover:text-white">
                {/* Fix: Lucide icons do not support custom prefixed props like md:size. Use size and className instead. */}
                <feature.icon size={28} className="md:w-8 md:h-8" />
              </div>
              <h4 className="text-lg md:text-xl font-black">{feature.title}</h4>
              <p className="text-zinc-500 dark:text-zinc-400 text-xs md:text-sm font-light leading-relaxed max-w-xs">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;