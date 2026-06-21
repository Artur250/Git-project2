let num1 = 0 
let num2 = 0 
let correctAnswer = 0 

let score = 0 
let round = 0 
let maxRounds = 10

function generateQuestion() { 
    num1 = Math.floor(Math.random() * 10 ) + 1 
    num2 = Math.floor(Math.random() * 10 ) + 1 

    let operations = ["+", "-", "*"]
    let operation = operations[Math.floor(Math.random() * operations.length)]

    if(operation === "+") { 
        correctAnswer = num1 + num2 
    }else if(operation === "-"){
        correctAnswer = num1 - num2
    }
    else { 
        correctAnswer = num1 * num2 
    } 
    document.getElementById("question").innerText = 
    `Сколько будет ${num1} ${operation} ${num2} ` 
} 

function startGame() { 
    score = 0 
    round = 0 

    document.getElementById("score").innerText  = "" 
    document.getElementById("result").innerText = "" 

    generateQuestion() 
} 

function checkAnswer() { 
    let userAnswer = Number( document.getElementById("answer " ).value ) 
    if(userAnswer === correctAnswer ) { 
        score++ 
        document.getElementById("result ").innerText = "Правильно ! " 
    } 
    else { 
        document.getElementById("result ").innerText = "Неправильно ! " 
    } 

    round++ 

    document.getElementById("answer ").value = "" 

    if(round < maxRounds ) { 
        generateQuestion() 
    } 
    else { 
        document.getElementById("question ").innerText = "Игра окончена ! " 
        document.getElementById("score ").innerText = `Твой результат ${score }`
    } 
}