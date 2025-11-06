
import React, { useState, useMemo, useEffect } from 'react';
import Header from './components/Header';
import HomePage from './components/HomePage';
import Customizer3D from './components/Customizer3D';
import ContactPage from './components/ContactPage';
import AboutPage from './components/AboutPage';
import Footer from './components/Footer';
import MarketplacePage, { Design } from './components/MarketplacePage';
import CartDrawer from './components/CartDrawer';
import SupportButton from './components/SupportButton';
import SupportModal from './components/SupportModal';
import SplashScreen from './components/SplashScreen';
import AuthModal from './components/AuthModal';
import AccountPage from './components/AccountPage';

export type Page = 'home' | 'create' | 'contact' | 'about' | 'marketplace' | 'account';

export interface CartItem extends Design {
  quantity: number;
}

export interface User {
    name: string;
    email: string;
    avatarUrl?: string;
}

const App: React.FC = () => {
  const [page, setPage] = useState<Page>('home');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSupportModalOpen, setIsSupportModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [redirectPage, setRedirectPage] = useState<Page | null>(null);

  const navigate = (page: Page) => {
    if ((page === 'account' || page === 'marketplace' || page === 'create') && !isAuthenticated) {
        setRedirectPage(page);
        setIsAuthModalOpen(true);
        return;
    }
    setPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  
  const handleLogin = (user: User) => {
    setCurrentUser(user);
    setIsAuthenticated(true);
    setIsAuthModalOpen(false);
    if (redirectPage) {
        setPage(redirectPage);
        setRedirectPage(null);
    } else {
        setPage('account');
    }
  };
  
  const handleLogout = () => {
    setCurrentUser(null);
    setIsAuthenticated(false);
    setPage('home');
  };

  const handleCloseAuthModal = () => {
    setIsAuthModalOpen(false);
    setRedirectPage(null);
  };

  const handleAddToCart = (product: Design) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const handleRemoveFromCart = (productId: number) => {
    setCart(cart.filter(item => item.id !== productId));
  };

  const handleUpdateQuantity = (productId: number, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveFromCart(productId);
    } else {
      setCart(cart.map(item => item.id === productId ? { ...item, quantity } : item));
    }
  };
  
  const cartCount = useMemo(() => cart.reduce((count, item) => count + item.quantity, 0), [cart]);
  const cartTotal = useMemo(() => {
    return cart.reduce((total, item) => {
      const price = parseFloat(item.price.replace('€', '').replace(',', '.'));
      return total + price * item.quantity;
    }, 0).toFixed(2);
  }, [cart]);
  
  if (isLoading) {
    return <SplashScreen onFinished={() => setIsLoading(false)} />;
  }

  return (
    <div className="bg-slate-50 text-slate-800 font-sans flex flex-col min-h-screen">
      <Header 
        setPage={navigate} 
        cartCount={cartCount} 
        onCartClick={() => setIsCartOpen(true)}
        isAuthenticated={isAuthenticated}
        user={currentUser}
        onLoginClick={() => setIsAuthModalOpen(true)}
        onLogout={handleLogout}
      />
      <main className="flex-grow">
        {page === 'home' && <HomePage setPage={navigate} />}
        {page === 'create' && <Customizer3D />}
        {page === 'contact' && <ContactPage />}
        {page === 'about' && <AboutPage setPage={navigate} />}
        {page === 'marketplace' && <MarketplacePage setPage={navigate} onAddToCart={handleAddToCart} />}
        {page === 'account' && currentUser && <AccountPage user={currentUser} />}
      </main>
      <Footer setPage={navigate} />
      <CartDrawer 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        onRemove={handleRemoveFromCart}
        onUpdateQuantity={handleUpdateQuantity}
        cartTotal={cartTotal}
      />
      <SupportButton onClick={() => setIsSupportModalOpen(true)} />
      <SupportModal isOpen={isSupportModalOpen} onClose={() => setIsSupportModalOpen(false)} />
      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={handleCloseAuthModal}
        onLogin={handleLogin}
      />
    </div>
  );
};

export default App;
