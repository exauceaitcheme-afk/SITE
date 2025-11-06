
import React, { useState } from 'react';
import type { User } from '../App';
import Dashboard from './account/Dashboard';
import OrderHistory from './account/OrderHistory';
import MyDesigns from './account/MyDesigns';
import AccountSettings from './account/AccountSettings';

type AccountTab = 'dashboard' | 'orders' | 'designs' | 'settings';

interface AccountPageProps {
  user: User;
}

const NavItem: React.FC<{
    icon: React.ReactNode;
    label: string;
    isActive: boolean;
    onClick: () => void;
}> = ({ icon, label, isActive, onClick }) => (
    <button
        onClick={onClick}
        className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors duration-200 ${
            isActive ? 'bg-emerald-500 text-white font-semibold' : 'text-slate-600 hover:bg-slate-200'
        }`}
    >
        {icon}
        <span>{label}</span>
    </button>
);


const AccountPage: React.FC<AccountPageProps> = ({ user }) => {
    const [activeTab, setActiveTab] = useState<AccountTab>('dashboard');

    const renderContent = () => {
        switch (activeTab) {
            case 'dashboard': return <Dashboard user={user} />;
            case 'orders': return <OrderHistory />;
            case 'designs': return <MyDesigns />;
            case 'settings': return <AccountSettings user={user} />;
            default: return <Dashboard user={user} />;
        }
    }

    return (
        <div className="bg-slate-100 py-12">
            <div className="container mx-auto px-6">
                <div className="grid md:grid-cols-12 gap-8">
                    {/* Sidebar */}
                    <aside className="md:col-span-3">
                        <div className="bg-white p-4 rounded-lg shadow-md space-y-2">
                            <NavItem
                                icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" /></svg>}
                                label="Tableau de bord"
                                isActive={activeTab === 'dashboard'}
                                onClick={() => setActiveTab('dashboard')}
                            />
                            <NavItem
                                icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" /><path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd" /></svg>}
                                label="Mes Commandes"
                                isActive={activeTab === 'orders'}
                                onClick={() => setActiveTab('orders')}
                            />
                             <NavItem
                                icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" /></svg>}
                                label="Mes Designs"
                                isActive={activeTab === 'designs'}
                                onClick={() => setActiveTab('designs')}
                            />
                            <NavItem
                                icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01-.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" /></svg>}
                                label="Paramètres"
                                isActive={activeTab === 'settings'}
                                onClick={() => setActiveTab('settings')}
                            />
                        </div>
                    </aside>

                    {/* Content */}
                    <main className="md:col-span-9">
                        <div className="bg-white p-6 sm:p-8 rounded-lg shadow-md min-h-[60vh]">
                           {renderContent()}
                        </div>
                    </main>
                </div>
            </div>
        </div>
    );
};

export default AccountPage;
