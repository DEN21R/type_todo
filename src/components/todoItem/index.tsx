import { Box, Button, Typography } from '@mui/material'
import Checkbox from '@mui/material/Checkbox'
import type { ITodo } from '../../types/todo'

interface TodoItemProps extends ITodo {
  onToggle: (id: number) => void
  onDelete: (id: number) => void
}

function TodoItem(props: TodoItemProps) {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        maxWidth: '800px',
        gap: 2,
        p: 1,
        backgroundColor: '#ace1f5',
        border: '2px solid #130889',
        borderRadius: '5px',
        marginTop: 1,
      }}
    >
      <Checkbox
        checked={props.check}
        onChange={() => props.onToggle(props.id)}
      />
      <Typography variant="h6">{props.title}</Typography>
      <Button onClick={() => props.onDelete(props.id)} variant="contained">
        удалить
      </Button>
    </Box>
  )
}
export default TodoItem
