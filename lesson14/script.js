const numbers = [5, 12, 8,41, 99, 44, 3, 18, 10];
const names = ['Janar', 'Iman', 'Maxim', 'Umar'];

// Map

const map1 = numbers.map(el => el * 2);
console.log('map * 2', map1);


// Filter

const filter1 = numbers.filter(el => el > 10);
console.log('filter > 10:', filter1);

// Reduce

const sum = numbers.reduce((acc, el) => acc + el, 0)
console.log("sum:", sum);

// Find

const found = numbers.find(el => el > 40)
console.log("find > 40:", found);

// Some

const hasBig = numbers.some(el => el > 100)
console.log('some > 100', hasBig);

// sort

const sorted = [...numbers].sort((a,b) => a - b)
console.log("sort:", sorted);


// FOREACH

names.forEach((name, i) =>{
    console.log(i + 1 +":", name);
})

// Chain

const result = numbers
 .map(el => el + 5)
 .filter(el => el > 10)
 .reduce((acc, el)=> acc + el, 0)

 console.log('chain result:', result);
 

 // 1. Умножь все числа на 3
// результат: [15, 36, 24, ...]

// 2. Сделай из чисел строки:
// "Number: 5", "Number: 12"...с

const task2 = numbers.map(el => 'number:' + el)
console.log('2:', task2);


// Filter
// 3. Оставь только числа больше 20

// 4. Оставь только нечётные числа % !==

// 5. Оставь имена длиннее 5 букв

//3 
const task3 = numbers.filter(el => el>20)
console.log("3", task3);

//4 
const task4 = numbers.filter(el => el % 2 !== 0)
console.log("4", task4);

//5
const task5 = names.filter(name => name.lenght >= 5)
console.log('5:', task5);

//Reduce
// 6. Найди сумму всех чисел

// 7. Найди максимальное число

// 8. Найди минимальное число
