// Вопрос 1 Алгоритм диффинга
//потому что так быстрее, чм сравнивать каждый элемент с каждым
//1 - если элемент изменился, удалить и создать новый, 2 - key - для того чтобы можно было идентифицировать элементы при сравнении
// удаляет все поддерево и создает заново section со всем сожержимым внутри

import { useRef } from "react";

// Вопрос 2 Reconciler vs Renderer 
// выполняют разные задачи: Reconciler сравнивает в памяти, Renderer отрисовывает. 
// они разделены, чтобы реакт мог работаь на разных платформах 
//react - за компоненты, state, reconciler, хуки, react-dom за отрисовку в браузере
// например, react native

// Задание 1.1 
//использовать index для key нельзя, тк он не привязан к самому элементу, а привязан к месту в массиве. 
// по этой же причине нельзя использовать index для удаления, нужн о удалять по id
function TodoList({ todos, onDelete }) {
    return (
        <ul>
            {todos.map((todo, index) => (
                <li key={todo.id}>
                    <input type="checkbox" defaultChecked={todo.done} />
                    <span>{todo.text}</span>
                    <button onClick={() => onDelete(todo.id)}>
                        Удалить
                    </button>
                </li>
            ))}
        </ul>
    );
}


// Задание 1.2
function ProfileEditor({ userId }) {
    const [name, setName] = useState('');
    const [bio, setBio] = useState('');
    const [avatar, setAvatar] = useState(null);

    return (
        <form>
            <input value={name} onChange={e => setName(e.target.value)} />
            <textarea value={bio} onChange={e => setBio(e.target.value)} />
        </form>
    );
}

// где-то где будет использоваться этот компонент добавить атрибут key={userId}, т.е.
<ProfileEditor userId={userId} key={userId} />


// Задание 1.3 

function ClickTracker() {
    const [count, setCount] = useState(0);
    // Побочный эффект в render
    const externalCounter = useRef(0)
    externalCounter.current++;
    console.log('renders:', externalCounter.current);
    return (
        <div>
            <p>Кликов: {count}</p>
            <button onClick={() => setCount(c => c + 1)}>+1</button>
        </div>
    );
}

// реакт может вызывать компонент 2 раза в режиме StrictMode, значит переменная увеличивается сразу на 2
