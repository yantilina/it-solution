// Вопрос 1 
//  Fiber node - это один узел дерева внутри реакт. child - ссылка на первого ребенка, sibling - на соседа,  return - на родителя
// double buffering - 2 дерева одновременно, старое показывается, новое вычисляется в памяти. alternate связывает соответствующие узлы в старом и новом дереве  
// он работал от начала до конца

// Вопрос 2
// render phase - реакт считает, что должно измениться, commit phase - применяет эти изменения
// нельзя прерывать потому что не все изменения могут примениться
// useEffect - на commit после отрисовки. useLayoutEffect - на commit до отрисовки. это важно, потому что
// браузер не знает где находятся элементы, до того как реакт обновит dom, и для расположения некоторых элементов важно чтобы сначала все посчиталосьа потом отрисовалось 


// Задание 2.1 — useLayoutEffect vs useEffect
// 
function Tooltip({ text, targetRef }) {
    const tooltipRef = useRef(null);
    const [pos, setPos] = useState({ top: 0, left: 0 });
    // потмоу что useEffect выполняется после отрисовки
    useLayoutEffect(() => {
        if (!tooltipRef.current || !targetRef.current) return;
        const rect = targetRef.current.getBoundingClientRect();
        const h = tooltipRef.current.offsetHeight;
        setPos({ top: rect.top - h - 8, left: rect.left });
    }, [text]);
    return (
        <div ref={tooltipRef} style={{ position: 'fixed', ...pos }}>
            {text}
        </div>
    );
}


// Задание 2.2 
// 
function Child() {
    useLayoutEffect(() => {
        console.log('Child: useLayoutEffect');//3 - тк идет снизу вверх
        return () => console.log('Child: useLayoutEffect cleanup');// не выводится тк для cleanup вызывается при изменении зависимости, а тут зависимости не изменяются
    }, []);
    useEffect(() => {
        console.log('Child: useEffect'); //5
        return () => console.log('Child: useEffect cleanup'); // аналогично
    }, []);
    console.log('Child: render'); //2 - затем ребенка
    return <div>Child</div>;
}
function Parent() {
    useLayoutEffect(() => {
        console.log('Parent: useLayoutEffect');//4
    }, []);
    useEffect(() => {
        console.log('Parent: useEffect'); //6
    }, []);
    console.log('Parent: render'); // 1 - сначала рендер родителя, тк рендер идет сверху вниз
    return <Child />;
}


// Задание 2.3 
function UserCard({ userId }) {
    const [user, setUser] = useState(null);
    useEffect(() => {
        let isActive = true
        fetchUser(userId).then(data => {
            if (isActive === true) {
                setUser(data);
            }
        });
        return () => { isActive = false }
    }, [userId]);
    return <div>{user?.name}</div>;
}

