/* eslint-disable react/prop-types */
import Navbar from './sections/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import Projects from './sections/Projects';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

const App = ({ onOpenCV }) => (
  <>
    <Navbar />
    <main className="relative mx-auto max-w-7xl">
      <section id="home"><Hero onOpenCV={onOpenCV} /></section>
      <section id="about" className="c-space scroll-mt-14 pt-10"><About /></section>
      <section id="work" className="c-space pt-24 md:pt-32"><Projects /></section>
      <section id="contact" className="c-space py-24 md:py-32"><Contact /></section>
    </main>
    <Footer />
  </>
);

export default App;
