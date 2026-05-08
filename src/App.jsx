import { useEffect, useState } from 'react'
import './App.css'

const orderUrl = 'https://line.me/R/ti/p/@stellace'

const processSteps = [
  {
    numeral: 'I.',
    title: 'Infusing the Light',
    image: '/assets/alchemy-step-1.png',
    alt: 'Lemon zest and sugar being prepared for citron cake',
    description:
      'The journey begins with liquid sunlight. We select bright lemons, harvesting their luminous zest to preserve every drop of essential oil. Massaged into fine cane sugar, it becomes a fragrant, golden medium capturing the bright zest.',
  },
  {
    numeral: 'II.',
    title: 'Sculpting the Crumb',
    image: '/assets/alchemy-step-2.png',
    alt: 'Butter and yogurt being folded into cake batter',
    description:
      'To create a tender crumb, we fold high-fat cultured butter and velvet-thick Greek yogurt. This creates a sculpted structure - a rich, comforting base that gently contrasts with the ethereal lightness of citrus.',
  },
  {
    numeral: 'III.',
    title: 'The Molten Ritual',
    image: '/assets/alchemy-step-3.png',
    alt: 'Warm citron glaze being poured over a bundt cake',
    description:
      'While the cake breathes with warmth, we drape it in a molten citron infusion that mimics liquid gold. We allow the glaze to find its own path, dripping down curves in a display of natural, unforced elegance.',
  },
  {
    numeral: 'IV.',
    title: 'The Gilded Finish',
    image: '/assets/alchemy-step-4.png',
    alt: 'Lemon ribbons placed on top of the finished cake',
    description:
      'Each piece is crowned with hand-curled lemon ribbons - a minimalist garnish honoring wabi-sabi. A careful equilibrium: the sharp, awakening spark of lemon tempered by a deep, warm butter finish.',
  },
]

