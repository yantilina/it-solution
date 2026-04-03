//1
function delay(ms) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve('успешно')
        }, ms)
    })
}

delay(1000).then(result => {
    console.log(result);
})

async function runSequentially(tasks) {
    for (let i = 0; i < tasks.length; i++) {
        console.log('время начала', new Date())
        await tasks[i]()
        console.log('время конца', new Date())
    }
}

runSequentially([
    async () => delay(100),
    async () => delay(200),
    async () => delay(300),
])

//2
// async function loadUserData(userId) {
//     const user = fetch(`/api/users/${userId}`);
//     const posts = await fetch(`/api/posts/${userId}`);

//     try {
//         const data = await user.json();
//         return data;
//     }

//   if (!user.ok) {
//         throw new Error("Не удалось загрузить");
//     }

//   catch (err) {
//         console.log("Ошибка:", err);
//     }
// }

// никогда не дойдет до if, тк эта проверка должна быть в локе try. сейчас код просто вывполняется и после return завершается
// нет await перед fetch в user
// posts нигде не используется 

async function loadUserData(userId) {
    const user = await fetch(`/api/users/${userId}`);

    try {
        if (!user.ok) {
            throw new Error("Не удалось загрузить");
        }
        const data = await user.json();
        return data;
    } catch (err) {
        console.log("Ошибка:", err);
    }
}
loadUserData(1).then(data => {
    console.log('результат:', data);
})

//3

const getUser = () => new Promise(res => setTimeout(() => res({ name: "Алия" }), 500));
const getPosts = () => new Promise(res => setTimeout(() => res([1, 2, 3]), 700));
const getComments = () => new Promise(res => setTimeout(() => res(["ок", "круто"]), 400));

// использовать, когда нужно, чтобы данные загружались по очереди и зависили друг от друга
async function loadDashboard() {
    const start = Date.now()
    await getUser()
    await getPosts()
    await getComments()
    const end = Date.now()
    const time = end - start
    console.log(time)
}
loadDashboard()

// когда нужно, чтобы данные загружались сразу независимо друг от друга
async function loadDashboard2() {
    const start = Date.now()
    const user = getUser()
    const posts = getPosts()
    const comments = getComments()
    await Promise.all([user, posts, comments])
    const end = Date.now()
    const time = end - start
    console.log(time)
}
loadDashboard2()



//4
let attempts = 0;
const unreliable = async () => {
    attempts++;
    if (attempts < 3) throw new Error(`Попытка ${attempts} провалилась`);
    return "Успех!";
};
// withRetry(unreliable, 5, 200) → "Успех!" (с 3-й попытки)

async function withRetry(fn, retries, delayMs) {
    try {
        const result = await fn()
        return result

    } catch (err) {
        if (retries === 0) {
            throw err
        } else {
            await new Promise(res => setTimeout(res, delayMs))
            return withRetry(fn, retries - 1, delayMs)
        }
    }
}

withRetry(unreliable, 5, 200).then(result => {
    console.log(result);
})
