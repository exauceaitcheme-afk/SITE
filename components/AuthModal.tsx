
import React, { useState } from 'react';
import type { User } from '../App';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: (user: User) => void;
}

const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onLogin }) => {
  const [activeTab, setActiveTab] = useState<'login' | 'signup'>('login');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate login/signup
    onLogin({ name: 'Utilisateur Test', email: 'test@clicetcree.bj' });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex justify-center items-center p-4" onClick={onClose}>
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-md transform transition-all" onClick={e => e.stopPropagation()}>
        <div className="flex justify-end p-2">
            <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
        </div>
        
        <div className="p-8 pt-0">
          <div className="flex border-b mb-6">
            <button onClick={() => setActiveTab('login')} className={`flex-1 py-3 font-semibold text-center transition-colors ${activeTab === 'login' ? 'text-emerald-500 border-b-2 border-emerald-500' : 'text-slate-500'}`}>
              Connexion
            </button>
            <button onClick={() => setActiveTab('signup')} className={`flex-1 py-3 font-semibold text-center transition-colors ${activeTab === 'signup' ? 'text-emerald-500 border-b-2 border-emerald-500' : 'text-slate-500'}`}>
              Inscription
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {activeTab === 'signup' && (
              <div>
                <label htmlFor="name" className="font-medium text-slate-700">Nom complet</label>
                <input type="text" id="name" required placeholder="Votre nom" className="w-full mt-2 p-3 rounded-md bg-slate-100 border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:outline-none" />
              </div>
            )}
            <div>
              <label htmlFor="email" className="font-medium text-slate-700">Adresse e-mail</label>
              <input type="email" id="email" required placeholder="Votre email" className="w-full mt-2 p-3 rounded-md bg-slate-100 border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:outline-none" />
            </div>
            <div>
              <label htmlFor="password" className="font-medium text-slate-700">Mot de passe</label>
              <input type="password" id="password" required placeholder="••••••••" className="w-full mt-2 p-3 rounded-md bg-slate-100 border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:outline-none" />
            </div>
            {activeTab === 'login' && (
                <div className="text-right -mt-2">
                    <a href="#" className="text-sm text-emerald-600 hover:underline">Mot de passe oublié ?</a>
                </div>
            )}
            <button type="submit" className="w-full bg-emerald-500 text-white font-bold p-3 rounded-lg hover:bg-emerald-600 transition-colors duration-300">
              {activeTab === 'login' ? 'Se connecter' : 'Créer mon compte'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;
