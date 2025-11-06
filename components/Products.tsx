
import React from 'react';

interface ProductCardProps {
  name: string;
  imageUrl: string;
  setPage: (page: 'create') => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ name, imageUrl, setPage }) => {
  const navigateToCreate = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setPage('create');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="group relative overflow-hidden rounded-lg shadow-lg">
      <img src={imageUrl} alt={name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
      <div className="absolute bottom-0 left-0 p-6">
        <h3 className="text-2xl font-bold text-white mb-2">{name}</h3>
        <a href="#customizer" onClick={navigateToCreate} className="text-emerald-300 font-semibold group-hover:text-white transition-colors duration-300 cursor-pointer">
          Personnaliser →
        </a>
      </div>
    </div>
  );
};

interface ProductsProps {
  setPage: (page: 'create') => void;
}

const Products: React.FC<ProductsProps> = ({ setPage }) => {
  const products = [
    { name: 'T-shirt', imageUrl: 'https://picsum.photos/400/500?random=1' },
    { name: 'Hoodie', imageUrl: 'https://picsum.photos/400/500?random=2' },
    { name: 'Casquette', imageUrl: 'https://picsum.photos/400/500?random=3' },
    { name: 'Tote Bag', imageUrl: 'https://picsum.photos/400/500?random=4' },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Nos Produits</h2>
          <p className="mt-4 text-lg text-slate-600 max-w-3xl mx-auto">
            Une sélection de produits de qualité, prêts à accueillir votre créativité.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map(p => <ProductCard key={p.name} {...p} setPage={setPage} />)}
        </div>
      </div>
    </section>
  );
};

export default Products;
