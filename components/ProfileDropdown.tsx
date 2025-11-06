
import React, { useState, useRef, useEffect } from 'react';
import type { User } from '../App';

type Page = 'home' | 'create' | 'contact' | 'about' | 'marketplace' | 'account';

interface ProfileDropdownProps {
  user: User;
  onLogout: () => void;
  setPage: (page: Page) => void;
}

const ProfileDropdown: React.FC<ProfileDropdownProps> = ({ user, onLogout, setPage }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);
  
  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  }

  return (
    <div className="relative" ref={dropdownRef}>
      <button onClick={() => setIsOpen(!isOpen)} className="w-10 h-10 rounded-full bg-emerald-500 text-white flex items-center justify-center font-bold text-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500">
        {user.avatarUrl ? <img src={user.avatarUrl} alt="Avatar" className="w-full h-full rounded-full" /> : <span>{getInitials(user.name)}</span>}
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-56 bg-white rounded-md shadow-lg py-1 z-50 ring-1 ring-black ring-opacity-5">
          <div className="px-4 py-2 border-b">
            <p className="text-sm font-semibold text-slate-800">{user.name}</p>
            <p className="text-xs text-slate-500 truncate">{user.email}</p>
          </div>
          <a
            href="#account"
            onClick={(e) => { e.preventDefault(); setPage('account'); setIsOpen(false); }}
            className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-100"
          >
            Mon Compte
          </a>
          <a
            href="#"
            className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-100"
          >
            Mes Commandes
          </a>
          <button
            onClick={() => { onLogout(); setIsOpen(false); }}
            className="w-full text-left block px-4 py-2 text-sm text-red-600 hover:bg-slate-100 border-t"
          >
            Déconnexion
          </button>
        </div>
      )}
    </div>
  );
};

export default ProfileDropdown;
