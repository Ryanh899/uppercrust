import Link from 'next/link'

export default function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h4>Uppercrust Pizza</h4>
            <p>Authentic Italian cuisine made with love and served with pride. A family tradition since day one.</p>
          </div>
          <div className="footer-section">
            <h4>Quick Links</h4>
            <p><Link href="/menu">Full Menu</Link></p>
            <p><Link href="/locations">Locations & Hours</Link></p>
            <p><Link href="/about">Our Story</Link></p>
            <p><Link href="/contact">Contact Us</Link></p>
          </div>
          <div className="footer-section">
            <h4>Vista Location</h4>
            <p>Vista, CA 92081</p>
            <p>(760) 555-PIZZA</p>
            <p>vista@uppercrustpizza.com</p>
          </div>
          <div className="footer-section">
            <h4>Oceanside Location</h4>
            <p>Oceanside, CA 92054</p>
            <p>(760) 555-CRUST</p>
            <p>oceanside@uppercrustpizza.com</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2025 Uppercrust Pizza. All rights reserved. Made with ❤️ for our community.</p>
        </div>
      </div>
    </footer>
  )
}