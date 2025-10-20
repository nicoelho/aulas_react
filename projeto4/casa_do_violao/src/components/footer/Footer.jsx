import Styles from './Footer.module.css'
import Insta from '../../assets/img/insta.png'
import Face from '../../assets/img/face.png'

function Footer() {
  return (
    <footer className={Styles.fundo_footer}>
        <p>
            Siga-nos em nossas redes sociais
        </p>

        <div className={Styles.box_imagens}>
            <img src={Insta} alt="Instagram" />
            <img src={Face} alt="Facebook" />
        </div>

        <p>
            Telefone de contato: (11) 9555 - 5555
        </p>
    </footer>
  )
}

export default Footer