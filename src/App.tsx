import { useState } from 'react'
import ListaItaliano from './components/ListaItaliano'
import NomeGeorgiano from './components/NomeGeorgiano'
import './App.css'

function App() {
  const [rand, setRand] = useState<number | null>(null)
  
  function getRandom1to4(): number {
    return Math.floor(Math.random() * 4) + 1
  }

  return (
    <>
        <h1>Lista Italiano</h1>
        <ListaItaliano />
        <NomeGeorgiano>Giorgi</NomeGeorgiano>
        <div style={{marginTop: 16}}>
          <button onClick={() => setRand(getRandom1to4())}>Genera numero</button>
          <p>Numero generato: {rand ?? '-'}</p>
        </div>
    </>
  )
}

export default App
