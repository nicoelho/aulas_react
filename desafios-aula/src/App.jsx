import './App.css'
import Azul from './components/Azul.jsx'
import Vermelho from './components/Vermelho.jsx'
import Verde from './components/Verde.jsx'
import Amarelo from './components/Amarelo.jsx'
import Cinza from './components/Cinza.jsx'


function App() {
  

  return (
    <>
    <div className='header'>
    <Azul />
    <Vermelho />
    </div>
    <Verde />
    <Amarelo />
    <Cinza />
    </>
  )
}

export default App
