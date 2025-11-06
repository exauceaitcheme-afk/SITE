
import React, { useState, useMemo } from 'react';

type Page = 'home' | 'create' | 'contact' | 'about' | 'marketplace' | 'account';

export interface Design {
    id: number;
    title: string;
    creator: string;
    price: string;
    imageUrl: string;
    likes: number;
    category: string;
}

interface MarketplacePageProps {
  setPage: (page: Page) => void;
  onAddToCart: (product: Design) => void;
}

const mockDesigns: Design[] = [
    { id: 1, title: 'Lion Abstrait', creator: 'Artiste Vedette', price: '25,00€', imageUrl: 'https://picsum.photos/seed/design1/500/600', likes: 120, category: 'Nouveautés' },
    { id: 2, title: 'Coucher de Soleil', creator: 'CréateurIndé', price: '22,50€', imageUrl: 'https://picsum.photos/seed/design2/500/600', likes: 350, category: 'Populaires' },
    { id: 3, title: 'Motifs Kente', creator: 'Artiste Vedette', price: '28,00€', imageUrl: 'https://picsum.photos/seed/design3/500/600', likes: 450, category: 'Populaires' },
    { id: 4, title: 'Vibes Cotonou', creator: 'CréateurLocal', price: '20,00€', imageUrl: 'https://picsum.photos/seed/design4/500/600', likes: 95, category: 'Nouveautés' },
    { id: 5, title: 'Formes Géométriques', creator: 'DesignerPro', price: '24,00€', imageUrl: 'https://picsum.photos/seed/design5/500/600', likes: 210, category: 'Populaires' },
    { id: 6, title: 'Typo Audacieuse', creator: 'CréateurIndé', price: '21,00€', imageUrl: 'https://picsum.photos/seed/design6/500/600', likes: 88, category: 'Nouveautés' },
    { id: 7, title: 'Amazone Moderne', creator: 'Artiste Vedette', price: '30,00€', imageUrl: 'https://picsum.photos/seed/design7/500/600', likes: 600, category: 'Populaires' },
    { id: 8, title: 'Faune du Bénin', creator: 'CréateurLocal', price: '23,00€', imageUrl: 'https://picsum.photos/seed/design8/500/600', likes: 150, category: 'Nouveautés' },
];

const ProductCard: React.FC<{ design: Design; onAddToCart: (product: Design) => void; }> = ({ design, onAddToCart }) => (
    <div className="group relative overflow-hidden rounded-lg shadow-md bg-white transition-transform transform hover:-translate-y-2 duration-300">
        <img src={design.imageUrl} alt={design.title} className="w-full h-72 object-cover" />
        <div className="p-4">
            <h3 className="text-lg font-bold text-slate-800 truncate">{design.title}</h3>
            <p className="text-sm text-slate-500">par {design.creator}</p>
            <div className="flex justify-between items-center mt-3">
                <span className="text-xl font-semibold text-emerald-600">{design.price}</span>
                <div className="flex items-center space-x-1 text-slate-500">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" /></svg>
                    <span>{design.likes}</span>
                </div>
            </div>
        </div>
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <button onClick={() => onAddToCart(design)} className="bg-emerald-500 text-white font-bold px-6 py-3 rounded-lg hover:bg-emerald-600">
                Ajouter au panier
            </button>
        </div>
    </div>
);

const ArtistCard: React.FC<{ name: string, specialty: string, imageUrl: string }> = ({ name, specialty, imageUrl }) => (
    <div className="flex-shrink-0 w-48 text-center space-y-2">
        <img src={imageUrl} alt={name} className="w-32 h-32 rounded-full mx-auto shadow-lg object-cover border-4 border-white" />
        <h4 className="text-lg font-semibold text-slate-800">{name}</h4>
        <p className="text-sm text-emerald-600">{specialty}</p>
    </div>
);


