import './App.css'
import { useState } from 'react'
import TodoForm from './components/todoForm'
import TodoList from './components/todoList'
import type { ITodo, FilterType } from './types/todo'

function App() {
  const [todos, setTodos] = useState<ITodo[]>([])
  const [filter, setFilter] = useState<FilterType>('all')

  return (
    <div className="App">
      <TodoForm todos={todos} setTodos={setTodos} />

      <TodoList
        todos={todos}
        setTodos={setTodos}
        filter={filter}
        setFilter={setFilter}
      />
    </div>
  )
}

export default App
