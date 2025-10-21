import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Counter from './component/Counter/Counter'
import Toggle from './component/Counter/Toggle/Toggle'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
   <Counter/>
   <Toggle/>
  
    </>
  )
}

export default App
