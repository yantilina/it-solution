//1
const defaults = { theme: "light", lang: "ru", notifications: true, fontSize: 14 };
const userConfig = { theme: "dark", fontSize: 16 };

function mergeConfigs(defaults, userConfig) {
    return { ...defaults, ...userConfig }
}
console.log(mergeConfigs(defaults, userConfig))

//2
const user = {
    name: "Алмас",
    address: { city: "Алматы", zip: "050000" }
};
// const updatedUser = Object.assign({}, user);
// updatedUser.name = "Бекзат";
// updatedUser.address.city = "Астана";
// console.log(user.name); // "Алмас" — ок
// console.log(user.address.city); // ??? — сюрприз!

//была создана поверхностная копия, то есть скопировался только первый уровень, а адрес остался ссылкой. нужна была глубокая копия
const updatedUser = structuredClone(user);
updatedUser.name = "Бекзат";
updatedUser.address.city = "Астана";
console.log(user.name); // "Алмас" — ок
console.log(user.address.city); // и тут все ок

//3
const prices = { apple: 120, banana: 80, cherry: 350, mango: 290 };

function transformPrices(prices, discount) {
    const arr = Object.entries(prices)
    const newArr = arr.map(([key, value]) => [key, value * (1 - discount / 100)])
    const obj = Object.fromEntries(newArr)
    return obj
}

console.log(transformPrices(prices, 10))
