import type { Tab, TodoInfo, TodoStatus } from '../types/todos.ts'

type TabProps = {
  tab: Tab
  status: TodoStatus
  todosInfo: TodoInfo
  onTabChange: (value: TodoStatus) => void
}

export function Tab({ tab, status, todosInfo, onTabChange }: TabProps) {
  return (
    <>
      <input
        type="radio"
        checked={tab.value === status}
        id={tab.value}
        name="status"
        value={tab.value}
        onChange={() => onTabChange(tab.value)}
      />
      <label htmlFor={tab.value} key={tab.value}>
        {tab.label} ({todosInfo && todosInfo[tab.value]})
      </label>
    </>
  )
}