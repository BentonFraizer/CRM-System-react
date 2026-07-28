import { BASE_URL } from '../helpers/constants'
import type { MetaResponse, Todo, TodoInfo, TodoRequest, TodoStatus } from '../types/todos.ts'

export const getAllTodos = async (status: TodoStatus): Promise<MetaResponse<Todo, TodoInfo>> => {
  const response = await fetch(`${BASE_URL}/todos?filter=${status}`)
  return await response.json()
}

export const createTodo = async (newTodo: TodoRequest) => {
  await fetch(`${BASE_URL}/todos`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json;charset=utf-8',
    },
    body: JSON.stringify(newTodo),
  })
}

export const deleteTodo = async (id: number) => {
  await fetch(`${BASE_URL}/todos/${id}`, {
    method: 'DELETE',
  })
}

export const changeTodo = async (id: number, data: TodoRequest) => {
  await fetch(`${BASE_URL}/todos/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json;charset=utf-8',
    },
    body: JSON.stringify(data),
  })
}