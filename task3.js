//1
function wordCount(text) {
    const arr = text.split(' ')
    const map = new Map();
    arr.forEach(word => {
        map.has(word) ? map.set(word, map.get(word) + 1) : map.set(word, 1)
    });
    let maxWord = 0;
    let word = '';
    map.forEach((value, key) => {
        if (value > maxWord) {
            maxWord = value
            word = key
        }
    })
    return {
        'самое частое слово': word,
        'количество': maxWord,
        'количество вхождений каждого слова': map
    }
}
const text = "the quick brown fox jumps over the lazy dog the fox";
console.log(wordCount(text))

//2
const article1Tags = ["js", "frontend", "react", "js", "hooks"];
const article2Tags = ["react", "typescript", "frontend", "vite"];
const newArr = [...article1Tags, ...article2Tags]
const mySet = new Set(newArr)
const arr3 = [...mySet]
console.log(arr3)


const myNewSet = new Set(article1Tags)
const arr4 = []
article2Tags.forEach(el => {
    if (myNewSet.has(el)) {
        arr4.push(el)
    }
})
console.log(arr4)

const arr5 = []
const againNewSet = new Set(article1Tags)
article2Tags.forEach(el => {
    if (!againNewSet.has(el)) {
        arr5.push(el)
    }
})
const myNewSetAgain = new Set(article2Tags)
article1Tags.forEach(el => {
    if (!myNewSetAgain.has(el)) {
        arr5.push(el)
    }
})

const setArr5 = new Set(arr5)
const newArr5 = [...setArr5]
console.log(newArr5)

//3
const cache = new Map();
function fetchUser(id) {
    const key = { userId: id }; // при каждом вызове функции создается новый объект { userId: id };
    if (cache.has(key)) { // сначала начинается проверка, есть ли { userId: id } в cache
        return cache.get(key);
    }
    const result = `User #${id}`;
    cache.set(key, result); //но только тут этот объект сохраняется в cache, соответственно проверка никогда не будет пройдена, тк объекты не равны друг другу никогда 
    return result;
}
fetchUser(1)
fetchUser(1)
console.log(cache)

const newCache = new Map();
function newFetchUser(id) {
    const key = id;
    if (newCache.has(key)) {
        return newCache.get(key);
    }
    const result = `User #${id}`;
    newCache.set(key, result);
    return result;
}
newFetchUser(1)
newFetchUser(1)
console.log(newCache)