function App() {
  const [isPrototypeModalOpen, setIsPrototypeModalOpen] = useState(false)

  useEffect(() => {
    if (!isPrototypeModalOpen) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setIsPrototypeModalOpen(false)
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isPrototypeModalOpen])

  const openPrototypeModal = () => setIsPrototypeModalOpen(true)
  const closePrototypeModal = () => setIsPrototypeModalOpen(false)

  return (
    <>
      <header className="site-header" aria-label="Primary">
        <a href="#hero" className="logo">
          STELLACE
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#atmosphere">Atmosphere</a>
          <a href="#product">Product</a>
          <a href="#process">Process</a>
          <a href="#contact">Contact</a>
        </nav>
        <a
          href={orderUrl}
          className="mobile-order-link"
          target="_blank"
          rel="noopener noreferrer"
        >
          Order
        </a>
      </header>

      <main>
        <section className="hero-section" id="hero" aria-labelledby="hero-title">
          <div className="hero-bg-container" aria-hidden="true">
            <video className="hero-bg-img" autoPlay muted loop playsInline>
              <source src="/assets/hero-video-2.mp4" type="video/mp4" />
            </video>
          </div>
          <p className="hero-kicker">Handcrafted Dessert</p>
          <h1 className="hero-title" id="hero-title">
            <span>Taste of</span>
            <span>Serenity</span>
          </h1>
          <p className="hero-summary">
            A handcrafted lemon bundt cake with warm citron glaze, made to order
            in small batches.
          </p>
          <a
            href={orderUrl}
            className="btn-order hero-order"
            target="_blank"
            rel="noopener noreferrer"
          >
            Order via Line
          </a>
        </section>

        <section className="wabi-section" id="atmosphere">
          <div className="wabi-content">
            <div className="wabi-img-container">
              <img
                src="/assets/statement-interior.jpg"
                alt="Warm minimalist dessert atelier interior with plaster walls"
                className="wabi-img"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="wabi-text-wrapper">
              <h2 className="section-title">Atmosphere & Craftsmanship</h2>
              <p className="product-desc">
                We believe that imperfection is the vessel for light. In the
                quiet grain of hand-plastered walls, we find a sanctuary from the
                noise of the world.
              </p>
              <p className="product-desc">
                <span className="brand-accent">STELLACE</span> is crafted to let
                time slow down. Here, the raw soul of wabi-sabi meets the
                precise elegance of our glaze. Every dessert is not just a
                sweet, but a moment of luminous silence shaped with care.
              </p>
            </div>
          </div>
        </section>

        <section className="product-section" id="product">
          <div className="product-container">
            <div className="product-img-wrapper">
              <img
                src="/assets/product-bundt.png"
                alt="Molten Citron lemon bundt cake with warm glaze"
                className="product-img"
                decoding="async"
              />
            </div>
            <div className="product-info">
              <p className="small-caps">May Edition</p>
              <h2 className="section-title">Molten Citron</h2>
              <p className="product-desc">
                A luminous ring of tender crumb, drenched in our signature warm
                citron glaze. The perfect convergence of bright zest and deep,
                buttery warmth.
              </p>
              <dl className="product-details">
                <div>
                  <dt>Size</dt>
                  <dd>6 inch / serves 4-6</dd>
                </div>
                <div>
                  <dt>Pre-order</dt>
                  <dd>1 day in advance</dd>
                </div>
                <div>
                  <dt>Fulfillment</dt>
                  <dd>Available for pickup or delivery</dd>
                </div>
                <div>
                  <dt>Price</dt>
                  <dd>Available on request</dd>
                </div>
              </dl>
              <a
                href={orderUrl}
                className="btn-order"
                target="_blank"
                rel="noopener noreferrer"
              >
                Order via Line
              </a>
            </div>
          </div>
        </section>

        <section className="alchemy-section" id="process">
          <div className="alchemy-header">
            <h2 className="alchemy-title">The Alchemy of the Molten Citron</h2>
            <p className="alchemy-subtitle">The Convergence of Light & Texture</p>
          </div>

          <div className="alchemy-grid">
            {processSteps.map((step) => (
              <article className="alchemy-card" key={step.title}>
                <div className="alchemy-card-header">
                  <span className="alchemy-step-num">{step.numeral}</span>
                  <h3 className="alchemy-card-title">{step.title}</h3>
                </div>
                <img
                  src={step.image}
                  alt={step.alt}
                  className="alchemy-img"
                  loading="lazy"
                  decoding="async"
                />
                <p className="alchemy-card-desc">{step.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="statement-section">
          <p className="small-caps">Philosophy</p>
          <h2 className="big-statement">
            &ldquo;It is not just about sweetness, but the harmony of flavors and
            the silence of the moment.&rdquo;
          </h2>
        </section>

        <section className="final-cta" aria-labelledby="final-cta-title">
          <h2 id="final-cta-title">
            Ready to taste the quiet brightness of citron?
          </h2>
          <a
            href={orderUrl}
            className="btn-order"
            target="_blank"
            rel="noopener noreferrer"
          >
            Order via Line
          </a>
        </section>
      </main>

      <footer id="contact">
        <div className="footer-col">
          <h2>Connect</h2>
          <p>
            Email:{' '}
            <a href="mailto:hello@stellace.com">hello@stellace.com</a>
          </p>
          <p>
            Line:{' '}
            <a href={orderUrl} target="_blank" rel="noopener noreferrer">
              @stellace
            </a>
          </p>
          <p>
            IG:{' '}
            <a
              href="https://instagram.com/stellace_dessert"
              target="_blank"
              rel="noopener noreferrer"
            >
              @stellace_dessert
            </a>
          </p>
        </div>
        <div className="footer-col">
          <h2>Visit Us</h2>
          <p>
            Online pre-order only
            <br />
            Bangkok-based dessert studio
          </p>
          <button
            className="footer-action"
            type="button"
            onClick={openPrototypeModal}
          >
            Studio details
          </button>
        </div>
        <div className="footer-col">
          <h2>Stellace</h2>
          <p>&copy; 2026 Stellace. All rights reserved.</p>
          <div className="footer-links" aria-label="Prototype footer links">
            <button type="button" onClick={openPrototypeModal}>
              About
            </button>
            <button type="button" onClick={openPrototypeModal}>
              Privacy
            </button>
            <button type="button" onClick={openPrototypeModal}>
              Terms
            </button>
          </div>
        </div>
      </footer>

      {isPrototypeModalOpen && (
        <div
          className="modal-backdrop"
          role="presentation"
          onMouseDown={closePrototypeModal}
        >
          <div
            aria-labelledby="prototype-modal-title"
            aria-modal="true"
            className="prototype-modal"
            role="dialog"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <button
              aria-label="Close prototype notice"
              className="modal-close"
              type="button"
              onClick={closePrototypeModal}
            >
              ×
            </button>
            <p className="small-caps">Prototype</p>
            <h2 id="prototype-modal-title">This is an MVP preview.</h2>
            <p>
              This STELLACE page is a prototype for visual direction and ordering
              flow. Supporting pages such as About, Privacy, Terms, and studio
              details are not available yet.
            </p>
            <button
              className="btn-order modal-confirm"
              type="button"
              onClick={closePrototypeModal}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  )
}

export default App
