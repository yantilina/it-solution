//1
const products = [
    { id: 1, name: "Наушники", price: 2500, category: "электроника", isOnSale: true, inStock: true },
    { id: 2, name: "Книга JS", price: 800, category: "книги", isOnSale: false, inStock: true },
    { id: 3, name: "Клавиатура", price: 3200, category: "электроника", isOnSale: true, inStock: false },
    { id: 4, name: "Кружка", price: 450, category: "товары для дома", isOnSale: false, inStock: true }
]

const price = products.filter(item => item.price > 1000)
console.log('товары дороже 1000₽:', price)

const sale = products.filter(item => item.isOnSale === true)
const sumSale = sale.reduce((acc, el) => acc + el.price, 0)
console.log('общая сумма скидочных товаров:', sumSale)

const first = products.find(el => el.category === "электроника")
console.log('первый товар категории «электроника» - ', first)

const stock = products.every(el => el.inStock)
console.log('все ли товары есть в наличии?', stock)


//2
const numbers = [1, 2, 3, 4, 5];


const doubled = numbers.map(n => { n * 2 }); // должно быть либо слово return, либо убрать {}

const newDoubled = numbers.map(n => n * 2);


const evenNumbers = numbers.filter(n => n % 2); // чтобы получить четные числа остаток от деления должен === 0

const newEvenNumbers = numbers.filter(n => n % 2 === 0);


const sum = numbers.reduce((acc, n) => { return n; }, 0); // reduce работает не так, должен быть аккумулятор и текущее знаечение
const newSum = numbers.reduce((acc, n) => acc + n, 0);

console.log(newDoubled)
console.log(newEvenNumbers)
console.log(newSum)

//3
const students = [
    { name: "Алия", grade: 95 },
    { name: "Марат", grade: 72 },
    { name: "Дана", grade: 58 },
    { name: "Тимур", grade: 88 },
    { name: "Зара", grade: 91 },
];

function getStats(students) {
    const averageScore = (students.reduce((acc, el) => acc + el.grade, 0)) / students.length;
    const excellentStudent = students.filter(el => el.grade >= 90);
    const passed = students.filter(el => el.grade >= 60);
    const highScore = [...students].sort((a, b) => b.grade - a.grade)[0];

    return {
        'средний балл': averageScore,
        'список отличников (≥90)': excellentStudent,
        'список тех кто сдал (≥60)': passed,
        'самый высокий балл': highScore
    }
}
console.log(getStats(students))