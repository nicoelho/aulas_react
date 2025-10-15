import Styles from './css/Header.module.css'
import Logo from '../assets/imagens/viagens.jpg'
import Lupa from '../assets/imagens/lupa.png'

function Header() {
    return(
        <header>
            <img src={Logo} alt='Logo' className={Styles.img_viagens}/>

            <nav className={Styles.menu_header}>
                <ul className={Styles.menu_lista}>
                    <li className={Styles.menu_lista_item}><a href="#" className={Styles.menu_item_link}>Home</a></li>
                    <li className={Styles.menu_lista_item}><a href="#" className={Styles.menu_item_link}>Escócia</a></li>
                    <li className={Styles.menu_lista_item}><a href="#" className={Styles.menu_item_link}>Grand Canyon</a></li>
                    <li className={Styles.menu_lista_item}><a href="#" className={Styles.menu_item_link}>Muralhas da China</a></li>
                    <li className={Styles.menu_lista_item}><a href="#" className={Styles.menu_item_link}>Aruba</a></li>
                </ul>
            </nav>

            <div className={Styles.busca}>
                <input type="search" />
            </div>

            <img src={Lupa} alt="Lupa" className={Styles.img_lupa}/>
        </header>
    )
}

export default Header