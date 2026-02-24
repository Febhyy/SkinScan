import React, { useRef, useState, useEffect, useMemo } from 'react';
import { BrowserRouter } from 'react-router-dom';
import './styles/App.css';  // Update path to your CSS

// Components
import Navbar from './components/Navbar';
import Header from './components/Header';
import Tentang from './components/Tentang';
import Penyakit from './components/Penyakit';
import Artikel from './components/Artikel';
import CekPenyakit from './components/CekPenyakit';
import Contact from './components/Contact';
import Footer from './components/Footer';  // Import Footer component

function App() {
  const [activeSection, setActiveSection] = useState('header');
  const headerRef = useRef(null);
  const tentangRef = useRef(null);
  const penyakitRef = useRef(null);
  const artikelRef = useRef(null);
  const contactRef = useRef(null);
  const cekPenyakitRef = useRef(null);
  

  const sections = useMemo(() => [
    { ref: headerRef, name: 'header' },
    { ref: tentangRef, name: 'tentang' },
    { ref: penyakitRef, name: 'penyakit' },
    { ref: artikelRef, name: 'artikel' },
    { ref: contactRef, name: 'contact' },
    { ref: cekPenyakitRef, name: 'cek-penyakit' },
    
  ], []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.6 }
    );

    sections.forEach(section => {
      if (section.ref.current) {
        observer.observe(section.ref.current);
      }
    });

    return () => {
      sections.forEach(section => {
        if (section.ref.current) {
          observer.unobserve(section.ref.current);
        }
      });
    };
  }, [sections]);

  const scrollToSection = (section) => {
    setActiveSection(section);
    const yOffset = -70; // Offset for navbar height
    let element;

    if (section === 'header' && headerRef.current) {
        element = headerRef.current;
    } else if (section === 'tentang' && tentangRef.current) {
        element = tentangRef.current;
    } else if (section === 'penyakit' && penyakitRef.current) {
        element = penyakitRef.current;
    } else if (section === 'artikel' && artikelRef.current) {
        element = artikelRef.current;
    } else if (section === 'contact' && contactRef.current) {
      element = contactRef.current;
    } else if (section === 'cek-penyakit' && cekPenyakitRef.current) {
        element = cekPenyakitRef.current;
    }

    if (element) {
        const yCoordinate = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({ top: yCoordinate, behavior: 'smooth' });
    }
  };

  return (
    <BrowserRouter>
      <Navbar scrollToSection={scrollToSection} activeSection={activeSection} />
      <main>
        <div id="header" ref={headerRef}>
          <Header scrollToSection={scrollToSection} />
        </div>
        <div id="tentang" ref={tentangRef}>
          <Tentang />
        </div>
        <div id="penyakit" ref={penyakitRef}>
          <Penyakit />
        </div>
        <div id="artikel" ref={artikelRef}>
          <Artikel />
        </div>
        
        <div id="cek-penyakit" ref={cekPenyakitRef}>
          <CekPenyakit />
        </div>
        
      </main>
      <div id="contact" ref={contactRef}>
          <Contact />
        </div>
      <Footer /> {/* Add Footer component */}
    </BrowserRouter>
  );
}

export default App;