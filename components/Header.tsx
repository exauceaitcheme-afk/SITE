
import React from 'react';
import Logo from './Logo';
import ProfileDropdown from './ProfileDropdown';
import { User } from '../App';

type Page = 'home' | 'create' | 'contact' | 'about' | 'marketplace' | 'account';

interface HeaderProps {
  setPage: (page: Page) => void;
  cartCount: number;
  onCartClick: () => void;
  isAuthenticated: boolean;
  user: User | null;
  onLoginClick: () => void;
  onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ setPage, cartCount, onCartClick, isAuthenticated, user, onLoginClick, onLogout }) => {

  const navigateTo = (e: React.MouseEvent<HTMLAnchorElement>, page: Page) => {
    e.preventDefault();
    setPage(page);
  };

  return (
    <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <a href="#home" onClick={(e) => navigateTo(e, 'home')}>
          <Logo textClassName="text-2xl" />
        </a>
        <nav className="hidden md:flex items-center space-x-6">
          <a href="#home" onClick={(e) => navigateTo(e, 'home')} className="text-slate-600 hover:text-emerald-500 transition-colors duration-300">Accueil</a>
          <a href="#marketplace" onClick={(e) => navigateTo(e, 'marketplace')} className="text-slate-600 hover:text-emerald-500 transition-colors duration-300">Marketplace</a>
          <a href="#create" onClick={(e) => navigateTo(e, 'create')} className="text-slate-600 hover:text-emerald-500 transition-colors duration-300">Personnalisation</a>
          <a href="#about" onClick={(e) => navigateTo(e, 'about')} className="text-slate-600 hover:text-emerald-500 transition-colors duration-300">À propos</a>
          <a href="#contact" onClick={(e) => navigateTo(e, 'contact')} className="text-slate-600 hover:text-emerald-500 transition-colors duration-300">Contact</a>
        </nav>
        <div className="flex items-center space-x-4">
            <button onClick={onCartClick} className="relative text-slate-600 hover:text-emerald-500 transition-colors duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
                {cartCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                        {cartCount}
                    </span>
                )}
            </button>
            {isAuthenticated && user ? (
              <ProfileDropdown user={user} onLogout={onLogout} setPage={setPage} />
            ) : (
               <button onClick={onLoginClick} className="text-slate-600 hover:text-emerald-500 transition-colors duration-300">
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                   <path strokeLinecap="round" strokeLinejoin="round" d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0z" />
                 </svg>
               </button>
            )}
            <a href="#create" onClick={(e) => navigateTo(e, 'create')} className="hidden md:inline-block bg-emerald-500 text-white font-semibold px-5 py-2 rounded-lg hover:bg-emerald-600 transition-transform duration-300 hover:scale-105">
              Commencer à créer
            </a>
        </div>

        <button className="md:hidden text-slate-800">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
          </svg>
        </button>
      </div>
    </header>
  );
};

export default Header;
