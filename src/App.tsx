import { useState } from 'react'

import ListaItaliano from './components/ListaItaliano'
import NomeGeorgiano from './components/NomeGeorgiano'
import './App.css'
import CounterDisplay from './components/CounterDisplay'

import { useAppSelector, useAppDispatch } from './state/hooks' //devo solo outputtare, non cambiare il valore
import { setCurrentWordIndex } from './state/scoreSlice'

function App() {
  const nomi_georgiani = ["zcali","dzaghli","mstvane","sinatle"]
  const [rand, setRand] = useState<number>(0)
  
  const rightCount = useAppSelector((state) => state.scoreSliceReducer.rightCount);
  const wrongCount = useAppSelector((state) => state.scoreSliceReducer.wrongCount);

  const dispatch = useAppDispatch();
  function getRandom0to3(): number {
    return Math.floor(Math.random() * 4)
  }

  function handleNewWord() {
    const newIndex = getRandom0to3();
    setRand(newIndex);
    dispatch(setCurrentWordIndex(newIndex));
  }

  return (
    <>
      <h1>Benvenuto/a a ZCALI: The Game!</h1>
      clicca sul corretto significato italiano della parola georgiana<br/>
      <NomeGeorgiano input_string={nomi_georgiani[rand]}></NomeGeorgiano>
      <ListaItaliano />
      <div style={{ marginTop: 16 }}>
        <button onClick={handleNewWord}>Nuova parola georgiana</button>
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 16, marginTop: 16 }}>
        <CounterDisplay counterName='Right Count' counterValue={rightCount}/>
        <CounterDisplay counterName='Wrong Count' counterValue={wrongCount}/>
      </div>
    </>
  )
}

export default App
