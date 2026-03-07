export interface Route {
  caption: string
  to: string
  element: React.ReactNode
  title: string
  showLink?: boolean
  icon?: React.ReactNode
  layoutProps?: {
    noPaddings?: boolean
    showBackButton?: boolean
  }
}

export type Routes = Route[]
