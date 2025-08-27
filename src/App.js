import React, { useState, useEffect } from 'react';

// Component Design & Data Flow:
// <App> - Root component managing current view state
// <ProductList> - Holds product state and displays product grid
// <ProductCard> - Receives product data via props
// <ProductDetail> - Fetches individual product data based on selected ID

// ProductCard Component
const ProductCard = ({ product, onProductClick }) => {
  return (
    <div 
      onClick={() => onProductClick(product.id)}
      style={{
        border: '1px solid #ddd',
        borderRadius: '8px',
        padding: '16px',
        cursor: 'pointer',
        textAlign: 'center',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        transition: 'transform 0.2s'
      }}
      onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
      onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
    >
      <img 
        src={product.image} 
        alt={product.title}
        style={{
          width: '100%',
          height: '200px',
          objectFit: 'contain',
          marginBottom: '12px'
        }}
      />
      <h3 style={{
        fontSize: '16px',
        margin: '8px 0',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap'
      }}>
        {product.title}
      </h3>
      <p style={{
        fontSize: '18px',
        fontWeight: 'bold',
        color: '#007bff',
        margin: '8px 0'
      }}>
        ${product.price}
      </p>
    </div>
  );
};

// ProductList Component - Holds state and fetches data
const ProductList = ({ onProductClick }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('https://fakestoreapi.com/products');
        const data = await response.json();
        setProducts(data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching products:', error);
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return <div style={{ textAlign: 'center', padding: '20px' }}>Loading...</div>;
  }

  return (
    <div style={{ padding: '20px' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '30px' }}>Online Store</h1>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
        gap: '20px',
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        {products.map(product => (
          <ProductCard 
            key={product.id} 
            product={product} 
            onProductClick={onProductClick}
          />
        ))}
      </div>
    </div>
  );
};

// ProductDetail Component - Fetches individual product data
const ProductDetail = ({ productId, onBackClick }) => {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await fetch(`https://fakestoreapi.com/products/${productId}`);
        const data = await response.json();
        setProduct(data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching product:', error);
        setLoading(false);
      }
    };

    fetchProduct();
  }, [productId]);

  if (loading) {
    return <div style={{ textAlign: 'center', padding: '20px' }}>Loading...</div>;
  }

  if (!product) {
    return <div style={{ textAlign: 'center', padding: '20px' }}>Product not found</div>;
  }

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <button 
        onClick={onBackClick}
        style={{
          padding: '10px 20px',
          marginBottom: '20px',
          backgroundColor: '#007bff',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer'
        }}
      >
        Back to Products
      </button>
      
      <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap' }}>
        <div style={{ flex: '1', minWidth: '300px' }}>
          <img 
            src={product.image} 
            alt={product.title}
            style={{
              width: '100%',
              maxWidth: '400px',
              height: 'auto',
              objectFit: 'contain'
            }}
          />
        </div>
        
        <div style={{ flex: '1', minWidth: '300px' }}>
          <h1 style={{ fontSize: '24px', marginBottom: '16px' }}>{product.title}</h1>
          <p style={{ 
            fontSize: '28px', 
            fontWeight: 'bold', 
            color: '#007bff',
            marginBottom: '16px' 
          }}>
            ${product.price}
          </p>
          <p style={{ 
            backgroundColor: '#f8f9fa',
            padding: '8px 12px',
            borderRadius: '4px',
            display: 'inline-block',
            marginBottom: '16px'
          }}>
            Category: {product.category}
          </p>
          <p style={{ 
            lineHeight: '1.6',
            fontSize: '16px',
            color: '#333'
          }}>
            {product.description}
          </p>
        </div>
      </div>
    </div>
  );
};

// App Component - Manages current view state
const App = () => {
  const [currentView, setCurrentView] = useState('list');
  const [selectedProductId, setSelectedProductId] = useState(null);

  const handleProductClick = (productId) => {
    setSelectedProductId(productId);
    setCurrentView('detail');
  };

  const handleBackClick = () => {
    setCurrentView('list');
    setSelectedProductId(null);
  };

  return (
    <div>
      {currentView === 'list' ? (
        <ProductList onProductClick={handleProductClick} />
      ) : (
        <ProductDetail 
          productId={selectedProductId} 
          onBackClick={handleBackClick} 
        />
      )}
    </div>
  );
};

export default App;