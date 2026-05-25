import { useTodos } from './hooks/useTodos'
import { AddTodoForm } from './components/AddTodoForm'
import { TodoList } from './components/TodoList'

function App() {
  const { todos, addTodo, deleteTodo, toggleTodo } = useTodos()
  const remaining = todos.filter(t => !t.completed).length

  return (
    <div className="min-h-screen bg-gray-100 flex items-start justify-center pt-16 px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-md p-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-1">TODOリスト</h1>
        <p className="text-sm text-gray-400 mb-6">
          {todos.length === 0
            ? 'タスクを追加してください'
            : `${remaining} 件 残っています`}
        </p>
        <AddTodoForm onAdd={addTodo} />
        <TodoList todos={todos} onToggle={toggleTodo} onDelete={deleteTodo} />
      </div>
    </div>
  )
}

export default App
