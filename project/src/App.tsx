import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import TattooQuiz from './components/TattooQuiz';
import Gallery from './components/Gallery';
import Offers from './components/Offers';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';

function App() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Header />
      <Hero />
      <TattooQuiz />
      <Gallery />
      <Offers />
      <Contact />
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}

export default App;