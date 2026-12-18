'use client'

import { useState } from 'react'

const Contact = () => {
  const [result, setResult] = useState('')
  const [envoi, setEnvoi] = useState(false)

  const onSubmit = async (event) => {
    event.preventDefault()
    const form = event.currentTarget
    setEnvoi(true)
    setResult('Envoi du message en cours…')
    const formData = new FormData(form)
    formData.append('access_key', process.env.NEXT_PUBLIC_WEB3FORMS_KEY)

    try {
      const response = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: formData })
      const data = await response.json()
      if (data.success) {
        setResult('Message envoyé. Je vous réponds dès que possible.')
        form.reset()
      } else {
        setResult(`Le message n'a pas pu être envoyé : ${data.message}`)
      }
    } catch {
      setResult("Le message n'a pas pu être envoyé. Vous pouvez m'écrire à clementsimao@gmail.com.")
    } finally {
      setEnvoi(false)
    }
  }

  return (
    <section id='contact' className='section contact'>
      <span className='surtitre'>Discutons ensemble</span>
      <h2 className='titre-2'>Me contacter</h2>
      <p className='intro'>
        Une collaboration, une alternance, une question sur un projet : écrivez-moi, je vous réponds rapidement.
      </p>

      <form className='formulaire' onSubmit={onSubmit}>
        <label>Votre nom<input name='name' autoComplete='name' required /></label>
        <label>Votre e-mail<input name='email' type='email' autoComplete='email' required /></label>
        <label className='large'>Votre message<textarea name='message' required></textarea></label>
        <button className='btn plein' type='submit' disabled={envoi}>Envoyer le message</button>
        <output aria-live='polite'>{result}</output>
      </form>
    </section>
  )
}

export default Contact
