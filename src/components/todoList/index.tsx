import { Box, Button, ButtonGroup } from '@mui/material'
import type { ITodo, FilterType } from '../../types/todo'
import TodoItem from '../todoItem'

interface TodoListProps {
  todos: ITodo[]
  filter: FilterType
  setTodos: (todos: ITodo[]) => void
  setFilter: (filter: FilterType) => void
}

function TodoList({ todos, setTodos, filter, setFilter }: TodoListProps) {
  const onToggle = (id: number) => {
    const newTodos = todos.map((el) => {
      if (el.id === id) {
        return { ...el, check: !el.check }
      }
      return el
    })
    setTodos(newTodos)
  }
  const onDelete = (id: number) => {
    const newTodos = todos.filter((el) => el.id !== id)
    setTodos(newTodos)
  }

  const filterTodos = todos.filter((el) => {
    if (filter === 'active') {
      return el.check === false
    } else if (filter === 'completed') {
      return el.check === true
    } else {
      return true
    }
  })

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}>
        <ButtonGroup variant="text" aria-label="text button group">
          <Button onClick={() => setFilter('all')}>all</Button>
          <Button onClick={() => setFilter('active')}>active</Button>
          <Button onClick={() => setFilter('completed')}>completed</Button>
        </ButtonGroup>
      </Box>
      <ul>
        {filterTodos.map((el) => {
          return (
            <TodoItem
              key={el.id}
              id={el.id}
              title={el.title}
              check={el.check}
              onToggle={onToggle}
              onDelete={onDelete}
            />
          )
        })}
      </ul>
    </Box>
  )
}

export default TodoList
