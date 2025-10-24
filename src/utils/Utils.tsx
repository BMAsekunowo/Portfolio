import { Variants } from 'framer-motion'

// Handle external link redirection
export const handleRedirect = (url: string) => {
  if (!url) return
  window.open(url, '_blank', 'noopener,noreferrer')
}

// ==============================
// Animation Variants
// ==============================
export const fadeUpVariant: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
}

export const fadeUpVariantContact: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] },
  },
}

export const slideLeftVariant: Variants = {
  hidden: { opacity: 0, x: -80 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] },
  },
}

export const slideRightVariant: Variants = {
  hidden: { opacity: 0, x: 80 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] },
  },
}

// ==============================
// Skills List
// ==============================
export const skills = [
  'HTML5', 'CSS3', 'JavaScript', 'React', 'Node.js', 'Express', 'MongoDB', 'TypeScript',
  'Next.js', 'Apollo', 'Firebase', 'Excel', 'Power BI', 'SQL', 'Tableau', 'SPSS', 'Python',
]