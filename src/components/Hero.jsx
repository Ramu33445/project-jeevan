import "./Hero.css";
function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <span className="hero-tag">
          🇳🇵 NEPAL DISASTER AWARENESS PLATFORM
        </span>

        <h1>
          Predict. Prepare.
          <span> Protect.</span>
        </h1>

        <p>
          Stay informed. Stay prepared. Project Jeevan brings
          disaster awareness, weather insights and safety
          information together to help protect communities
          across Nepal.
        </p>

        <div className="hero-buttons">
          <a href="#dashboard" className="primary-btn">
            Explore Dashboard →
          </a>

          <a href="#guidelines" className="secondary-btn">
            Safety Guidelines
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
