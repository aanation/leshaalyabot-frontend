export interface User {
  telegramId: number
}

export interface LoginRequest {
  initData: string
}

export interface LoginResponse {
  accessToken: string
}
