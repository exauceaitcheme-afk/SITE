
import React from 'react';
import type { User } from '../../App';

interface DashboardProps {
    user: User;
}

const StatCard: React.FC<{ title: string; value: string | number; icon: React.ReactNode }> = ({ title, value, icon }) => (
    <div className="bg-slate-50 p-6 rounded-lg flex items-center space-x-4">
        <div className="bg-emerald-100 text-emerald-600 p-3 rounded-full">
            {icon}
        </div>
        <div>
            <p className="text-sm text-slate-500">{title}</p>
            <p className="text-2xl font-bold text-slate-800">{value}</p>
        </div>
    </div>
);


const Dashboard: React.FC<DashboardProps> = ({ user }) => {
    return (
        <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-800 mb-2">
                Bienvenue, {user.name.split(' ')[0]} !
            </h1>
            <p className="text-slate-600 mb-8">
                C'est un plaisir de vous revoir. Voici un aperçu de votre compte.
            </p>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                <StatCard 
                    title="Commandes totales" 
                    value={3} 
                    icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>} 
                />
                 <StatCard 
                    title="Designs sauvegardés" 
                    value={5} 
                    icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>}
                />
                 <StatCard 
                    title="Crédits" 
                    value={"0 €"} 
                    icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" /></svg>}
                />
            </div>
            
            <div>
                <h2 className="text-xl font-bold text-slate-800 mb-4">Accès Rapide</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                    <button className="bg-emerald-500 text-white font-semibold p-4 rounded-lg hover:bg-emerald-600 transition-colors text-left">
                        <h3 className="font-bold text-lg">Créer un nouveau design</h3>
                        <p className="text-sm text-emerald-100">Laissez libre cours à votre imagination.</p>
                    </button>
                    <button className="bg-slate-800 text-white font-semibold p-4 rounded-lg hover:bg-slate-700 transition-colors text-left">
                        <h3 className="font-bold text-lg">Explorer la Marketplace</h3>
                        <p className="text-sm text-slate-300">Découvrez les créations de la communauté.</p>
                    </button>
                </div>
            </div>

        </div>
    );
};

export default Dashboard;
