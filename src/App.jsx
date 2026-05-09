import { useState, useEffect } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Blog from './pages/Blog';
import Contact from './pages/Contact';
import './styles/global.css';

const pages = {
  home: Home,
  about: About,
  services: Services,
  blog: Blog,
  contact: Contact,
};

export default function App() {
  const getPageFromHash = () => {
    const hash = window.location.hash.slice(1);
    return pages[hash] ? hash : 'home';
  };

  const [activePage, setActivePage] = useState(getPageFromHash());

  useEffect(() => {
    window.location.hash = activePage;
  }, [activePage]);

  const navigate = (page) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const PageComponent = pages[activePage];

  return (
    <ThemeProvider>
      <div className="app-wrapper">
        <Navbar activePage={activePage} onNavigate={navigate} />
        <main className="main-content">
          <PageComponent onNavigate={navigate} />
        </main>
        <Footer onNavigate={navigate} />
      </div>
    </ThemeProvider>
  );
}