'use client'

import ThemeToggle from './theme-toggle'
import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'

const liens = [
    { href: '#top', label: 'Accueil' },
    { href: '#about', label: 'À propos' },
    { href: '#work', label: 'Projets' },
]

const Navbar = () => {
    const [ouvert, setOuvert] = useState(false)
    const fermer = () => setOuvert(false)

    return (
        <>
            <nav className='barre' aria-label='Navigation principale'>
                <a className='logo' href='#top'>Clément<b>.</b></a>

                <div className='liens'>
                    {liens.map(({ href, label }) => <a key={href} href={href}>{label}</a>)}
                </div>

                <div className='actions'>
                    <a className='pilule' href='#contact'>Me contacter <ArrowUpRight aria-hidden='true' size={14} /></a>
                    <ThemeToggle />
                    <button className='rond menu-btn' type='button' aria-label='Ouvrir le menu'
                        aria-expanded={ouvert} aria-controls='tiroir' onClick={() => setOuvert(true)}>
                        <Menu aria-hidden='true' />
                    </button>
                </div>
            </nav>

            {/* Menu des petits écrans */}
            <div id='tiroir' className={`tiroir ${ouvert ? 'ouvert' : ''}`} inert={!ouvert}>
                <button className='rond absolute right-6 top-6' type='button' aria-label='Fermer le menu' onClick={fermer}>
                    <X aria-hidden='true' />
                </button>
                {liens.map(({ href, label }) => <a key={href} href={href} onClick={fermer}>{label}</a>)}
                <a href='#contact' onClick={fermer}>Me contacter</a>
            </div>
        </>
    )
}

export default Navbar
