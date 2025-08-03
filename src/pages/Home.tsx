import React, { useEffect, useState, useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';

const Home: React.FC = () => {
  const [products, setProducts] = useState<any[]>([]);
  const { theme } = useContext(ThemeContext);

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  const isCardLayout = theme.layout === 'cards';

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Home Page</h1>
      <div className={`${isCardLayout ? 'grid md:grid-cols-3 gap-4' : 'flex flex-col gap-4'}`}>
        {products.map((p) => (
          <div key={p.id} className={`p-4 border rounded-lg shadow ${isCardLayout ? 'bg-white' : 'bg-transparent'} transition-transform hover:scale-105`}>
            <img src={p.image} alt={p.title} className="h-32 mx-auto" />
            <h2 className="font-bold mt-2">{p.title}</h2>
            <p className="text-sm">{p.description.substring(0, 60)}...</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;