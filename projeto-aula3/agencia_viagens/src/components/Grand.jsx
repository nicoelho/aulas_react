import Styles from './css/Grand.module.css'
import ComponentesProps from './ComponentesProps'
import Bandeira_eua from '../assets/imagens/bandeira_eua.jpg'

function Grand(){
    return(
        <section className={Styles.fundo_grand}>
            <h1>Bem vindo ao Grand Canyon</h1>
            <ComponentesProps
            lugar="Grand Canyon"
            texto="O Grand Canyon é uma das paisagens mais impressionantes do planeta, com suas imensas formações rochosas esculpidas pelo Rio Colorado ao longo de milhões de anos. Suas cores vibrantes mudam conforme a luz do sol, criando um espetáculo natural único. Do alto de suas falésias, a vista parece infinita, revelando a grandiosidade da natureza. É um lugar que desperta admiração, paz e respeito pelo tempo e pela terra."
            bandeira={Bandeira_eua} />
        </section>
    )
}

export default Grand