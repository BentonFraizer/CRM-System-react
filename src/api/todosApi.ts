import { BASE_URL } from '../helpers/constants'
import type { MetaResponse, Todo, TodoInfo, TodoRequest, TodoStatus } from '../types/todos.ts'

export const getAllTodos = async (status: TodoStatus): Promise<MetaResponse<Todo, TodoInfo>> => {
  const response = await fetch(`${BASE_URL}/todos?filter=${status}`)
  if (response.ok) {
    return await response.json()
  } else {
    throw new Error(`Fetch failed: ${response.status}`)
  }
}

export const createTodo = async (newTodo: TodoRequest) => {
  const response = await fetch(`${BASE_URL}/todos`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json;charset=utf-8',
    },
    body: JSON.stringify(newTodo),
  })

  if (!response.ok) {
    throw new Error(`Create failed: ${response.status}`)
  }
}

export const deleteTodo = async (id: number) => {
  const response = await fetch(`${BASE_URL}/todos/${id}`, {
    method: 'DELETE',
  })
  if (!response.ok) {
    throw new Error(`Delete failed: ${response.status}`)
  }
}

export const changeTodo = async (id: number, data: TodoRequest) => {
  const response = await fetch(`${BASE_URL}/todos/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json;charset=utf-8',
    },
    body: JSON.stringify(data),
  })

  if (!response.ok) {
    throw new Error(`Change failed: ${response.status}`)
  }
}