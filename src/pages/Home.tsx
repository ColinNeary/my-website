import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { usePageTitle } from '../usePageTitle'

function Home() {
  usePageTitle()
  const [count, setCount] = useState(0)

  const handleClick = async () => {
    const response = await fetch("https://s7v7ch54l4o6zmfqt7onm7o5mu0wqlcp.lambda-url.us-east-2.on.aws/");
    const data = await response.json();
    setCount(data.count);
  };

  useEffect(() => {
    fetch("https://hzerk5ka4ob26mzrbzk6cuqoyu0svnnn.lambda-url.us-east-2.on.aws/")
      .then((response) => response.json())
      .then((data) => setCount(data.count));
  }, []);

  return (
    <div id="home">
      <div className="home-top">
        <section id="hero">
          <h1>
            Programming <em className="flourish">extraordinaire</em>
          </h1>
          <p className="about">
            Hello! I am a Computer Science student at UT Dallas, graduating in December 2026. I've been creating software things
            for many years now and wanted a place to showcase my work. This website is still a work in progress, so expect things
            to improve over time. If you want to get in touch with me, please feel free to reach out using the links below!
          </p>
        </section>

        {/* Pictures go here; the column stays empty until then */}
        <div className="home-photos" />
      </div>

      <section className="home-section">
        <div className="text-pair home-links">
          <Link to="/portfolio" className="text-button">Projects</Link>
          <span className="text-divider" aria-hidden="true">|</span>
          <Link to="/resume" className="text-button">Resume</Link>
        </div>
      </section>

      <section id="counter" className="home-section">
        <h2>Click the button!</h2>
        <button
          type="button"
          className="counter"
          onClick={handleClick}
        >
          Count is {count}
        </button>
      </section>
    </div>
  )
}

export default Home
