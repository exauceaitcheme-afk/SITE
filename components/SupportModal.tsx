
import React, { useState } from 'react';

interface SupportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const FAQItem: React.FC<{ q: string; a: string }> = ({ q, a }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-slate-200 py-4">
      <button onClick={() => setIsOpen(!isOpen)} className="w-full flex justify-between items-center text-left">
        <span className="font-semibold text-slate-800">{q}</span>
        <svg xmlns="http://www.w3.org/2000/svg" className={`h-5 w-5 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 mt-2' : 'max-h-0'}`}>
        <p className="text-slate-600 pt-2">{a}</p>
      </div>
    </div>
  );
};


const SupportModal: React.FC<SupportModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const faqs = [
    { q: "Comment fonctionne la personnalisation ?", a: "Choisissez un produit, utilisez notre outil de création pour ajouter textes et images, visualisez en 3D, puis ajoutez au panier. C'est aussi simple que ça !" },
    { q: "Quels sont les délais de livraison ?", a: "La livraison standard au Bénin prend entre 3 et 5 jours ouvrés. Nous travaillons avec des transporteurs locaux fiables pour vous livrer au plus vite." },
    { q: "Puis-je utiliser mes propres images ?", a: "Oui ! Vous pouvez importer vos propres logos, photos ou designs au format PNG ou JPG. Assurez-vous simplement qu'ils soient de bonne qualité pour un meilleur rendu." },
    { q: "Quels sont les moyens de paiement acceptés ?", a: "Nous acceptons les paiements par Mobile Money (MTN, Moov) ainsi que les cartes de crédit Visa et Mastercard via une plateforme sécurisée." },
  ];

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex justify-center items-center p-4 transition-opacity duration-300" onClick={onClose}>
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col transform transition-all duration-300 scale-95 opacity-0 animate-fade-in-scale" onClick={e => e.stopPropagation()}>
        <div className="flex justify-between items-center p-5 border-b">
          <h2 className="text-2xl font-bold text-slate-800">Centre d'Assistance</h2>
          <button onClick={onClose} className="text-slate-500 hover:text-slate-800">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>
        
        <div className="p-6 overflow-y-auto space-y-8">
          {/* FAQ Section */}
          <div>
            <h3 className="text-xl font-semibold text-slate-900 mb-2">Questions fréquentes</h3>
            <div>
              {faqs.map(faq => <FAQItem key={faq.q} {...faq} />)}
            </div>
          </div>
          
          {/* Contact Form Section */}
          <div>
            <h3 className="text-xl font-semibold text-slate-900 mb-4">Besoin d'aide supplémentaire ?</h3>
            <form className="space-y-4">
                <input type="email" placeholder="Votre email" className="w-full p-3 rounded-md bg-slate-100 border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:outline-none" />
                <textarea placeholder="Votre message..." rows={4} className="w-full p-3 rounded-md bg-slate-100 border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:outline-none"></textarea>
                <button type="submit" className="w-full bg-emerald-500 text-white font-bold p-3 rounded-lg hover:bg-emerald-600 transition-colors duration-300">
                    Envoyer votre message
                </button>
            </form>
          </div>

          {/* Direct Contact */}
          <div className="text-center">
            <h4 className="font-semibold text-slate-800 mb-3">Ou contactez-nous directement</h4>
            <div className="flex justify-center items-center space-x-6">
                <a href="https://wa.me/22900000000" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 text-slate-600 hover:text-emerald-600">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.894 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.886-.001 2.267.655 4.398 1.898 6.166l-.33 1.21-.876 3.205 3.245-.855z"></path></svg>
                    <span>WhatsApp</span>
                </a>
                <a href="mailto:contact@clicetcree.bj" className="flex items-center space-x-2 text-slate-600 hover:text-emerald-600">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                    <span>Email</span>
                </a>
            </div>
          </div>
        </div>

      </div>
      <style>{`
        @keyframes fade-in-scale {
            from { opacity: 0; transform: scale(0.95); }
            to { opacity: 1; transform: scale(1); }
        }
        .animate-fade-in-scale {
            animation: fade-in-scale 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default SupportModal;
