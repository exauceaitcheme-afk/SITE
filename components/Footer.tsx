
import React from 'react';

type Page = 'home' | 'create' | 'contact' | 'about' | 'marketplace' | 'account';

interface FooterProps {
  setPage: (page: Page) => void;
}

const Footer: React.FC<FooterProps> = ({ setPage }) => {
  const navigateTo = (e: React.MouseEvent<HTMLAnchorElement>, page: Page, targetId?: string) => {
    e.preventDefault();
    setPage(page);
    
    setTimeout(() => {
      if (page === 'home' && targetId) {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 50);
  };
  
  return (
    <footer id="footer" className="bg-slate-900 text-slate-300 pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* About Column */}
          <div className="md:col-span-1">
            <h3 className="text-xl font-bold text-white mb-4">Clic & Crée</h3>
            <p className="text-slate-400">
              Rendre la mode personnalisée accessible à tous au Bénin. Exprimez votre créativité, créez votre marque.
            </p>
          </div>

          {/* Navigation Column */}
          <div>
            <h4 className="font-semibold text-white mb-4">Navigation</h4>
            <ul className="space-y-2">
              <li><a href="#home" onClick={(e) => navigateTo(e, 'home')} className="hover:text-emerald-400 transition-colors cursor-pointer">Accueil</a></li>
              <li><a href="#marketplace" onClick={(e) => navigateTo(e, 'marketplace')} className="hover:text-emerald-400 transition-colors cursor-pointer">Marketplace</a></li>
              <li><a href="#customizer" onClick={(e) => navigateTo(e, 'create')} className="hover:text-emerald-400 transition-colors cursor-pointer">Personnalisation</a></li>
              <li><a href="#about" onClick={(e) => navigateTo(e, 'about')} className="hover:text-emerald-400 transition-colors cursor-pointer">À propos</a></li>
               <li><a href="#contact" onClick={(e) => navigateTo(e, 'contact')} className="hover:text-emerald-400 transition-colors cursor-pointer">Contact</a></li>
            </ul>
          </div>

          {/* Legal Column */}
          <div>
            <h4 className="font-semibold text-white mb-4">Légal</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Conditions Générales</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Politique de Confidentialité</a></li>
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h4 className="font-semibold text-white mb-4">Contact</h4>
            <ul className="space-y-2 text-slate-400">
              <li><a href="mailto:contact@clicetcree.bj" className="hover:text-emerald-400 transition-colors">contact@clicetcree.bj</a></li>
              <li><a href="https://wa.me/22900000000" target="_blank" rel="noopener noreferrer" className="hover:text-emerald-400 transition-colors">WhatsApp Business</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-700 pt-8 flex flex-col sm:flex-row justify-between items-center text-center">
            <p className="text-slate-400">© {new Date().getFullYear()} Clic & Crée – Tous droits réservés | Made in Bénin 🇧🇯</p>
            <div className="flex justify-center space-x-4 mt-4 sm:mt-0">
                <a href="#" className="hover:text-white" aria-label="Instagram">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.85s-.011 3.584-.069 4.85c-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07s-3.584-.012-4.85-.07c-3.252-.148-4.771-1.691-4.919-4.919-.058-1.265-.069-1.645-.069-4.85s.011-3.584.069-4.85c.149-3.225 1.664-4.771 4.919-4.919 1.266-.058 1.644-.07 4.85-.07m0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948s.014 3.667.072 4.947c.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072s3.667-.014 4.947-.072c4.358-.2 6.78-2.618 6.98-6.98.059-1.281.073-1.689.073-4.948s-.014-3.667-.072-4.947c-.2-4.358-2.618-6.78-6.98-6.98C15.667.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.88 1.44 1.44 0 000-2.88z"></path></svg>
                </a>
                <a href="#" className="hover:text-white" aria-label="TikTok">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12.525.02c1.31-.02 2.61-.01 3.91.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-2.43.05-4.88-.36-7.02-1.88-1.82-1.26-3.09-3.11-3.6-5.23-.45-1.81-.3-3.75.028-5.59.52-1.64 1.47-3.05 2.85-4.14 1.45-1.16 3.19-1.89 5.02-2.03 1.83-.14 3.65-.04 5.46.33v4.03c-1.45-.44-2.99-.44-4.44.02-1.16.36-2.09 1.25-2.42 2.45-.22.8-.25 1.68-.08 2.52.19.95.78 1.81 1.63 2.38.85.58 1.88.85 2.93.83.95-.01 1.89-.25 2.75-.78v-4.4c-.11-.03-.22-.07-.33-.1-.95-.3-1.65-1.12-1.9-2.18-.23-1.05-.1-2.18.33-3.22.44-1.04 1.23-1.89 2.22-2.45a5.59 5.59 0 013.31-1.16c.05-2.07-.09-4.14-.1-6.21-1.31.02-2.61.01-3.91-.02z"></path></svg>
                </a>
                <a href="#" className="hover:text-white" aria-label="WhatsApp">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.894 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.886-.001 2.267.655 4.398 1.898 6.166l-.33 1.21-.876 3.205 3.245-.855z"></path></svg>
                </a>
            </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
