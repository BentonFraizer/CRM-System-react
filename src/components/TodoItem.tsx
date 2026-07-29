import type { Todo } from '../types/todos.ts'

type TodoItemProps = {
  todo: Todo
  onTodoChange: (todo: Todo) => void
  onTodoDelete: (id: number) => void
  onToggleEditMode: (todo: Todo, isEditMode: boolean) => void
}

export function TodoItem({ todo, onTodoChange, onTodoDelete, onToggleEditMode }: TodoItemProps) {
  return <li>
    <label>
      <input
        type="checkbox"
        checked={todo.isDone}
        onChange={() => onTodoChange(todo)}
      />
      <span className={todo.isDone ? 'crossed-out' : ''}>{todo.title} </span>
    </label>
    <div className="buttons-wrapper">
      <button className="button" onClick={() => onToggleEditMode(todo, true)}>
        Изменить
      </button>
      <button
        className="button button-delete"
        onClick={() => onTodoDelete(todo.id)}
      >
        Удалить
      </button>
    </div>
  </li>
}