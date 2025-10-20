import Styles from './Header.module.css'

function Header(){
    return(
        <>
            <header className={Styles.cabecalho}>
                <ul className={Styles.cabecalho__lista}>
                    <li className={Styles.cabecalho__lista__item}>Home</li>
                    <li className={Styles.cabecalho__lista__item}>Quem somos</li>
                    <li className={Styles.cabecalho__lista__item}>Instrumentos</li>
                    <li className={Styles.cabecalho__lista__item}>Endereço</li>
                    <li className={Styles.cabecalho__lista__item}>Contato</li>
                </ul>
            </header>
        </>
    );
}

export default Header