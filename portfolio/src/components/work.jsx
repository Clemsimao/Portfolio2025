import { workData } from '@/assets/assets'
import { ArrowUpRight } from 'lucide-react'

// Visuel de chaque projet, dessiné en CSS aux couleurs de l'app (globals.css, classes .p-*).
// La forme dit le support : un téléphone pour le mobile, une fenêtre pour le web.
const scenes = {
  skroll: (
    <div className='tel'><div className='ecran'><b>SKROLL</b><i></i><i></i></div></div>
  ),
  flam: (
    <div className='tel'><div className='ecran'></div></div>
  ),
  cine: (
    <div className='tel'><div className='ecran'><span className='ticket'>20:45</span></div></div>
  ),
  track: (
    <div className='fen'>
      <div className='b'><i></i><i></i><i></i></div>
      <div className='g'>
        <u></u>
        {['#3d5a80', '#c97b4a', '#2e4d3a', '#8a3b4c', '#d9b44a'].map((c) => <i key={c} style={{ background: c }}></i>)}
      </div>
    </div>
  ),
}

const Work = () => {
  return (
    <section id='work' className='section'>
      <span className='surtitre'>Mon portfolio</span>
      <h2 className='titre-2'>Mes dernières réalisations</h2>
      <p className='intro'>
        Quatre projets personnels, chacun avec sa propre identité. Deux jeux mobiles, deux applications web.
      </p>

      <div className='projets'>
        {workData.map((projet) => (
          <article key={projet.id} className={`projet p-${projet.id}`}>
            <div className='scene' aria-hidden='true'>{scenes[projet.id]}</div>
            <div className='etiquette'>
              <div>
                <h3>{projet.title}</h3>
                <p>{projet.description}</p>
              </div>
              {projet.lien ? (
                <a className='etat' href={projet.lien} target='_blank' rel='noopener noreferrer'>
                  Essayer <ArrowUpRight aria-hidden='true' />
                  <span className='sr-only'> {projet.title} (nouvel onglet)</span>
                </a>
              ) : (
                <span className='etat'>{projet.etat}</span>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Work
