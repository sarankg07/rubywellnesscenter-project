import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('all');
  const [cart, setCart] = useState([]);
  const [cartVisible, setCartVisible] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  // Patanjali Products Data
  const products = [
    {
      id: 1,
      name: 'Divya Dant Manjan',
      description: 'Herbal tooth powder for complete dental care',
      category: 'personal-care',
      price: '₹50',
      originalPrice: '₹65',
      image: "https://tse1.mm.bing.net/th/id/OIP.bVCHE5ETCzgcsAQHIITGtwHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
      rating: 4.5,
      popular: true,
      discount: 23,
      color: '#FF6B6B'
    },
    {
      id: 2,
      name: 'Aloe Vera Gel',
      description: 'Pure aloe vera gel for skin and hair care',
      category: 'skincare',
      price: '₹120',
      originalPrice: '₹150',
      image: "https://cdn.shopify.com/s/files/1/0094/8184/6839/files/GettyImages-1348473975-f9ac7d89066f41ff9e5bef3a752ff205.jpg",
      rating: 4.7,
      popular: true,
      discount: 20,
      color: '#4ECDC4'
    },
    {
      id: 3,
      name: 'Pure Honey',
      description: '100% natural honey with medicinal properties',
      category: 'food',
      price: '₹220',
      originalPrice: '₹280',
      image: 'https://images.unsplash.com/photo-1587049352851-8d4e89133924?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
      rating: 4.8,
      popular: true,
      discount: 21,
      color: '#FFD166'
    },
    {
      id: 4,
      name: 'Tulsi Drops',
      description: 'Tulsi extract for immunity and respiratory health',
      category: 'ayurvedic',
      price: '₹95',
      originalPrice: '₹120',
      image: "https://th.bing.com/th/id/OIP.tKQ_H8IHsD2peQ0mcYHiSwHaHa?w=190&h=190&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
      rating: 4.6,
      popular: false,
      discount: 21,
      color: '#06D6A0'
    },
    {
      id: 5,
      name: 'Amla Juice',
      description: 'Vitamin C rich amla juice for immunity',
      category: 'juices',
      price: '₹180',
      originalPrice: '₹225',
      image: "https://www.healthbenefitstimes.com/9/gallery/amla/Amla-juice.jpg",
      rating: 4.4,
      popular: true,
      discount: 20,
      color: '#118AB2'
    },
    {
      id: 6,
      name: 'Kesh Kanti Shampoo',
      description: 'Herbal shampoo for hair growth and strength',
      category: 'haircare',
      price: '₹160',
      originalPrice: '₹200',
      image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
      rating: 4.3,
      popular: false,
      discount: 20,
      color: '#EF476F'
    },
    {
      id: 7,
      name: 'Chyawanprash',
      description: 'Traditional immunity booster and rejuvenator',
      category: 'classics',
      price: '₹350',
      originalPrice: '₹450',
      image: "https://www.healthbenefitstimes.com/9/gallery/chyawanprash/Gurukul-Chyawanprash.jpg",
      rating: 4.7,
      popular: true,
      discount: 22,
      color: '#7209B7'
    },
    {
      id: 8,
      name: 'Triphala Powder',
      description: 'Digestive health and detoxification powder',
      category: 'ayurvedic',
      price: '₹280',
      originalPrice: '₹350',
      image: "https://5.imimg.com/data5/SELLER/Default/2022/2/UK/FC/XL/5875857/triphala-powder-1000x1000.jpg",
      rating: 4.6,
      popular: true,
      discount: 20,
      color: '#3A86FF'
    }
  ];

  // Product Categories
  const categories = [
    { id: 'all', name: 'All Products', color: '#7209B7', count: products.length },
    { id: 'ayurvedic', name: 'Ayurvedic', color: '#06D6A0', count: products.filter(p => p.category === 'ayurvedic').length },
    { id: 'personal-care', name: 'Personal Care', color: '#FF6B6B', count: products.filter(p => p.category === 'personal-care').length },
    { id: 'skincare', name: 'Skin Care', color: '#4ECDC4', count: products.filter(p => p.category === 'skincare').length },
    { id: 'haircare', name: 'Hair Care', color: '#EF476F', count: products.filter(p => p.category === 'haircare').length },
    { id: 'food', name: 'Food Products', color: '#FFD166', count: products.filter(p => p.category === 'food').length },
    { id: 'juices', name: 'Juices', color: '#118AB2', count: products.filter(p => p.category === 'juices').length },
    { id: 'classics', name: 'Classics', color: '#3A86FF', count: products.filter(p => p.category === 'classics').length }
  ];

  // Featured Products
  const featuredProducts = products.filter(product => product.popular);

  // Testimonials
  const testimonials = [
    {
      id: 1,
      name: 'Rajesh Kumar',
      location: 'Delhi',
      rating: 5,
      comment: 'Patanjali products changed my life! Pure, natural, and affordable.',
      avatarColor: '#FF6B6B'
    },
    {
      id: 2,
      name: 'Priya Sharma',
      location: 'Mumbai',
      rating: 4,
      comment: 'Best quality herbal products. The Aloe Vera Gel is amazing!',
      avatarColor: '#4ECDC4'
    },
    {
      id: 3,
      name: 'Amit Patel',
      location: 'Ahmedabad',
      rating: 5,
      comment: 'Authentic Ayurvedic products at reasonable prices. Highly recommended!',
      avatarColor: '#FFD166'
    }
  ];

  // Health Benefits
  const benefits = [
    { icon: '🌿', title: '100% Natural', description: 'No chemicals or preservatives', color: '#06D6A0' },
    { icon: '💰', title: 'Affordable', description: 'High quality at reasonable prices', color: '#FF6B6B' },
    { icon: '🧪', title: 'Lab Tested', description: 'Quality certified products', color: '#3A86FF' },
    { icon: '🌎', title: 'Swadeshi', description: 'Made in India, for India', color: '#7209B7' }
  ];

  // Filter products based on active tab
  const filteredProducts = activeTab === 'all' 
    ? products 
    : products.filter(product => product.category === activeTab);

  // Add to cart function
  const addToCart = (product) => {
    setCart(prev => {
      const existingItem = prev.find(item => item.id === product.id);
      if (existingItem) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    
    // Animation
    const cartIcon = document.querySelector('.cart-icon');
    if (cartIcon) {
      cartIcon.classList.add('animate-bounce');
      setTimeout(() => cartIcon.classList.remove('animate-bounce'), 300);
    }
  };

  // Remove from cart
  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  // Calculate total
  const cartTotal = cart.reduce((total, item) => {
    const price = parseInt(item.price.replace('₹', ''));
    return total + (price * item.quantity);
  }, 0);

  // Handle form input
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setContactForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your message! We will contact you soon.');
    setContactForm({ name: '', email: '', phone: '', message: '' });
  };

  // Scroll to section
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  // Search filter
  const searchedProducts = searchTerm 
    ? filteredProducts.filter(product => 
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : filteredProducts;

  return (
    <div className="App">
      {/* Header */}
      <header className="header">
        <div className="container">
          <div className="header-content">
            <div className="logo">
              <div className="logo-icon">🌿</div>
              <div>
                <h1 className="logo-title">Ruby Wellness Center</h1>
                <p className="logo-subtitle">Pure • Natural • Swadeshi</p>
              </div>
            </div>

            <button 
              className="mobile-menu-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? '✕' : '☰'}
            </button>

            <nav className={`nav-menu ${mobileMenuOpen ? 'active' : ''}`}>
              <a href="#home" onClick={() => scrollToSection('home')}>Home</a>
              <a href="#products" onClick={() => scrollToSection('products')}>Products</a>
              <a href="#benefits" onClick={() => scrollToSection('benefits')}>Benefits</a>
              <a href="#testimonials" onClick={() => scrollToSection('testimonials')}>Reviews</a>
              <a href="#about" onClick={() => scrollToSection('about')}>About</a>
              <a href="#contact" onClick={() => scrollToSection('contact')}>Contact</a>
            </nav>

            <div className="header-actions">
              <div className="search-box">
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="search-input"
                />
                <span className="search-icon">🔍</span>
              </div>
              <button 
                className="cart-btn"
                onClick={() => setCartVisible(true)}
              >
                <span className="cart-icon">🛒</span>
                {cart.length > 0 && (
                  <span className="cart-badge">{cart.length}</span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <h2 className="hero-title">
                Experience the Power of 
                <span className="highlight"> Pure Ayurveda</span>
              </h2>
              <p className="hero-description">
                Discover 100% natural, chemical-free products for complete wellness. 
                Made with love in India, for the world.
              </p>
              <div className="hero-buttons">
                <button 
                  className="btn-primary"
                  onClick={() => scrollToSection('products')}
                >
                  Shop Now
                </button>
                <button className="btn-secondary">
                  Book Consultation
                </button>
              </div>
            </div>
            <div className="hero-image">
              <div className="image-placeholder">
                <div className="floating-herbs">
                  <span className="herb-1">🌿</span>
                  <span className="herb-2">🍃</span>
                  <span className="herb-3">🌱</span>
                </div>
                <div className="hero-image-text">
                  <span className="text-bg">Patanjali</span>
                  <span className="text-fg">Ayurveda</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="benefits">
        <div className="container">
          <h2 className="section-title">Why Choose Patanjali?</h2>
          <p className="section-subtitle">Experience the purity of authentic Ayurveda</p>
          
          <div className="benefits-grid">
            {benefits.map((benefit, index) => (
              <div 
                key={index} 
                className="benefit-card"
                style={{ '--card-color': benefit.color } }
              >
                <div 
                  className="benefit-icon"
                  style={{ backgroundColor: benefit.color }}
                >
                  {benefit.icon}
                </div>
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Featured Products</h2>
            <p className="section-subtitle">Our best-selling Ayurvedic products</p>
          </div>
          
          <div className="featured-grid">
            {featuredProducts.slice(0, 4).map(product => (
              <div 
                key={product.id} 
                className="featured-card"
                style={{ '--card-color': product.color } }
              >
                <div className="product-badge">Bestseller</div>
                <div className="featured-image">
                  <img src={product.image} alt={product.name} />
                </div>
                <div className="featured-content">
                  <h3>{product.name}</h3>
                  <p>{product.description}</p>
                  <div className="product-price">
                    <span className="current-price">{product.price}</span>
                    <span className="original-price">{product.originalPrice}</span>
                    <span className="discount">-{product.discount}%</span>
                  </div>
                  <button 
                    className="add-to-cart-btn"
                    onClick={() => addToCart(product)}
                    style={{ backgroundColor: product.color }}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="products">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Our Product Range</h2>
            <p className="section-subtitle">Browse through our wide range of Ayurvedic products</p>
          </div>

          {/* Category Tabs */}
          <div className="category-tabs">
            {categories.map(category => (
              <button
                key={category.id}
                className={`category-tab ${activeTab === category.id ? 'active' : ''}`}
                onClick={() => setActiveTab(category.id)}
                style={activeTab === category.id ? { 
                  backgroundColor: category.color,
                  borderColor: category.color
                } : {}}
              >
                {category.name}
                <span className="tab-count">({category.count})</span>
              </button>
            ))}
          </div>

          {/* Products Grid */}
          <div className="products-grid">
            {searchedProducts.map(product => (
              <div 
                key={product.id} 
                className="product-card"
                style={{ '--card-color': product.color } }
              >
                {product.popular && (
                  <div className="popular-badge">Popular</div>
                )}
                
                <div className="product-image">
                  <img src={product.image} alt={product.name} />
                </div>
                
                <div className="product-content">
                  <div className="product-header">
                    <h3>{product.name}</h3>
                    <div className="product-rating">
                      {'★'.repeat(Math.floor(product.rating))}
                      <span className="rating-text">{product.rating}</span>
                    </div>
                  </div>
                  
                  <p className="product-desc">{product.description}</p>
                  
                  <div className="product-price">
                    <div className="price-info">
                      <span className="current-price">{product.price}</span>
                      <span className="original-price">{product.originalPrice}</span>
                    </div>
                    <button 
                      className="buy-btn"
                      onClick={() => addToCart(product)}
                      style={{ backgroundColor: product.color }}
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="testimonials">
        <div className="container">
          <h2 className="section-title">What Our Customers Say</h2>
          <p className="section-subtitle">Trusted by millions of satisfied customers</p>
          
          <div className="testimonials-grid">
            {testimonials.map((testimonial, index) => (
              <div 
                key={testimonial.id} 
                className="testimonial-card"
                style={{ '--card-color': testimonial.avatarColor } }
              >
                <div className="testimonial-header">
                  <div 
                    className="avatar"
                    style={{ backgroundColor: testimonial.avatarColor }}
                  >
                    {testimonial.name.charAt(0)}
                  </div>
                  <div className="testimonial-info">
                    <h4>{testimonial.name}</h4>
                    <p className="location">{testimonial.location}</p>
                  </div>
                  <div className="rating">
                    {'★'.repeat(testimonial.rating)}
                  </div>
                </div>
                <p className="testimonial-text">"{testimonial.comment}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <div className="container">
          <div className="about-content">
            <div className="about-text">
              <h2 className="section-title">About Ruby Wellness Center</h2>
              <p>
                Founded by Baba Ramdev and Acharya Balkrishna, Ruby Wellness Center is 
                dedicated to bringing authentic Ayurveda to every household. Our mission 
                is to provide pure, natural, and affordable products for complete wellness.
              </p>
              <div className="about-stats">
                <div className="stat" style={{ '--stat-color': '#FF6B6B' }}>
                  <h3>5000+</h3>
                  <p>Products</p>
                </div>
                <div className="stat" style={{ '--stat-color': '#4ECDC4' }}>
                  <h3>10M+</h3>
                  <p>Customers</p>
                </div>
                <div className="stat" style={{ '--stat-color': '#FFD166' }}>
                  <h3>100+</h3>
                  <p>Countries</p>
                </div>
              </div>
            </div>
            <div className="about-image">
              <div className="image-container">
                <div className="floating-circle circle-1"></div>
                <div className="floating-circle circle-2"></div>
                <div className="floating-circle circle-3"></div>
                <div className="about-image-text">
                  <span>🌿 Ayurveda for All 🧘‍♀️</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <div className="container">
          <h2 className="section-title">Get In Touch</h2>
          
          <div className="contact-content">
            <div className="contact-info">
              <h3>Contact Information</h3>
              <div className="contact-details">
                <div className="contact-item">
                  <div className="contact-icon" style={{ backgroundColor: '#FF6B6B' }}>
                    📍
                  </div>
                  <div>
                    <h4>Address</h4>
                    <p>Patanjali Yogpeeth, Haridwar, Uttarakhand 249405</p>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-icon" style={{ backgroundColor: '#4ECDC4' }}>
                    📞
                  </div>
                  <div>
                    <h4>Phone</h4>
                    <p>+91 1334 244 100</p>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-icon" style={{ backgroundColor: '#FFD166' }}>
                    ✉️
                  </div>
                  <div>
                    <h4>Email</h4>
                    <p>info@Ruby Wellness Center.net</p>
                  </div>
                </div>
              </div>
              
              <div className="social-links">
                <a href="#" className="social-link" style={{ backgroundColor: '#4267B2' }}>f</a>
                <a href="#" className="social-link" style={{ backgroundColor: '#1DA1F2' }}>t</a>
                <a href="#" className="social-link" style={{ backgroundColor: '#E1306C' }}>ig</a>
                <a href="#" className="social-link" style={{ backgroundColor: '#FF0000' }}>yt</a>
              </div>
            </div>
            
            <div className="contact-form">
              <h3>Send us a Message</h3>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    value={contactForm.name}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <input
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    value={contactForm.email}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Your Phone Number"
                    value={contactForm.phone}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="form-group">
                  <textarea
                    name="message"
                    placeholder="Your Message"
                    rows="4"
                    value={contactForm.message}
                    onChange={handleInputChange}
                    required
                  ></textarea>
                </div>
                <button 
                  type="submit" 
                  className="submit-btn"
                  style={{ backgroundColor: '#06D6A0' }}
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Cart Sidebar */}
      <div className={`cart-sidebar ${cartVisible ? 'active' : ''}`}>
        <div className="cart-header">
          <h3>Your Cart ({cart.length})</h3>
          <button className="close-cart" onClick={() => setCartVisible(false)}>×</button>
        </div>
        
        <div className="cart-items">
          {cart.length === 0 ? (
            <div className="empty-cart">
              <div className="empty-cart-icon">🛒</div>
              <p>Your cart is empty</p>
              <button 
                className="continue-shopping"
                onClick={() => {
                  setCartVisible(false);
                  scrollToSection('products');
                }}
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <>
              {cart.map(item => (
                <div key={item.id} className="cart-item">
                  <div className="cart-item-image">
                    <img src={item.image} alt={item.name} />
                  </div>
                  <div className="cart-item-info">
                    <h4>{item.name}</h4>
                    <p className="item-price">{item.price} × {item.quantity}</p>
                  </div>
                  <div className="cart-item-actions">
                    <div className="quantity-controls">
                      <button onClick={() => {
                        if (item.quantity > 1) {
                          setCart(cart.map(cartItem =>
                            cartItem.id === item.id
                              ? { ...cartItem, quantity: cartItem.quantity - 1 }
                              : cartItem
                          ));
                        } else {
                          removeFromCart(item.id);
                        }
                      }}>-</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => {
                        setCart(cart.map(cartItem =>
                          cartItem.id === item.id
                            ? { ...cartItem, quantity: cartItem.quantity + 1 }
                            : cartItem
                        ));
                      }}>+</button>
                    </div>
                    <button 
                      className="remove-btn"
                      onClick={() => removeFromCart(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </>
          )}
        </div>
        
        {cart.length > 0 && (
          <div className="cart-footer">
            <div className="cart-total">
              <span>Total:</span>
              <span className="total-amount">₹{cartTotal}</span>
            </div>
            <button 
              className="checkout-btn"
              style={{ backgroundColor: '#7209B7' }}
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <div className="footer-logo">
                <span className="footer-logo-icon">🌿</span>
                <h3>Ruby Wellness Center</h3>
              </div>
              <p>Bringing the wisdom of Ayurveda to modern living through pure, natural products.</p>
            </div>
            
            <div className="footer-section">
              <h4>Quick Links</h4>
              <a href="#home" onClick={() => scrollToSection('home')}>Home</a>
              <a href="#products" onClick={() => scrollToSection('products')}>Products</a>
              <a href="#about" onClick={() => scrollToSection('about')}>About Us</a>
              <a href="#contact" onClick={() => scrollToSection('contact')}>Contact</a>
            </div>
            
            <div className="footer-section">
              <h4>Categories</h4>
              <a href="#products" onClick={() => { setActiveTab('ayurvedic'); scrollToSection('products'); }}>Ayurvedic</a>
              <a href="#products" onClick={() => { setActiveTab('personal-care'); scrollToSection('products'); }}>Personal Care</a>
              <a href="#products" onClick={() => { setActiveTab('food'); scrollToSection('products'); }}>Food Products</a>
              <a href="#products" onClick={() => { setActiveTab('skincare'); scrollToSection('products'); }}>Skin Care</a>
            </div>
            
            <div className="footer-section">
              <h4>Newsletter</h4>
              <p>Subscribe for updates and offers</p>
              <div className="newsletter-form">
                <input type="email" placeholder="Your email" />
                <button style={{ backgroundColor: '#FF6B6B' }}>Subscribe</button>
              </div>
            </div>
          </div>
          
          <div className="footer-bottom">
            <p>© {new Date().getFullYear()} Ruby Wellness Center. All rights reserved.</p>
            <p>Made with ❤️ in India</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;