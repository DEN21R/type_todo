import { Box, Button, TextField, Typography } from '@mui/material'
import { useState } from 'react'
import type { ITodo } from '../../types/todo'

interface TodoFormProps {
  todos: ITodo[]
  setTodos: (todos: ITodo[]) => void
}

function TodoForm({ todos, setTodos }: TodoFormProps) {
  const [titleOfTodo, setTitleOfTodo] = useState('')

  const handelOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTitleOfTodo(e.target.value)
  }

  const onSabmitTodo = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    setTodos([
      ...todos,
      { title: titleOfTodo, id: Math.random(), check: false },
    ])

    setTitleOfTodo('')
  }

  return (
    <Box
      component="form"
      onSubmit={onSabmitTodo}
      sx={{ mt: 2, width: '800px' }}
    >
      <Typography variant="h4" sx={{ textAlign: 'center', color: '#1804fb' }}>
        Todo List
      </Typography>

      <Box sx={{ display: 'flex', gap: 2, mt: 2 }}>
        <TextField
          fullWidth
          placeholder="Enter the task"
          value={titleOfTodo}
          onChange={handelOnChange}
          variant="outlined"
        />

        <Button type="submit" variant="contained" sx={{ height: '50px' }}>
          Add
        </Button>
      </Box>
    </Box>
  )
}

export default TodoForm
