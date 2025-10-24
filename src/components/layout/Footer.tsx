import { FiLinkedin, FiGithub, FiMail } from 'react-icons/fi'
import '../../styles/Footer.css'

/* =========================================
   FOOTER COMPONENT
   - Displays site footer with dynamic year
========================================= */
const Footer = () => {
  return (
    <footer className="footer">
      <p>
        © {new Date().getFullYear()} Boluwatife Asekunowo — All Rights Reserved.
      </p>
    </footer>
  )
}

export default Footer