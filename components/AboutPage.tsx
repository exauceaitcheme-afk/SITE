
import React from 'react';

type Page = 'home' | 'create' | 'contact' | 'about' | 'marketplace' | 'account';

interface AboutPageProps {
  setPage: (page: Page) => void;
}

const ValueCard: React.FC<{ icon: React.ReactNode; title: string; description: string }> = ({ icon, title, description }) => (
  <div className="bg-slate-50 p-6 rounded-lg text-center transition-transform transform hover:scale-105">
    <div className="flex justify-center items-center mb-4 text-emerald-500">
      {icon}
    </div>
    <h3 className="text-xl font-bold text-slate-800 mb-2">{title}</h3>
    <p className="text-slate-600">{description}</p>
  </div>
);

const TeamMemberCard: React.FC<{ imageUrl: string; name: string; role: string }> = ({ imageUrl, name, role }) => (
    <div className="text-center">
        <img src={imageUrl} alt={name} className="w-32 h-32 rounded-full mx-auto mb-4 shadow-lg object-cover" />
        <h4 className="text-xl font-semibold text-slate-800">{name}</h4>
        <p className="text-emerald-600">{role}</p>
    </div>
);

const AboutPage: React.FC<AboutPageProps> = ({ setPage }) => {
    const navigateTo = (e: React.MouseEvent<HTMLButtonElement>, page: Page) => {
        e.preventDefault();
        setPage(page);
    };

  const values = [
    {
      icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" /></svg>,
      title: 'Créativité',
      description: 'Libérer l\'expression personnelle à travers la mode.'
    },
    {
      icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>,
      title: 'Qualité',
      description: 'Des produits durables et un savoir-faire artisanal local.'
    },
    {
      icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2h10a2 2 0 002-2v-1a2 2 0 012-2h1.945M7.707 4.293l.586-.586a2 2 0 012.828 0l2.172 2.172a2 2 0 010 2.828l-2.172 2.172a2 2 0 01-2.828 0l-.586-.586M16.293 4.293l.586-.586a2 2 0 00-2.828 0l-2.172 2.172a2 2 0 000 2.828l2.172 2.172a2 2 0 002.828 0l.586-.586" /></svg>,
      title: 'Communauté',
      description: 'Tisser des liens entre créateurs, artistes et clients.'
    },
    {
      icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>,
      title: 'Impact',
      description: 'Soutenir l\'économie locale et promouvoir la culture béninoise.'
    }
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative bg-slate-800 text-white py-20 md:py-32 text-center">
        <div className="container mx-auto px-6 z-10 relative">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">Notre Histoire, Votre Style.</h1>
          <p className="mt-6 max-w-3xl mx-auto text-lg md:text-xl text-slate-300">
            Clic & Crée est né d'une idée simple : rendre la mode aussi unique que la personne qui la porte. Nous sommes plus qu'une boutique, nous sommes un mouvement.
          </p>
        </div>
      </section>

      {/* Our Mission */}
      <section className="py-20">
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Notre Mission</h2>
            <p className="text-lg text-slate-600 mb-4">
              Nous croyons que chaque individu mérite de porter sa créativité. Notre mission est de démystifier la personnalisation de vêtements pour la rendre simple, amusante et accessible à tous au Bénin et au-delà.
            </p>
            <p className="text-lg text-slate-600">
              En connectant la technologie à l'artisanat local, nous offrons une plateforme où votre imagination prend vie, tout en soutenant l'économie et les talents de notre communauté.
            </p>
          </div>
          <div className="rounded-lg overflow-hidden shadow-2xl">
            <img src="https://picsum.photos/600/450?random=10" alt="Atelier de création" className="w-full h-full object-cover"/>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-slate-100">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Nos Valeurs Fondamentales</h2>
            <p className="mt-4 text-lg text-slate-600 max-w-3xl mx-auto">
              Ce qui nous guide chaque jour.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map(value => <ValueCard key={value.title} {...value} />)}
          </div>
        </div>
      </section>
      
      {/* Our Team */}
       <section className="py-20">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Notre Équipe</h2>
          <p className="mt-4 mb-12 text-lg text-slate-600 max-w-3xl mx-auto">
            Rencontrez les passionnés qui transforment vos idées en réalité.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-10">
            <TeamMemberCard imageUrl="https://picsum.photos/200/200?random=7" name="Anna G." role="Fondatrice & Visionnaire" />
            <TeamMemberCard imageUrl="https://picsum.photos/200/200?random=8" name="Paul A." role="Responsable Technique" />
            <TeamMemberCard imageUrl="https://picsum.photos/200/200?random=9" name="Marie B." role="Relations Artistes" />
          </div>
        </div>
       </section>
       
      {/* CTA Section */}
      <section className="bg-emerald-500 text-white">
        <div className="container mx-auto px-6 py-20 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Prêt à exprimer votre style ?</h2>
            <p className="text-lg text-emerald-100 mb-8 max-w-2xl mx-auto">
                Votre prochaine création favorite vous attend. Lancez-vous et donnez vie à vos idées.
            </p>
            <button onClick={(e) => navigateTo(e, 'create')} className="bg-white text-emerald-600 font-bold text-lg px-8 py-4 rounded-lg hover:bg-slate-100 transition-all duration-300 transform hover:scale-110 shadow-lg">
                Commencer la création
            </button>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
