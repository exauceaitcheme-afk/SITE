
import React from 'react';
import type { CartItem } from '../App';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onRemove: (productId: number) => void;
  onUpdateQuantity: (productId: number, quantity: number) => void;
  cartTotal: string;
}

const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose, cartItems, onRemove, onUpdateQuantity, cartTotal }) => {
  return (
    <div className={`fixed inset-0 z-50 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50" onClick={onClose}></div>
      
      {/* Drawer */}
      <div className={`absolute top-0 right-0 h-full w-full max-w-md bg-white shadow-xl transform transition-transform duration-300 ${isOpen ? 'translate-x-0' : 'translate-x-full'} flex flex-col`}>
        <div className="flex justify-between items-center p-5 border-b">
          <h2 className="text-2xl font-bold text-slate-800">Votre Panier</h2>
          <button onClick={onClose} className="text-slate-500 hover:text-slate-800">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        {cartItems.length === 0 ? (
            <div className="flex-grow flex flex-col justify-center items-center text-center p-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-20 w-20 text-slate-300 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
                <h3 className="text-xl font-semibold text-slate-700">Votre panier est vide</h3>
                <p className="text-slate-500 mt-2">Explorez la marketplace pour trouver des créations uniques !</p>
            </div>
        ) : (
            <div className="flex-grow overflow-y-auto p-5 space-y-4">
            {cartItems.map(item => (
                <div key={item.id} className="flex items-center space-x-4">
                <img src={item.imageUrl} alt={item.title} className="w-24 h-24 rounded-md object-cover" />
                <div className="flex-grow">
                    <h4 className="font-semibold text-slate-800">{item.title}</h4>
                    <p className="text-sm text-slate-500">par {item.creator}</p>
                    <div className="flex items-center mt-2">
                        <button onClick={() => onUpdateQuantity(item.id, item.quantity - 1)} className="w-7 h-7 bg-slate-200 rounded-full">-</button>
                        <span className="w-10 text-center font-semibold">{item.quantity}</span>
                        <button onClick={() => onUpdateQuantity(item.id, item.quantity + 1)} className="w-7 h-7 bg-slate-200 rounded-full">+</button>
                    </div>
                </div>
                <div className="text-right">
                    <p className="font-bold text-slate-800">{item.price}</p>
                    <button onClick={() => onRemove(item.id)} className="text-red-500 text-sm hover:underline mt-2">
                    Retirer
                    </button>
                </div>
                </div>
            ))}
            </div>
        )}

        {cartItems.length > 0 && (
          <div className="p-5 border-t mt-auto">
            <div className="flex justify-between items-center mb-4">
              <span className="text-lg font-semibold text-slate-600">Total</span>
              <span className="text-2xl font-bold text-slate-900">{cartTotal}€</span>
            </div>
            <button className="w-full bg-emerald-500 text-white font-bold p-4 rounded-lg hover:bg-emerald-600 transition-colors duration-300">
              Lancer la commande
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartDrawer;
