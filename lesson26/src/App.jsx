import {  } from 'react'
import {Routes, Route, Link} from 'react-router-dom'
import './App.css'

import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'

function App() {


  return (
    <>
      <div>
    <nav>
      <Link to='/'>Главная</Link>

      <Link to='/about'>О нас</Link>

      <Link to='/contact'>Контакты</Link>
    </nav>

        <Routes>

          <Route 
          path='/'
          element={<Home />}
          />

          <Route
          path='/about'
          element={<About />}
          />

          <Route
          path='/contact'
          element={<Contact />}
          />

        </Routes>
      </div>
    </>
  )
}

export default App
