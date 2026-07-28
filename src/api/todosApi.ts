import { BASE_URL } from '../helpers/constants'
import type { MetaResponse, Todo, TodoInfo, TodoRequest } from '../types/todos.ts'

export const getAllTodos = async (): Promise<MetaResponse<Todo, TodoInfo>> => {
  const response = await fetch(`${BASE_URL}/todos`)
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