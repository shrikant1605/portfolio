import React from 'react';
import Navbar from '../components/public/Navbar';
import Hero from '../components/public/Hero';
import About from '../components/public/About';
import Skills from '../components/public/Skills';
import Projects from '../components/public/Projects';
import Experience from '../components/public/Experience';
import Leadership from '../components/public/Leadership';
import Resume from '../components/public/Resume';
import Contact from '../components/public/Contact';
import Footer from '../components/public/Footer';

const HomePage = () => {
  return (
    <div className="bg-background min-h-screen text-primary overflow-hidden">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Leadership />
        <Resume />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
