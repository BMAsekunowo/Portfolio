import React from 'react'
import '../styles/About.css'
import ScrollAnimation from '../utils/ScrollAnimation'
import { skills } from '../utils/Utils'

const About = () => {
  return (
    <section className="about hero-bg" id="about">
      <div className="about-container">

        {/* LEFT SECTION */}
        <div className="about-content">
          <ScrollAnimation direction="up">
            <h2 className="about-title">About Me</h2>
          </ScrollAnimation>

          <div className="about-text-group">
            <ScrollAnimation direction="up" delay={0.1}>
              <p className="about-intro">
                I’m <span>Boluwatife Mayowa Asekunowo</span> — a Financial & Business Analyst
                passionate about the intersection of <b>finance, data, and technology</b>.
                My journey began in the world of accounting, where I developed a deep understanding
                of financial systems and business operations. Over time, I discovered how technology
                and analytics could turn financial data into strategic business decisions — and that’s
                where my career truly came alive.
              </p>
            </ScrollAnimation>

            <ScrollAnimation direction="up" delay={0.2}>
              <p className="about-body">
                Today, I specialize in combining <b>financial intelligence</b> with
                <b> data-driven insights</b> to help businesses make informed decisions, optimize
                performance, and build sustainable growth. Whether it’s developing an analytical model
                in <b>Python</b>, building dashboards in <b>Power BI</b>, or crafting automation logic
                through <b>JavaScript</b> and <b>Node.js</b>, I bring structure, logic, and clarity to
                every project.
              </p>
            </ScrollAnimation>

            <ScrollAnimation direction="up" delay={0.3}>
              <p className="about-highlight">
                I specialize in translating complex financial data into strategy-driven insights using
                analytics, business acumen, and innovation.
              </p>
            </ScrollAnimation>
          </div>

          <ScrollAnimation direction="up" delay={0.4}>
            <div className="skills-wrapper">
              <h3 className="skills-title">Skills & Technologies</h3>
              <div className="skills-tags">
                {skills.map((skill) => (
                  <span key={skill} className="skill-tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </ScrollAnimation>

          <ScrollAnimation direction="up" delay={0.5}>
            <p className="about-quote">
              “I don’t just analyze numbers — I turn them into strategies that move business forward.”
            </p>
          </ScrollAnimation>
        </div>

        {/* RIGHT SECTION */}
        <div className="about-visual">
          <ScrollAnimation direction="right" delay={0.2}>
            <div className="about-code-wrapper">
              <div className="about-code">
                <pre>
{`const analyst = {
  name: "Boluwatife Asekunowo",
  role: "Financial & Business Analyst",
  mission: "Bridging finance, data, and technology 
            to drive smarter business decisions."
};`}
                </pre>
              </div>
            </div>
          </ScrollAnimation>

          <ScrollAnimation direction="up" delay={0.4}>
            <div className="about-grid">
              <div className="about-card">
                <h4>🎓 Education</h4>
                <p>B.Sc. Accounting & Analytics — Federal University Oye Ekiti</p>
                <p>Diploma in Software Engineering — SQI College of Tech</p>
                <p>Diploma in Data Science (Ongoing) — SQI College of Tech</p>
              </div>

              <div className="about-card">
                <h4>🧠 Expertise</h4>
                <p>Financial Analysis & Modeling</p>
                <p>Data Visualization & Business Strategy</p>
                <p>Technical Solution Development</p>
              </div>
            </div>
          </ScrollAnimation>
        </div>
      </div>
    </section>
  )
}

export default About