const MarketplacePage: React.FC<MarketplacePageProps> = ({ setPage, onAddToCart }) => {
    const [filter, setFilter] = useState('Nouveautés');
    const [sortOrder, setSortOrder] = useState('newest');

    const filteredAndSortedDesigns = useMemo(() => {
        const parsePrice = (priceStr: string) => parseFloat(priceStr.replace('€', '').replace(',', '.'));

        const filtered = mockDesigns.filter(d => 
            filter === 'Artistes' ? d.creator === 'Artiste Vedette' : d.category === filter
        );

        return filtered.sort((a, b) => {
            switch (sortOrder) {
                case 'price-asc':
                    return parsePrice(a.price) - parsePrice(b.price);
                case 'price-desc':
                    return parsePrice(b.price) - parsePrice(a.price);
                case 'likes-desc':
                    return b.likes - a.likes;
                case 'newest':
                default:
                    return b.id - a.id;
            }
        });
    }, [filter, sortOrder]);

    return (
        <div className="bg-slate-50">
            {/* Hero Section */}
            <section className="bg-white py-12">
                <div className="container mx-auto px-6 text-center">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">La Galerie des Créateurs</h1>
                    <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-600">
                        Découvrez des designs uniques créés par notre communauté et des artistes béninois de talent.
                    </p>
                    <div className="mt-8 max-w-xl mx-auto flex flex-col sm:flex-row items-center gap-2">
                        <input type="search" placeholder="Rechercher un design, un artiste..." className="w-full p-3 rounded-md bg-slate-100 border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:outline-none" />
                        <button className="w-full sm:w-auto bg-emerald-500 text-white font-bold p-3 rounded-lg hover:bg-emerald-600 transition-colors duration-300 flex-shrink-0">Rechercher</button>
                    </div>
                </div>
            </section>
            
            {/* Artists Spotlight */}
            <section className="py-16 bg-slate-100">
                <div className="container mx-auto px-6">
                    <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">Artistes à la Une</h2>
                    <div className="flex justify-center gap-8 md:gap-12 overflow-x-auto pb-4">
                        <ArtistCard name="Elom K." specialty="Art Digital & Abstrait" imageUrl="https://picsum.photos/seed/artist1/200" />
                        <ArtistCard name="Binta S." specialty="Motifs Traditionnels" imageUrl="https://picsum.photos/seed/artist2/200" />
                        <ArtistCard name="Gabin A." specialty="Typographie Créative" imageUrl="https://picsum.photos/seed/artist3/200" />
                    </div>
                </div>
            </section>

            {/* Main Grid */}
            <section className="py-20">
                <div className="container mx-auto px-6">
                    <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-10">
                        <div className="flex space-x-2 sm:space-x-4">
                            <button onClick={() => setFilter('Nouveautés')} className={`px-4 py-2 rounded-full font-semibold transition-colors ${filter === 'Nouveautés' ? 'bg-emerald-500 text-white' : 'bg-white text-slate-600 hover:bg-slate-200'}`}>Nouveautés</button>
                            <button onClick={() => setFilter('Populaires')} className={`px-4 py-2 rounded-full font-semibold transition-colors ${filter === 'Populaires' ? 'bg-emerald-500 text-white' : 'bg-white text-slate-600 hover:bg-slate-200'}`}>Populaires</button>
                            <button onClick={() => setFilter('Artistes')} className={`px-4 py-2 rounded-full font-semibold transition-colors ${filter === 'Artistes' ? 'bg-emerald-500 text-white' : 'bg-white text-slate-600 hover:bg-slate-200'}`}>Artistes Vedettes</button>
                        </div>
                        <div className="relative">
                             <select
                                value={sortOrder}
                                onChange={(e) => setSortOrder(e.target.value)}
                                className="appearance-none bg-white border border-slate-300 text-slate-700 py-2 px-4 pr-8 rounded-full leading-tight focus:outline-none focus:bg-white focus:border-emerald-500"
                            >
                                <option value="newest">Trier par : Plus récents</option>
                                <option value="likes-desc">Trier par : Popularité</option>
                                <option value="price-asc">Trier par : Prix croissant</option>
                                <option value="price-desc">Trier par : Prix décroissant</option>
                            </select>
                            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-700">
                                <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                        {filteredAndSortedDesigns.map(design => (
                            <ProductCard key={design.id} design={design} onAddToCart={onAddToCart} />
                        ))}
                    </div>
                </div>
            </section>
            
            {/* CTA Section */}
             <section className="bg-slate-800 text-white">
                <div className="container mx-auto px-6 py-20 text-center flex flex-col items-center">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Vous avez du talent ?</h2>
                    <p className="text-lg text-slate-300 mb-8 max-w-2xl mx-auto">
                        Rejoignez notre communauté de créateurs et vendez vos designs sur Clic & Crée. C'est simple, rapide et gratifiant.
                    </p>
                    <button onClick={() => setPage('create')} className="bg-emerald-500 text-white font-bold text-lg px-8 py-4 rounded-lg hover:bg-emerald-600 transition-all duration-300 transform hover:scale-110 shadow-lg">
                        Vendre ma création
                    </button>
                </div>
            </section>

        </div>
    );
};

export default MarketplacePage;
