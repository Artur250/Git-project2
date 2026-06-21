import { useState } from 'react'

import './App.css'

function App() {

  const[showSecret, setShowSecret] = useState(false)

  return (
    <>
    <div>
      <button onClick={() => setShowSecret(!showSecret)}>

        {
      showSecret
      ? 'Скрыть'
      : 'Показать'
    }
      </button>

      {
        showSecret &&
        <h2>Секрет</h2>
      }
    </div>

    

     </>  
  )
}


export default App
