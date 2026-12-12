import { useState } from 'react'
import Converter from './components/Converter'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Converter/>
    </>
  )
}

export default App
