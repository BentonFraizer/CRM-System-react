import React, { useState, useEffect } from 'react'
import { Link } from 'react-router'
import { changeTodo, createTodo, deleteTodo, getAllTodos } from '../api/todosApi.ts'
import type { Todo, TodoInfo, TodoStatus } from '../types/todos.ts'
import { TABS } from '../helpers/constants.ts'
import { Tab } from '../components/Tab.tsx'
import { TodoItem } from '../components/TodoItem.tsx'
import { CreateTodo } from '../components/CreateTodo.tsx'
import { Modal } from '../components/Modal.tsx'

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
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [modalContentText, setModalContentText] = useState('')

  const [status, setStatus] = useState<TodoStatus>('all')

  const fetchTodos = (status: TodoStatus) => {
    getAllTodos(status).then((res) => {
      setTodos(res.data)
      if (res.info) {
        setTodosInfo(res.info)
      }
    }).catch((e) => {
      setIsModalOpen(true)
      setModalContentText('Не удалось получить список задач')
      console.error(e)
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

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    const newTitleLength = newTodoTitle.length
    if (newTitleLength < 2 || newTitleLength > 64) {
      setShowErrorMessage(true)
    } else {
      try {
        await createTodo({
          isDone: false,
          title: newTodoTitle,
        })
        fetchTodos(status)
        setNewTodoTitle('')
      } catch (e) {
        setIsModalOpen(true)
        setModalContentText('Не удалось создать задачу')
        console.error(e)
      }
    }
  }

  const handleEditSubmit = async (e: React.SubmitEvent<HTMLFormElement>, todo: Todo) => {
    e.preventDefault()
    const editTitleLength = editTodoTitle.length
    if (editTitleLength < 2 || editTitleLength > 64) {
      setShowEditErrorMessage(true)
    } else {
      try {
        await changeTodo(todo.id, {
          isDone: todo.isDone,
          title: editTodoTitle,
        })
        setEditTodoId(null)
        fetchTodos(status)
        setNewTodoTitle('')
      } catch (e) {
        setIsModalOpen(true)
        setModalContentText('Не удалось изменить задачу')
        console.error(e)
      }
    }
  }

  const handleTodoDelete = async (id: number) => {
    try {
      await deleteTodo(id)
      fetchTodos(status)
    } catch (e) {
      setIsModalOpen(true)
      setModalContentText('Не удалось удалить задачу')
      console.error(e)
    }
  }

  const handleTodoChange = async (todo: Todo) => {
    const { id, title, isDone } = todo

    try {
      await changeTodo(id, { title, isDone: !isDone })
      fetchTodos(status)
    } catch (e) {
      setIsModalOpen(true)
      setModalContentText('Не удалось изменить задачу')
      console.error(e)
    }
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
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        {modalContentText}
      </Modal>
    </div>
  )
}
