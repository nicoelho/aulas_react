import Styles from './Main.module.css'
import Loja from '../../assets/img/loja.jpg';
import Violao from '../../assets/img/guitarrinha.jpg'

function Main(){
    return(
            <>
                <main className={Styles.conteudo}>
                    <section className={Styles.conteudo__sobre}>
                        <aside className={Styles.conteudo__nossa_loja}>
                            <h1 className={Styles.conteudo__nossa_loja_titulo}>Nossa Loja - Instrumentos Musicais</h1>
                            <p className={Styles.conteudo__nossa_loja_txt}>Se você é um amante da música, está em busca de um novo instrumento musical e não abre mão de qualidade, chegou ao lugar certo! Aqui em nossa loja você encontra os melhores itens, como: teclado, piano (digital ou acústico), contrabaixo, bateria, guitarra, violão, sopro e muito mais! Nossos instrumentos possuem o selo de qualidade das melhores marcas do mercado! Escolha os seus favoritos e os receba em casa com toda a comodidade que você precisa. Confira nossas opções disponíveis e tenha em mãos instrumentos de ponta!</p>
                        </aside>

                        <img src={Loja} alt="Nossa Loja" className={Styles.conteudo__nossa_loja_img}/>
                    </section>

                    <section className={Styles.conteudo__violoes}>
                        <ul className={Styles.conteudo__violoes_lista}>
                            <li className={Styles.conteudo__violoes_lista_item}>
                                <img src={Violao} alt="Violão" className={Styles.conteudo__violoes__img}/>
                                <h3 className={Styles.conteudo__violoes_titulo}>Violão Yamaha C70 II Clássico Nylon Acústico Natural Brilhante</h3>
                                <p className={Styles.conteudo__violoes_preco}>R$ 989,50</p>
                            </li>

                            <li className={Styles.conteudo__violoes_lista_item}>
                                <img src={Violao} alt="Violão" className={Styles.conteudo__violoes__img}/>
                                <h3 className={Styles.conteudo__violoes_titulo}>Violão Yamaha C70 II Clássico Nylon Acústico Natural Brilhante</h3>
                                <p className={Styles.conteudo__violoes_preco}>R$ 989,50</p>
                            </li>

                            <li className={Styles.conteudo__violoes_lista_item}>
                                <img src={Violao} alt="Violão" className={Styles.conteudo__violoes__img}/>
                                <h3 className={Styles.conteudo__violoes_titulo}>Violão Yamaha C70 II Clássico Nylon Acústico Natural Brilhante</h3>
                                <p className={Styles.conteudo__violoes_preco}>R$ 989,50</p>
                            </li>

                            <li className={Styles.conteudo__violoes_lista_item}>
                                <img src={Violao} alt="Violão" className={Styles.conteudo__violoes__img}/>
                                <h3 className={Styles.conteudo__violoes_titulo}>Violão Yamaha C70 II Clássico Nylon Acústico Natural Brilhante</h3>
                                <p className={Styles.conteudo__violoes_preco}>R$ 989,50</p>
                            </li>
                        </ul>
                    </section>
                </main>
            </>
    );
}

export default Main