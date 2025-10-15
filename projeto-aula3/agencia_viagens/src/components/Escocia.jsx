import Styles from './css/Escocia.module.css'
import ComponentesProps from './ComponentesProps'
import Bandeira_escocia from '../assets/imagens/escocia.png'

function Escocia(){
    return(
        <section className={Styles.fundo_escocia}>
            <h1>Venha conhecer a Escócia!</h1>
            <ComponentesProps  
            lugar="Escócia"
            texto="A Escócia encanta com suas paisagens de tirar o fôlego, que misturam montanhas imponentes, lagos misteriosos e castelos medievais cheios de história. Suas terras verdes e nevoentas evocam lendas e contos antigos, como o famoso monstro do Lago Ness. As cidades, como Edimburgo e Glasgow, combinam tradição e modernidade, oferecendo cultura vibrante, música e gastronomia única. É um destino que une natureza selvagem e charme histórico em perfeita harmonia."
            bandeira={Bandeira_escocia}
            />
        </section>
    )
}

export default Escocia