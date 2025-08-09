import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';
import ProductList from './components/ProductList';
import AddProductForm from './components/AddProductForm';
import SearchBar from './components/SearchBar';

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('price');

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/products');
      setProducts(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch products');
      console.error('Error fetching products:', err);
    } finally {
      setLoading(false);
    }
  };

  const addProduct = async (productData) => {
    try {
      const response = await axios.post('/api/products', productData);
      setProducts([...products, response.data]);
      setError(null);
      return true;
    } catch (err) {
      setError('Failed to add product');
      console.error('Error adding product:', err);
      return false;
    }
  };
  const deleteProduct = async (id) => {
    try {
      await axios.delete(`/api/products/${id}`);
      setProducts(products.filter(product => product._id !== id));
      setError(null);
      return true;
    } catch (err) {
      setError('Failed to delete product');
      console.error('Error deleting product:', err);
      return false;
    }
  };

  const filteredAndSortedProducts = products
    .filter(product => 
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.category.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === 'price') {
        return a.price - b.price;
      } else if (sortBy === 'name') {
        return a.name.localeCompare(b.name);
      }
      return 0;
    });

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="App">
      <div className="container">
        <header className="header">
          <h1>Product Management Application</h1>
        </header>

        {error && (
          <div className="alert alert-error">
            {error}
          </div>
        )}

        <div className="main-content">
          <div className="left-panel">
            <AddProductForm onAddProduct={addProduct} />
          </div>
          
          <div className="right-panel">
            <div className="controls">
              <SearchBar 
                searchTerm={searchTerm} 
                onSearchChange={setSearchTerm} 
              />
              <div className="sort-controls">
                <label htmlFor="sort-select">Sort by:</label>
                <select 
                  id="sort-select"
                  value={sortBy} 
                  onChange={(e) => setSortBy(e.target.value)}
                  className="form-control"
                >
                  <option value="price">Price (Low to High)</option>
                  <option value="name">Name (A-Z)</option>
                </select>
              </div>
            </div>
            
            <ProductList 
              products={filteredAndSortedProducts}
              onDeleteProduct={deleteProduct}
              loading={loading}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
