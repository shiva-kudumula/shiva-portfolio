import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Workshops from './components/Workshops';
import Achievements from './components/Achievements';
import CodingProfiles from './components/CodingProfiles';
import ResumeCTA from './components/ResumeCTA';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content">
        <Hero />
        <About />
        <Education />
        <Experience />
        <Skills />
        <Projects />
        <Certifications />
        <Workshops />
        <Achievements />
        <CodingProfiles />
        <ResumeCTA />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
