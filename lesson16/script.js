const form = document.getElementById('form')
const nameInput = document.getElementById("name")
const ageInput = document.getElementById("age")
const message = document.getElementById("message")

form.addEventListener('submit', (e) => {

    e.preventDefault()

    const name = nameInput.value
    const age = ageInput.value


    if( name === "" || age === ""){
        message.textContent = "Заполни все поля!"
        return
    }

    if(age <= 0){
        message.textContent = 'Возраст должен быть больше 0'
        return
    }

    message.textContent = ` Привет, ${name}! Тебе ${age} лет.`
})


// АНИМАЦИЯ

const box = document.getElementById('box')
const moveBtn = document.getElementById('moveBtn')

let moved = false

moveBtn.addEventListener('click', () =>{
    if(!moved){
        box.style.transform = 'translateX(150px)'
        box.style.background = 'red'
    } else{
        box.style.transform = 'translateX(0)'
        box.style.background = 'blue'
    }

    moved = !moved
})

const jumpBtn = document.getElementById('jumpBtn')

jumpBtn.addEventListener('click', () =>{

    box.style.transform = 'translateY(-100px)'
    box.style.background = 'green'

    setTimeout(() => {
        box.style.transform = 'translateY(0)'
        box.style.background = 'blue'
    }, 2000) //   1000 мс = 1 секунда
})

const autoBtn = document.getElementById('autoBtn')
const stopBtn = document.getElementById('stopBtn')

let intervalId = null

let position = 0

autoBtn.addEventListener('click', ()=>{

    if(intervalId !== null) return

    intervalId = setInterval(() =>{
        position += 10

        box.style.transform = `translateX(${position}px)`

        if(position >= 200){
            position = 0
        }
    },100)
})

stopBtn.addEventListener('click', () => {
    clearInterval(intervalId)

    intervalId = null
    box.style.transform = 'translateX(0)'
})

const colorNew = document.getElementById('colorNew')


// setTimeout(функция, время)

setTimeout(() =>{
    console.log('привет')
}, 1000)

// setInterval(функция, время)

const id = setInterval(() => {
   console.log('работает');
   
},1000)

clearInterval(id)



const blinkBtn = document.getElementById('blinkBtn')

let isRed = false

blinkBtn.addEventListener('click', () =>{
    if(intervalId !== null){
        clearInterval(!intervalId)
        intervalId = null
        return
    }
    
    intervalId = setInterval(() =>{
        if(isRed){
            box.style.background = 'blue'
        } else {
            box.style.background = 'red'
    }

    isRed = !isRed
    },500)
})