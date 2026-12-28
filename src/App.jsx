import Navbar from './sections/Navbar';
import Hero from './sections/Hero';
import Win from './sections/Win';
import Work from './sections/Work';
import Results from './sections/Results';
import Experience from './sections/Experience';
import Certificates from './sections/Certificates';
import About from './sections/About';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

const App = () => (
  <>
    <Navbar />
    <main className="overflow-x-clip">
      <Hero />
      <Win />
      <Work />
      <Results />
      <Experience />
      <Certificates />
      <About />
      <Contact />
    </main>
    <Footer />
  </>
);

export default App;
