import './Footer.css';

export default function Footer({ onNavigate }) {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-section">
          <h4>DarkMode</h4>
          <p>A complete Dark/Light Mode implementation in React.</p>
        </div>
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><button onClick={() => onNavigate('home')}>Home</button></li>
            <li><button onClick={() => onNavigate('about')}>About</button></li>
            <li><button onClick={() => onNavigate('services')}>Services</button></li>
            <li><button onClick={() => onNavigate('blog')}>Blog</button></li>
            <li><button onClick={() => onNavigate('contact')}>Contact</button></li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Contact</h4>
          <p>Email: info@darkmode.com</p>
          <p>Phone: +20 100 000 0000</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2026 DarkMode App. All rights reserved.</p>
      </div>
    </footer>
  );
}