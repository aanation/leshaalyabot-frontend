export interface User {
  id: number
  username?: string
  firstName: string
  lastName?: string
  photoUrl?: string
}

export interface LoginRequest {
  initData: string
}

export interface LoginResponse {
  accessToken: string
}
