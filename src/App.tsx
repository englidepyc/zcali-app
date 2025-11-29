import { useState } from 'react'
import ListaItaliano from './components/ListaItaliano'
import NomeGeorgiano from './components/NomeGeorgiano'
import './App.css'
import CounterDisplay from './components/CounterDisplay'

function App() {
  const nomi_georgiani = ["zcali","dzaghli","mstvane","sinatle"]
  const [rand, setRand] = useState<number>(0)

  function getRandom0to3(): number {
    return Math.floor(Math.random() * 3)
  }

  return (
    <>
      <h1>Benvenuto/a a ZCALI: The Game!</h1>
      clicca sul corretto significato italiano della parola georgiana<br/>
      <NomeGeorgiano input_string={nomi_georgiani[rand]}></NomeGeorgiano>
      <ListaItaliano />
      <div style={{ marginTop: 16 }}>
        <button onClick={() => setRand(getRandom0to3())}>Nuova parola georgiana</button>
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 16, marginTop: 16 }}>
        <CounterDisplay counterName='Right Count' counterValue={rand}/>
        <CounterDisplay counterName='Wrong Count' counterValue={rand}/>
      </div>
    </>
  )
}

export default App
