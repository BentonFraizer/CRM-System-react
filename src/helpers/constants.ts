export const BASE_URL = 'https://easydev.club/api/v1'

export const TABS = [
  {
    value: 'all',
    label: 'Все',
  },
  {
    value: 'completed',
    label: 'Завершены',
  },
  {
    value: 'inWork',
    label: 'В работе',
  },
] as const

export const VALIDATION_ERROR_MESSAGE = 'Количество символов: минимум 2 максимум 64'