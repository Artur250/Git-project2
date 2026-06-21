import { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'

function App() {
  // Здесь будем хранить пользователей
    const [users, setUsers] = useState([])

  // Состояние загрузки
    const [loading, setLoading] = useState(true)

  // Состояние ошибки
    const [error, setError] = useState("")

  // Текст поиска
    const [search, setSearch] = useState("")

    const [citySearch, setCitySearch] = useState("")
   
 useEffect(() => {
      getUsers();
    }, [])

  async function getUsers() {
    try{
      setLoading(true);
      setError("")

      const response = await axios.get(
        "https://jsonplaceholder.typicode.com/users"
      )

      setUsers(response.data)
    }catch(err){
      setError('Не удалось загрузить данные')
      console.error(err)
    }finally{
      setLoading(false)
    }
  }

  const filtereUsers = users.filter((user) => 
    user.name.toLowerCase().includes(search.toLowerCase()) &&
    user.address.city.toLowerCase().includes(citySearch.toLowerCase())
  )
  return (
    <>
    <div className='conteiner'>
      <h1>Список пользователей</h1>


    <button onClick={getUsers}>
  Обновить данные
    </button>

      <input type="text"
      placeholder='Поиск по имени..' 
      value={search}
      onChange={(e) => setSearch(e.target.value)}/>

    <input type="text"
    placeholder='Поиск по городу' 
    value={citySearch}
    onChange={(e) => setCitySearch(e.target.value)}/>
      

      {loading && <h2>Загрузка...</h2>}
      {error && <h2>{error}</h2>}

      {!loading &&
      !error &&
      filtereUsers.map((user) =>(
        <div key={user.id}>
          <h3>{user.name}</h3>
          <h2>Всего пользователей: {users.length}</h2>
          <p>
            <strong>Email:</strong> {user.email}
          </p>
           

           <p>
            <strong>Телефон:</strong> {user.phone}
          </p>

           <p>
            <strong>Сайт:</strong> {user.website}
          </p>

           <p>
            <strong>Город:</strong> {user.address.city}
          </p>

           <p>
            <strong>Компания:</strong> {user.company.name}
          </p>
        </div>
      ))

      }
    </div>
    </>
  )
}

export default App
