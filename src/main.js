
import Alpine from 'alpinejs'
import './style.css'

window.Alpine = Alpine

window.todoApp = function () {
  return {
    newTodo: '',
    priority: 'Medium',

    todos: [],

    addTodo() {
      if (!this.newTodo.trim()) return

      this.todos.push({
        id: Date.now(),
        text: this.newTodo,
        done: false,
        editing: false,
        priority: this.priority
      })

      this.newTodo = ''
      this.priority = 'Medium'
    },

    deleteTodo(id) {
      this.todos = this.todos.filter(
        todo => todo.id !== id
      )
    }
  }
}

Alpine.start()
