import { Mail } from 'lucide-react'

const Footer = () => {
  return (
    <footer className='pied'>
      <a className='logo' href='#top'>Clément<b>.</b></a><br />
      <a className='mail' href='mailto:clementsimao@gmail.com'>
        <Mail aria-hidden='true' size={18} strokeWidth={1.8} />clementsimao@gmail.com
      </a>
      <div className='bas'>
        <span>© 2026 Clément Simao</span>
        <div>
          <a target='_blank' rel='noopener noreferrer' href='https://github.com/Clemsimao'>GitHub</a>
          <a target='_blank' rel='noopener noreferrer' href='https://www.linkedin.com/in/clemsimao/'>LinkedIn</a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
