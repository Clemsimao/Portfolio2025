import { assets } from '@/assets/assets'
import Image from 'next/image'
import { Download } from 'lucide-react'

const Header = () => {
    return (
        <header className='accueil' id='top'>
            <Image src={assets.profile_img} alt='Portrait de Clément Simao' className='avatar' loading='eager' fetchPriority='high' />
            <p className='salut'>Bonjour, je suis Clément <Image src={assets.hand_icon} alt='' /></p>
            <h1 className='titre-1'>Développeur d&apos;applications <br /><em>mobiles et web</em></h1>
            <p className='chapo'>
                Je conçois des apps et des jeux qu&apos;on garde sur son téléphone, et des applications web qui servent
                au quotidien. En parallèle, je prépare un mastère en cybersécurité, en alternance chez TotalEnergies
                Proxi Sud-Ouest.
            </p>
            <div className='boutons'>
                <a className='btn plein' href='#work'>Voir mes projets</a>
                <a className='btn contour' href='/CV_Clement_Simao.pdf' download>
                    Télécharger mon CV <Download aria-hidden='true' />
                </a>
            </div>
        </header>
    )
}

export default Header
