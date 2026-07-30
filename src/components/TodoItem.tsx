import type { Todo } from '../types/todos.ts'
import React from 'react'
import { VALIDATION_ERROR_MESSAGE } from '../helpers/constants.ts'

type TodoItemProps =
  | {
      todo: Todo
      isEditMode: true
      onEditSubmit: (e: React.SubmitEvent<HTMLFormElement>, todo: Todo) => void
      onEditTitleChange: (e: React.ChangeEvent<HTMLInputElement>) => void
      editTodoTitle: string
      showEditErrorMessage: boolean
      onToggleEditMode: (todo: Todo | null, isEditMode: boolean) => void
    }
  | {
      todo: Todo
      isEditMode: false
      onTodoChange: (todo: Todo) => void
      onTodoDelete: (id: number) => void
      onToggleEditMode: (todo: Todo | null, isEditMode: boolean) => void
    }

export function TodoItem(props: TodoItemProps) {
  if (props.isEditMode) {
    const {
      todo,
      onEditSubmit,
      onEditTitleChange,
      editTodoTitle,
      showEditErrorMessage,
      onToggleEditMode,
    } = props

    return (
      <li>
        <form className="edit-todo-form" onSubmit={(e) => onEditSubmit(e, todo)}>
          <div className="edit-todo-wrapper">
            <input
              className="edit-todo"
              name="edit-todo"
              type="text"
              value={editTodoTitle}
              onChange={onEditTitleChange}
            />
            <div className="error-stub">
              {showEditErrorMessage && <p>{VALIDATION_ERROR_MESSAGE}</p>}
            </div>
          </div>
          <div className="buttons-wrapper">
            <button className="button" type="button" onClick={() => onToggleEditMode(null, false)}>
              Отменить
            </button>
            <button className="button button-save" type="submit">
              Сохранить
            </button>
          </div>
        </form>
      </li>
    )
  }

  const { todo, onTodoChange, onTodoDelete, onToggleEditMode } = props
  return (
    <li>
      <label>
        <input type="checkbox" checked={todo.isDone} onChange={() => onTodoChange(todo)} />
        <span className={todo.isDone ? 'crossed-out' : ''}>{todo.title} </span>
      </label>
      <div className="buttons-wrapper">
        <button className="button" onClick={() => onToggleEditMode(todo, true)}>
          Изменить
        </button>
        <button className="button button-delete" onClick={() => onTodoDelete(todo.id)}>
          Удалить
        </button>
      </div>
    </li>
  )
}
