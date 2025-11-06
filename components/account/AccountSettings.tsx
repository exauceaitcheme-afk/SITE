
import React from 'react';
import type { User } from '../../App';

interface AccountSettingsProps {
    user: User;
}

const AccountSettings: React.FC<AccountSettingsProps> = ({ user }) => {
    return (
        <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-800 mb-6">Paramètres du Compte</h1>

            {/* Profile Information */}
            <div className="mb-8 p-6 bg-slate-50 rounded-lg">
                <h2 className="text-xl font-bold text-slate-800 mb-4">Informations du Profil</h2>
                <form className="space-y-4">
                    <div>
                        <label htmlFor="fullName" className="font-medium text-slate-700">Nom complet</label>
                        <input type="text" id="fullName" defaultValue={user.name} className="w-full mt-1 p-3 rounded-md bg-white border border-slate-300 focus:ring-2 focus:ring-emerald-500 focus:outline-none" />
                    </div>
                    <div>
                        <label htmlFor="email" className="font-medium text-slate-700">Adresse e-mail</label>
                        <input type="email" id="email" defaultValue={user.email} className="w-full mt-1 p-3 rounded-md bg-white border border-slate-300 focus:ring-2 focus:ring-emerald-500 focus:outline-none" />
                    </div>
                    <div className="text-right">
                        <button type="submit" className="bg-emerald-500 text-white font-bold px-5 py-2 rounded-lg hover:bg-emerald-600 transition-colors">
                            Enregistrer
                        </button>
                    </div>
                </form>
            </div>

            {/* Change Password */}
            <div className="p-6 bg-slate-50 rounded-lg">
                 <h2 className="text-xl font-bold text-slate-800 mb-4">Changer le mot de passe</h2>
                <form className="space-y-4">
                    <div>
                        <label htmlFor="currentPassword" className="font-medium text-slate-700">Mot de passe actuel</label>
                        <input type="password" id="currentPassword" placeholder="••••••••" className="w-full mt-1 p-3 rounded-md bg-white border border-slate-300 focus:ring-2 focus:ring-emerald-500 focus:outline-none" />
                    </div>
                    <div>
                        <label htmlFor="newPassword" className="font-medium text-slate-700">Nouveau mot de passe</label>
                        <input type="password" id="newPassword" placeholder="••••••••" className="w-full mt-1 p-3 rounded-md bg-white border border-slate-300 focus:ring-2 focus:ring-emerald-500 focus:outline-none" />
                    </div>
                     <div className="text-right">
                        <button type="submit" className="bg-emerald-500 text-white font-bold px-5 py-2 rounded-lg hover:bg-emerald-600 transition-colors">
                            Mettre à jour
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AccountSettings;
