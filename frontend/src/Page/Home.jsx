import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function ProductPage() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // Fetch produk dari Laravel API
  useEffect(() => {
    fetch('http://127.0.0.1:8000/api/home')
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setFilteredProducts(data);
      })
      .catch((err) => console.error('Gagal fetch:', err));
  }, []);

  // Logout
  const handleLogout = () => {
    localStorage.removeItem('token');
    window.location.href = '/login';
  };

  // Handle tambah ke cart
  const handleAddToCart = (product) => {
    const existingIndex = cart.findIndex((item) => item.id === product.id);
    let updatedCart = [];

    if (existingIndex !== -1) {
      // Produk sudah ada → tambah quantity
      updatedCart = cart.map((item, index) =>
        index === existingIndex
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    } else {
      // Produk baru → tambah ke cart
      updatedCart = [...cart, { ...product, quantity: 1 }];
    }

    setCart(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
    alert(`${product.name} ditambahkan ke keranjang`);
  };

  // Filter kategori
  const handleCategoryChange = (e) => {
    const selected = e.target.value;
    setSelectedCategory(selected);

    if (selected === 'all') {
      setFilteredProducts(products);
    } else {
      const filtered = products.filter(
        (product) => product.category_id.toString() === selected
      );
      setFilteredProducts(filtered);
    }
  };

  return (
    <div className="container">
      {/* Top Bar */}
      <div className="top-bar">
        <div>
          <h2 className="welcome-text">Selamat datang</h2>
          <p className="subtitle">Silakan pilih produk</p>
        </div>
        <div className="button-group">
          <Link to="/topup" className="btn">Topup</Link>
          <Link to="/withdraw" className="btn">Withdraw</Link>
          <Link to="/cart" className="btn">Lihat Cart</Link>
          <button className="btn btn-saldo">Rp 100.000.000</button>
          <button className="btn btn-logout" onClick={handleLogout}>Logout</button>
        </div>
      </div>

      {/* Filter Kategori */}
      <select className="kategori" value={selectedCategory} onChange={handleCategoryChange}>
        <option value="all">Semua Kategori</option>
        <option value="1">Makanan</option>
        <option value="2">Minuman</option>
      </select>

      {/* Produk */}
      <div className="grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product, index) => (
            <div className="card" key={index}>
              <div className="card-image">
                {/* Ganti ini dengan <img src={product.thumbnail} /> kalau pakai URL gambar */}
                {product.thumbnail}
              </div>
              <div className="card-body">
                <h3 className="card-title">{product.name}</h3>
                <p className="card-desc">{product.description || 'Tidak ada deskripsi'}</p>
                <p className="card-price">Rp {product.price}</p>
                <button className="btn-checkout" onClick={() => handleAddToCart(product)}>
                  Add
                </button>
              </div>
            </div>
          ))
        ) : (
          <p>Loading produk...</p>
        )}
      </div>
    </div>
  );
}
