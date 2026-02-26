export interface Route {
  caption: string
  to: string
  element: React.ReactNode
  layoutProps?: {
    noPaddings?: boolean
  }
}

export type Routes = Route[]
