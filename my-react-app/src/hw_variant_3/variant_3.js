// Вопрос 1 Concurrent Mode: суть
// рендер может пререрываться
// "прерываемый рендер" - возможность приостановить рендер, чтобы реакт переключился на более важную задачу. 
// это возможно т.к. реакт разбивает работу на куски
// createRoot() 
// ReactDOM.render() - работает в синхронном режима, т.е. рендер от начала и до конца, без прерывания. createRoot() включает Concurrent обновляет важное сейчас, остальное потом 


// Вопрос 2 Приоритеты и Lanes
// срочные - наивысший приоритет (клики по кнопкам, отправка форм), 
// обычные - обновления связаннаые с непрерывным вводом (набор текста, прокрутка), 
// переходы - средний приоритет (запрос данных), 
// фоновые - наменьший приоритет
// при появлении более важного прерывает менее важное, затем возвращается к менее важной
// реакт не возвращается к старому рендеру, т.е. проделанная работа не сохраняется, а начинается по новой


// Задание 3.1
function ProductSearch({ products }) {
    const [query, setQuery] = useState('');
    const [filtered, setFiltered] = useState(products);
    const [isPending, startTransition] = useTransition();
    const handleChange = (e) => {
        const q = e.target.value;
        setQuery(q);
        // Зависает UI при каждом нажатии:
        startTransition(() => {
            setFiltered(
                products.filter(p =>
                    p.name.toLowerCase().includes(q.toLowerCase())
                )
            );
        })
    };
    return (
        <>
            <input value={query} onChange={handleChange} placeholder="Поиск..." />
            {isPending && <p>loading</p>}
            <ProductList items={filtered} /> {/* 2000 items */}
        </>
    );
}


// Задание 3.2 — useDeferredValue для внешнего компонента
// в 3.1 откладывается обновление стейт, 
// тут замедляется значение которое используется для обновления списка, 
// т.е. данные туда попадают не сразу, а с задержкой
import { ProductList } from 'ui-library';
function ProductSearch({ products }) {
    const [query, setQuery] = useState('');
    const deferredQuery = useDeferredValue(query);
    const filtered = products.filter(p =>
        p.name.toLowerCase().includes(deferredQuery.toLowerCase())
    );
    return (
        <>
            <input
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Поиск..."
            />
            <ProductList items={filtered} />
        </>
    );
}


// Задание 3.3 — Suspense + параллельная загрузка
// Dashboard загружает данные последовательно (waterfall). Перепиши так, чтобы все три
// запроса шли параллельно, и страница показывала skeleton только один раз в начале.
// Текущая реализация — waterfall
function Dashboard() {
    const { data: user } = useQuery({
        queryKey: ['user'],
        queryFn: fetchUser,
    })

    const { data: stats } = useQuery({
        queryKey: ['stats'],
        queryFn: () => fetchStats(),
    })

    const { data: feed } = useQuery({
        queryKey: ['feed'],
        queryFn: () => fetchFeed(),
    })

    return (
        <Suspense fallback={<Skeleton />}>
            <User user={user} />
            <Stats stats={stats} />
            <Feed feed={feed} />
        </Suspense>
    )
}