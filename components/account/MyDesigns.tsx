
import React from 'react';

const mockDesigns = [
    { id: 1, name: 'Mon T-shirt Lion', imageUrl: 'https://picsum.photos/seed/mydesign1/400/500', lastEdited: '01 Août. 2024' },
    { id: 2, name: 'Hoodie Coucher de soleil', imageUrl: 'https://picsum.photos/seed/mydesign2/400/500', lastEdited: '25 Juil. 2024' },
    { id: 3, name: 'Casquette Vibes', imageUrl: 'https://picsum.photos/seed/mydesign3/400/500', lastEdited: '12 Juil. 2024' },
];

const DesignCard: React.FC<{ design: typeof mockDesigns[0] }> = ({ design }) => (
    <div className="group relative bg-white rounded-lg shadow-md overflow-hidden">
        <img src={design.imageUrl} alt={design.name} className="w-full h-64 object-cover" />
        <div className="p-4">
            <h3 className="font-bold text-slate-800 truncate">{design.name}</h3>
            <p className="text-sm text-slate-500">Modifié le : {design.lastEdited}</p>
        </div>
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center space-x-4 opacity-0 group-hover:opacity-100 transition-opacity">
            <button className="bg-emerald-500 text-white font-semibold px-4 py-2 rounded-lg text-sm hover:bg-emerald-600">Modifier</button>
            <button className="bg-red-500 text-white font-semibold px-4 py-2 rounded-lg text-sm hover:bg-red-600">Supprimer</button>
        </div>
    </div>
);


const MyDesigns: React.FC = () => {
    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl sm:text-3xl font-bold text-slate-800">Mes Designs</h1>
                <button className="bg-emerald-500 text-white font-bold px-4 py-2 rounded-lg hover:bg-emerald-600 transition-colors">
                    Nouveau Design
                </button>
            </div>
            
            {mockDesigns.length === 0 ? (
                <div className="text-center py-12 border-2 border-dashed rounded-lg">
                     <p className="text-slate-600">Vous n'avez aucun design sauvegardé.</p>
                     <p className="text-sm text-slate-500 mt-2">Commencez à créer dès maintenant !</p>
                </div>
            ) : (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {mockDesigns.map(design => <DesignCard key={design.id} design={design} />)}
                </div>
            )}
        </div>
    );
};

export default MyDesigns;
