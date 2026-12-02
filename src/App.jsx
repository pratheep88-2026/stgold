import { useEffect, useMemo, useState } from 'react';
import { Menu, X, ChevronRight, ArrowLeft, MessageCircle, Eye, Maximize2, Check } from 'lucide-react';
import { productCollections } from './data/products';
import { createWhatsAppUrl } from './utils/whatsapp';

const logo = '/images/logo/logo.jpg';
const whatsappGeneral = 'https://wa.me/918072900924?text=' + encodeURIComponent('Hello, I would like to enquire about ST Gold Covering God Jewellery.');

function Navbar({ menuOpen, setMenuOpen, setActiveCategory }) {
  const goTo = (id) => {
    setMenuOpen(false);
    setActiveCategory(null);
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="navbar">
      <button className="brand" onClick={() => goTo('#home')} aria-label="Go to home">
        <img src={logo} alt="ST Gold Covering" />
        <span><strong>ST</strong><small>GOLD COVERING</small></span>
      </button>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
        <button onClick={() => goTo('#home')}>Home</button>
        <button onClick={() => goTo('#collections')}>Collections</button>
        <button onClick={() => goTo('#about')}>About Us</button>
        <button onClick={() => goTo('#contact')}>Contact</button>
        <a className="nav-whatsapp" href={whatsappGeneral} target="_blank" rel="noreferrer">
          <MessageCircle size={18} /> WhatsApp
        </a>
      </nav>
      <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
        {menuOpen ? <X /> : <Menu />}
      </button>
    </header>
  );
}

function Hero({ setActiveCategory }) {
  return (
    <section className="hero" id="home">
      <div className="hero-image" />
      <div className="hero-content">
        <p className="eyebrow">Traditional Devotional Jewellery</p>
        <h1>Divine Elegance,<br /><em>Crafted to Perfection</em></h1>
        <p className="hero-subtitle">Discover Traditional God Jewellery Collections Inspired by Devotion, Heritage and Timeless Craftsmanship.</p>
        <div className="hero-actions">
          <button className="button primary" onClick={() => document.querySelector('#collections')?.scrollIntoView({ behavior: 'smooth' })}>
            Explore Collections <ChevronRight size={18} />
          </button>
          <a className="button outline" href={whatsappGeneral} target="_blank" rel="noreferrer">
            <MessageCircle size={18} /> Contact on WhatsApp
          </a>
        </div>
      </div>
      <div className="scroll-cue"><span /> Scroll to discover</div>
    </section>
  );
}

