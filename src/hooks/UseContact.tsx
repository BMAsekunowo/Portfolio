import { useRef, useState } from 'react'
import emailjs from 'emailjs-com'

export const useContactForm = () => {
  const form = useRef<HTMLFormElement>(null)
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState<string | null>(null)

  const sendEmail = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    setSuccess(null)

    const serviceID = import.meta.env.VITE_SERVICE_ID
    const templateID = import.meta.env.VITE_TEMPLATE_ID
    const publicKey = import.meta.env.VITE_PUBLIC_KEY

    if (!serviceID || !templateID || !publicKey) {
      console.error('❌ Missing EmailJS environment variables!')
      setSuccess('❌ Internal configuration error — please try again later.')
      setLoading(false)
      return
    }

    if (!form.current) return

    emailjs.sendForm(serviceID, templateID, form.current, publicKey).then(
      () => {
        setLoading(false)
        setSuccess('✅ Message sent successfully!')
        form.current?.reset()
      },
      (error) => {
        console.error(error)
        setLoading(false)
        setSuccess('❌ Failed to send message. Please try again later.')
      }
    )
  }

  return { form, loading, success, sendEmail }
}