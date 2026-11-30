import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Work from './components/Work.jsx';
import RegistrationForm from './components/RegistrationForm.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header />
      <main id="main-content">
        <Hero />
        <Work />
        <section className="impact-section" id="impact" aria-labelledby="impact-title">
          <div className="section-inner impact-inner">
            <p className="eyebrow">Our impact</p>
            <h2 id="impact-title">Small actions move communities forward.</h2>
            <p>Small, consistent acts of participation help local initiatives move forward.</p>
          </div>
        </section>
        <section className="about-section" id="about" aria-labelledby="about-title">
          <div className="section-inner about-inner">
            <p className="eyebrow">About us</p>
            <h2 id="about-title">Community-led, people-first.</h2>
            <p>We connect community-minded people with programmes focused on practical local needs.</p>
          </div>
        </section>
        <RegistrationForm />
      </main>
      <Footer />
    </>
  );
}