function CollectionCategories({ onOpen }) {
  return (
    <section className="section collections" id="collections">
      <div className="section-heading">
        <p className="eyebrow">Our Sacred Collections</p>
        <h2>Jewellery of Divine <em>Beauty</em></h2>
        <div className="ornament"><span /><i /><span /></div>
      </div>
      <div className="category-grid">
        {productCollections.map((collection) => (
          <article className="category-card" key={collection.category}>
            <img src={collection.products[0]?.image} alt={collection.category} loading="lazy" decoding="async" />
            <div className="category-overlay" />
            <div className="category-info">
              <p>{collection.products.length} {collection.products.length === 1 ? 'Design' : 'Designs'}</p>
              <h3>{collection.category}</h3>
              <button onClick={() => onOpen(collection)}>Explore Collection <ChevronRight size={16} /></button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function ProductCollection({ collection, onBack, onProduct }) {
  useEffect(() => {
    document.querySelector('#collections')?.scrollIntoView({ behavior: 'smooth' });
  }, [collection]);

  return (
    <section className="section collection-page" id="collections">
      <div className="breadcrumb">
        <button onClick={onBack}>Collections</button>
        <ChevronRight size={14} />
        <span>{collection.category}</span>
      </div>
      <div className="collection-title">
        <button className="back-button" onClick={onBack}><ArrowLeft size={18} /> All Collections</button>
        <div>
          <p className="eyebrow">{collection.category}</p>
          <h2>{collection.category} <em>Collection</em></h2>
        </div>
      </div>
      <div className="product-grid">
        {collection.products.map((product) => (
          <article className="product-card" key={product.id}>
            <button className="product-image" onClick={() => onProduct(product)} aria-label={`View ${product.name}`}>
              <img src={product.image} alt={product.name} loading="lazy" decoding="async" />
              <span><Eye size={18} /> View Details</span>
            </button>
            <div className="product-info">
              <p>{product.category}</p>
              <h3>{product.name}</h3>
              <button onClick={() => onProduct(product)}>Ask Price <ChevronRight size={16} /></button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function ProductModal({ product, collection, onClose }) {
  const [size, setSize] = useState('Medium');
  const [customSize, setCustomSize] = useState('');

  useEffect(() => {
    document.body.classList.add('modal-open');
    const closeOnEscape = (event) => event.key === 'Escape' && onClose();
    window.addEventListener('keydown', closeOnEscape);
    return () => {
      document.body.classList.remove('modal-open');
      window.removeEventListener('keydown', closeOnEscape);
    };
  }, [onClose]);

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <div className="product-modal" role="dialog" aria-modal="true" aria-label={product.name}>
        <button className="modal-close" onClick={onClose} aria-label="Close"><X /></button>
        <div className="modal-image">
          <img src={product.image} alt={product.name} loading="eager" decoding="async" fetchPriority="high" />
          <span><Maximize2 size={16} /> Original photograph</span>
        </div>
        <div className="modal-details">
          <p className="eyebrow">{product.category}</p>
          <h2>{product.name}</h2>
          <div className="details-rule" />
          <h4>Select preferred size</h4>
          <p className="size-note">Size options are for enquiry purposes and help us confirm customization.</p>
          <div className="size-options">
            {['Small', 'Medium', 'Large', 'Custom Size'].map((option) => (
              <button key={option} className={size === option ? 'selected' : ''} onClick={() => setSize(option)}>
                {size === option && <Check size={14} />} {option}
              </button>
            ))}
          </div>
          {size === 'Custom Size' && (
            <label className="custom-size">
              Custom measurements or details
              <input value={customSize} onChange={(event) => setCustomSize(event.target.value)} placeholder="Enter required size or dimensions" />
            </label>
          )}
          <a className="button whatsapp-modal" href={createWhatsAppUrl(product, size, customSize)} target="_blank" rel="noreferrer">
            <MessageCircle size={19} /> Ask Price on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}

function About() {
  return (
    <section className="about" id="about">
      <div className="about-mark"><img src={logo} alt="ST Gold Covering" /></div>
      <div className="about-copy">
        <p className="eyebrow">About Us</p>
        <h2>Tradition, Devotion &<br /><em>Timeless Craftsmanship</em></h2>
        <p>Explore our collection of traditional God Jewellery, thoughtfully presented for devotional occasions, temple decorations and special celebrations. Discover beautiful designs and contact us for pricing and customized size enquiries.</p>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact-inner">
        <img src={logo} alt="ST Gold Covering" />
        <p className="eyebrow">Begin Your Enquiry</p>
        <h2>Let devotion shine<br /><em>through every detail.</em></h2>
        <p>Speak with us directly for design availability, pricing and customized size requirements.</p>
        <a className="button primary" href={whatsappGeneral} target="_blank" rel="noreferrer">
          <MessageCircle size={19} /> 8072 900 924
        </a>
      </div>
    </section>
  );
}

function Footer({ setActiveCategory }) {
  return (
    <footer>
      <div className="footer-brand">
        <img src={logo} alt="ST Gold Covering" />
        <p>Traditional God Jewellery<br />for timeless devotion.</p>
      </div>
      <div className="footer-links">
        <button onClick={() => document.querySelector('#home')?.scrollIntoView({ behavior: 'smooth' })}>Home</button>
        <button onClick={() => { setActiveCategory(null); document.querySelector('#collections')?.scrollIntoView({ behavior: 'smooth' }); }}>Collections</button>
        <button onClick={() => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })}>About Us</button>
        <button onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}>Contact</button>
      </div>
      <p className="copyright">© {new Date().getFullYear()} ST Gold Covering</p>
    </footer>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const activeCollection = useMemo(
    () => productCollections.find((item) => item.category === activeCategory),
    [activeCategory],
  );

  return (
    <>
      <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} setActiveCategory={setActiveCategory} />
      <main>
        {activeCollection ? (
          <ProductCollection collection={activeCollection} onBack={() => setActiveCategory(null)} onProduct={setSelectedProduct} />
        ) : (
          <>
            <Hero setActiveCategory={setActiveCategory} />
            <CollectionCategories onOpen={(collection) => setActiveCategory(collection.category)} />
            <About />
            <Contact />
          </>
        )}
      </main>
      <Footer setActiveCategory={setActiveCategory} />
      <a className="floating-whatsapp" href={whatsappGeneral} target="_blank" rel="noreferrer" aria-label="Contact on WhatsApp">
        <MessageCircle size={25} />
        <span>WhatsApp</span>
      </a>
      {selectedProduct && (
        <ProductModal product={selectedProduct} collection={activeCollection} onClose={() => setSelectedProduct(null)} />
      )}
    </>
  );
}
