import React from 'react'
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import profileImg from '../assets/profile2.png'
import '../styles/Home.css'
import { Typewriter } from 'react-simple-typewriter'
import ScrollAnimation from '../utils/ScrollAnimation'

const Home = () => {
  return (
    <section className="home hero-bg" id="home">
      <div className="home-container">
        {/* ================= LEFT SECTION ================= */}
        <div className="home-text">
          <ScrollAnimation direction="up">
            <p className="intro-label">Hello, I’m</p>
          </ScrollAnimation>

          <ScrollAnimation direction="up" delay={0.1}>
            <h1 className="intro-name">
              Boluwatife <span>Asekunowo</span>
            </h1>
          </ScrollAnimation>

          <ScrollAnimation direction="up" delay={0.2}>
            <h2 className="intro-role">
              <Typewriter
                words={[
                  'Financial & Business Analyst',
                  'Data-Driven Strategist',
                  'Tech-Enabled Innovator',
                ]}
                loop={true}
                cursor
                cursorStyle="_"
                typeSpeed={70}
                deleteSpeed={40}
                delaySpeed={1500}
              />
            </h2>
          </ScrollAnimation>

          <ScrollAnimation direction="up" delay={0.3}>
            <p className="intro-desc">
              Turning financial data into strategic insight using technology, analytics,
              and business intelligence.
            </p>
          </ScrollAnimation>

          <ScrollAnimation direction="up" delay={0.4}>
            <div className="home-actions">
              <a href="/resume.pdf" className="btn" download="Boluwatife(Peter)_Asekunowo_Resume">
                Download Resume
              </a>
              <a href="#projects" className="btn btn--ghost">
                View Projects
              </a>
            </div>
          </ScrollAnimation>

          <ScrollAnimation direction="up" delay={0.5}>
            <div className="home-socials">
              <a href="https://www.linkedin.com/in/boluwatife-asekunowo-60956133a/" aria-label="LinkedIn" target="_blank" rel="noopener  ">
                <FiLinkedin />
              </a>
              <a
                href="https://github.com/BMAsekunowo"
                aria-label="GitHub"
                target="_blank"
                rel="noopener "
              >
                <FiGithub />
              </a>
              <a href="mailto:bm.asekunowo@gmail.com" aria-label="Email">
                <FiMail />
              </a>
            </div>
          </ScrollAnimation>
        </div>

        {/* ================= RIGHT SECTION ================= */}
        <div className="home-visual">
          <ScrollAnimation direction="right" delay={0.3}>
            <div className="hero-glow"></div>
            <img src={profileImg} alt="Boluwatife Asekunowo" className="hero-image" />
          </ScrollAnimation>
        </div>
      </div>
    </section>
  )
}

export default Home