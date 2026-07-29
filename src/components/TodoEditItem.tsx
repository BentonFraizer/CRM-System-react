import React from 'react'
import type { Todo } from '../types/todos.ts'
import { VALIDATION_ERROR_MESSAGE } from '../helpers/constants.ts'

type TodoEditItemProps = {
  todo: Todo
  onEditSubmit: (e: React.SubmitEvent<HTMLFormElement>, todo: Todo) => void
  onEditTitleChange: (e: React.ChangeEvent<HTMLInputElement, HTMLInputElement>) => void
  editTodoTitle: string
  showEditErrorMessage: boolean
  onToggleEditMode: (todo: Todo | null, isEditMode: boolean) => void
}


export function TodoEditItem(
  {
    todo,
    onEditSubmit,
    onEditTitleChange,
    onToggleEditMode,
    editTodoTitle,
    showEditErrorMessage,
  }: TodoEditItemProps) {
  return <li>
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
        <button
          className="button"
          type="button"
          onClick={() => onToggleEditMode(null, false)}
        >
          Отменить
        </button>
        <button className="button button-save" type="submit">
          Сохранить
        </button>
      </div>
    </form>
  </li>
}