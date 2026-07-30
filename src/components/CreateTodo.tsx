import { VALIDATION_ERROR_MESSAGE } from '../helpers/constants.ts'
import React from 'react'

type CreateTodoProps = {
  onSubmit: (e: React.SubmitEvent<HTMLFormElement>) => void
  newTodoTitle: string
  onChange: (e: React.ChangeEvent<HTMLInputElement, HTMLInputElement>) => void
  showErrorMessage: boolean
}

export function CreateTodo({ onSubmit, newTodoTitle, showErrorMessage, onChange }: CreateTodoProps) {
  return <form className="add-todo-form" onSubmit={onSubmit}>
    <input name="new-todo" type="text" value={newTodoTitle} onChange={onChange} />
    <button type="submit" className="button">
      Добавить
    </button>
    <div className="error-stub">{showErrorMessage && <p>{VALIDATION_ERROR_MESSAGE}</p>}</div>
  </form>
}