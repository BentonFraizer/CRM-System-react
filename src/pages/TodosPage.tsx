import React, { useState, useEffect } from 'react'
import { Link } from 'react-router'
import { changeTodo, createTodo, deleteTodo, getAllTodos } from '../api/todosApi.ts'
import type { Todo, TodoInfo, TodoStatus } from '../types/todos.ts'
import { TABS } from '../helpers/constants.ts'
import { Tab } from '../components/Tab.tsx'
import { TodoItem } from '../components/TodoItem.tsx'
import { CreateTodo } from '../components/CreateTodo.tsx'

export default function TodosPage() {
  const [todos, setTodos] = useState<Todo[] | []>([])
  const [todosInfo, setTodosInfo] = useState<TodoInfo>({
    all: 0,
    completed: 0,
    inWork: 0,
  })
  const [newTodoTitle, setNewTodoTitle] = useState<string>('')
  const [editTodoId, setEditTodoId] = useState<number | null>(null)
  const [editTodoTitle, setEditTodoTitle] = useState('')
  const [showErrorMessage, setShowErrorMessage] = useState<boolean>(false)
  const [showEditErrorMessage, setShowEditErrorMessage] = useState<boolean>(false)

  const [status, setStatus] = useState<TodoStatus>('all')

  const fetchTodos = (status: TodoStatus) => {
    getAllTodos(status).then((res) => {
      setTodos(res.data)
      if (res.info) {
        setTodosInfo(res.info)
      }
    })
  }

  const handleNewTitleChange = (e: React.ChangeEvent<HTMLInputElement, HTMLInputElement>) => {
    setShowErrorMessage(false)
    setNewTodoTitle(e.target.value)
  }

  const handleEditTitleChange = (e: React.ChangeEvent<HTMLInputElement, HTMLInputElement>) => {
    setShowEditErrorMessage(false)
    setEditTodoTitle(e.target.value)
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
          fetchTodos(status)
          setNewTodoTitle('')
        })
        .catch((e) => {
          alert('Не удалось создать задачу')
          console.error(e.message)
        })
    }
  }

  const handleEditSubmit = (e: React.SubmitEvent<HTMLFormElement>, todo: Todo) => {
    e.preventDefault()
    const editTitleLength = editTodoTitle.length
    if (editTitleLength < 2 || editTitleLength > 64) {
      setShowEditErrorMessage(true)
    } else {
      changeTodo(todo.id, {
        isDone: todo.isDone,
        title: editTodoTitle,
      })
        .then(() => {
          setEditTodoId(null)
          fetchTodos(status)
          setNewTodoTitle('')
        })
        .catch((e) => {
          alert('Не удалось изменить задачу')
          console.error(e.message)
        })
    }
  }

  const handleTodoDelete = async (id: number) => {
    await deleteTodo(id)
      .then(() => fetchTodos(status))
      .catch((e) => {
        alert('Не удалось удалить задачу')
        console.error(e.message)
      })
  }

  const handleTodoChange = async (todo: Todo) => {
    const { id, title, isDone } = todo

    await changeTodo(id, { title, isDone: !isDone })
      .then(() => fetchTodos(status))
      .catch((e) => {
        alert('Не удалось изменить задачу')
        console.error(e.message)
      })
  }

  const handleTabChange = (status: TodoStatus) => {
    setStatus(status)
  }

  const toggleEditMode = (todo: Todo | null, isEditMode: boolean) => {
    if (isEditMode && todo) {
      setEditTodoId(todo.id)
      setEditTodoTitle(todo.title)
    } else {
      setEditTodoId(null)
      setShowEditErrorMessage(false)
    }
  }

  useEffect(() => {
    fetchTodos(status)
  }, [status])

  return (
    <div className="page-wrapper">
      <h1>TodoPage</h1>
      <button className="link">
        <Link to="/">Home Page</Link>
      </button>

      <div id="spacer"></div>

      <CreateTodo
        onSubmit={handleSubmit}
        newTodoTitle={newTodoTitle}
        onChange={handleNewTitleChange}
        showErrorMessage={showErrorMessage}
      />

      <div className="tabs">
        {TABS.map((tab) => (
          <Tab
            key={tab.value}
            tab={tab}
            status={status}
            todosInfo={todosInfo}
            onTabChange={handleTabChange}
          />
        ))}
      </div>

      <ul className="todo-list">
        {todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            isEditMode={editTodoId === todo.id}
            onEditSubmit={handleEditSubmit}
            onEditTitleChange={handleEditTitleChange}
            editTodoTitle={editTodoTitle}
            showEditErrorMessage={showEditErrorMessage}
            onTodoChange={handleTodoChange}
            onTodoDelete={handleTodoDelete}
            onToggleEditMode={toggleEditMode}
          />
        ))}
      </ul>
    </div>
  )
}
