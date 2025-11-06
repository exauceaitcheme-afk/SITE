
import React from 'react';

const ContactInfoItem: React.FC<{ icon: React.ReactNode; title: string; children: React.ReactNode }> = ({ icon, title, children }) => (
    <div className="flex items-start space-x-4">
        <div className="flex-shrink-0 text-emerald-500 mt-1">
            {icon}
        </div>
        <div>
            <h4 className="font-semibold text-lg text-slate-800">{title}</h4>
            <div className="text-slate-600">{children}</div>
        </div>
    </div>
);

const ContactPage: React.FC = () => {
  return (
    <section id="contact-page" className="py-20 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Contactez-nous</h2>
          <p className="mt-4 text-lg text-slate-600 max-w-3xl mx-auto">
            Une question, une idée de partenariat ou un projet d'investissement ? Nous sommes à votre écoute.
          </p>
        </div>
        <div className="max-w-6xl mx-auto bg-white p-8 md:p-12 rounded-lg shadow-xl grid md:grid-cols-2 gap-12">
          {/* Form Section */}
          <div>
            <h3 className="text-2xl font-bold text-slate-800 mb-6">Envoyez-nous un message</h3>
            <form className="space-y-5">
                <div>
                    <label htmlFor="name" className="font-medium text-slate-700">Nom complet</label>
                    <input type="text" id="name" placeholder="Votre nom" className="w-full mt-2 p-3 rounded-md bg-slate-100 border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:outline-none" />
                </div>
                <div>
                    <label htmlFor="email" className="font-medium text-slate-700">Adresse e-mail</label>
                    <input type="email" id="email" placeholder="Votre email" className="w-full mt-2 p-3 rounded-md bg-slate-100 border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:outline-none" />
                </div>
                <div>
                    <label htmlFor="subject" className="font-medium text-slate-700">Sujet</label>
                    <input type="text" id="subject" placeholder="Sujet de votre message" className="w-full mt-2 p-3 rounded-md bg-slate-100 border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:outline-none" />
                </div>
              <textarea placeholder="Votre message" rows={5} className="w-full mt-2 p-3 rounded-md bg-slate-100 border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:outline-none"></textarea>
              <button type="submit" className="w-full bg-emerald-500 text-white font-bold p-3 rounded-lg hover:bg-emerald-600 transition-colors duration-300">
                Envoyer le Message
              </button>
            </form>
          </div>
          {/* Contact Info Section */}
          <div className="space-y-8">
            <h3 className="text-2xl font-bold text-slate-800 mb-6">Autres moyens de nous joindre</h3>
            <ContactInfoItem 
              icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>}
              title="Par E-mail"
            >
              <a href="mailto:contact@clicetcree.bj" className="text-emerald-600 hover:underline">contact@clicetcree.bj</a>
              <p className="text-sm text-slate-500">Réponse sous 24h ouvrées</p>
            </ContactInfoItem>
            <ContactInfoItem 
              icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>}
              title="Par WhatsApp"
            >
              <a href="https://wa.me/22900000000" target="_blank" rel="noopener noreferrer" className="text-emerald-600 hover:underline">+229 00 00 00 00</a>
               <p className="text-sm text-slate-500">Pour les demandes urgentes et partenariats</p>
            </ContactInfoItem>
            <ContactInfoItem 
              icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>}
              title="Notre Bureau"
            >
              <p>Carrefour Maro-Militaire</p>
              <p>Cotonou, Bénin</p>
            </ContactInfoItem>

            <div className="pt-6 border-t border-slate-200">
                <h4 className="font-semibold text-lg text-slate-800 mb-3">Suivez-nous</h4>
                <div className="flex space-x-4">
                    <a href="#" className="text-slate-500 hover:text-emerald-500" aria-label="Instagram">
                        <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.85s-.011 3.584-.069 4.85c-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07s-3.584-.012-4.85-.07c-3.252-.148-4.771-1.691-4.919-4.919-.058-1.265-.069-1.645-.069-4.85s.011-3.584.069-4.85c.149-3.225 1.664-4.771 4.919-4.919 1.266-.058 1.644-.07 4.85-.07m0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948s.014 3.667.072 4.947c.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072s3.667-.014 4.947-.072c4.358-.2 6.78-2.618 6.98-6.98.059-1.281.073-1.689.073-4.948s-.014-3.667-.072-4.947c-.2-4.358-2.618-6.78-6.98-6.98C15.667.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.88 1.44 1.44 0 000-2.88z"></path></svg>
                    </a>
                    <a href="#" className="text-slate-500 hover:text-emerald-500" aria-label="TikTok">
                        <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24"><path d="M12.525.02c1.31-.02 2.61-.01 3.91.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-2.43.05-4.88-.36-7.02-1.88-1.82-1.26-3.09-3.11-3.6-5.23-.45-1.81-.3-3.75.28-5.59.52-1.64 1.47-3.05 2.85-4.14 1.45-1.16 3.19-1.89 5.02-2.03 1.83-.14 3.65-.04 5.46.33v4.03c-1.45-.44-2.99-.44-4.44.02-1.16.36-2.09 1.25-2.42 2.45-.22.8-.25 1.68-.08 2.52.19.95.78 1.81 1.63 2.38.85.58 1.88.85 2.93.83.95-.01 1.89-.25 2.75-.78v-4.4c-.11-.03-.22-.07-.33-.1-.95-.3-1.65-1.12-1.9-2.18-.23-1.05-.1-2.18.33-3.22.44-1.04 1.23-1.89 2.22-2.45a5.59 5.59 0 013.31-1.16c.05-2.07-.09-4.14-.1-6.21-1.31.02-2.61.01-3.91-.02z"></path></svg>
                    </a>
                </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactPage;
