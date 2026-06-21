let tasks = []

let input = document.getElementById('input')

let list = document.getElementById('list')

let btn = document.getElementById('btn')

let clearBtn = document.getElementById('clear')


btn.style.background = 'lightgreen'
clearBtn.style.background = 'tomato'
function addTask() {
    if(input.value === "") return

    if(tasks.includes(input.value)){
        alert("Такая задача уже есть")
        return
    }

    tasks.push(input.value)

    input.value = ""

    render()
}

function render(){
    list.innerHTML = ''

    tasks.forEach((task, i) =>{

        list.innerHTML += `
        <li>
        ${i + 1}. ${task}

        <button onClick="removeTask(${i})">X</button>
        </li>

        <button onClick="selectTask(${i})">+</button>
        `
    })
}

function removeTask(i) {

    tasks.splice(i,1)

    render()
}

function clearAll(){
    tasks = []

    render()
}
function selectTask(i){
    let items = document.querySelectorAll('li')

    let item = items[i]

    item.style.background = "yellow";
    item.style.transform = 'scale(1.02)';
}

btn.addEventListener("click", addTask)

input.addEventListener('keydown', (e) =>{
    // e = event(событие)
    if(e.key === "Enter"){
        addTask()
    }
})

clearBtn.addEventListener("click", clearAll)