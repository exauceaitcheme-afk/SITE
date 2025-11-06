
import React from 'react';
import Hero from './Hero';
import Vision from './Vision';
import Products from './Products';

type Page = 'home' | 'create' | 'contact' | 'about' | 'marketplace';

interface HomePageProps {
  setPage: (page: Page) => void;
}

const HomePage: React.FC<HomePageProps> = ({ setPage }) => {
  return (
    <>
      <Hero setPage={setPage} />
      <Vision />
      <Products setPage={setPage} />
    </>
  );
};

export default HomePage;