export interface ITodo {
  id: number
  title: string
  check: boolean
}
export type FilterType = 'all' | 'completed' | 'active'
