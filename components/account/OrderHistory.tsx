
import React from 'react';

const mockOrders = [
    { id: 'CC-2024-001', date: '15 Juil. 2024', status: 'Livrée', total: '45,50€', items: 2 },
    { id: 'CC-2024-002', date: '28 Juil. 2024', status: 'En cours', total: '25,00€', items: 1 },
    { id: 'CC-2024-003', date: '02 Août. 2024', status: 'Expédiée', total: '78,00€', items: 3 },
];

const StatusBadge: React.FC<{ status: string }> = ({ status }) => {
    const statusClasses = {
        'Livrée': 'bg-green-100 text-green-800',
        'En cours': 'bg-yellow-100 text-yellow-800',
        'Expédiée': 'bg-blue-100 text-blue-800',
        'Annulée': 'bg-red-100 text-red-800',
    };
    return (
        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${statusClasses[status] || 'bg-slate-100 text-slate-800'}`}>
            {status}
        </span>
    );
};

const OrderHistory: React.FC = () => {
    return (
        <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-800 mb-6">Historique des Commandes</h1>

            {mockOrders.length === 0 ? (
                <p className="text-slate-600">Vous n'avez pas encore passé de commande.</p>
            ) : (
                <div className="overflow-x-auto">
                    <table className="min-w-full bg-white">
                        <thead className="bg-slate-50">
                            <tr>
                                <th className="text-left py-3 px-4 uppercase font-semibold text-sm text-slate-600">Commande</th>
                                <th className="text-left py-3 px-4 uppercase font-semibold text-sm text-slate-600">Date</th>
                                <th className="text-left py-3 px-4 uppercase font-semibold text-sm text-slate-600">Statut</th>
                                <th className="text-left py-3 px-4 uppercase font-semibold text-sm text-slate-600">Total</th>
                                <th className="text-left py-3 px-4 uppercase font-semibold text-sm text-slate-600"></th>
                            </tr>
                        </thead>
                        <tbody className="text-slate-700">
                            {mockOrders.map(order => (
                                <tr key={order.id} className="border-b border-slate-200 hover:bg-slate-50">
                                    <td className="py-3 px-4 font-semibold text-emerald-600">{order.id}</td>
                                    <td className="py-3 px-4">{order.date}</td>
                                    <td className="py-3 px-4"><StatusBadge status={order.status} /></td>
                                    <td className="py-3 px-4">{order.total}</td>
                                    <td className="py-3 px-4">
                                        <a href="#" className="text-emerald-600 hover:underline text-sm font-semibold">Voir détails</a>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default OrderHistory;
