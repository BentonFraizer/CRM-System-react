import React, { useState, useEffect, Fragment } from 'react'
import { Link } from 'react-router'
import { createTodo, getAllTodos } from '../api/todosApi.ts'
import type { Todo } from '../types/todos.ts'

export default function TodosPage() {
  const VALIDATION_ERROR_MESSAGE = 'Количество символов: минимум 2 максимум 64'

  const [todos, setTodos] = useState<Todo[] | []>([])
  const [newTodoTitle, setNewTodoTitle] = useState<string>('')
  const [showErrorMessage, setShowErrorMessage] = useState<boolean>(false)

  const fetchTodos = () => {
    getAllTodos().then((res) => setTodos(res.data))
  }

  const handleNewTitleChange = (e: React.ChangeEvent<HTMLInputElement, HTMLInputElement>) => {
    setShowErrorMessage(false)
    setNewTodoTitle(e.target.value)
  }

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    const newTitleLength = newTodoTitle.length
    if (newTitleLength < 2 || newTitleLength > 64) {
      setShowErrorMessage(true)
    } else {
      createTodo({
        isDone: false,
        title: newTodoTitle,
      })
        .then(() => {
          fetchTodos()
          setNewTodoTitle('')
        })
        .catch((e) => console.error(e.message))
    }
  }

  useEffect(() => {
    fetchTodos()
  }, [])

  return (
    <div className="page-wrapper">
      <h1>TodoPage</h1>
      <button className="link">
        <Link to="/">Home Page</Link>
      </button>

      <div id="spacer"></div>

      <form className="add-todo-form" onSubmit={handleSubmit}>
        <input
          name="new-todo"
          type="text"
          value={newTodoTitle}
          onChange={handleNewTitleChange}
        />
        <button type="submit">Добавить</button>
        <div className="error-stub">
          {showErrorMessage && <p>{VALIDATION_ERROR_MESSAGE}</p>}
        </div>
      </form>

      <ul className="todo-list">
        {todos.map((todo) =>
          <Fragment key={todo.id}>
            <li>
              <label>
                <input type="checkbox" checked={todo.isDone} />{todo.title}
              </label>
            </li>
          </Fragment>,
        )}
      </ul>
    </div>
  )
}
