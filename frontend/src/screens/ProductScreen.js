
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

function ProductScreen() {
  const { id } = useParams();
  const [product, setProduct] = useState({});

  useEffect(() => {
    const fetchProduct = async () => {
      const { data } = await axios.get(`http://localhost:5000/api/products/${id}`);
      setProduct(data);
    };
    fetchProduct();
  }, [id]);

  return (
    <div>
      <Link to="/">Go Back</Link>
      <div style={{ display: 'flex', gap: '30px', marginTop: '20px' }}>
        <img src={product.image} alt={product.name} style={{ width: '400px' }} />
        <div>
          <h2>{product.name}</h2>
          <p>Price: ${product.price}</p>
          <p>{product.description}</p>
          <button>Add to Cart</button>
        </div>
      </div>
    </div>
  );
}

export default ProductScreen;