import React from 'react'
import '../styles/Projects.css'
import { motion } from 'framer-motion'
import { projects } from '../utils/Projects'
import { fadeUpVariant } from '../utils/Utils'

const Projects = () => {
  return (
    <section className="projects hero-bg" id="projects">
      <div className="projects-container">

        {/* SECTION TITLE */}
        <motion.h2
          className="projects-title"
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          Projects
        </motion.h2>

        <motion.p
          className="projects-sub"
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
        >
          A curated selection of my recent work — bridging finance, data, and technology through
          real-world applications.
        </motion.p>

        {/* PROJECTS GRID */}
        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="project-card"
              variants={fadeUpVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="project-img-wrapper">
                {project.video ? (
                  <video
                    src={project.video}
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="project-video"
                  />
                ) : (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="project-img"
                  />
                )}
              </div>

              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>

                <div className="project-tech">
                  {project.tech.map((t, i) => (
                    <span key={i} className="tech-tag">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="project-links">
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--ghost"
                  >
                    Live Demo
                  </a>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects