import heroImage from '../assets/Abudhabi.png';

function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-content">
        <p className="eyebrow">Eid Mohamed AlMansoori</p>
        <h1>Welcome to Abu Dhabi</h1>
        <p className="hero-text">
          Your project is now connected correctly with Vite, React and TypeScript.
        </p>
        <div className="hero-actions">
          <a href="#start" className="button button-primary">Get started</a>
          <a href="https://www.eimansoori.com" className="button button-secondary" target="_blank" rel="noreferrer">My_CV</a>
        </div>
      </div>

      <div className="hero-card" aria-hidden="true">
        <img src={heroImage} alt="" />
      </div>
    </section>
  );
}

export default Hero;
