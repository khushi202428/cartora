
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function HomeScreen() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      const { data } = await axios.get('http://localhost:5000/api/products');
      setProducts(data);
    };
    fetchProducts();
  }, []);

  return (
    <div>
      <h1>Latest Products</h1>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
        {products.map((p) => (
          <div key={p._id} className="product-card" style={{ border: '1px solid #ddd', padding: '10px' }}>
            <Link to={`/product/${p._id}`}>
              <img src={p.image} alt={p.name} style={{ width: '200px' }} />
              <h3>{p.name}</h3>
            </Link>
            <p>${p.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default HomeScreen;