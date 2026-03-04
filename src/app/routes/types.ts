export interface Route {
  caption: string
  to: string
  element: React.ReactNode
  title: string
  layoutProps?: {
    noPaddings?: boolean
  }
}

export type Routes = Route[]
