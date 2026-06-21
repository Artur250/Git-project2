import { useState } from 'react'

import './App.css'

function App() {

  const [count, setCount] = useState(0)

  const[text, setText] = useState('Привет React')

  const [name, setName] = useState('')

  const [todos, setTodos] = useState ([])
  const [todoText, setTodoText] =useState('')


  function increase(){
    setCount(count + 1)  
  }

  function decrease() {
    setCount(count - 1 )
  }

  function changeText(){
    setText('Текст изменился!')
  }
  function renameText() {
    setText('Привет React')
  }

  function addTodo(){
    if(todoText.trim() === ""){
      return
    }

    setTodos([...todos,todoText])

 setTodoText('')
  }
  return (
    <>
     <div className='container'>
      <h1>React useState Lesson</h1>

      <div className="card">
        <h2>1. Счетчик</h2>
        <p className="big">{count}</p>

        <button onClick={increase}>+1</button>
        <button onClick={decrease}>-1</button>
      </div>

      <div className="card">
        <h2>2. Изменение текста</h2>

        <p>{text}</p>

        <button onClick={changeText}>
          Изменить текст
        </button>
        <button onClick={renameText}>
          Вернуть текст
        </button>
      </div>

      <div className="card">
        <h2>3. Работа с input</h2>
        <input type="text" 
        placeholder='Введите имя'
        
        value={name}
        
        onChange={(event) =>
          setName(event.target.value)
        }/>

        <p>Привет, {name}</p>
      </div>

      <div className="card">
        <h2>4. Todo List</h2>

        <input type="text"
        placeholder='Введите задачу'
        value={todoText} 
        onChange={(event)=>
          setTodoText(event.target.value)
        }/>

        <button onClick={addTodo}>
          Добавить
        </button>

        <ul>
          {}

          {todos.map((todo,index) =>(
            <li key={index}>
              {todo}
            </li>
          ))}
        </ul>
      </div>
     </div>
    </>
  )
}

export default App
