
import React, { useState, useEffect } from 'react';
import { ShoppingCart, LogOut, ArrowLeft, Globe, LayoutDashboard, Sun, Moon } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const Header: React.FC = () => {
  const { user, setUser, cart, language, setLanguage, theme, setTheme, currency, setCurrency, t } = useAppContext();
  const [isScrolled, setIsScrolled] = useState(false);
  const [currentHash, setCurrentHash] = useState(window.location.hash || '#/');
  
  const isHome = currentHash === '#/' || currentHash === '#' || currentHash === '';

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    const handleHashChange = () => {
      setCurrentHash(window.location.hash || '#/');
    };
    
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('hashchange', handleHashChange);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  const handleLogout = () => {
    setUser(null);
    window.location.hash = '#/';
  };

  const handleBack = (e: React.MouseEvent) => {
    e.preventDefault();
    window.history.back();
    setTimeout(() => {
      if (window.location.hash === currentHash) {
        window.location.hash = '#/';
      }
    }, 100);
  };

  const navigateTo = (path: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    window.location.hash = path;
  };

  const toggleLanguage = () => setLanguage(language === 'id' ? 'en' : 'id');
  const toggleTheme = () => setTheme(theme === 'dark' ? 'light' : 'dark');
  const toggleCurrency = () => setCurrency(currency === 'IDR' ? 'USD' : 'IDR');

  const headerClasses = `
    fixed top-0 left-0 right-0 z-[100] w-full transition-all duration-700 ease-in-out
    ${isScrolled 
      ? 'py-1 md:py-2 bg-white/90 dark:bg-zinc-950/90 backdrop-blur-2xl border-b border-zinc-200 dark:border-zinc-800/50 shadow-lg' 
      : isHome 
        ? 'py-4 md:py-6 bg-transparent border-b border-transparent' 
        : 'py-2 md:py-4 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-xl border-b border-zinc-200 dark:border-zinc-800/20'
    }
  `;

  const NavLink = ({ href, onClick, children, className = "" }: { href: string, onClick: any, children?: React.ReactNode, className?: string }) => (
    <a 
      href={href} 
      onClick={onClick} 
      className={`relative py-1 group flex flex-col items-center text-[10px] md:text-[11px] font-black uppercase tracking-wider md:tracking-[0.2em] whitespace-nowrap ${isScrolled || !isHome ? 'text-zinc-600 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-white' : 'text-zinc-300 hover:text-white'} transition-all duration-500 ${className}`}
    >
      <span className="group-hover:-translate-y-0.5 transition-transform duration-300">{children}</span>
      <span className="absolute bottom-0 left-1/2 w-0 h-[2px] bg-blue-600 group-hover:w-full group-hover:left-0 transition-all duration-500 shadow-[0_0_8px_rgba(37,99,235,0.8)]"></span>
    </a>
  );

  return (
    <>
      <header className={headerClasses}>
        <div className="container mx-auto px-4 md:px-8 h-12 md:h-14 flex items-center justify-between">
          <div className="flex items-center gap-3 md:gap-10 overflow-hidden">
            <div className="flex items-center gap-1.5 md:gap-3 shrink-0">
              {!isHome && (
                <button 
                  onClick={handleBack} 
                  className="p-1.5 md:p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full text-blue-600 transition-colors group relative z-[110]"
                >
                  <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                </button>
              )}
              <a 
                href="#/" 
                onClick={navigateTo('#/')} 
                className={`text-lg md:text-2xl font-black tracking-tighter logo-glow inline-block animate-logo-flex ${isScrolled || !isHome ? 'text-zinc-900 dark:text-white' : 'text-white'}`}
              >
                VISION
              </a>
            </div>
            
            <nav className="flex items-center gap-5 md:gap-8 overflow-x-auto hide-scrollbar pb-1 md:pb-0">
              <NavLink href="#/products" onClick={navigateTo('#/products')}>
                {t.nav.products}
              </NavLink>
              <NavLink href="#/studio" onClick={navigateTo('#/studio')}>
                {t.nav.studio}
              </NavLink>
              <NavLink href="#/chat" onClick={navigateTo('#/chat')}>
                Chat
              </NavLink>
              
              {user && (user.role === 'seller' || user.role === 'admin') && (
                <a 
                  href={user.role === 'seller' ? "#/seller/dashboard" : "#/admin/dashboard"} 
                  onClick={navigateTo(user.role === 'seller' ? "#/seller/dashboard" : "#/admin/dashboard")} 
                  className="flex items-center gap-1.5 px-3 py-1 bg-blue-600 text-white rounded-lg text-[9px] font-black uppercase tracking-wider transition-all hover:scale-105 active:scale-95 shadow-lg shadow-blue-500/20 border border-blue-400/30 shrink-0"
                >
                  <LayoutDashboard size={12} />
                  <span className="hidden sm:inline">{t.nav.dashboard}</span>
                </a>
              )}
            </nav>
          </div>

          <div className="flex items-center gap-1 md:gap-4 shrink-0">
            <button onClick={toggleCurrency} className="p-1.5 md:p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-all">
               <span className={`text-[10px] font-black ${isScrolled || !isHome ? 'text-zinc-900 dark:text-zinc-200' : 'text-zinc-200'}`}>
                 {currency === 'IDR' ? 'Rp' : '$'}
               </span>
            </button>

            <button onClick={toggleTheme} className="p-1.5 md:p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-all">
              {theme === 'dark' ? <Sun size={16} className="text-zinc-400 md:w-[18px]" /> : <Moon size={16} className="text-zinc-500 md:w-[18px]" />}
            </button>
            
            <a href="#/cart" onClick={navigateTo('#/cart')} className={`p-1.5 md:p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full relative group ${isScrolled || !isHome ? 'text-zinc-900 dark:text-white' : 'text-white'}`}>
              <ShoppingCart size={16} className="md:w-[18px]" />
              {cart.length > 0 && (
                <span className="absolute top-0 right-0 bg-blue-600 text-white text-[8px] w-3.5 h-3.5 flex items-center justify-center rounded-full font-black animate-wow">
                  {cart.length}
                </span>
              )}
            </a>

            {user ? (
              <div className="flex items-center">
                <a href="#/profile" onClick={navigateTo('#/profile')} className="flex items-center p-0.5 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full border border-zinc-200 dark:border-zinc-800">
                  <div className="w-6 h-6 md:w-8 md:h-8 bg-blue-600 rounded-full flex items-center justify-center text-[10px] md:text-[12px] text-white font-black overflow-hidden">
                    {user.avatar ? <img src={user.avatar} className="w-full h-full object-cover" /> : user.name[0].toUpperCase()}
                  </div>
                </a>
              </div>
            ) : (
              <a href="#/login" onClick={navigateTo('#/login')} className={`text-[10px] font-black uppercase px-3 py-1.5 bg-zinc-900 dark:bg-white text-white dark:text-zinc-950 rounded-lg hover:scale-105 transition-all shadow-lg`}>
                Login
              </a>
            )}
          </div>
        </div>
      </header>
      <div className={`${isHome ? '' : 'h-12 md:h-14'}`} />
    </>
  );
};

export default Header;
