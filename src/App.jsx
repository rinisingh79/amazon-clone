import React, { useState } from 'react';

// Real-looking mock products
// Updated Mock Product Data with Publicly Accessible Images
const PRODUCTS = [
  { id: 1, title: "Apple iPhone 15 Pro (128 GB) - Natural Titanium", price: 999.00, rating: 5, reviewCount: "4,210", image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500&q=80", category: "Electronics" },
  { id: 2, title: "SAMSUNG 49\" Odyssey OLED G9 Gaming Monitor, Curved Display", price: 1199.99, rating: 4, reviewCount: "1,850", image: "https://images-na.ssl-images-amazon.com/images/I/71rXSVqET9L._AC_UL450_SR450,320_.jpg", category: "Electronics" },
  { id: 3, title: "Sony WH-1000XM5 Wireless Noise Canceling Headphones", price: 348.00, rating: 5, reviewCount: "9,743", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80", category: "Audio" },
  { id: 4, title: "Amazon Kindle Paperwhite (16 GB) – Now with a 6.8\" display", price: 149.99, rating: 4, reviewCount: "23,110", image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=500&q=80", category: "Devices" },
  { id: 5, title: "Logitech MX Master 3S Wireless Performance Mouse", price: 99.99, rating: 5, reviewCount: "5,412", image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=500&q=80", category: "Accessories" },
  { id: 6, title: "Anker 737 Power Bank (PowerCore 24K), 3-Port Portable Charger", price: 109.99, rating: 4, reviewCount: "3,890", image: "https://images.unsplash.com/photo-1609081219090-a6d81d3085bf?w=400", category:"accessories"}
];

export default function App() {
  const [cart, setCart] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Cart Functions
  const addToCart = (product) => {
    setCart((prevCart) => {
      const exists = prevCart.find((item) => item.id === product.id);
      if (exists) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  // Computations
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2);
  
  const filteredProducts = PRODUCTS.filter(p => 
    p.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div style={{ backgroundColor: '#EAEDED', minHeight: '100vh', fontFamily: 'Arial, sans-serif', margin: 0, padding: 0 }}>
      
      {/* --- AMAZON DARK NAVBAR --- */}
      <header style={{ backgroundColor: '#131921', color: 'white', padding: '10px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 100 }}>
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'baseline', cursor: 'pointer' }}>
          <span style={{ fontSize: '22px', fontWeight: 'bold', letterSpacing: '-1px' }}>amazon</span>
          <span style={{ color: '#FEB614', fontSize: '12px', fontWeight: 'bold', marginLeft: '2px' }}>.clone</span>
        </div>

        {/* Dynamic Search Bar */}
        <div style={{ display: 'flex', flex: 1, maxWidth: '700px', margin: '0 20px' }}>
          <input 
            type="text" 
            placeholder="Search Amazon products..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ width: '100%', padding: '10px', fontSize: '14px', border: 'none', borderRadius: '4px 0 0 4px', outline: 'none' }}
          />
          <button style={{ backgroundColor: '#FEB614', border: 'none', padding: '0 20px', borderRadius: '0 4px 4px 0', cursor: 'pointer', fontSize: '16px' }}>
            🔍
          </button>
        </div>

        {/* Right Side Items */}
        <div style={{ display: 'flex', gap: '20px', alignItems: 'center', fontSize: '14px' }}>
          <div style={{ cursor: 'pointer' }}>
            <div style={{ fontSize: '11px', color: '#ccc' }}>Hello, User</div>
            <div style={{ fontWeight: 'bold' }}>Account & Lists</div>
          </div>
          <div style={{ cursor: 'pointer' }}>
            <div style={{ fontSize: '11px', color: '#ccc' }}>Returns</div>
            <div style={{ fontWeight: 'bold' }}>& Orders</div>
          </div>
          
          {/* Cart Counter Button */}
          <div 
            onClick={() => setIsCartOpen(!isCartOpen)} 
            style={{ display: 'flex', alignItems: 'center', cursor: 'pointer', position: 'relative', padding: '5px' }}
          >
            <span style={{ fontSize: '30px', marginRight: '4px' }}>🛒</span>
            <span style={{ position: 'absolute', top: '2px', left: '22px', backgroundColor: '#131921', color: '#FEB614', fontWeight: 'bold', borderRadius: '50%', padding: '0 4px', fontSize: '14px' }}>
              {totalItems}
            </span>
            <span style={{ fontWeight: 'bold', marginTop: '10px' }}>Cart</span>
          </div>
        </div>
      </header>

      {/* --- SUB NAVBAR --- */}
      <nav style={{ backgroundColor: '#232F3E', color: 'white', padding: '8px 20px', fontSize: '13px', display: 'flex', gap: '15px' }}>
        <span style={{ fontWeight: 'bold', cursor: 'pointer' }}>☰ All</span>
        <span style={{ cursor: 'pointer' }}>Today's Deals</span>
        <span style={{ cursor: 'pointer' }}>Customer Service</span>
        <span style={{ cursor: 'pointer' }}>Registry</span>
        <span style={{ cursor: 'pointer' }}>Gift Cards</span>
        <span style={{ cursor: 'pointer' }}>Sell</span>
      </nav>

      {/* --- AMAZON BANNER BACKGROUND --- */}
      <div style={{ width: '100%', height: '280px', position: 'relative', overflow: 'hidden', zIndex: 1 }}>
        <img 
          src="https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=1500"
           
          alt="Banner" 
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '120px', backgroundImage: 'linear-gradient(to top, #EAEDED, transparent)' }} />
      </div>

      {/* --- PRODUCT GRID --- */}
      <main style={{ maxWidth: '1200px', margin: '-100px auto 0 auto', padding: '0 20px 40px 20px', position: 'relative', zIndex: 2 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '20px' }}>
          {filteredProducts.map((product) => (
            <div key={product.id} style={{ backgroundColor: 'white', padding: '20px', borderRadius: '4px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
              <div>
                <span style={{ fontSize: '11px', color: '#767676', textTransform: 'uppercase' }}>{product.category}</span>
                <h3 style={{ fontSize: '15px', fontWeight: '500', margin: '5px 0', lineHeight: '1.3em', height: '2.6em', overflow: 'hidden' }}>{product.title}</h3>
                
                {/* Stars */}
                <div style={{ color: '#F3A847', fontSize: '14px', margin: '5px 0' }}>
                  {Array.from({ length: product.rating }).map((_, i) => '★')}
                  <span style={{ color: '#007185', fontSize: '12px', marginLeft: '5px' }}>{product.reviewCount} reviews</span>
                </div>

                {/* Product Image */}
                <div style={{ height: '180px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '15px 0' }}>
                  <img src={product.image} alt={product.title} style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }} />
                </div>
              </div>

              {/* Price and Action */}
              <div>
                <div style={{ fontSize: '21px', fontWeight: 'bold', marginBottom: '10px' }}>
                  <span style={{ fontSize: '12px', verticalAlign: 'top', position: 'relative', top: '2px' }}>$</span>
                  {product.price}
                </div>
                <button 
                  onClick={() => addToCart(product)}
                  style={{ width: '100%', backgroundColor: '#F0C14B', border: '1px solid #A88734', padding: '8px', borderRadius: '4px', cursor: 'pointer', fontWeight: '500' }}
                  onMouseOver={(e) => e.target.style.backgroundColor = '#DDB347'}
                  onMouseOut={(e) => e.target.style.backgroundColor = '#F0C14B'}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* --- CART SLIDEOUT PANEL --- */}
      {isCartOpen && (
        <div style={{ position: 'fixed', top: 0, right: 0, bottom: 0, left: 0, backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 200, display: 'flex', justifyContent: 'flex-end' }}>
          <div style={{ width: '100%', maxWidth: '400px', backgroundColor: 'white', height: '100%', padding: '20px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', boxShadow: '-2px 0 10px rgba(0,0,0,0.2)' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #ddd', paddingBottom: '15px', marginBottom: '15px' }}>
                <h2 style={{ margin: 0, fontSize: '20px' }}>Shopping Cart</h2>
                <button onClick={() => setIsCartOpen(false)} style={{ background: 'none', border: 'none', fontSize: '24px', cursor: 'pointer' }}>&times;</button>
              </div>

              {cart.length === 0 ? (
                <p style={{ color: '#565959', textAlign: 'center', marginTop: '4px' }}>Your Amazon Cart is empty.</p>
              ) : (
                <div style={{ overflowY: 'auto', maxHeight: '70vh' }}>
                  {cart.map((item) => (
                    <div key={item.id} style={{ display: 'flex', gap: '15px', borderBottom: '1px solid #EEE', padding: '10px 0', alignItems: 'center' }}>
                      <img src={item.image} alt={item.title} style={{ width: '50px', height: '50px', objectFit: 'contain' }} />
                      <div style={{ flex: 1 }}>
                        <h4 style={{ margin: 0, fontSize: '13px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '220px' }}>{item.title}</h4>
                        <div style={{ fontSize: '12px', color: '#565959' }}>Qty: {item.quantity}</div>
                        <div style={{ fontWeight: 'bold', fontSize: '14px' }}>${(item.price * item.quantity).toFixed(2)}</div>
                      </div>
                      <button onClick={() => removeFromCart(item.id)} style={{ background: 'none', border: 'none', color: '#007185', cursor: 'pointer', fontSize: '12px' }}>Delete</button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Cart Footer Summary */}
            <div style={{ borderTop: '1px solid #ddd', paddingTop: '15px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '16px', fontWeight: 'bold', marginBottom: '15px' }}>
                <span>Subtotal ({totalItems} items):</span>
                <span style={{ color: '#B12704' }}>${totalPrice}</span>
              </div>
              <button 
                disabled={cart.length === 0}
                onClick={() => alert('Mock Checkout Successful!')}
                style={{ width: '100%', backgroundColor: '#F7CA00', border: '1px solid #F0C14B', padding: '12px', borderRadius: '8px', fontWeight: 'bold', cursor: cart.length === 0 ? 'not-allowed' : 'pointer', opacity: cart.length === 0 ? 0.5 : 1 }}
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}