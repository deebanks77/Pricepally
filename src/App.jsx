import React, { useState } from 'react'
import { Search, MapPin, Menu, ShoppingCart, User, ChevronRight, ArrowRight, Star, Heart, Plus, Truck, RotateCcw, Clock3, Leaf, Apple, Beef, Croissant, Milk, Package } from 'lucide-react'

const categories = [
  { name: 'Fresh Fruits', icon: Apple, color: '#fff0cc', image: 'https://images.unsplash.com/photo-1619566636854-59c441e5863a?auto=format&fit=crop&w=500&q=85' },
  { name: 'Vegetables', icon: Leaf, color: '#dcefd2', image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=500&q=85' },
  { name: 'Meat & Fish', icon: Beef, color: '#f8ddd5', image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=500&q=85' },
  { name: 'Food Cupboard', icon: Package, color: '#e9dfcb', image: 'https://images.unsplash.com/photo-1584473457409-ce6ae75a7b5b?auto=format&fit=crop&w=500&q=85' },
  { name: 'Dairy & Eggs', icon: Milk, color: '#e1eaf1', image: 'https://images.unsplash.com/photo-1628088062854-d1870b4553da?auto=format&fit=crop&w=500&q=85' },
  { name: 'Bakery', icon: Croissant, color: '#f1e1c8', image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=500&q=85' }
]

const products = [
  { name: 'Sweet Potatoes', unit: '1 tuber', price: '₦1,250', old: '₦1,500', image: 'https://images.unsplash.com/photo-1596097635121-14b63b7a0c19?auto=format&fit=crop&w=500&q=85', badge: '15% off' },
  { name: 'Fresh Tomatoes', unit: '1 basket', price: '₦3,800', old: '', image: 'https://images.unsplash.com/photo-1546094096-0df4bcaaa337?auto=format&fit=crop&w=500&q=85', badge: 'Fresh' },
  { name: 'Golden Ripe Bananas', unit: '1 bunch', price: '₦2,100', old: '₦2,400', image: 'https://images.unsplash.com/photo-1603833665858-e61d17a86224?auto=format&fit=crop&w=500&q=85', badge: '12% off' },
  { name: 'Whole Chicken', unit: 'Approx. 1.5kg', price: '₦6,500', old: '', image: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?auto=format&fit=crop&w=500&q=85', badge: 'Popular' }
]

function Logo() {
  return <div className="logo"><span className="logo-mark"><span></span><span></span><span></span></span><strong>PricePally</strong></div>
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [cartCount, setCartCount] = useState(0)

  return (
    <div className="app">
      <header>
        <div className="topbar">
          <button className="icon-btn mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Open menu"><Menu size={22}/></button>
          <Logo />
          <nav className={menuOpen ? 'nav open' : 'nav'}>
            <a className="active" href="#home">Home</a><a href="#categories">Categories</a><a href="#deals">Deals</a><a href="#how">How it works</a>
          </nav>
          <div className="header-actions">
            <button className="location"><MapPin size={18}/><span>Lagos, Nigeria</span></button>
            <button className="icon-btn" aria-label="Account"><User size={20}/></button>
            <button className="icon-btn cart" aria-label="Cart"><ShoppingCart size={20}/>{cartCount > 0 && <b>{cartCount}</b>}</button>
          </div>
        </div>
        <div className="search-row">
          <div className="search"><Search size={20}/><input placeholder="Search products you love" /><button>Search</button></div>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span>Fresh everyday</span></div>
            <h1>Good food.<br/><em>Better living.</em></h1>
            <p>Fresh groceries from trusted sources, delivered to your door. Shop for less and live well.</p>
            <div className="hero-actions"><button className="primary">Start shopping <ArrowRight size={18}/></button><button className="text-btn">Explore categories</button></div>
            <div className="social-proof"><div className="avatars"><img src="https://i.pravatar.cc/80?img=12"/><img src="https://i.pravatar.cc/80?img=47"/><img src="https://i.pravatar.cc/80?img=32"/></div><div><div className="stars">★★★★★</div><small>Trusted by 50,000+ shoppers</small></div></div>
          </div>
          <div className="hero-visual">
            <div className="green-splash"></div>
            <div className="hero-image"><img src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1000&q=90" alt="Fresh groceries" /></div>
            <div className="delivery-card"><span className="delivery-icon"><Truck size={22}/></span><div><b>Scheduled delivery</b><small>Fresh at your doorstep</small></div></div>
            <div className="discount-card"><small>Today only</small><strong>15% OFF</strong><span>On fresh produce</span></div>
          </div>
        </section>

        <section className="categories-section" id="categories">
          <div className="section-heading"><div><span className="kicker">SHOP BY CATEGORY</span><h2>Everything fresh, in one place</h2></div><button className="view-all">View all <ChevronRight size={17}/></button></div>
          <div className="category-grid">
            {categories.map((cat) => <button className="category-card" key={cat.name} style={{background: cat.color}}><div className="category-image"><img src={cat.image} alt={cat.name}/></div><b>{cat.name}</b><span>Shop now <ChevronRight size={14}/></span></button>)}
          </div>
        </section>

        <section className="deals" id="deals">
          <div className="section-heading"><div><span className="kicker">TODAY’S BEST DEALS</span><h2>Fresh picks for less</h2></div><button className="view-all">View all <ChevronRight size={17}/></button></div>
          <div className="product-grid">
            {products.map((p) => <article className="product-card" key={p.name}><div className="product-image"><span className="badge">{p.badge}</span><button className="heart"><Heart size={18}/></button><img src={p.image} alt={p.name}/></div><div className="product-info"><small>{p.unit}</small><h3>{p.name}</h3><div className="price-row"><strong>{p.price}</strong>{p.old && <del>{p.old}</del>}<button onClick={() => setCartCount(c => c + 1)} aria-label={`Add ${p.name}`}><Plus size={18}/></button></div></div></article>)}
          </div>
        </section>

        <section className="why" id="how">
          <div className="why-copy"><span className="kicker">WHY PRICEPALLY</span><h2>Shopping fresh should feel easy</h2><p>We work closely with trusted suppliers to bring quality groceries closer to you — with fair prices and reliable delivery.</p><button className="secondary">Learn more <ArrowRight size={17}/></button></div>
          <div className="why-grid">
            <div className="feature"><span><Leaf size={24}/></span><h3>Fresh & quality</h3><p>Carefully selected for freshness and quality.</p></div>
            <div className="feature"><span><RotateCcw size={24}/></span><h3>Instant refunds</h3><p>Unavailable item? Get your refund right away.</p></div>
            <div className="feature"><span><Clock3 size={24}/></span><h3>Pick your time</h3><p>Choose the delivery window that suits you.</p></div>
          </div>
        </section>
      </main>

      <footer><div><Logo/><p>Good food, fair prices, and easy delivery.</p></div><div><b>Shop</b><a>Categories</a><a>Deals</a><a>Fresh produce</a></div><div><b>Company</b><a>About us</a><a>Contact</a><a>Delivery areas</a></div><div><b>Get the app</b><button className="app-store">Download on the <strong>App Store</strong></button></div><div className="copyright">© 2026 PricePally. All rights reserved.</div></footer>
    </div>
  )
}
