Todo List с фильтрацией
Уже ближе к реальному React.
Интерфейсы

interface ITodo {
id: number;
title: string;
completed: boolean;
}

type FilterType = "all" | "completed" | "active";

Что должно быть
Форма:

[Input]
[Add]

Список:

☐ Learn React
☑ Learn TypeScript
☐ Learn Node

Кнопки фильтрации:

All | Active | Completed

Логика
Добавление
Создает новую задачу.

Toggle
Клик по задаче:

☐ -> ☑
☑ -> ☐

Удаление

[Delete]

Фильтрация

all

Показывает всё.

active

Только незавершенные.

completed

Только завершенные.

Компоненты

App
├── TodoForm
├── TodoList
└── TodoItem

Пропсы TodoItem

interface TodoItemProps extends ITodo {
onToggle: (id: number) => void;
onDelete: (id: number) => void;
}

Пример состояния

const [todos, setTodos] = useState<ITodo[]>([]);
const [filter, setFilter] = useState<FilterType>("all");
