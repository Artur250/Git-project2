const loadBtn = document.getElementById('loadBtn')

const usersContainer = document.getElementById('users')

const loadingText = document.getElementById('loading')

loadBtn.addEventListener('click', loadUsers)

async function loadUsers() {
    loadingText.textContent = 'Загрузка...'

    usersContainer.innerHTML = ''

    try{
        const response = await fetch(
            'https://jsonplaceholder.typicode.com/users'
        )


        const users = await response.json()

        users.forEach(user =>{
            const card = document.createElement('div')

            card.classList.add('card')

            card.innerHTML = `
            <h3>${user.name}</h3>

            <p>
            <strong>Email:<strong>
            ${user.email}
            </p>

            <p>
            <strong>Number:<strong>
            ${user.phone}
            </p>

            <p>
            <strong>Website:<strong>
            ${user.website}
            </p>

             <p>
            <strong>City:<strong>
            ${user.address.city}
            </p>
            `

            usersContainer.append(card)
        })
        loadingText.textContent = ''

    }catch(error){
        console.error(error)

        loadingText.textContent = 'Ошибка при загрузке данных'
    }
}


// address