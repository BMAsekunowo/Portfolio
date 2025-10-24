import React from 'react'
import { motion } from 'framer-motion'
import { FiMail, FiLinkedin, FiGithub, FiGlobe } from 'react-icons/fi'
import { fadeUpVariantContact, slideLeftVariant, slideRightVariant } from '../utils/Utils'
import { useContactForm } from '../hooks/UseContact'
import '../styles/Contact.css'

const Contact = () => {
  const { form, loading, success, sendEmail } = useContactForm()

  return (
    <section className="contact hero-bg" id="contact">
      <div className="contact-container">

        {/* SECTION TITLE */}
        <motion.h2
          className="contact-title"
          variants={fadeUpVariantContact}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          Contact
        </motion.h2>

        <motion.p
          className="contact-sub"
          variants={fadeUpVariantContact}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
        >
          Have a project in mind, an opportunity, or just want to connect? I’d love to hear from you
          — feel free to reach out.
        </motion.p>

        <div className="contact-grid">
          {/* LEFT COLUMN */}
          <motion.div
            className="contact-info"
            variants={slideLeftVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h3>Let’s Connect</h3>
            <p>
              Whether it’s business, collaboration, or just a friendly chat — drop a message
              anytime. I’ll respond as soon as possible.
            </p>

            <div className="contact-details">
              <a className="contact-chip" href="mailto:bm.asekunowo@gmail.com" aria-label="Email">
                <span className="icon-circle">
                  <FiMail />
                </span>
                <span className="label">bm.asekunowo@gmail.com</span>
              </a>

              <a
                className="contact-chip"
                href="https://www.linkedin.com/in/boluwatife-asekunowo-60956133a/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <span className="icon-circle">
                  <FiLinkedin />
                </span>
                <span className="label">Boluwatife Asekunowo</span>
              </a>

              <a
                className="contact-chip"
                href="https://github.com/BMAsekunowo"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <span className="icon-circle">
                  <FiGithub />
                </span>
                <span className="label">BMAsekunowo</span>
              </a>

              <a
                className="contact-chip"
                href="https://bma-sekunowo.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Portfolio"
              >
                <span className="icon-circle">
                  <FiGlobe />
                </span>
                <span className="label">bma-sekunowo.vercel.app</span>
              </a>
            </div>
          </motion.div>

          {/* RIGHT COLUMN */}
          <motion.form
            ref={form}
            onSubmit={sendEmail}
            className="contact-form"
            variants={slideRightVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="form-group">
              <input type="text" name="user_name" placeholder="Your Name" required />
            </div>
            <div className="form-group">
              <input type="email" name="user_email" placeholder="Your Email" required />
            </div>
            <div className="form-group">
              <input type="title" name="title" placeholder="Enter Title" required />
            </div>
            <div className="form-group">
              <textarea name="message" placeholder="Your Message" rows={5} required></textarea>
            </div>

            <button type="submit" className="btn" disabled={loading}>
              {loading ? 'Sending...' : 'Send Message'}
            </button>

            {success && <p className="form-status">{success}</p>}
          </motion.form>
        </div>
      </div>
    </section>
  )
}

export default Contact