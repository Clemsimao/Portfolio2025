import { assets, infoList, toolsData } from '@/assets/assets'
import Image from 'next/image'
import { Code, GraduationCap, Smartphone } from 'lucide-react'

const icones = { code: Code, formation: GraduationCap, mobile: Smartphone }

const About = () => {
  return (
    <section id='about' className='section'>
      <span className='surtitre'>Présentation</span>
      <h2 className='titre-2'>À propos de moi</h2>

      <div className='apropos'>
        <figure className='portrait'>
          {/* TODO (Clément) : photo plus grande attendue, voir assets.js */}
          <Image src={assets.profile_img} alt='Clément Simao' loading='eager' />
          <figcaption>Apps mobiles · web · jeux</figcaption>
        </figure>

        <div>
          <p className='texte'>
            J&apos;ai changé de métier pour faire ce qui me passionne : construire des applications. Après le titre de
            Concepteur Développeur d&apos;Applications chez O&apos;Clock, je prépare un mastère Expert en cybersécurité à
            Live Campus, en alternance chez TotalEnergies Proxi Sud-Ouest. À côté, je développe mes propres apps, de
            l&apos;idée jusqu&apos;à la publication.
          </p>

          <ul className='infos'>
            {infoList.map(({ icone, title, description }) => {
              const Icone = icones[icone]
              return (
                <li className='info' key={title}>
                  <Icone aria-hidden='true' strokeWidth={1.8} />
                  <h3>{title}</h3>
                  <p>{description}</p>
                </li>
              )
            })}
          </ul>

          <p className='outils-titre'>Outils que j&apos;utilise</p>
          <ul className='outils'>
            {toolsData.map(({ nom, icone, inverser }) => (
              <li key={nom}>
                <Image src={icone} alt='' className={inverser ? 'inv' : undefined} />
                {nom}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default About
