import Styles from './css/Muralhas.module.css'
import ComponentesProps from './ComponentesProps'
import Bandeira_china from '../assets/imagens/bandeira_china.jpg'

function Muralhas(){
    return(
        <section className={Styles.fundo_muralhas}>
            <h1>Bem vindo as Muralhas da China</h1>
            <ComponentesProps 
            lugar="Muralhas da China"
            texto="As Muralhas da China são uma das maiores obras já construídas pelo ser humano, serpenteando por montanhas e vales por milhares de quilômetros. Erguida há séculos para proteger o império, hoje é um símbolo de força e perseverança. Suas torres e passagens oferecem vistas deslumbrantes da paisagem chinesa. Caminhar por suas pedras é como voltar no tempo e sentir a grandiosidade da história."
            bandeira={Bandeira_china}
            />

        </section>
    )
}

export default Muralhas