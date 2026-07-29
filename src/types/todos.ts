import { TABS } from '../helpers/constants.ts'

export interface TodoRequest {
  title?: string;
  isDone?: boolean;  // изменение статуса задачи происходит через этот флаг
}

// или так type TodoRequest = Partial<Omit<Todo, "id" | "created">>;

export interface Todo {
  id: number;
  title: string;
  created: string; // ISO date string
  isDone: boolean;
}

export interface TodoInfo {
  all: number
  completed: number
  inWork: number
}

export interface MetaResponse<T, N> {
  data: T[]
  info?: N
  meta: {
    totalAmount: number
  }
}

export type TodoStatus = 'all' | 'completed' | 'inWork'

export type Tab = typeof TABS[number]