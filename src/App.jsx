import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Services from './components/Services';
import Contact from './components/Contact';

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Services />
        <Contact />
      </main>
      <footer style={{ textAlign: 'center', padding: '2rem', borderTop: '1px solid rgba(255, 255, 255, 0.08)', color: 'var(--text-muted)' }}>
        <p>&copy; {new Date().getFullYear()} Albin Shajan. All rights reserved.</p>
      </footer>
    </>
  );
}

export default App;
