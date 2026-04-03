class TaskManager {
    constructor() {
        this.tasks = new Map()
        this.nextId = 1

    }

    addTask(title, tags) {
        const id = this.nextId
        const task = {
            id: id,
            title: title,
            tags: new Set(tags),
            completed: false
        }
        this.tasks.set(id, task)
        this.nextId++
    }
    completeTask(id) {
        const task = this.tasks.get(id)
        task.completed = true
    }

    deleteTask(id) {
        this.tasks.delete(id)
    }

    getByTag(tag) {
        const tasks = [...this.tasks.values()]
        return tasks.filter(task => task.tags.has(tag))
    }

}

const x = new TaskManager()
x.addTask('1', ['apple', 'banana'])
console.log(x.tasks)

