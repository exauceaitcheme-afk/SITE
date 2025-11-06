
import React from 'react';

interface HeroProps {
  setPage: (page: 'create') => void;
}

const Hero: React.FC<HeroProps> = ({ setPage }) => {
  const navigateToCreate = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setPage('create');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative h-[60vh] md:h-[80vh] flex items-center justify-center text-center text-white bg-cover bg-center" style={{ backgroundImage: "url('https://picsum.photos/1920/1080?grayscale&blur=2')" }}>
      <div className="absolute inset-0 bg-slate-900/60"></div>
      <div className="relative z-10 px-6">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4 leading-tight">
          Créez votre style.
          <br />
          <span className="text-emerald-400">Personnalisez en quelques clics.</span>
        </h1>
        <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-300 mb-8">
          Ne portez plus des vêtements aléatoires ! Créez des vêtements uniques ! Créez votre Marque.
        </p>
        <a href="#customizer" onClick={navigateToCreate} className="bg-emerald-500 text-white font-bold text-lg px-8 py-4 rounded-lg hover:bg-emerald-600 transition-all duration-300 transform hover:scale-110 shadow-lg cursor-pointer">
          Lancer la personnalisation
        </a>
      </div>
    </section>
  );
};

export default Hero;
