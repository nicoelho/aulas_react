import Styles from './css/Home.module.css'
import Mala from '../assets/imagens/mala.jpg'

function Home() {
    return(
        <section className={Styles.fundo_home}>
            <img src={Mala} alt="Mala" className={Styles.img_mala} />
            <div className={Styles.texto_home}>
                <h1 className={Styles.fundo_titulo}>Encontre aqui a viagem dos seus sonhos!!</h1>
                <p className={Styles.fundo_txt}>Descubra destinos incríveis e experiências únicas que vão transformar sua forma de viajar. Seja para relaxar em praias paradisíacas, explorar culturas fascinantes ou viver aventuras inesquecíveis, aqui você encontra o roteiro perfeito para cada momento da sua vida.</p>
            </div>
        </section>
    )
}

export default Home