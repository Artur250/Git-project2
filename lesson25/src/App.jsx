import { useState } from 'react'

import './App.css'

function App() {
  const users = [
    {id: 1, name: 'Aliya', age: 15, city: 'Bishkek'},
    {id: 2, name: 'Iman', age: 17, city: 'Instambul'},
    {id: 3, name: 'Emir', age: 16, city: 'New-York'},
  ]

  const films = [
    {id: 1, name: "третий лишний", year:"1990"},
    {id: 2, name: "левша", year:"2010"},
    {id: 3, name: "интерстеллар", year:"2019"},
  ]
  
  const tasks = [
    {id: 1, text: "Выучить React", done: true },
    {id: 2, text: "Сделать дз", done: false},
    {id: 3, text: "Сходить в магазин", done: false},
  ]

  const [students, setStudents] = useState([
    'Bekbolot',
    'Alihan'
  ])

  const [newStudent, setNewStudent] = useState('')

  const addStudent = () =>{
      if(newStudent === ''){
        return
      }

      setStudents([
        ...students,
        newStudent
      ])

      setNewStudent('')
  }
  return (
    <>
     <div className='app'> 
      <h1>Рендеринг списков (map)</h1>

      <section>
        <h2>1. Список пользователей</h2>

        {
          users.map(user =>(
           <div key={user.id} className='card'>
             <h3>{user.name}</h3>

              <p>Возраст: {user.age}</p>

              <p>Город: {user.city}</p>
            </div>
          ))
        }
      </section>

      <section>
        <h2>Фильмы</h2>

        {
          films.map(film => (
            <div key={film.id} className='card'>
                <h3>{film.name}</h3>

                <p>год: {film.year}</p>
            </div>
          ))
        }
      </section>

      <section>
        <h3>3. Список задач</h3>

        {
          tasks.map(task => (
            <div key={task.id} className='card'>
              <h3>{task.text}</h3>

              {
                task.done
                ? <p style={{color: 'green'}}>Выполнено</p>
                : <p style={{color: 'red'}}>Не Выполнено</p>
              }
            </div>
          ))
        }
      </section>


      <section>
        <h3>4. Простой список</h3>

        {
          ["React", 'JS', "HTML", "CSS"].map((item,index) => (
            <p key={index}>
              {item}
            </p>
          ))
        }
      </section>

      <section>
        <h1>Список учеников</h1>


        <input type="text" 
        placeholder='Введите имя'
        value={newStudent}
        onChange={(event) => setNewStudent(event.target.value)}
        />
        
        <button onClick={addStudent}>
          Добавить ученика
        </button>

        <hr />

        {
          students.map((student, index) => (
            <p key={index}>
              {student}
            </p>
          ))
        }
      </section>
     </div>

     
    </>
  )
}

export default App
