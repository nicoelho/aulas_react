import Styles from './css/Aruba.module.css'
import ComponentesProps from './ComponentesProps'
import Bandeira_aruba from '../assets/imagens/bandeira_aruba.jpg'

function Aruba(){
    return(
        <section className={Styles.fundo_aruba}>
            <h1>Bem vindo à Aruba</h1>
            <ComponentesProps 
            lugar="Aruba"
            texto="Aruba é uma ilha paradisíaca do Caribe, famosa por suas praias de areia branca e mar azul-turquesa. O clima é ensolarado o ano todo, perfeito para mergulhos e passeios à beira-mar. Suas paisagens combinam o encanto tropical com formações rochosas e cactos do deserto. A hospitalidade do povo arubano torna a experiência ainda mais inesquecível."
            bandeira={Bandeira_aruba}/>
        </section>
    )
}

export default Aruba