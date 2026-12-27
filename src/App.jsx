/* eslint-disable react/prop-types */
import Navbar from './sections/Navbar';
import Hero from './sections/Hero';
import Work from './sections/Work';
import Results from './sections/Results';
import About from './sections/About';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

const App = ({ onOpenCV }) => (
  <>
    <Navbar />
    <main className="overflow-x-clip">
      <Hero onOpenCV={onOpenCV} />
      <Work />
      <Results />
      <About onOpenCV={onOpenCV} />
      <Contact />
    </main>
    <Footer />
  </>
);

export default App;
